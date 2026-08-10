export default function SectionTag({ children }: { children: string }) {
  return (
    <div className="mb-2.5 text-[13px] text-text-dimmer">
      {"// "}
      {children}
    </div>
  );
}
