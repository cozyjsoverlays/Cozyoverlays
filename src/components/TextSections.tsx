import { RichText } from "@/components/blog/RichText";
import type { TextPage } from "@/data/text-pages";

export function TextSections({ sections }: Pick<TextPage, "sections">) {
  return sections.map((s) => (
    <section key={s.heading}>
      <h2 className="text-xl font-extrabold text-heading md:text-2xl">{s.heading}</h2>
      {s.body.map((p) => (
        <p key={p} className="mt-3 text-[17px] leading-relaxed text-body">
          <RichText text={p} />
        </p>
      ))}
    </section>
  ));
}
