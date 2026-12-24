import { useState, type FormEvent } from 'react';
import { DeleteButton } from '@/components/admin/DeleteButton';
import { Checkbox, FormError, StatusTag } from '@/components/admin/fields';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';
import { Button } from '@/components/shared/Button';
import { Input } from '@/components/shared/Input';
import { Textarea } from '@/components/shared/Textarea';
import { Skeleton } from '@/components/skeletons/Skeleton';
import { useAsync } from '@/hooks/useAsync';
import { usePageTitle } from '@/hooks/usePageTitle';
import { db } from '@/lib/supabase';
import type { Testimonial } from '@/lib/types';

async function loadTestimonials(signal: AbortSignal) {
  const { data, error } = await db()
    .from('testimonials')
    .select('*')
    .order('created_at', { ascending: false })
    .abortSignal(signal);
  if (error) throw error;
  return data as Testimonial[];
}

interface FormProps {
  item: Testimonial | null;
  onDone: () => void;
  onCancel: () => void;
}

function TestimonialForm({ item, onDone, onCancel }: FormProps) {
  const [permission, setPermission] = useState(item?.permission_granted ?? false);
  const [published, setPublished] = useState(item?.published ?? false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const values = {
      client_name: String(form.get('client_name')).trim(),
      service: String(form.get('service')).trim() || null,
      review: String(form.get('review')).trim(),
      permission_granted: permission,
      published: permission && published,
    };
    setBusy(true);
    setError(null);
    const { error } = item
      ? await db().from('testimonials').update(values).eq('id', item.id)
      : await db().from('testimonials').insert(values);
    if (error) {
      setError('This was not saved. Please check your connection and try again.');
      setBusy(false);
    } else {
      onDone();
    }
  };

  return (
    <form onSubmit={save} className="space-y-5 border border-espresso/15 p-5">
      <h2 className="font-heading text-h4">{item ? 'Edit testimonial' : 'Add testimonial'}</h2>
      <Input id="client_name" name="client_name" label="Client name, as it should appear" required maxLength={100} defaultValue={item?.client_name} />
      <Input id="service" name="service" label="Service (optional)" maxLength={100} defaultValue={item?.service ?? ''} />
      <Textarea id="review" name="review" label="Review, in the client’s own words" required maxLength={1000} rows={5} defaultValue={item?.review} />
      <div>
        <Checkbox label="The client agreed to this being published" checked={permission} onChange={(e) => setPermission(e.target.checked)} />
        <Checkbox
          label="Show on the website"
          checked={permission && published}
          disabled={!permission}
          onChange={(e) => setPublished(e.target.checked)}
        />
      </div>
      <FormError message={error} />
      <div className="flex gap-2">
        <Button type="submit" disabled={busy}>{busy ? 'Saving…' : 'Save'}</Button>
        <Button type="button" variant="ghost" disabled={busy} onClick={onCancel}>Cancel</Button>
      </div>
    </form>
  );
}

export default function TestimonialAdmin() {
  usePageTitle('Manage testimonials');
  const { data, loading, error, reload } = useAsync(loadTestimonials);
  const [editing, setEditing] = useState<Testimonial | 'new' | null>(null);
  const [actionError, setActionError] = useState<string | null>(null);

  if (!data) {
    return loading ? <Skeleton className="h-64" /> : <ErrorState onRetry={reload} />;
  }

  const remove = async (id: string) => {
    setActionError(null);
    const { error } = await db().from('testimonials').delete().eq('id', id);
    if (error) setActionError('That testimonial was not deleted. Please try again.');
    reload();
  };

  if (editing) {
    return (
      <TestimonialForm
        item={editing === 'new' ? null : editing}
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
        <h1 className="font-heading text-h2">Testimonials</h1>
        <Button onClick={() => setEditing('new')}>Add testimonial</Button>
      </div>
      <div className="mt-6 space-y-4">
        <FormError message={actionError ?? (error ? 'This list may be out of date. Please refresh.' : null)} />
        {data.length === 0 && <EmptyState title="No testimonials yet." />}
        {data.map((t) => (
          <article key={t.id} className="border border-espresso/15 p-5">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-medium break-words">{t.client_name}</h2>
              <StatusTag on={t.published}>{t.published ? 'On the website' : 'Hidden'}</StatusTag>
              {!t.permission_granted && <StatusTag on={false}>No permission yet</StatusTag>}
            </div>
            {t.service && <p className="text-sm text-espresso/70">{t.service}</p>}
            <p className="mt-3 whitespace-pre-line break-words text-body">{t.review}</p>
            <div className="-ml-4 mt-2 flex flex-wrap">
              <Button variant="ghost" size="sm" aria-label={`Edit testimonial from ${t.client_name}`} onClick={() => setEditing(t)}>Edit</Button>
              <DeleteButton name={`testimonial from ${t.client_name}`} onDelete={() => remove(t.id)} />
            </div>
          </article>
        ))}
      </div>
    </>
  );
}
