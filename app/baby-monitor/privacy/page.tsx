import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../shared.module.css";

export const metadata: Metadata = {
  title: "Kinder Baby Monitor — Privacy Policy",
  description:
    "Privacy policy for Kinder Baby Monitor, the private, end-to-end encrypted baby monitor for iPhone and Android.",
};

export default function BabyMonitorPrivacyPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Kinder Baby Monitor — Privacy Policy</h1>

      <p className={styles.pageText}>
        Kinder Baby Monitor is built to be private by default. It turns two
        phones you already own (iPhone or Android) into a baby monitor, and it is
        designed so that the video and audio of your baby stay between your own
        devices. This policy explains exactly what the app does and does not
        collect.
      </p>

      <hr className={styles.divider} />

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Video &amp; audio</h2>
        <p className={styles.pageText}>
          The live video and audio from the baby device are streamed directly to
          the parent device over an end-to-end encrypted connection. This stream
          is <strong>never recorded</strong> and is <strong>never stored</strong>{" "}
          on our servers or anywhere in the cloud — only your two devices can see
          and hear it.
        </p>
        <p className={styles.pageText}>
          When your two devices cannot connect directly (for example on some
          mobile or hotel networks), the still-encrypted stream may be passed
          through a relay server to keep the connection working. The relay only
          forwards encrypted data and cannot see or hear the contents.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Pairing</h2>
        <p className={styles.pageText}>
          To connect the two phones, the app uses a short room code (which you
          can share as a QR code). A signaling server helps the two devices find
          each other and set up the encrypted connection. No account, name, or
          email is required to use the app.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Your baby&apos;s name</h2>
        <p className={styles.pageText}>
          If you choose to enter your baby&apos;s name, it is stored only on your
          device to personalise the screen and notifications. It is never sent to
          our servers or shared with anyone.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Optional AI sleep summary</h2>
        <p className={styles.pageText}>
          If you turn on the optional nightly recap, the app sends only anonymous
          sleep numbers — such as total sleep time, wake times and the number of
          times your baby stirred — through our server (Supabase) to our
          processor Anthropic, whose AI writes a short, plain-words summary. No
          audio, no video, and no names are ever sent. You can turn this feature
          off at any time in Settings, in which case the recap is generated
          entirely on your device.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Analytics</h2>
        <p className={styles.pageText}>
          We collect a small amount of anonymous, non-identifying usage analytics
          (for example, that a monitoring session started) to understand how the
          app is used and to improve reliability. These events are linked only to a
          random ID that the app creates on your phone, not to your name or
          account, and are processed for us by PostHog on servers in the EU. We do
          not track you across other apps or websites. You can turn analytics off
          at any time in Settings.
        </p>
        <p className={styles.pageText}>
          On Android, the app also uses Google ML Kit and the Google code scanner
          to recognise a face and to scan the pairing code. The camera images are
          processed on your phone. These Google components do send Google technical
          data, such as the phone model, app version, performance figures and an
          installation ID, for diagnostics and usage analytics.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data storage &amp; sharing</h2>
        <p className={styles.pageText}>
          Your activity history and preferences are stored on your device. Your
          data is <strong>never sold</strong>, and nothing about your baby is
          shared with advertisers or other third parties. The limited service
          providers we use (for the connection, the optional AI summary and the
          analytics) only process the encrypted stream or the limited data
          described above.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Data deletion</h2>
        <p className={styles.pageText}>
          Because your history and settings live on your device, deleting the app
          removes them. There is no personal account for us to delete on the
          server side.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Not a medical or safety device</h2>
        <p className={styles.pageText}>
          Kinder Baby Monitor is a convenience tool to help you keep an eye and
          ear on your baby. It is not a medical device and should not be relied
          upon as the sole means of monitoring your child&apos;s health or safety.
          Always follow safe-sleep guidance and use your own supervision.
        </p>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Contact</h2>
        <p className={styles.pageText}>
          If you have any questions about this privacy policy or your data, please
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
        This policy is effective as of 31 December 2026 and applies to Kinder
        Baby Monitor on the Apple App Store and on Google Play. We may update
        this policy from time to time — any changes will be reflected on this
        page.
      </p>

      <Link href="/baby-monitor" className={styles.backLink}>
        &larr; Back to Kinder Baby Monitor
      </Link>
    </div>
  );
}
