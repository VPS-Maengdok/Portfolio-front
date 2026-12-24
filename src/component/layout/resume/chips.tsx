import Badge from '@/component/ui/badge';

type ChipsProps = {
  label: string;
  items: { id: string; label: string }[];
};

export default function Chips({ label, items }: ChipsProps) {
  if (items.length === 0) return null;

  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li key={item.id}>
          <Badge>{item.label}</Badge>
        </li>
      ))}
    </ul>
  );
}
