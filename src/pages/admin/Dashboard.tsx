import { useState } from 'react';
import { DeleteButton } from '@/components/admin/DeleteButton';
import { FormError } from '@/components/admin/fields';
import { EmptyState } from '@/components/feedback/EmptyState';
import { ErrorState } from '@/components/feedback/ErrorState';
import { Skeleton } from '@/components/skeletons/Skeleton';
import { useAsync } from '@/hooks/useAsync';
import { usePageTitle } from '@/hooks/usePageTitle';
import { db } from '@/lib/supabase';
import { ENQUIRY_STATUSES, type Enquiry, type EnquiryStatus } from '@/lib/types';
import { cn } from '@/utils/cn';

const LABELS: Record<EnquiryStatus, string> = {
  new: 'New',
  contacted: 'Contacted',
  booked: 'Booked',
  closed: 'Closed',
  spam: 'Spam',
};

const PAGE_SIZE = 200;

async function loadEnquiries(signal: AbortSignal) {
  const { data, error } = await db()
    .from('enquiries')
    .select('id, full_name, email, phone, service_interest, event_date, message, status, created_at')
    .order('created_at', { ascending: false })
    .limit(PAGE_SIZE)
    .abortSignal(signal);
  if (error) throw error;
  return data as Enquiry[];
}

const formatDate = (value: string) =>
  new Date(value).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** Turns a local Ghana number such as 024 123 4567 into the form WhatsApp needs. */
function whatsappLink(phone: string) {
  const digits = phone.replace(/\D/g, '');
  const full = phone.trim().startsWith('+') ? digits : digits.replace(/^00/, '').replace(/^0/, '233');
  return `https://wa.me/${full}`;
}

export default function AdminDashboard() {
  usePageTitle('Enquiries');
  const { data, loading, error, reload } = useAsync(loadEnquiries);
  const [filter, setFilter] = useState<EnquiryStatus | 'all'>('all');
  const [actionError, setActionError] = useState<string | null>(null);

  const setStatus = async (id: string, status: EnquiryStatus) => {
    setActionError(null);
    const { error } = await db().from('enquiries').update({ status }).eq('id', id);
    if (error) setActionError('That change was not saved. Please try again.');
    reload();
  };

  const remove = async (id: string) => {
    setActionError(null);
    const { error } = await db().from('enquiries').delete().eq('id', id);
    if (error) setActionError('That enquiry was not deleted. Please try again.');
    reload();
  };

  if (!data) {
    return loading ? <Skeleton className="h-64" /> : <ErrorState onRetry={reload} />;
  }

  const visible = filter === 'all' ? data : data.filter((e) => e.status === filter);

  return (
    <>
      <h1 className="font-heading text-h2">Enquiries</h1>

      <div className="mt-6 flex flex-wrap gap-2" role="group" aria-label="Filter by status">
        {(['all', ...ENQUIRY_STATUSES] as const).map((s) => (
          <button
            key={s}
            type="button"
            aria-pressed={filter === s}
            onClick={() => setFilter(s)}
            className={cn(
              'min-h-11 border px-3 text-sm',
              filter === s ? 'border-espresso bg-espresso text-ivory' : 'border-espresso/20 hover:border-espresso/40'
            )}
          >
            {s === 'all' ? 'All' : LABELS[s]}{' '}
            <span className="opacity-70">
              {s === 'all' ? data.length : data.filter((e) => e.status === s).length}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-6 space-y-4">
        <FormError message={actionError ?? (error ? 'This list may be out of date. Please refresh.' : null)} />
        {visible.length === 0 && (
          <EmptyState title={data.length ? 'Nothing here.' : 'No enquiries yet.'} />
        )}
        {visible.map((e) => (
          <article key={e.id} className="border border-espresso/15 p-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="font-heading text-h4 break-words">{e.full_name}</h2>
                <p className="text-sm text-espresso/70">
                  {e.service_interest ?? 'No service chosen'}
                  {e.event_date && `, event on ${formatDate(e.event_date)}`}
                </p>
                <p className="text-sm text-espresso/70">Received {formatDate(e.created_at)}</p>
              </div>
              <select
                aria-label={`Status for ${e.full_name}`}
                value={e.status}
                onChange={(ev) => setStatus(e.id, ev.target.value as EnquiryStatus)}
                className="min-h-11 border border-espresso/20 bg-ivory px-3 text-sm"
              >
                {ENQUIRY_STATUSES.map((s) => (
                  <option key={s} value={s}>{LABELS[s]}</option>
                ))}
              </select>
            </div>
            <p className="mt-4 whitespace-pre-line break-words text-body">{e.message}</p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm [&_a]:py-2 [&_a]:underline [&_a]:decoration-bronze [&_a]:underline-offset-4">
              <a href={whatsappLink(e.phone)} target="_blank" rel="noopener noreferrer">WhatsApp</a>
              <a href={`tel:${e.phone.replace(/[^\d+]/g, '')}`}>{e.phone}</a>
              <a href={`mailto:${e.email}`} className="break-all">{e.email}</a>
              <DeleteButton name={`enquiry from ${e.full_name}`} onDelete={() => remove(e.id)} />
            </div>
          </article>
        ))}
        {data.length === PAGE_SIZE && (
          <p className="text-sm text-espresso/70">Showing the latest {PAGE_SIZE} enquiries.</p>
        )}
      </div>
    </>
  );
}
