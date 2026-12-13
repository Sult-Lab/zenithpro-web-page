import type { Metadata } from "next";
import LegalLayout from "@/components/LegalLayout";

export const metadata: Metadata = {
  title: "Terms of Service — ZenithPro",
  description: "Terms of Service for the ZenithPro business management app.",
};

function H2({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-display text-xl font-semibold text-[var(--color-ink)]">
      {children}
    </h2>
  );
}

function P({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-3 text-[15px] leading-relaxed text-[var(--color-ink)]/70">
      {children}
    </p>
  );
}

function Li({ children }: { children: React.ReactNode }) {
  return <li className="text-[15px] leading-relaxed text-[var(--color-ink)]/70">{children}</li>;
}

export default function TermsPage() {
  return (
    <LegalLayout title="Terms of Service" updated="October 26, 2026">
      <section>
        <H2>1. Agreement to terms</H2>
        <P>
          These Terms of Service (&quot;Terms&quot;) govern your access to and use
          of the ZenithPro mobile application and web admin portal
          (together, the &quot;Service&quot;), operated for use by registered
          businesses (&quot;you&quot;, &quot;your business&quot;) and their staff. By
          registering a business or otherwise using the Service, you
          agree to be bound by these Terms.
        </P>
      </section>

      <section>
        <H2>2. Who can use ZenithPro</H2>
        <P>
          ZenithPro is built for business use retailers, wholesalers,
          producers, service businesses, and food businesses operating
          in Nigeria, on any supported Android device. The person
          registering a business confirms they are authorized to act on
          its behalf and to add staff accounts under role-based access
          (Admin, Manager, Staff).
        </P>
      </section>

      <section>
        <H2>3. Subscription and fees</H2>
        <P>
          Continued access to the Service requires an active
          subscription (billed monthly, quarterly, or yearly, as
          selected at sign-up). Fees are disclosed before you subscribe
          and may change with advance notice; continued use after a fee
          change takes effect constitutes acceptance of the new fee.
        </P>
      </section>

      <section>
        <H2>4. Payments you process through ZenithPro</H2>
        <P>
          Where ZenithPro facilitates accepting customer payments (card,
          bank transfer, etc.), it does so through a regulated
          third-party payment processor.{" "}
          <strong>ZenithPro does not hold, custody, or have access to
          your business&apos;s transaction funds at any point</strong>
          funds settle directly to your own bank account. ZenithPro is
          not a bank or payment institution, and is not liable for
          delays, failures, or disputes arising from the underlying
          payment rail, which are subject to that processor&apos;s own
          terms.
        </P>
      </section>

      <section>
        <H2>5. Offline operation and data sync</H2>
        <P>
          ZenithPro is designed to keep working during intermittent
          connectivity by storing records locally on your device and
          syncing to our servers once a connection is available. Some
          actions including finalizing a sale and completing a
          production order require an active network connection,
          since stock and material deductions are processed atomically
          on our servers to prevent double-counting.
        </P>
      </section>

      <section>
        <H2>6. Acceptable use</H2>
        <P>You agree not to:</P>
        <ul className="mt-2 list-disc space-y-2 pl-5">
          <Li>Use the Service for any unlawful purpose or in violation of Nigerian law;</Li>
          <Li>Attempt to reverse-engineer, tamper with, or circumvent the app or payment reconciliation;</Li>
          <Li>Misrepresent transaction records, inventory, or staff identities;</Li>
          <Li>Share staff login credentials outside your business.</Li>
        </ul>
      </section>

      <section>
        <H2>7. Termination</H2>
        <P>
          Either party may terminate the subscription with notice as
          set out at sign-up. On termination, you may request an export
          of your business data within a reasonable period before it is
          deleted from our systems. See our{" "}
          <a href="/delete-account" className="font-medium text-[var(--color-teal-deep)] underline underline-offset-2">
            account deletion page
          </a>{" "}
          for details.
        </P>
      </section>

      <section>
        <H2>8. Limitation of liability</H2>
        <P>
          The Service is provided on an &quot;as is&quot; basis during this pilot
          phase. To the maximum extent permitted by law, ZenithPro is
          not liable for indirect, incidental, or consequential losses,
          including lost profits or lost sales data arising from
          connectivity interruptions or third-party payment rail
          issues, beyond amounts actually paid for the Service in the
          preceding three months.
        </P>
      </section>

      <section>
        <H2>9. Changes to these terms</H2>
        <P>
          We may update these Terms as the product moves from pilot to
          general availability. Material changes will be communicated
          through the app before they take effect.
        </P>
      </section>

      <section>
        <H2>10. Contact</H2>
        <P>
          Questions about these Terms can be sent to the contact address
          listed in the ZenithPro app.
        </P>
      </section>
    </LegalLayout>
  );
}
