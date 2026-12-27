type PillItem = {
  id: string;
  label: string;
};

type PillListProps = {
  items: PillItem[];
  label?: string;
  dashed?: boolean;
};

export default function PillList({ items, label, dashed = false }: PillListProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className="mt-4 flex flex-wrap gap-[0.4rem]">
      {items.map((item) => (
        <li
          key={item.id}
          className={`rounded-pill border px-[0.65rem] py-[0.15rem] text-[0.78rem] text-fg-muted ${dashed ? 'border-dashed border-border' : 'border-border'}`}
        >
          {item.label}
        </li>
      ))}
    </ul>
  );
}
