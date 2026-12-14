import { Band, Divider } from "@/components/panel";
import { CodeBlock, Snippet } from "@/components/registry/code-block";
import { PageHeader } from "@/components/registry/page-header";
import { docs } from "@/registry/docs";
import type { RegistryItem } from "@/registry/types";

function Section({ title, hint, children }: { title: string; hint?: string; children: React.ReactNode }) {
  return (
    <section>
      <div className="flex flex-wrap items-baseline gap-x-3 border-b border-line px-4 py-3">
        <h2 className="text-lg font-semibold">{title}</h2>
        {hint && <p className="text-sm text-muted">{hint}</p>}
      </div>
      <div className="space-y-4 p-4">{children}</div>
    </section>
  );
}

const th = "px-3 py-2 text-left font-mono text-[11px] font-medium uppercase tracking-wide text-label";
const td = "px-3 py-2.5 align-top text-sm leading-6";

/** Detail page body: header, live preview, how to use it, then the source files. */
export function RegistryDetail({
  item,
  back,
  fullBleed,
}: {
  item: RegistryItem;
  back: { href: string; label: string };
  /** Blocks are full-width bands, so they get no padding frame. */
  fullBleed?: boolean;
}) {
  const info = docs[item.slug];
  const npm = info?.dependencies?.length ? `npm install ${info.dependencies.join(" ")}` : null;
  return (
    <main>
      <PageHeader title={item.name} description={item.description} back={back} />
      <Divider />
      <Band edge="bottom" columnClassName="border-x-0 sm:border-x">
        <h2 className="sr-only">Preview</h2>
        {fullBleed ? (
          <div className="overflow-hidden">{item.preview}</div>
        ) : (
          <div className="flex min-h-56 items-center justify-center overflow-hidden p-6">{item.preview}</div>
        )}
      </Band>
      <Divider />
      {info && (
        <>
          <Band edge="bottom">
            <Section title="Installation" hint="The command line install is coming with the npm package.">
              <Snippet code={`npx yashgawade add ${item.slug}`} label="Copy install command" />
              <p className="font-mono text-[11px] uppercase tracking-wide text-label">Or install by hand</p>
              <ol className="list-decimal space-y-3 pl-5 text-sm leading-6 marker:text-muted">
                {npm && (
                  <li>
                    Install the dependencies.
                    <div className="mt-2">
                      <Snippet code={npm} label="Copy dependency command" />
                    </div>
                  </li>
                )}
                <li>
                  Copy {item.files.length === 1 ? "the file" : "the files"} from the Source section below into your
                  project, keeping the same paths.
                </li>
                <li>
                  Update the <code className="font-mono text-[13px]">@/</code> import paths if your project uses a
                  different alias.
                </li>
              </ol>
            </Section>
          </Band>
          <Band edge="bottom">
            <Section title="Usage">
              <Snippet code={info.usage} label="Copy usage example" />
              {info.notes && (
                <ul className="list-disc space-y-1.5 pl-5 text-sm leading-6 text-muted marker:text-label">
                  {info.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </Section>
          </Band>
          {info.props && (
            <Band edge="bottom">
              <Section title="Props">
                <div data-lenis-prevent className="overflow-x-auto border border-dashed border-line">
                  <table className="w-full min-w-[34rem] border-collapse">
                    <thead className="border-b border-dashed border-line bg-chip/40">
                      <tr>
                        <th className={th}>Prop</th>
                        <th className={th}>Type</th>
                        <th className={th}>Default</th>
                        <th className={th}>Description</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-dashed divide-line">
                      {info.props.map((p) => (
                        <tr key={p.name}>
                          <td className={`${td} font-mono text-[13px] font-medium`}>{p.name}</td>
                          <td className={`${td} font-mono text-[12px] text-muted`}>{p.type}</td>
                          <td className={`${td} font-mono text-[12px] text-muted`}>{p.default ?? "–"}</td>
                          <td className={`${td} text-muted`}>{p.description}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Section>
            </Band>
          )}
        </>
      )}
      <Band edge="none">
        <Section title="Source" hint={item.files.length > 1 ? `${item.files.length} files` : undefined}>
          {item.files.map((file) => (
            <CodeBlock key={file} file={file} />
          ))}
        </Section>
      </Band>
    </main>
  );
}
