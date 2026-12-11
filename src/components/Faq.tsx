"use client";

import { useId, useMemo, useState } from "react";
import { brand, phoneHref, faqCategories, faqs, type FaqCategory } from "@/lib/content";
import { Button } from "./Button";
import { FadeUp, MaskText } from "./Reveal";

type Item = (typeof faqs)[number];

function FaqList({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<string | null>(items[0]?.q ?? null);
  const base = useId();

  return (
    <ul className="flex flex-col gap-2">
      {items.map((f, i) => {
        const isOpen = open === f.q;
        const panel = `${base}-${i}`;
        return (
          <li key={f.q}>
            <FadeUp delay={Math.min(i, 6) * 60}>
              <div
                className={`rounded-[20px] border transition-colors duration-500 ${
                  isOpen
                    ? "border-transparent bg-ivory"
                    : "border-line bg-transparent hover:border-ink/25"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : f.q)}
                  aria-expanded={isOpen}
                  aria-controls={panel}
                  className="flex w-full items-center gap-4 px-5 py-5 text-left sm:gap-6 sm:px-7 sm:py-6"
                >
                  <span className="w-8 shrink-0 font-serif text-[20px] italic text-gold sm:w-10 sm:text-[24px]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 text-[clamp(18px,1.6vw,26px)] font-medium leading-snug tracking-[-0.025em] text-ink">
                    {f.q}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`grid size-10 shrink-0 place-items-center rounded-full transition-[background-color,color,rotate] duration-500 ease-[var(--ease-spring)] ${
                      isOpen
                        ? "rotate-45 bg-ink text-white"
                        : "bg-ink/[0.06] text-ink"
                    }`}
                  >
                    <svg
                      viewBox="0 0 16 16"
                      className="size-3.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M8 2v12M2 8h12" />
                    </svg>
                  </span>
                </button>
                <div
                  id={panel}
                  role="region"
                  className={`grid transition-[grid-template-rows] duration-700 ease-[var(--ease-out)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[640px] pb-6 pl-[68px] pr-5 text-[15px] leading-relaxed text-ink/70 sm:pb-7 sm:pl-[92px] sm:pr-7">
                      {f.a}
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </li>
        );
      })}
    </ul>
  );
}

/** Home page: the most asked questions, with a link to the full page. */
export function FaqPreview() {
  const items = faqs.filter((f) => f.home);
  return (
    <section
      className="bg-white px-4 py-[10vw] sm:px-6"
      aria-labelledby="faq-title"
    >
      <div className="grid gap-10 md:grid-cols-[34%_1fr]">
        <div className="md:sticky md:top-28 md:self-start">
          <p className="t-label flex items-center gap-4 text-ink/70">
            <span className="h-px w-10 bg-gold" />
            FAQs
          </p>
          <MaskText
            id="faq-title"
            text={"Questions,\n*answered.*"}
            className="t-h2 mt-6 text-accent"
          />
          <FadeUp
            className="mt-6 max-w-[320px] text-[15px] leading-relaxed text-ink/70"
            delay={150}
          >
            Quick answers to what clients ask us most about buying, payment and
            title.
          </FadeUp>
          <FadeUp delay={250} className="mt-8">
            <Button href="/faqs" variant="outline">
              All questions
            </Button>
          </FadeUp>
        </div>
        <FaqList items={items} />
      </div>
    </section>
  );
}

/** FAQs page: every question, filterable by topic and searchable. */
export function FaqBrowser() {
  const [category, setCategory] = useState<FaqCategory | "All">("All");
  const [query, setQuery] = useState("");

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return faqs.filter(
      (f) =>
        (category === "All" || f.category === category) &&
        (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const chip = (active: boolean) =>
    `h-10 rounded-full px-4 text-[13px] transition-colors duration-300 ${
      active ? "bg-ink text-white" : "bg-ink/[0.05] text-ink hover:bg-ink/10"
    }`;

  return (
    <section className="bg-white px-4 py-[8vw] sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[1fr_360px] lg:gap-16">
        <div>
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter by topic"
            >
              {(["All", ...faqCategories] as const).map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={chip(category === c)}
                >
                  {c}
                </button>
              ))}
            </div>
            <label className="relative md:w-[260px]">
              <span className="sr-only">Search questions</span>
              <svg
                viewBox="0 0 16 16"
                className="pointer-events-none absolute left-4 top-1/2 size-3.5 -translate-y-1/2 text-ink/50"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                aria-hidden="true"
              >
                <circle cx="7" cy="7" r="5" />
                <path d="m11 11 3.5 3.5" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search questions"
                className="h-10 w-full rounded-full border border-line bg-transparent pl-10 pr-4 text-[14px] outline-none transition-colors focus:border-ink"
              />
            </label>
          </div>

          <div className="mt-8">
            {items.length ? (
              <FaqList key={`${category}-${query}`} items={items} />
            ) : (
              <p className="rounded-[20px] border border-line px-7 py-10 text-[15px] text-ink/70">
                No questions match that search. Try another word, or ask us
                directly.
              </p>
            )}
          </div>
        </div>

        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="rounded-[24px] bg-night p-7 text-white">
            <p className="t-micro text-gold">Still have questions?</p>
            <p className="t-lead mt-5">
              Speak to an adviser <em className="t-accent">directly.</em>
            </p>
            <div className="mt-8 flex flex-col items-start gap-3">
              <Button href="/contact" variant="light">
                Ask a question
              </Button>
              {phoneHref && brand.phone ? (
                <Button href={phoneHref} variant="glass" size="sm" plain>
                  {brand.phone}
                </Button>
              ) : (
                <Button href={`mailto:${brand.email}`} variant="glass" size="sm" plain>
                  {brand.email}
                </Button>
              )}
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
