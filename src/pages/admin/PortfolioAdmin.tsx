import { useState, type FormEvent } from 'react';
import { DeleteButton } from '@/components/admin/DeleteButton';
import { Checkbox, FormError, StatusTag } from '@/components/admin/fields';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { Select } from '@/components/shared/Select';
import { Textarea } from '@/components/shared/Textarea';
import { Skeleton } from '@/components/skeletons/Skeleton';
import { PORTFOLIO_CATEGORIES } from '@/constants/categories';
import { useAsync } from '@/hooks/useAsync';
import { usePageTitle } from '@/hooks/usePageTitle';
import { PORTFOLIO_BUCKET, portfolioImageUrl, smallImagePath } from '@/lib/publicApi';
import { resizeImage } from '@/lib/resizeImage';
import { db, removeImage } from '@/lib/supabase';
import type { PortfolioItem } from '@/lib/types';

async function loadItems(signal: AbortSignal) {
  const { data, error } = await db()
    .from('portfolio')
    .select('*')
    .order('display_order')
    .order('created_at', { ascending: false })
    .abortSignal(signal);
  if (error) throw error;
  return data as PortfolioItem[];
}

const CATEGORY_OPTIONS = PORTFOLIO_CATEGORIES.map((c) => ({ value: c, label: c }));

interface PhotoFormProps {
  item: PortfolioItem | null;
  /** Position for a new photo: before everything else. */
  firstOrder: number;
  onDone: () => void;
  onCancel: () => void;
}

function PhotoForm({ item, firstOrder, onDone, onCancel }: PhotoFormProps) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const file = form.get('photo') as File;
    setBusy(true);
    setError(null);

    let newPath: string | null = null;
    try {
      if (file.size > 0) {
        const sizes = await Promise.all([resizeImage(file, 1600), resizeImage(file, 720)]).catch(
          () => null
        );
        if (!sizes) {
          setError('This photo could not be opened. Please use a JPG or PNG.');
          setBusy(false);
          return;
        }
        const path = `${crypto.randomUUID()}.jpg`;
        newPath = path; // set first, so a half-finished upload is cleaned up below
        const bucket = db().storage.from(PORTFOLIO_BUCKET);
        const options = { contentType: 'image/jpeg', cacheControl: '31536000' };
        const uploads = await Promise.all([
          bucket.upload(path, sizes[0], options),
          bucket.upload(smallImagePath(path), sizes[1], options),
        ]);
        for (const { error } of uploads) if (error) throw error;
      }

      const values = {
        title: String(form.get('title')).trim(),
        description: String(form.get('description')).trim() || null,
        category: String(form.get('category')),
        featured: form.has('featured'),
        published: form.has('published'),
        ...(newPath && { image_path: newPath }),
      };
      const result = item
        ? await db().from('portfolio').update(values).eq('id', item.id)
        : await db().from('portfolio').insert({ ...values, display_order: firstOrder });
      if (result.error) throw result.error;

      if (item && newPath) await removeImage(item.image_path);
      onDone();
    } catch {
      if (newPath) await removeImage(newPath); // do not leave an unused upload behind
      setError('This was not saved. Please check your connection and try again.');
      setBusy(false);
    }
  };

  return (
    <form onSubmit={save} className="space-y-5 border border-espresso/15 p-5">
      <h2 className="font-heading text-h4">{item ? 'Edit photo' : 'Add photo'}</h2>
      <Input
        id="photo"
        name="photo"
        type="file"
        accept="image/*"
        label={item ? 'Replace photo (optional)' : 'Photo'}
        required={!item}
      />
      <Input id="title" name="title" label="Title" required maxLength={100} defaultValue={item?.title} />
      <Select
        id="category"
        name="category"
        label="Category"
        required
        options={CATEGORY_OPTIONS}
        placeholder="Choose a category"
        defaultValue={item?.category ?? ''}
      />
      <Textarea id="description" name="description" label="Description (optional)" maxLength={300} rows={3} defaultValue={item?.description ?? ''} />
      <div>
        <Checkbox name="published" label="Show on the website (only with the client’s permission)" defaultChecked={item?.published} />
        <Checkbox name="featured" label="Show first on the homepage and in its moving photo wall" defaultChecked={item?.featured} />
      </div>
      <FormError message={error} />
      <div className="flex gap-2">
        <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save'}</Button>
        <Button type="button" variant="ghost" disabled={busy} onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}

export default function PortfolioAdmin() {
  usePageTitle('Manage portfolio');
  const { data, loading, error, reload } = useAsync(loadItems);
  const [editing, setEditing] = useState<PortfolioItem | 'new' | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);
  const [moving, setMoving] = useState(false);

  if (!data) {
    return loading ? <Skeleton className="h-64" /> : <ErrorState onRetry={reload} />;
  }

  const remove = async (item: PortfolioItem) => {
    setActionError(null);
    const { error } = await db().from('portfolio').delete().eq('id', item.id);
    if (error) setActionError('That photo was not deleted. Please try again.');
    else await removeImage(item.image_path);
    reload();
  };

  const move = async (from: number, to: number) => {
    const order = [...data];
    const [moved] = order.splice(from, 1);
    if (!moved) return;
    order.splice(to, 0, moved);
    setActionError(null);
    setMoving(true);
    const results = await Promise.all(
      order.flatMap((item, i) =>
        item.display_order === i
          ? []
          : [db().from('portfolio').update({ display_order: i }).eq('id', item.id)]
      )
    );
    if (results.some((r) => r.error)) setActionError('The new order was not fully saved. Please try again.');
    setMoving(false);
    reload();
  };

  if (editing) {
    return (
      <PhotoForm
        item={editing === 'new' ? null : editing}
        firstOrder={Math.min(0, ...data.map((i) => i.display_order)) - 1}
        onCancel={() => setEditing(null)}
        onDone={() => {
          setEditing(null);
          reload();
        }}
      />
    );
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-h2">Portfolio</h1>
        <Button onClick={() => setEditing('new')}>Add photo</Button>
      </div>
      <div className="mt-6 space-y-4">
        <FormError message={actionError ?? (error ? 'This list may be out of date. Please refresh.' : null)} />
        {data.length === 0 && (
          <EmptyState title="No photos yet." description="Add your first photo to start the portfolio." />
        )}
        <ul className="space-y-4">
          {data.map((item, i) => (
            <li key={item.id} className="flex gap-4 border border-espresso/15 p-3">
              <img
                src={portfolioImageUrl(item.image_path, 'small')}
                alt=""
                loading="lazy"
                className="h-32 w-24 shrink-0 bg-nude object-cover"
              />
              <div className="min-w-0 flex-1">
                <h2 className="font-medium break-words">{item.title}</h2>
                <p className="text-sm text-espresso/70">{item.category}</p>
                <p className="mt-1 flex flex-wrap gap-2">
                  <StatusTag on={item.published}>{item.published ? 'On the website' : 'Hidden'}</StatusTag>
                  {item.featured && <StatusTag on={false}>Homepage first</StatusTag>}
                </p>
                <div className="-ml-4 mt-1 flex flex-wrap">
                  <Button variant="ghost" size="sm" aria-label={`Edit ${item.title}`} onClick={() => setEditing(item)}>Edit</Button>
                  <Button variant="ghost" size="sm" aria-label={`Move ${item.title} up`} disabled={moving || i === 0} onClick={() => move(i, i - 1)}>Up</Button>
                  <Button variant="ghost" size="sm" aria-label={`Move ${item.title} down`} disabled={moving || i === data.length - 1} onClick={() => move(i, i + 1)}>Down</Button>
                  <DeleteButton name={item.title} onDelete={() => remove(item)} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
