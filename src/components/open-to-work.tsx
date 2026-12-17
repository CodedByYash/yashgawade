/** Small status chip: a pulsing green dot and the roles Yash is looking for. */
export function OpenToWork() {
  return (
    <span className="flex h-[43px] items-center gap-2 border border-dashed border-social-line px-4 font-mono text-xs font-medium">
      <span className="relative flex size-2">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-70 motion-reduce:hidden" />
        <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
      </span>
      Open to work
    </span>
  );
}
