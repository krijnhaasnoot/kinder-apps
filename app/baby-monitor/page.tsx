import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Smartphone, Lock, Moon, Shield, Download, Monitor } from "lucide-react";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Kinder Baby Monitor — A private baby monitor from two iPhones",
  description:
    "Kinder Baby Monitor turns two iPhones into a private, end-to-end encrypted baby monitor. Live video and audio, gentle sound alerts, and calm sleep insights — no extra hardware.",
};

export default function BabyMonitorPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Image
            src="/images/baby-monitor-icon.png"
            alt="Kinder Baby Monitor"
            width={80}
            height={80}
            className={styles.heroAppIcon}
          />
          <h1 className={styles.heroTitle}>Peaceful nights, watched over.</h1>
          <p className={styles.heroText}>
            Kinder Baby Monitor turns two iPhones into a private baby monitor —
            place a spare phone by your baby and watch and listen from your own,
            whether you&apos;re in the next room or across town.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Smartphone aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>Two phones, one connection</h3>
            <p className={styles.featureText}>
              No extra hardware to buy. Use an iPhone you already own as the baby
              station and watch the live stream from your own phone.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Lock aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>Private by design</h3>
            <p className={styles.featureText}>
              Video and audio are end-to-end encrypted between your two devices.
              Nothing is recorded to the cloud, and nothing is sold or shared.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Moon aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>Gentle sound &amp; sleep</h3>
            <p className={styles.featureText}>
              Sound-triggered alerts let you know when your baby stirs, with
              sleep tracking and a calm recap of the night.
            </p>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className={styles.howItWorks}>
        <div className={styles.howItWorksInner}>
          <h2 className={styles.howItWorksTitle}>How it works</h2>
          <div className={styles.steps}>
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <h3 className={styles.stepTitle}>Set up the baby station</h3>
              <p className={styles.stepText}>
                Place a spare iPhone near your baby and choose
                &ldquo;Baby&apos;s room&rdquo; to start the camera.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3 className={styles.stepTitle}>Connect your phone</h3>
              <p className={styles.stepText}>
                On your own phone, scan the QR code or enter the room code to
                pair the two devices securely.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3 className={styles.stepTitle}>Relax and watch</h3>
              <p className={styles.stepText}>
                See and hear your baby live, with gentle alerts if they stir —
                at home or away.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Privacy Section */}
      <section className={styles.privacy}>
        <div className={styles.privacyInner}>
          <h2 className={styles.privacyTitle}>Private &amp; secure</h2>
          <div className={styles.privacyCard}>
            <ul className={styles.privacyList}>
              <li className={styles.privacyItem}>
                <Shield aria-hidden="true" />
                <p>
                  <strong>End-to-end encrypted:</strong> the video and audio
                  stream is encrypted directly between your two devices.
                </p>
              </li>
              <li className={styles.privacyItem}>
                <Shield aria-hidden="true" />
                <p>
                  <strong>No cloud recording:</strong> your baby&apos;s video and
                  audio are never stored on our servers — only your phones see
                  them.
                </p>
              </li>
              <li className={styles.privacyItem}>
                <Shield aria-hidden="true" />
                <p>
                  <strong>Nothing sold or shared:</strong> your data is never
                  sold or shared with third parties.
                </p>
              </li>
            </ul>
            <Link href="/baby-monitor/privacy" className={styles.privacyLink}>
              Read the full privacy policy &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Ready for calmer nights?</h2>
          <p className={styles.ctaText}>
            Kinder Baby Monitor is in beta — join on TestFlight, or try it right
            now, right in your browser.
          </p>
          <div className={styles.ctaButtons}>
            <a
              href="https://testflight.apple.com/join/MhNj4xaJ"
              className={styles.ctaPrimary}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download aria-hidden="true" />
              Join the iOS beta on TestFlight
            </a>
            <Link href="/baby-monitor/live" className={styles.ctaSecondary}>
              <Monitor aria-hidden="true" />
              Open the web monitor
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
