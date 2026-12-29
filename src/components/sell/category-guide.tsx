import { BadgeDollarSign, Check, Lightbulb, Plus, Search, Send, ShieldCheck, Wallet, X } from "lucide-react";
import type { ReactNode } from "react";
import { Cta } from "@/components/brand/cta";
import { Eyebrow } from "@/components/brand/eyebrow";
import type { Category } from "@/content/categories";

const stepStyles = [
  { icon: Search, card: "bg-mint", dot: "bg-brand" },
  { icon: BadgeDollarSign, card: "bg-butter", dot: "bg-yellow" },
  { icon: Send, card: "bg-lilac", dot: "bg-[#B9A8FF]" },
  { icon: Wallet, card: "bg-sky", dot: "bg-[#7CC0F5]" },
];

/** SEO guide under a category page's event list: intro, steps, comparison, timing tip, FAQs. */
export function CategoryGuide({ cat, children }: { cat: Omit<Category, "apiKey">; children?: ReactNode }) {
  const { guide, steps, compare, timing, faqs } = cat;

  return (
    <div className="flex flex-col gap-20 sm:gap-24">
      <section className="grid gap-6 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
        <div className="flex flex-col gap-4">
          <Eyebrow>Selling guide</Eyebrow>
          <h2 className="text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl">{guide.heading}</h2>
        </div>
        <div className="flex flex-col gap-4 lg:pt-12">
          <p className="text-xl leading-relaxed font-semibold text-ink">{guide.lead}</p>
          <p className="text-[1.0625rem] leading-relaxed text-muted-foreground">{guide.body}</p>
        </div>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="butter">How it works</Eyebrow>
          <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl">{steps.heading}</h2>
        </div>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.items.map((s, i) => {
            const { icon: Icon, card, dot } = stepStyles[i % stepStyles.length];
            return (
              <li key={s.title} className={`flex flex-col gap-4 rounded-[1.75rem] p-6 ${card}`}>
                <div className="flex items-center justify-between">
                  <span className={`grid size-11 place-items-center rounded-full text-ink ${dot}`}>
                    <Icon className="size-5" strokeWidth={2.4} aria-hidden="true" />
                  </span>
                  <span className="font-heading text-4xl font-extrabold text-ink/15">0{i + 1}</span>
                </div>
                <h3 className="text-xl font-extrabold">{s.title}</h3>
                <p className="leading-relaxed text-ink-2">{s.text}</p>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="peach">The difference</Eyebrow>
          <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl">{compare.heading}</h2>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="flex flex-col gap-5 rounded-[1.75rem] border border-line bg-white p-7">
            <h3 className="text-xl font-extrabold text-muted-foreground">Listing on a resale site</h3>
            <ul className="flex flex-col gap-3.5">
              {compare.resale.map((item) => (
                <li key={item} className="flex items-start gap-3 text-muted-foreground">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-peach text-[#9A3412]">
                    <X className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col gap-5 rounded-[1.75rem] bg-brand p-7">
            <h3 className="text-xl font-extrabold">Selling to TicketCricket</h3>
            <ul className="flex flex-col gap-3.5">
              {compare.us.map((item) => (
                <li key={item} className="flex items-start gap-3 font-semibold">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-ink text-brand">
                    <Check className="size-3.5" strokeWidth={3} aria-hidden="true" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <Callout icon={ShieldCheck} tone="bg-mint" iconTone="bg-brand" title={compare.note.title} text={compare.note.text} />
      </section>

      <section className="grid gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="sky">Timing</Eyebrow>
          <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl">{timing.heading}</h2>
          {timing.paragraphs.map((p) => (
            <p key={p} className="text-[1.0625rem] leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </div>
        <div className="flex flex-col justify-center">
          <Callout icon={Lightbulb} tone="bg-butter" iconTone="bg-yellow" title={timing.tip.title} text={timing.tip.text} large />
        </div>
      </section>

      {children}

      <section className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <Eyebrow tone="lilac">FAQ</Eyebrow>
          <h2 className="text-3xl leading-[1.05] font-extrabold sm:text-4xl">{cat.label} ticket questions</h2>
        </div>
        <div className="grid items-start gap-3 lg:grid-cols-2">
          {faqs.map((f) => (
            <details key={f.question} className="group rounded-2xl border border-line bg-white transition-colors open:border-ink">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-4 p-5 font-heading text-[1.0625rem] font-bold [&::-webkit-details-marker]:hidden">
                {f.question}
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-cream transition-transform group-open:rotate-45 group-open:bg-brand">
                  <Plus className="size-4" strokeWidth={2.6} aria-hidden="true" />
                </span>
              </summary>
              <p className="-mt-1 px-5 pb-5 leading-relaxed text-muted-foreground">{f.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="flex flex-col items-start gap-6 rounded-[2rem] bg-ink p-8 text-white sm:flex-row sm:items-center sm:justify-between sm:p-10">
        <div className="flex flex-col gap-2">
          <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl">
            Ready to sell your {cat.noun} tickets?
          </h2>
          <p className="text-on-dark-muted">Get an instant cash offer in minutes.</p>
        </div>
        <Cta href="#upcoming" variant="light" size="lg" withArrow>
          Pick your {cat.eventNoun === "games" ? "game" : "event"}
        </Cta>
      </section>
    </div>
  );
}

function Callout({
  icon: Icon,
  tone,
  iconTone,
  title,
  text,
  large = false,
}: {
  icon: typeof Lightbulb;
  tone: string;
  iconTone: string;
  title: string;
  text: string;
  large?: boolean;
}) {
  return (
    <div className={`flex items-start gap-4 rounded-[1.75rem] p-6 sm:p-7 ${tone}`}>
      <span className={`grid size-11 shrink-0 place-items-center rounded-full text-ink ${iconTone}`}>
        <Icon className="size-5" strokeWidth={2.4} aria-hidden="true" />
      </span>
      <div className="flex flex-col gap-1.5">
        <p className="font-heading text-lg font-extrabold">{title}</p>
        <p className={large ? "text-[1.0625rem] leading-relaxed text-ink-2" : "leading-relaxed text-ink-2"}>{text}</p>
      </div>
    </div>
  );
}
