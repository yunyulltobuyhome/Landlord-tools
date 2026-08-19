import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Free Security Deposit & Landlord Tools",
  description:
    "Free security deposit calculators and document generators for landlords and renters — deposit refunds, itemized deduction letters, condition checklists, and the rent paperwork around them. No signup.",
  alternates: { canonical: "/tools" },
};

type Tool = { href: string; name: string; description: string };
type Group = {
  id: string;
  heading: string;
  intro: string;
  tools: Tool[];
  primary?: boolean;
};

const groups: Group[] = [
  {
    id: "move-out",
    heading: "When a tenant moves out",
    intro:
      "The deposit has a deadline attached to it in every state, and most disputes are lost on paperwork rather than facts. These are the tools for that window.",
    primary: true,
    tools: [
      {
        href: "/move-out-packet",
        name: "Move-Out Packet",
        description:
          "All of the below in one flow, exported as a single PDF: the refund calculation, the itemized statement, and a photo condition report.",
      },
      {
        href: "/calculator",
        name: "Security Deposit Calculator",
        description:
          "What you owe back, your state's legal deadline, and the date it falls on.",
      },
      {
        href: "/deduction-letter",
        name: "Itemized Deduction Letter",
        description:
          "The written statement nearly every state requires before you can keep any of the deposit.",
      },
      {
        href: "/security-deposit-interest-calculator",
        name: "Deposit Interest Calculator",
        description:
          "Interest owed in the states that require it, with an editable rate so it never goes stale.",
      },
      {
        href: "/move-in-checklist",
        name: "Condition Checklist with Photos",
        description:
          "Room-by-room record at move-in and move-out, with photos embedded in the PDF. The evidence deductions rest on.",
      },
    ],
  },
  {
    id: "renters",
    heading: "If you're the renter",
    intro:
      "The same rules read from the other side — what a landlord may keep, and what to do when they keep more than that.",
    tools: [
      {
        href: "/security-deposit-demand-letter",
        name: "Deposit Demand Letter",
        description:
          "Generates a demand letter citing your state's return deadline and the penalty for wrongful withholding.",
      },
      {
        href: "/can-a-landlord-charge-for",
        name: "Wear and Tear vs. Damage",
        description:
          "Whether a specific charge — carpet, paint, cleaning, nail holes — is fair or is the landlord's cost.",
      },
    ],
  },
  {
    id: "rent",
    heading: "Rent, payments and records",
    intro:
      "The recurring paperwork between move-in and move-out.",
    tools: [
      {
        href: "/rent-increase-calculator",
        name: "Rent Increase Calculator",
        description:
          "New rent after an increase, your state's cap, and how much notice is required.",
      },
      {
        href: "/prorated-rent-calculator",
        name: "Prorated Rent Calculator",
        description: "Exact rent for a partial first or last month.",
      },
      {
        href: "/late-fee-calculator",
        name: "Late Rent Fee Calculator",
        description: "Flat, percentage, or per-day fee after the grace period.",
      },
      {
        href: "/rent-receipt-generator",
        name: "Rent Receipt Generator",
        description: "A dated PDF receipt for any rent payment.",
      },
      {
        href: "/rent-ledger",
        name: "Rent Ledger",
        description:
          "A running payment history for the tenancy, exportable as a PDF.",
      },
      {
        href: "/rental-expense-tracker",
        name: "Rental Expense Tracker",
        description:
          "Expenses grouped by IRS Schedule E line, exportable for your accountant.",
      },
    ],
  },
];

export default function ToolsPage() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-12">
      <p className="font-sans text-xs font-bold uppercase tracking-widest text-moss">
        All tools
      </p>
      <h1 className="mt-2 font-serif text-4xl font-bold sm:text-5xl">
        Security deposit &amp; landlord tools
      </h1>
      <p className="mt-3 max-w-2xl font-sans text-ink/70">
        Everything here is free, runs in your browser, and needs no account.
        Grouped by the situation you&apos;re actually in rather than by tool
        type.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {groups.map((g) => (
          <a
            key={g.id}
            href={`#${g.id}`}
            className="rounded-lg border border-line bg-white px-3 py-1.5 font-sans text-sm transition-colors hover:border-moss hover:text-moss"
          >
            {g.heading}
          </a>
        ))}
      </div>

      {groups.map((g) => (
        <section key={g.id} id={g.id} className="mt-12 scroll-mt-24">
          <h2 className="font-serif text-2xl font-bold">{g.heading}</h2>
          <p className="mt-2 max-w-2xl font-sans text-sm text-ink/65">
            {g.intro}
          </p>
          <div
            className={`mt-5 grid gap-4 ${
              g.primary ? "sm:grid-cols-2" : "sm:grid-cols-2"
            }`}
          >
            {g.tools.map((t) => (
              <Link
                key={t.href}
                href={t.href}
                className="card-flat rounded-2xl bg-white p-6 transition-colors hover:border-moss"
              >
                <h3 className="font-serif text-lg font-bold">{t.name}</h3>
                <p className="mt-2 font-sans text-sm text-ink/60">
                  {t.description}
                </p>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <section className="mt-14 rounded-2xl border border-line bg-sand/60 p-7">
        <h2 className="font-serif text-xl font-bold">Reading, not calculating</h2>
        <p className="mt-2 font-sans text-sm text-ink/70">
          The{" "}
          <Link href="/guides" className="underline hover:text-moss">
            in-depth guides
          </Link>{" "}
          cover the deposit process end to end, including seven move-out
          scenarios worked through with the actual arithmetic. The{" "}
          <Link href="/state" className="underline hover:text-moss">
            state-by-state reference
          </Link>{" "}
          has deposit caps, deadlines, interest requirements and penalties for
          all 50 states plus D.C.
        </p>
      </section>
    </div>
  );
}
