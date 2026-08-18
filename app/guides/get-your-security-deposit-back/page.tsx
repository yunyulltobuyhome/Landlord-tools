import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How to Get Your Security Deposit Back",
  description:
    "A renter's guide to getting the full deposit back — what to do before you move out, how to read an itemized statement, and what to do when a landlord keeps money they shouldn't.",
  alternates: { canonical: "/guides/get-your-security-deposit-back" },
};

export default function TenantDepositGuide() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <nav className="font-sans text-xs text-ink/50">
        <Link href="/guides" className="hover:text-moss">
          Guides
        </Link>{" "}
        / Getting your deposit back
      </nav>
      <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">
        How to get your security deposit back
      </h1>
      <p className="mt-4 font-sans text-lg text-ink/70">
        Most of the work happens before you hand back the keys. By the time a
        landlord has your deposit and a deadline, your leverage comes almost
        entirely from what you documented weeks earlier.
      </p>

      <div className="mt-10 space-y-5 font-sans text-[15px] leading-relaxed text-ink/85">
        <p>
          Your deposit is your money. A landlord holds it and may keep part of
          it only for specific reasons — unpaid rent, or damage beyond normal
          wear and tear — and only by telling you in writing, within a deadline
          your state sets. Understanding those two constraints is most of what
          you need.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          Six weeks out: build the record
        </h2>
        <p>
          If you took photos when you moved in, find them now. If you signed a
          move-in condition report, find that too. These are the documents that
          decide arguments later, because they establish what the place looked
          like before you lived in it.
        </p>
        <p>
          If you have neither, you are not out of options — but you should be
          more thorough on the way out. Photograph every room, including the
          parts that are fine. Make sure the images carry a date. A clean,
          well-lit photo set taken the day you leave is worth considerably more
          than a memory of how things were.
        </p>
        <p>
          Read your lease for anything that specifies move-out condition:
          professional carpet cleaning clauses, requirements to return keys a
          particular way, notice periods. Requirements you did not know about
          are still requirements.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          Moving week: what actually affects the deposit
        </h2>
        <p>
          Focus your effort where deductions actually come from. In rough order
          of how often they cause problems:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong>Leaving belongings or trash behind.</strong> Hauling and
            disposal is one of the most defensible charges a landlord can make.
            Take everything.
          </li>
          <li>
            <strong>Cleaning.</strong> You owe the unit back in the condition
            you got it, minus normal wear. That usually means a genuine clean —
            appliances, bathrooms, floors — not a professional turnover service
            unless the lease lawfully requires it.
          </li>
          <li>
            <strong>Holes and marks.</strong> Small nail holes from hanging
            pictures are ordinarily wear and tear. Large anchor holes from
            shelving or a TV mount usually are not — patch those properly.
          </li>
          <li>
            <strong>Keys and remotes.</strong> Return every key, fob, and garage
            remote. Unreturned keys can justify a re-keying charge.
          </li>
        </ul>
        <p>
          Give your landlord a forwarding address in writing, and keep proof
          that you did. In some states a landlord&apos;s obligations shift if
          they have no address to send the deposit to, and it is an easy thing
          to lose an argument over.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          The walkthrough
        </h2>
        <p>
          Some states give tenants the right to a pre-move-out inspection with
          the landlord and a written list of what they intend to charge for —
          specifically so you have a chance to fix things yourself first. If
          your state offers that, ask for it in writing. It is one of the few
          tenant protections that converts a surprise deduction into a
          to-do list.
        </p>
        <p>
          Whether or not there is a formal inspection, try to walk the unit with
          the landlord at handover and take your own photos on the same day.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          After you leave: the deadline
        </h2>
        <p>
          Your state sets a window — commonly somewhere between 14 and 60 days
          from the end of the tenancy — in which the landlord must return the
          deposit or send a written itemized statement explaining what was kept.
          Note the date your tenancy ended and count forward. That single date
          is the centre of everything that follows.
        </p>
        <p>
          The deadline matters more than most tenants realise. In many states, a
          landlord who misses it loses the right to keep any of the deposit
          regardless of the condition you left the place in.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          Reading an itemized statement critically
        </h2>
        <p>
          When a statement arrives, check it against four questions:
        </p>
        <ol className="ml-5 list-decimal space-y-2">
          <li>
            <strong>Is it actually itemized?</strong> Each charge should be
            identified separately with an amount. A single lump sum for
            &quot;repairs and cleaning&quot; usually does not meet the standard.
          </li>
          <li>
            <strong>Is this wear and tear?</strong> Faded paint, worn carpet in
            walkways, minor scuffs, small nail holes and general dinginess after
            a long tenancy are normally the landlord&apos;s cost, not yours.
          </li>
          <li>
            <strong>Is the amount prorated for age?</strong> If a landlord
            replaced an eight-year-old carpet, you should not be paying for a
            new one. Only the remaining useful life is fairly chargeable.
          </li>
          <li>
            <strong>Is it supported?</strong> Ask for invoices or receipts for
            anything substantial. &quot;Cleaning — $400&quot; with no supporting
            document is weak.
          </li>
        </ol>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          If the money does not come back
        </h2>
        <p>
          Start with a written demand letter rather than a phone call. It
          creates a dated record, it signals that you know the rules, and in
          practice it resolves a large share of disputes before anyone files
          anything. A good demand letter states the deposit amount, the date you
          moved out, the deadline under your state&apos;s statute, what you are
          owed, and a reasonable period — commonly 10 to 14 days — to pay.
        </p>
        <p>
          Send it in a way that proves delivery, and keep a copy.
        </p>
        <p>
          Many states also allow a tenant to recover more than the deposit when
          a landlord withholds in bad faith — often two or three times the
          amount, sometimes with legal costs. Mentioning your state&apos;s
          penalty provision in the letter, accurately, tends to concentrate
          attention.
        </p>
        <p>
          If the letter is ignored, small claims court is designed for exactly
          this: low filing fees, no requirement for a lawyer, and a process
          built for ordinary people. Bring your lease, photos from both ends of
          the tenancy, the itemized statement if you received one, your demand
          letter, and proof of when everything was sent.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          Tools that help
        </h2>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <Link
              href="/security-deposit-demand-letter"
              className="underline hover:text-moss"
            >
              Security deposit demand letter
            </Link>{" "}
            — generates the letter with your state&apos;s deadline and penalty
            cited.
          </li>
          <li>
            <Link href="/move-in-checklist" className="underline hover:text-moss">
              Condition checklist with photos
            </Link>{" "}
            — document the unit at move-out.
          </li>
          <li>
            <Link
              href="/can-a-landlord-charge-for"
              className="underline hover:text-moss"
            >
              Wear and tear vs. damage
            </Link>{" "}
            — whether a specific charge is fair.
          </li>
          <li>
            <Link href="/state" className="underline hover:text-moss">
              Deposit law by state
            </Link>{" "}
            — your deadline and what the penalty is.
          </li>
        </ul>

        <p className="!mt-10 rounded-xl border border-line bg-sand/60 px-4 py-3 text-xs leading-relaxed text-ink/55">
          This guide is general information, not legal advice, and Landlord
          Tools is not a law firm. Rules vary by state and by city and change
          over time. For advice on your own situation, contact a licensed
          attorney, a local tenants&apos; rights organisation, or your small
          claims court.
        </p>
      </div>
    </article>
  );
}
