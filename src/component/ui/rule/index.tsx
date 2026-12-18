export default function Rule({ className = '' }: { className?: string }) {
  return <hr aria-hidden="true" className={`rule-dancheong ${className}`} />;
}
