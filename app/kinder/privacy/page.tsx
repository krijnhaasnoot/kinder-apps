import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../shared.module.css";

export const metadata: Metadata = {
  title: "Kinder — Privacy Policy",
  description:
    "Privacy policy for Kinder, the baby name swiping app for couples.",
};

export default function KinderPrivacyPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Kinder — Privacy Policy</h1>

      <p className={styles.pageText}>
        This privacy policy explains how Kinder collects, uses, and protects
        your information. We believe your data is yours, and we treat it with
        care.
      </p>

      <hr className={styles.divider} />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What data we collect</h2>
        <ul className={styles.list}>
          <li>
            <strong>Profile:</strong> You create a profile with a display name
            and optional preferences. No real name or email is required.
          </li>
          <li>
            <strong>Name preferences:</strong> When you swipe on baby names,
            your likes and passes are stored to build your shortlist and find
            matches with your partner.
          </li>
          <li>
            <strong>Partner linking:</strong> You can link with a partner using
            a unique code. We do not access your contacts or require email
            addresses for linking.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Partner sharing</h2>
        <p className={styles.pageText}>
          When you link with a partner, your name matches (names you both liked)
          are shared between accounts. Individual swipes are not shared — only
          mutual matches. You can unlink at any time.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Analytics</h2>
        <p className={styles.pageText}>
          We use analytics and crash-reporting tools to see how Kinder is used
          and to fix problems:
        </p>
        <ul className={styles.list}>
          <li>
            usage statistics: Google Analytics for Firebase, and on Android also
            Mixpanel
          </li>
          <li>
            crash reports: Bugsnag on iPhone and Firebase Crashlytics on Android
          </li>
        </ul>
        <p className={styles.pageText}>These tools record what you do in the app:</p>
        <ul className={styles.list}>
          <li>which screens you open</li>
          <li>which names you like, skip, match or add yourself</li>
          <li>which name lists and filters you use, and what you buy</li>
          <li>whether you&apos;re linked with a partner</li>
          <li>
            if you set a due date, roughly how many weeks away it is (in ranges,
            not the date itself)
          </li>
        </ul>
        <p className={styles.pageText}>
          They also receive information about your device and a random ID for
          your installation. They don&apos;t receive your email address or
          account details, so the data is linked to that random ID, not to you
          by name.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data storage &amp; security</h2>
        <p className={styles.pageText}>
          Your data is stored securely and is never sold to third parties. We use
          industry-standard security practices to protect your information.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data deletion</h2>
        <p className={styles.pageText}>
          You can delete your account and all associated data at any time from
          within the app. Once deleted, your data is permanently removed from our
          servers.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Advertising</h2>
        <p className={styles.pageText}>
          Kinder shows banner ads. The ads come from Google AdMob. To show ads,
          measure them and prevent fraud, Google collects information from your
          device:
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
          Kinder offers optional purchases, such as extra name sets. The Apple
          App Store and Google Play handle the payment, so we never receive your
          payment details.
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

      <p
        className={styles.pageText}
        style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}
      >
        This policy was last updated in December 2026 and applies to Kinder on
        the Apple App Store and Google Play Store. We may update this policy from
        time to time — any changes will be reflected on this page.
      </p>

      <Link href="/kinder" className={styles.backLink}>
        &larr; Back to Kinder
      </Link>
    </div>
  );
}
