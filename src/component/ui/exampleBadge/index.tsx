export default function ExampleBadge({ label }: { label: string }) {
  return (
    <span className="ml-2 inline-block rounded-pill border border-dashed border-highlight px-badge-x py-badge-y align-baseline text-[0.72rem] leading-tight font-normal text-highlight">
      {label}
    </span>
  );
}
