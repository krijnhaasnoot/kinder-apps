import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../shared.module.css";

export const metadata: Metadata = {
  title: "Birthflow — Privacy Policy",
  description:
    "Privacy policy for Birthflow, the calm contraction timer for labor.",
};

export default function BirthflowPrivacyPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Birthflow — Privacy Policy</h1>

      <p className={styles.pageText}>
        This privacy policy explains how Birthflow collects, uses, and protects
        your information. We keep things minimal and private, especially during
        such an important moment.
      </p>

      <div className={styles.note}>
        Birthflow is not a medical device and does not provide medical advice.
        Always consult your healthcare provider during labor.
      </div>

      <hr className={styles.divider} />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What data we collect</h2>
        <ul className={styles.list}>
          <li>
            <strong>Contraction data:</strong> When you track contractions,
            timestamps and durations are stored on your own phone to show you
            intervals and patterns. They are never sent to us. The same goes for
            notes such as when your waters broke, and your midwife&apos;s phone
            number.
          </li>
          <li>
            <strong>No account required:</strong> Birthflow does not require you
            to create an account or provide any personal information to use the
            app.
          </li>
        </ul>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Everything stays on your phone</h2>
        <p className={styles.pageText}>
          Birthflow has no server and no account. Nothing you enter leaves your
          phone unless you choose to share your overview, make a call or open a
          link. Your phone may include the app&apos;s data in your own backup.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Analytics</h2>
        <p className={styles.pageText}>
          Birthflow 2.0 and later contains no analytics or tracking. Older
          versions (1.x) could send limited usage statistics. These did
          not include your contraction times or your midwife&apos;s number.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data storage &amp; security</h2>
        <p className={styles.pageText}>
          Your data is stored on your own phone, and we can&apos;t see it. So we
          can&apos;t sell or share it either.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data deletion</h2>
        <p className={styles.pageText}>
          You can delete individual contractions or your whole history in the app.
          Deleting the app also removes its data from your phone.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Free, without ads</h2>
        <p className={styles.pageText}>
          Birthflow is free, has no ads and nothing to buy. If you choose to
          donate, the app opens the website of War Child, and your donation goes
          directly to them under their own privacy policy.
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
        This policy is effective as of January 2027 and applies to Birthflow on
        the Apple App Store and Google Play Store. We may update this policy from
        time to time — any changes will be reflected on this page.
      </p>

      <Link href="/birthflow" className={styles.backLink}>
        &larr; Back to Birthflow
      </Link>
    </div>
  );
}
