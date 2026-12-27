import Icon, { isIconName } from '@/component/ui/icon';

type ChipItem = {
  id: string;
  label: string;
  icon?: string | null;
};

type ChipsProps = {
  label: string;
  items: ChipItem[];
};

export default function Chips({ label, items }: ChipsProps) {
  if (items.length === 0) return null;

  return (
    <ul
      aria-label={label}
      className="mt-[0.8rem] flex flex-wrap items-center gap-[0.4rem] print:break-inside-avoid"
    >
      {items.map((item) => (
        <li
          key={item.id}
          className="inline-flex items-center rounded-pill border border-border py-[0.15rem] pl-[0.35rem] pr-[0.7rem] text-[0.8rem] leading-[1.6] text-fg-muted"
        >
          {isIconName(item.icon) ? (
            <span aria-hidden="true" className="mr-[0.35rem] inline-flex flex-none">
              <Icon name={item.icon} size={14} />
            </span>
          ) : (
            <span
              aria-hidden="true"
              className="mr-[0.192rem] grid size-[0.72rem] flex-none place-items-center rounded-[4px] border border-highlight text-[0.48rem] font-bold tracking-normal text-highlight"
            >
              {item.label.slice(0, 2)}
            </span>
          )}
          {item.label}
        </li>
      ))}
    </ul>
  );
}
