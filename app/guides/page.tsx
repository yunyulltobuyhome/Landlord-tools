import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guides",
  description:
    "In-depth guides to security deposits, move-out, and rental paperwork — written for independent landlords and the people who rent from them.",
  alternates: { canonical: "/guides" },
};

const guides = [
  {
    href: "/guides/landlord-security-deposit-guide",
    audience: "For landlords",
    title: "A landlord's complete guide to security deposits",
    blurb:
      "Collecting, holding, deducting and returning — the deadlines and paperwork that decide most disputes, and the five mistakes that cost landlords the most money.",
  },
  {
    href: "/guides/security-deposit-scenarios",
    audience: "Worked examples",
    title: "Seven deposit scenarios, worked through",
    blurb:
      "Seven move-outs with the actual arithmetic attached — what was charged, what the statute allowed, and what the gap cost. The deadline, proration and itemization traps, with numbers.",
  },
  {
    href: "/guides/get-your-security-deposit-back",
    audience: "For renters",
    title: "How to get your security deposit back",
    blurb:
      "What to do in the weeks before you move out, how to read an itemized statement critically, and what to do when a landlord keeps money they shouldn't.",
  },
];

export default function GuidesIndex() {
  return (
    <div className="mx-auto max-w-3xl px-5 py-12">
      <p className="font-sans text-xs font-bold uppercase tracking-widest text-moss">
        Guides
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
        In-depth guides
      </h1>
      <p className="mt-3 font-sans text-ink/70">
        Longer reads on the parts of renting that cost people money when they
        get them wrong. Written to be useful on their own, with our calculators
        linked where they save you the arithmetic.
      </p>

      <div className="mt-9 space-y-4">
        {guides.map((g) => (
          <Link
            key={g.href}
            href={g.href}
            className="card-flat block rounded-2xl bg-white p-6 transition-colors hover:border-moss"
          >
            <p className="font-sans text-xs font-bold uppercase tracking-widest text-clay">
              {g.audience}
            </p>
            <h2 className="mt-2 font-serif text-xl font-bold">{g.title}</h2>
            <p className="mt-2 font-sans text-sm text-ink/65">{g.blurb}</p>
          </Link>
        ))}
      </div>

      <div className="mt-12 font-sans text-sm text-ink/70">
        <p>
          Looking for a specific rule instead? The{" "}
          <Link href="/state" className="underline hover:text-moss">
            state-by-state deposit law reference
          </Link>{" "}
          covers caps, deadlines, interest and penalties for all 50 states plus
          D.C., and{" "}
          <Link href="/can-a-landlord-charge-for" className="underline hover:text-moss">
            wear and tear vs. damage
          </Link>{" "}
          answers whether a particular charge is fair.
        </p>
      </div>
    </div>
  );
}
