import { PageHero } from "./PageHero";

export type LegalSection = { heading: string; body: React.ReactNode };

/** Plain, readable layout for the privacy policy and terms. */
export function LegalPage({
  label,
  title,
  intro,
  updated,
  sections,
}: {
  label: string;
  title: string;
  intro: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <main>
      <PageHero
        label={label}
        title={title}
        intro={intro}
        image="/images/interior-hallway.webp"
      />
      <article className="mx-auto max-w-[760px] px-4 pb-[10vw] pt-[6vw] sm:px-6">
        <p className="t-micro text-ink/50">Last updated {updated}</p>
        <ol className="mt-10 flex flex-col gap-12">
          {sections.map((s, i) => (
            <li
              key={s.heading}
              className="grid gap-4 border-t border-line pt-8"
            >
              <h2 className="flex items-baseline gap-4 text-[22px] font-medium tracking-[-0.01em] text-ink">
                <span className="font-serif text-[18px] italic text-gold">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {s.heading}
              </h2>
              <div className="legal-body grid gap-4 text-[15px] leading-[1.75] text-ink/75">
                {s.body}
              </div>
            </li>
          ))}
        </ol>
      </article>
    </main>
  );
}
