import type { Metadata } from "next";
import Link from "next/link";
import styles from "../../shared.module.css";

export const metadata: Metadata = {
  title: "Petnames — Privacy Policy",
  description:
    "Privacy policy for Petnames, the pet name swiping app by Kinder.",
};

export default function PetnamesPrivacyPage() {
  return (
    <div className={styles.page}>
      <h1 className={styles.pageTitle}>Petnames — Privacy Policy</h1>
      <p className={styles.pageText}>
        This policy explains what data Petnames (&quot;Kinder Pet Names&quot; on
        Google Play) collects, why, and how you can have it deleted. It applies
        to the Android and iPhone apps. Petnames is made by Krijn Haasnoot, the
        maker of Kinder, who is responsible for your data.
      </p>
      <hr className={styles.divider} />
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>In short</h2>
        <ul className={styles.list}>
          <li>
            You don&apos;t need an email address, phone number or password.
          </li>
          <li>
            Petnames is free and has no ads. We don&apos;t sell your data.
          </li>
          <li>
            We store your likes and passes so you can find a name together.
          </li>
          <li>
            We measure how the app is used, including which names are liked.
          </li>
          <li>You can ask us to delete your data at any time.</li>
        </ul>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          What we store to make the app work
        </h2>
        <ul className={styles.list}>
          <li>
            <strong>A random user ID.</strong> Created when you start or join a
            household. It contains nothing about who you are.
          </li>
          <li>
            <strong>Your display name, if you enter one.</strong> A nickname is
            fine, and you can leave it empty.
          </li>
          <li>
            <strong>Your household.</strong> An invite code and which users
            belong to it.
          </li>
          <li>
            <strong>Your swipes.</strong> The names you like and pass on, and
            when. If the app lets you add your own names or save filters to your
            profile, we store those too.
          </li>
          <li>
            <strong>A push token.</strong> An address for your device, used to
            send notifications such as a new match. It may be stored when you
            start or join a household. You can turn notifications off in your
            device settings.
          </li>
        </ul>
        <p className={styles.pageText}>
          People in your household can see your display name, the names you like
          and your matches. Anyone with your invite code can join, so only share
          it with people you trust.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>What stays on your device</h2>
        <p className={styles.pageText}>
          Your pet&apos;s photo is not sent to our servers. It only leaves your
          device if you share a name card yourself, or if your phone&apos;s own
          backup includes it.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Analytics and crash reports</h2>
        <p className={styles.pageText}>
          We use Google Analytics for Firebase to see how the app is used and
          which names are popular. Google receives:
        </p>
        <ul className={styles.list}>
          <li>
            the screens you open and the filters and languages you choose;
          </li>
          <li>the names you like, pass on or match with;</li>
          <li>
            a random ID for this installation, your device type, system version
            and app language;
          </li>
          <li>
            your approximate location, such as country or region, derived from
            your IP address.
          </li>
        </ul>
        <p className={styles.pageText}>
          On Android we also use Firebase Crashlytics. If the app crashes, it
          sends a report with the device model, Android version and technical
          details of the error.
        </p>
        <p className={styles.pageText}>
          We don&apos;t send your display name to Google Analytics. We
          don&apos;t use your advertising ID, and we don&apos;t use this data
          for advertising.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Who processes your data</h2>
        <ul className={styles.list}>
          <li>
            <strong>Supabase</strong> hosts our database, in the EU (Paris).
          </li>
          <li>
            <strong>Google (Firebase)</strong> provides analytics, crash reports
            and Android notifications.
          </li>
          <li>
            <strong>Apple</strong> delivers notifications on iPhone.
          </li>
        </ul>
        <p className={styles.pageText}>
          They process data to provide these services to us. Google and Apple
          may process data outside the EU, under the safeguards the law
          requires. Data is encrypted while it is sent.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Why we may use your data</h2>
        <p className={styles.pageText}>
          We need your ID, household and swipes to provide the app you asked
          for. We use analytics and crash reports because we have a legitimate
          interest in fixing and improving the app. You can object to this by
          emailing us.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>How long we keep it</h2>
        <ul className={styles.list}>
          <li>
            <strong>App data on our servers:</strong> until you ask us to delete
            it. Removing the app or resetting your household does not delete it.
          </li>
          <li>
            <strong>Google Analytics:</strong> event data for 2 months, and data
            linked to the installation ID for 14 months after your last
            activity. Totals that can&apos;t be traced to you may be kept
            longer.
          </li>
          <li>
            <strong>Crash reports:</strong> 90 days, after which Google starts
            removing them.
          </li>
        </ul>
      </section>
      <section
        id="delete"
        style={{ scrollMarginTop: "10rem" }}
        className={styles.section}
      >
        <h2 className={styles.sectionTitle}>Delete your data</h2>
        <ol className={styles.steps}>
          <li>Open your profile in Petnames and note your invite code.</li>
          <li>
            Email{" "}
            <a
              href="mailto:krijn.kinderapp@gmail.com"
              className={styles.contactEmail}
            >
              krijn.kinderapp@gmail.com
            </a>{" "}
            with the subject &quot;Delete my Petnames data&quot;.
          </li>
          <li>
            Include your invite code and, if you entered one, your display name.
          </li>
        </ol>
        <p className={styles.pageText}>
          Do this before you reset your household or remove the app, because
          your invite code helps us find your data. We may ask a question to
          make sure the data is yours.
        </p>
        <p className={styles.pageText}>
          We delete your user ID, display name, push token, swipes and any names
          you added within 30 days. If you were the only member, we delete the
          household too. Data of other members stays. Analytics data and crash
          reports are not linked to your user ID, so we can&apos;t look them up
          for you; they expire after the periods above.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Your rights</h2>
        <p className={styles.pageText}>
          You can ask to see, correct or receive your data, or object to how we
          use it. Email us at the address below. You can also complain to your
          data protection authority; in the Netherlands that is the Autoriteit
          Persoonsgegevens.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Children</h2>
        <p className={styles.pageText}>
          Petnames is not meant for children under 13, and we don&apos;t
          knowingly collect their data. If you think a child has used the app,
          email us and we will delete the data.
        </p>
      </section>
      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>Changes and contact</h2>
        <p className={styles.pageText}>
          If this policy changes, we update this page and the date below.
          Questions? Email{" "}
          <a
            href="mailto:krijn.kinderapp@gmail.com"
            className={styles.contactEmail}
          >
            krijn.kinderapp@gmail.com
          </a>
          .
        </p>
      </section>
      <hr className={styles.divider} />
      <p
        className={styles.pageText}
        style={{ fontSize: "0.8125rem", color: "var(--color-text-muted)" }}
      >
        Last updated: 31 December 2026
      </p>
      <Link href="/petnames" className={styles.backLink}>
        &larr; Back to Petnames
      </Link>
    </div>
  );
}
