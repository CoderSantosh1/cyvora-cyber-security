export function SectionLabel({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`inline-block border-x-[1.5px] border-cyan px-5 py-1.5 text-base font-medium text-white ${className}`}>
      {children}
    </span>
  );
}
