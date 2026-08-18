import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "A Landlord's Complete Guide to Security Deposits",
  description:
    "How to collect, hold, deduct from, and return a security deposit without losing the right to keep any of it — the rules that decide most deposit disputes, and the mistakes that cost landlords money.",
  alternates: { canonical: "/guides/landlord-security-deposit-guide" },
};

export default function LandlordDepositGuide() {
  return (
    <article className="mx-auto max-w-3xl px-5 py-12">
      <nav className="font-sans text-xs text-ink/50">
        <Link href="/guides" className="hover:text-moss">
          Guides
        </Link>{" "}
        / Security deposits for landlords
      </nav>
      <h1 className="mt-3 font-serif text-4xl font-bold leading-tight sm:text-5xl">
        A landlord&apos;s complete guide to security deposits
      </h1>
      <p className="mt-4 font-sans text-lg text-ink/70">
        Most deposit disputes are not lost on the facts. They are lost on
        paperwork and deadlines — by landlords who were entirely right about the
        damage and still had to hand the money back.
      </p>

      <div className="mt-10 space-y-5 font-sans text-[15px] leading-relaxed text-ink/85">
        <p>
          A security deposit is not the landlord&apos;s money. In nearly every
          state it is the tenant&apos;s money, held in trust, that a landlord
          may draw against only under specific conditions and only by following
          a specific process. That framing matters, because it explains why the
          penalties for getting it wrong are so lopsided: a landlord who
          withholds $300 improperly can end up owing two or three times the
          entire deposit, plus the tenant&apos;s legal fees.
        </p>
        <p>
          This guide walks through the deposit lifecycle in the order you
          actually encounter it — collecting, holding, deducting, and returning
          — and flags the points where landlords most often lose.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          1. Collecting the deposit
        </h2>
        <p>
          The first constraint is how much you can ask for. Many states cap the
          deposit at one or two months&apos; rent; others set no statutory
          limit at all. Where a cap exists it usually counts everything you
          collect as security, so a &quot;pet deposit&quot; or &quot;cleaning
          deposit&quot; on top of the standard deposit can push you over the
          line even though each piece looked reasonable on its own.
        </p>
        <p>
          Watch the distinction between a <strong>deposit</strong> and a{" "}
          <strong>fee</strong>. A deposit is refundable and belongs to the
          tenant until you properly claim against it. A fee is
          non-refundable and yours on receipt. Calling something a
          non-refundable deposit is a contradiction that some states resolve
          against the landlord — treating the whole amount as a refundable
          deposit regardless of the label in the lease.
        </p>
        <p>
          Several states also require a written receipt at the time of
          collection, and some require you to disclose where the deposit will be
          held. These requirements are easy to satisfy and expensive to skip:
          in Massachusetts, for example, failing to meet the statutory
          receipt and account rules can expose a landlord to treble damages
          independent of whether the deductions were fair.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          2. Holding it correctly
        </h2>
        <p>
          A number of states require deposits to sit in a separate account
          rather than being commingled with your operating funds. A smaller
          group requires that the account bear interest, and that the interest
          be paid to the tenant either annually or at move-out.
        </p>
        <p>
          Interest rules are where otherwise careful landlords drift out of
          compliance, because most interest-bearing states tie the rate to a
          bank or treasury index that is republished every year. A rate you
          looked up once and wrote into a spreadsheet is wrong within twelve
          months. If your state requires interest, make checking the current
          figure part of your annual routine rather than something you
          reconstruct at move-out.
        </p>
        <p>
          Even where no separate account is required, keeping deposits apart
          from operating cash is worth doing. If a dispute ever reaches a
          courtroom, being able to show the deposit sitting untouched is a much
          better position than explaining that it was spent and will be repaid.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          3. Documenting condition — before you need it
        </h2>
        <p>
          Every deduction you will ever make rests on a comparison between two
          moments: how the unit looked when the tenant took it, and how it
          looked when they left. If you cannot evidence the first moment, you
          cannot really evidence the second.
        </p>
        <p>
          A move-in condition report signed by both parties, backed by dated
          photographs, is the single most valuable document in a deposit
          dispute. It costs an hour at the start of a tenancy and it converts
          arguments about memory into arguments about a record. Do the same
          inspection at move-out using the same categories, so the two documents
          line up side by side.
        </p>
        <p>
          Photograph more than you think you need, and photograph the ordinary
          as well as the damaged. A picture of a clean, undamaged wall at
          move-in is what makes a picture of a hole in that wall at move-out
          persuasive.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          4. Deciding what you can actually deduct
        </h2>
        <p>
          The governing line is between <strong>normal wear and tear</strong>,
          which you absorb, and <strong>damage</strong>, which you may charge
          for. Wear and tear is the deterioration that happens when someone
          lives in a home normally: faded paint, carpet flattened along
          walkways, small nail holes, minor scuffs near light switches. Damage
          is harm beyond that — caused by accident, neglect, abuse, or a pet.
        </p>
        <p>
          Two further principles decide most contested deductions:
        </p>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <strong>Useful life.</strong> You charge for the value the tenant
            destroyed, not for a brand-new replacement of something already
            worn. If rental-grade carpet is treated as having a seven-year life
            and a tenant ruins it in year five, roughly two years of value
            remain — and that, not the full replacement invoice, is the
            defensible charge.
          </li>
          <li>
            <strong>Actual, reasonable cost.</strong> Deduct what the work cost
            or reasonably would cost, supported by an invoice or estimate. Flat
            fees applied automatically to every move-out are among the most
            frequently challenged and most frequently struck deductions.
          </li>
        </ul>
        <p>
          Unpaid rent is the cleanest category. It is almost universally
          deductible, needs no condition evidence, and only requires that you
          show what was owed.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          5. Returning it — the deadline that decides everything
        </h2>
        <p>
          Every state sets a deadline, generally running from 14 to 60 days
          after the tenancy ends, by which you must return the deposit or send
          a written itemized statement of what you kept and why. Miss it and
          the consequences are frequently absolute: in many states a landlord
          who blows the deadline forfeits the right to withhold anything at all,
          no matter how legitimate the damage was.
        </p>
        <p>
          The itemization requirement is just as strict as the timing. A lump
          sum labelled &quot;repairs — $850&quot; is not an itemized statement.
          List each item, the amount, and enough description that a stranger
          could tell what was fixed. Attach receipts where you have them.
        </p>
        <p>
          Send it to the tenant&apos;s forwarding address, and send it in a way
          that produces proof of mailing. If the tenant never provided a
          forwarding address, follow whatever your state prescribes rather than
          treating it as an excuse not to send anything — the obligation
          usually survives.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          The five mistakes that cost landlords the most
        </h2>
        <ol className="ml-5 list-decimal space-y-2">
          <li>
            <strong>Missing the return deadline.</strong> The most common and
            most expensive error, and the one with the least defensible excuse.
          </li>
          <li>
            <strong>Deducting without itemizing.</strong> Being right about the
            damage does not help if the statement never explained it.
          </li>
          <li>
            <strong>Charging new-for-old.</strong> Billing a full carpet
            replacement on a carpet that was already most of the way through its
            life.
          </li>
          <li>
            <strong>Automatic fees.</strong> Standard cleaning or painting
            charges applied to every tenant regardless of condition.
          </li>
          <li>
            <strong>No move-in documentation.</strong> Without a baseline,
            almost every disputed deduction becomes your word against theirs.
          </li>
        </ol>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          If the tenant disputes it
        </h2>
        <p>
          Most disputes end with a letter. A tenant who writes to contest a
          deduction is usually looking for an explanation, and a clear reply
          with the itemization and supporting photographs resolves a large share
          of them without anything further.
        </p>
        <p>
          If it does proceed to small claims, the case is decided almost
          entirely on documentation: the lease, the move-in and move-out
          condition reports, photographs, receipts, the itemized statement, and
          proof of when it was sent. A landlord who has those six things
          usually prevails on the deductions that were genuinely justified. A
          landlord who is missing the first few rarely does.
        </p>

        <h2 className="!mt-12 font-serif text-2xl font-bold text-ink">
          Tools for each step
        </h2>
        <ul className="ml-5 list-disc space-y-2">
          <li>
            <Link href="/calculator" className="underline hover:text-moss">
              Security deposit calculator
            </Link>{" "}
            — the refund due and your state&apos;s deadline.
          </li>
          <li>
            <Link href="/move-in-checklist" className="underline hover:text-moss">
              Move-in / move-out condition checklist
            </Link>{" "}
            — the baseline record, with photos.
          </li>
          <li>
            <Link href="/deduction-letter" className="underline hover:text-moss">
              Itemized deduction letter
            </Link>{" "}
            — the written statement your state requires.
          </li>
          <li>
            <Link href="/state" className="underline hover:text-moss">
              Deposit law by state
            </Link>{" "}
            — caps, deadlines, interest, and penalties where you operate.
          </li>
        </ul>

        <p className="!mt-10 rounded-xl border border-line bg-sand/60 px-4 py-3 text-xs leading-relaxed text-ink/55">
          This guide is general information, not legal advice, and Landlord
          Tools is not a law firm. Deposit rules vary by state and by city and
          change over time. Confirm the current requirements for your location,
          or consult a licensed attorney, before relying on anything here.
        </p>
      </div>
    </article>
  );
}
