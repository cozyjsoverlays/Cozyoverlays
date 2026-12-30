import { RichText } from "@/components/blog/RichText";
import type { BlogBlock } from "@/lib/types";

/** The anchor of a heading: "What size?" -> "what-size". */
export const headingId = (heading: string) =>
  heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const TEXT = "text-[17px] leading-relaxed text-body";

function Paragraphs({ items }: { items: string[] }) {
  return items.map((p) => (
    <p key={p} className={TEXT}>
      <RichText text={p} />
    </p>
  ));
}

export function ArticleBlock({ block }: { block: BlogBlock }) {
  const { heading, paragraphs, steps, list, table, after } = block;
  return (
    <section>
      {heading && (
        <h2
          id={headingId(heading)}
          className="mb-3 scroll-mt-28 text-xl font-bold text-heading md:text-2xl"
        >
          {heading}
        </h2>
      )}
      <div className="flex flex-col gap-4">
        <Paragraphs items={paragraphs} />
        {steps && (
          <ol className={`list-decimal space-y-2.5 pl-6 marker:font-bold marker:text-lavender ${TEXT}`}>
            {steps.map((s) => (
              <li key={s} className="pl-1.5">
                <RichText text={s} />
              </li>
            ))}
          </ol>
        )}
        {list && (
          <ul className={`list-disc space-y-2.5 pl-6 marker:text-lavender ${TEXT}`}>
            {list.map((s) => (
              <li key={s} className="pl-1.5">
                <RichText text={s} />
              </li>
            ))}
          </ul>
        )}
        {table && (
          <div
            className="overflow-x-auto rounded-2xl border border-subtle bg-surface"
            role="region"
            aria-label={heading ?? "Table"}
            tabIndex={0}
          >
            <table className="w-full min-w-[30rem] border-collapse text-left text-[15px]">
              <thead>
                <tr className="border-b border-subtle bg-lavender/10">
                  {table.columns.map((c) => (
                    <th key={c} scope="col" className="px-4 py-3 font-bold text-heading">
                      {c}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row[0]} className="border-b border-subtle align-top last:border-0">
                    {row.map((cell, i) =>
                      i === 0 ? (
                        <th key={i} scope="row" className="px-4 py-3 font-semibold text-heading">
                          <RichText text={cell} />
                        </th>
                      ) : (
                        <td key={i} className="px-4 py-3 text-body">
                          <RichText text={cell} />
                        </td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {after && <Paragraphs items={after} />}
      </div>
    </section>
  );
}
