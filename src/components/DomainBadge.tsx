import type { Domain } from '../types/dataModels';
import { getDomain } from '../hooks/useEntries';
import { getDomainStyle } from '../utils/domainStyle';

/**
 * 分野を示す小さなラベル
 */
const DomainBadge = ({ domain }: { domain: Domain }) => {
  const info = getDomain(domain);
  const style = getDomainStyle(domain);
  if (!info) return null;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-medium ring-1 ring-inset ${style.badge}`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
        aria-hidden="true"
      />
      {info.label}
    </span>
  );
};

export default DomainBadge;
