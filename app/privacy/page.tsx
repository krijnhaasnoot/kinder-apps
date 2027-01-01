import type { Metadata } from "next";
import Link from "next/link";
import styles from "../shared.module.css";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "Privacy policy for all Kinder apps — Kinder, Moment, Birthflow, and Petnames.",
};

export default function PrivacyPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Privacy</h1>

      <p className={styles.pageText}>
        This privacy policy applies to all apps published by Kinder, including
        Kinder, Moment, Birthflow, and Petnames. We believe your data is yours,
        and we treat it with care.
      </p>

      <div className={styles.note}>
        <strong>Birthflow works differently.</strong> From version 2.0 it has no
        account, no server and no analytics: what you enter stays on your own
        phone. The parts below about accounts, partner linking, analytics and our
        servers don&apos;t apply to it. See the{" "}
        <Link href="/birthflow/privacy">Birthflow privacy policy</Link>.
      </div>

      <hr className={styles.divider} />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What data we collect</h2>
        <ul className={styles.list}>
          <li>
            <strong>Account information:</strong> When you create a profile, we
            store your chosen display name and app preferences. No real name or
            email is required to use the app.
          </li>
          <li>
            <strong>App-specific data:</strong> Depending on the app, this may
            include baby name preferences (Kinder), cycle and fertility data
            (Moment), or pet name favourites (Petnames). Contraction timings in
            Birthflow stay on your own phone and are never sent to us.
          </li>
          <li>
            <strong>Partner linking:</strong> Some apps allow you to link with a
            partner using a unique code. We do not access your contacts or
            require email addresses for linking.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Analytics</h2>
        <p className={styles.pageText}>
          We use analytics and crash-reporting tools to see how our apps are
          used and to fix problems. Depending on the app, these are Google
          Analytics for Firebase, Mixpanel or PostHog for usage statistics, and
          Bugsnag or Firebase Crashlytics for crash reports.
        </p>
        <p className={styles.pageText}>
          These tools record what you do in the app, such as which screens you
          open and which names you like, skip or add. They also receive
          information about your device and a random ID for your installation.
          They don&apos;t receive your email address or account details, so the
          data is linked to that random ID, not to you by name.
        </p>
        <p className={styles.pageText}>
          They never receive your cycle data from Moment or your contraction
          timings from Birthflow.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Partner sharing</h2>
        <p className={styles.pageText}>
          When you choose to link with a partner, certain data (such as name
          matches or cycle insights) may be shared with your linked partner. This
          sharing is always opt-in, and you can unlink at any time.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data storage &amp; security</h2>
        <p className={styles.pageText}>
          Your data is stored securely and is never sold to third parties. We use
          industry-standard security practices to protect your information. Health
          data in Moment and Birthflow is handled with extra care and is never
          used for advertising purposes.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data deletion</h2>
        <p className={styles.pageText}>
          You can delete your account and all associated data at any time from
          within the app. Once deleted, your data is permanently removed from
          our servers. If you need help, contact us at the address below.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Advertising</h2>
        <p className={styles.pageText}>
          Kinder shows banner ads. Our other apps (Moment, Birthflow and
          Petnames) show no ads.
        </p>
        <p className={styles.pageText}>
          The ads come from Google AdMob. To show ads, measure them and prevent
          fraud, Google collects information from your device:
        </p>
        <ul className={styles.list}>
          <li>your IP address, and the approximate location it reveals</li>
          <li>information about your device and the app</li>
          <li>how you interact with the ads</li>
          <li>on Android, your device&apos;s advertising ID</li>
        </ul>
        <p className={styles.pageText}>
          Kinder doesn&apos;t add anything from the app to its ad requests, such
          as your name choices, matches or partner link.
        </p>
        <p className={styles.pageText}>
          <strong>
            In the European Economic Area, the United Kingdom and Switzerland:
          </strong>
        </p>
        <ul className={styles.list}>
          <li>
            Kinder asks for your consent with Google&apos;s consent form before
            any ads load.
          </li>
          <li>
            The form has a &ldquo;Do not consent&rdquo; button, and Kinder works
            the same whichever you choose.
          </li>
          <li>
            If you say no, you may still see ads, but they won&apos;t be
            personalised.
          </li>
          <li>
            You can change your choice at any time in Settings › Privacy
            settings.
          </li>
        </ul>
        <p className={styles.pageText}>
          <strong>Elsewhere,</strong> Google may use this information to
          personalise ads.
        </p>
        <ul className={styles.list}>
          <li>
            On iPhone, Kinder doesn&apos;t ask for permission to track you, so
            Google can&apos;t use your device&apos;s advertising identifier.
          </li>
          <li>
            On Android, you can reset or delete your advertising ID in your
            phone&apos;s settings.
          </li>
        </ul>
        <p className={styles.pageText}>
          You can read how Google uses this information in{" "}
          <a
            href="https://policies.google.com/technologies/partner-sites"
            target="_blank"
            rel="noopener noreferrer"
          >
            How Google uses information from sites or apps that use our services
          </a>
          .
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Paid features</h2>
        <p className={styles.pageText}>
          Some apps offer optional purchases, such as extra name sets in Kinder.
          The Apple App Store and Google Play handle the payment, so we never
          receive your payment details.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Contact</h2>
        <p className={styles.pageText}>
          If you have questions about this privacy policy or your data, please
          contact us at:
        </p>
        <p className={styles.pageText}>
          <a
            href="mailto:krijn.kinderapp@gmail.com"
            className={styles.contactEmail}
          >
            krijn.kinderapp@gmail.com
          </a>
        </p>
      </section>

      <hr className={styles.divider} />

      <p className={styles.pageText} style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}>
        This policy was last updated in December 2026 and applies to all Kinder
        apps available on the Apple App Store and Google Play Store. We may
        update this policy from time to time — any changes will be reflected on
        this page.
      </p>
    </div>
  );
}
