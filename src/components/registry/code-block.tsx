import { CopyButton } from "@/components/registry/copy-button";
import { readSource } from "@/lib/source";

/** File name bar plus the file's source. Read at build time. */
export function CodeBlock({ file }: { file: string }) {
  const code = readSource(file);
  return (
    <figure className="min-w-0 border border-dashed border-line">
      <figcaption className="flex items-center justify-between gap-4 border-b border-dashed border-line px-4 py-2">
        <span className="min-w-0 truncate font-mono text-xs text-muted">{file}</span>
        <CopyButton text={code} label={`Copy ${file}`} />
      </figcaption>
      {/* data-lenis-prevent: smooth scroll would otherwise take the wheel and scroll the page. */}
      <pre
        tabIndex={0}
        data-lenis-prevent
        className="max-h-[480px] overflow-auto overscroll-contain bg-chip/40 p-4 font-mono text-[12.5px] leading-6 focus-visible:outline-offset-[-2px]"
      >
        <code>{code}</code>
      </pre>
    </figure>
  );
}

/** A short command or snippet with a copy button. */
export function Snippet({ code, label }: { code: string; label: string }) {
  return (
    <figure className="min-w-0 border border-dashed border-line">
      <div className="flex items-start justify-between gap-3 bg-chip/40 px-4 py-3">
        <pre data-lenis-prevent className="min-w-0 flex-1 overflow-x-auto font-mono text-[12.5px] leading-6">
          <code>{code}</code>
        </pre>
        <CopyButton text={code} label={label} />
      </div>
    </figure>
  );
}
