import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "7 Security Deposit Scenarios, Worked Through With Real Numbers",
  description:
    "Seven realistic move-out situations with the actual arithmetic: what the landlord charged, what the law allowed, and what the difference cost. Includes the deadline, proration, and itemization traps.",
  alternates: { canonical: "/guides/security-deposit-scenarios" },
};

type Row = { label: string; value: string; muted?: boolean; strong?: boolean };

function Ledger({ rows }: { rows: Row[] }) {
  return (
    <dl className="my-5 overflow-hidden rounded-xl border border-line bg-white">
      {rows.map((r, i) => (
        <div
          key={i}
          className={`flex items-baseline justify-between gap-4 px-4 py-2.5 ${
            i > 0 ? "border-t border-line/60" : ""
          } ${r.strong ? "bg-sand/70" : ""}`}
        >
          <dt
            className={`font-sans text-sm ${
              r.strong ? "font-semibold text-ink" : "text-ink/70"
            }`}
          >
            {r.label}
          </dt>
          <dd
            className={`shrink-0 font-sans text-sm tabular-nums ${
              r.strong ? "font-bold text-ink" : r.muted ? "text-ink/50" : "text-ink"
            }`}
          >
            {r.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Verdict({
  tone,
  children,
}: {
  tone: "good" | "bad";
  children: React.ReactNode;
}) {
  return (
    <p
      className={`my-5 rounded-xl border-l-4 px-4 py-3 font-sans text-sm leading-relaxed ${
        tone === "bad"
          ? "border-clay bg-clay/5 text-ink/85"
          : "border-moss bg-moss/5 text-ink/85"
      }`}
    >
      {children}
    </p>
  );
}

export default function ScenariosGuide() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <nav className="font-sans text-xs text-ink/50">
        <Link href="/guides" className="hover:text-moss">
          Guides
        </Link>{" "}
        / Deposit scenarios
      </nav>
      <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">
        Seven deposit scenarios, worked through
      </h1>
      <p className="mt-4 font-sans text-lg text-ink/70">
        General rules are easy to agree with and hard to apply. Below are seven
        move-outs with actual numbers attached — what was charged, what the
        statute allowed, and what the gap cost.
      </p>
      <p className="mt-3 font-sans text-sm text-ink/55">
        These are constructed examples, not real cases. The dollar figures are
        illustrative; the deadlines, penalties, and statute references are drawn
        from each state&apos;s deposit law as summarised on this site.
      </p>

      <div className="mt-10 space-y-5 font-sans text-[15px] leading-relaxed text-ink/85">
        {/* 1 */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          1. The straightforward one — California
        </h2>
        <p>
          A tenant pays $2,400 as a deposit and moves out of a Los Angeles unit
          on <strong>March 8</strong>. The unit is clean; the landlord has one
          legitimate charge, a $180 invoice to repair a cracked bathroom sink
          the tenant dropped something into.
        </p>
        <Ledger
          rows={[
            { label: "Deposit held", value: "$2,400.00" },
            { label: "Sink repair (invoice attached)", value: "−$180.00" },
            { label: "Refund due", value: "$2,220.00", strong: true },
            {
              label: "Deadline — 21 days from March 8",
              value: "March 29",
              muted: true,
            },
          ]}
        />
        <p>
          California gives 21 days under Cal. Civ. Code § 1950.5. The landlord
          mails the $2,220 with a one-line itemization and a copy of the invoice
          on March 20. Nothing further happens.
        </p>
        <Verdict tone="good">
          The whole case rests on two unglamorous things: the charge was tied to
          a document, and the envelope went out before day 21. Neither required
          judgement — only a calendar.
        </Verdict>

        {/* 2 */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          2. The carpet, billed at full price — Texas
        </h2>
        <p>
          A tenant&apos;s dog ruins the carpet in a Dallas rental. Replacement
          quotes come in at $1,400. The carpet was installed{" "}
          <strong>five years ago</strong> and the landlord treats
          rental-grade carpet as having a seven-year life. The deposit is
          $1,500.
        </p>
        <p>The landlord bills the full $1,400. The correct figure:</p>
        <Ledger
          rows={[
            { label: "Replacement cost", value: "$1,400.00" },
            { label: "Useful life assumed", value: "7 years", muted: true },
            { label: "Age at move-out", value: "5 years", muted: true },
            { label: "Remaining life — 2 of 7 years", value: "28.6%", muted: true },
            { label: "Defensible charge", value: "$400.00", strong: true },
            { label: "Overcharged by", value: "$1,000.00" },
          ]}
        />
        <Verdict tone="bad">
          Texas allows $100 plus three times the wrongfully withheld portion,
          plus attorney&apos;s fees, for bad-faith retention (Tex. Prop. Code
          § 92.109). On a $1,000 overcharge that is a potential $3,100 plus fees
          — to recover $1,000 the landlord was never entitled to. The damage was
          real. The arithmetic is what lost it.
        </Verdict>

        {/* 3 */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          3. Every deduction justified, sent on day 34 — Massachusetts
        </h2>
        <p>
          A Boston tenant moves out <strong>June 1</strong> leaving genuine
          damage: a burned countertop, a broken interior door, and unpaid
          utilities the lease assigned to them. Total, with invoices, $1,150
          against a $1,800 deposit. The landlord gathers quotes, waits for the
          final utility bill, and mails the statement on <strong>July 5</strong>.
        </p>
        <Ledger
          rows={[
            { label: "Deposit held", value: "$1,800.00" },
            { label: "Documented deductions", value: "−$1,150.00" },
            { label: "What the landlord expected to return", value: "$650.00" },
            { label: "Deadline — 30 days from June 1", value: "July 1", muted: true },
            { label: "Statement actually sent", value: "July 5", muted: true },
          ]}
        />
        <Verdict tone="bad">
          Massachusetts runs 30 days (Mass. Gen. Laws ch. 186, § 15B), and its
          penalty regime is among the harshest in the country — noncompliance
          can trigger treble damages plus attorney&apos;s fees. Four days turned
          $1,150 of well-evidenced deductions into an exposure several times the
          deposit. Waiting for a perfect statement is worse than sending a
          complete one on time.
        </Verdict>

        {/* 4 */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          4. &quot;Repairs and cleaning — $850&quot; — Florida
        </h2>
        <p>
          A Florida landlord withholds $850 from a $1,600 deposit and sends a
          note reading, in full: <em>&quot;Deductions for repairs and cleaning
          — $850.&quot;</em> The work genuinely happened.
        </p>
        <Verdict tone="bad">
          Florida&apos;s rules are procedural, and failing to follow the notice
          procedure forfeits the right to keep any part of the deposit (Fla.
          Stat. § 83.49). A lump sum is not an itemization. The same $850,
          broken into four lines with amounts and a sentence each, would have
          been the identical claim — and would have stood.
        </Verdict>
        <p>
          The rewrite costs ten minutes: <em>Oven and range degreasing $180;
          carpet stain treatment, two bedrooms $240; patch and paint, hallway
          wall $310; replace two interior door handles $120.</em>
        </p>

        {/* 5 */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          5. The interest nobody tracked — Massachusetts
        </h2>
        <p>
          A tenant holds a Cambridge apartment for <strong>four years</strong>{" "}
          on a $2,100 deposit. At move-out the unit is spotless and the landlord
          returns the full $2,100, pleased to have a clean file. Massachusetts
          requires annual interest at 5% (or the rate the account actually
          earned).
        </p>
        <Ledger
          rows={[
            { label: "Deposit held", value: "$2,100.00" },
            { label: "Simple interest, 5% × 4 years", value: "$420.00" },
            { label: "Amount that should have been returned", value: "$2,520.00", strong: true },
            { label: "Shortfall", value: "$420.00" },
          ]}
        />
        <Verdict tone="bad">
          Returning the deposit in full still left the landlord out of
          compliance, and in Massachusetts the interest and receipt rules carry
          their own treble-damages exposure independent of whether the
          deductions were fair. This is the failure mode that catches
          conscientious landlords: there was no dispute, no damage, and no bad
          intent — just a rule nobody had a reminder for.
        </Verdict>
        <p>
          Interest states mostly tie the rate to an index that is republished
          annually, so a figure looked up once and saved in a spreadsheet drifts
          out of date quietly. The{" "}
          <Link
            href="/security-deposit-interest-calculator"
            className="underline hover:text-moss"
          >
            interest calculator
          </Link>{" "}
          asks for the current rate for exactly that reason.
        </p>

        {/* 6 */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          6. Fourteen days, and the tenant left no address — New York
        </h2>
        <p>
          A Brooklyn tenant moves out <strong>September 30</strong> owing
          nothing, but leaves no forwarding address. New York allows 14 days
          (N.Y. Gen. Oblig. Law § 7-108) — the shortest window in the country
          alongside Hawaii — and treats willful violations of the itemization
          and timing rules as forfeiting the right to withhold.
        </p>
        <Ledger
          rows={[
            { label: "Deposit held", value: "$3,200.00" },
            { label: "Deductions", value: "$0.00" },
            { label: "Deadline — 14 days from September 30", value: "October 14", strong: true },
          ]}
        />
        <Verdict tone="good">
          The landlord mails the full $3,200 to the last known address on
          October 6, certified, and keeps the receipt. A missing forwarding
          address is not a reason to hold the money; it is a reason to document
          the attempt. Fourteen days is short enough that there is no room to
          wait and see whether an address turns up.
        </Verdict>

        {/* 7 */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          7. The tenant disputes it — and is partly right
        </h2>
        <p>
          A landlord deducts $760 from a $2,000 deposit: $500 to repaint the
          entire apartment after a three-year tenancy, and $260 to replace a
          screen door the tenant put a foot through. The tenant writes back
          contesting both.
        </p>
        <Ledger
          rows={[
            { label: "Repaint entire unit after 3 years", value: "$500.00" },
            { label: "→ likely wear and tear", value: "not chargeable", muted: true },
            { label: "Screen door, tenant-caused", value: "$260.00" },
            { label: "→ documented damage", value: "chargeable", muted: true },
            { label: "Defensible deduction", value: "$260.00", strong: true },
          ]}
        />
        <Verdict tone="good">
          Paint has a useful life and three years of ordinary living consumes
          much of it; a full repaint is usually the landlord&apos;s cost. The
          door is not. Conceding the $500 and holding the $260 — in writing,
          with the photo and the invoice — ends this. Defending both risks the
          whole deduction and the penalty attached to it.
        </Verdict>
        <p>
          Being partly wrong is the normal case. The landlords who lose badly
          are usually the ones who defend every line because conceding one feels
          like conceding all of them.
        </p>

        {/* Patterns */}
        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          What the seven have in common
        </h2>
        <p>
          Only one of these scenarios turns on whether the damage was real. In
          the other six the damage was real and the landlord still lost, or
          nearly did, on something procedural:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong>Dates beat evidence.</strong> Scenarios 3 and 6 were decided
            by a calendar, not a photograph.
          </li>
          <li>
            <strong>Age discounts every charge.</strong> Scenarios 2 and 7 both
            hinge on the fact that things wear out on a schedule, and tenants
            only owe for the part they took.
          </li>
          <li>
            <strong>Format is substance.</strong> In scenario 4 the claim was
            sound and the presentation destroyed it.
          </li>
          <li>
            <strong>Compliance is not the same as fairness.</strong> Scenario 5
            had no dispute at all and still went wrong.
          </li>
        </ul>
        <p>
          If you want the deadline and refund for your own numbers rather than
          these, the{" "}
          <Link href="/calculator" className="underline hover:text-moss">
            deposit calculator
          </Link>{" "}
          applies your state&apos;s rule to your dates, and the{" "}
          <Link href="/deduction-letter" className="underline hover:text-moss">
            deduction letter generator
          </Link>{" "}
          produces the itemization scenario 4 was missing.
        </p>

        <p className="!mt-10 rounded-xl border border-line bg-sand/60 px-4 py-3 text-xs leading-relaxed text-ink/55">
          These scenarios are illustrative constructions, not real cases or
          legal predictions, and the amounts are chosen to make the arithmetic
          clear. This is general information, not legal advice, and Landlord
          Tools is not a law firm. Deposit rules vary by state and by city and
          change over time — confirm the current rule for your location, or
          consult a licensed attorney, before relying on anything here.
        </p>
      </div>
    </article>
  );
}
