import { Badge } from './ui';
import { STATUS_LABEL } from '@/lib/portal';

const TONES = { draft: 'muted', pending: 'warning', paid: 'lime', published: 'dark', rejected: 'danger', archived: 'muted' };

export default function StatusBadge({ status }) {
  return <Badge tone={TONES[status] || 'muted'}>{STATUS_LABEL[status] || status}</Badge>;
}
