import type { Metadata } from "next";
import Image from "next/image";
import {
  Users,
  Snowflake,
  Map,
  Watch,
  Baby,
  Share2,
  Shield,
  Download,
  ExternalLink,
} from "lucide-react";
import styles from "./page.module.css";

const SITE = "https://mountainpack.vercel.app";
const TESTFLIGHT = "https://testflight.apple.com/join/z83CskER";
const GOOGLE_PLAY = "https://play.google.com/apps/testing/com.kinder.pack";

export const metadata: Metadata = {
  title: "Mountain Pack — Your own tracks. Together all day.",
  description:
    "Mountain Pack is the ski app for you and your group. See on the map where your friends are, meet up at the lift or the hut, and track your ski day, even without signal.",
};

export default function MountainPackPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroInner}>
          <Image
            src="/images/mountain-pack-icon.png"
            alt="Mountain Pack"
            width={80}
            height={80}
            className={styles.heroAppIcon}
          />
          <h1 className={styles.heroTitle}>
            Your own tracks. Together all day.
          </h1>
          <p className={styles.heroText}>
            Mountain Pack is the ski app for you and your group. See on the map
            where your friends are, meet up at the lift or the hut, and track
            your ski day, even without signal.
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className={styles.features}>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Users aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>Your pack on the map</h3>
            <p className={styles.featureText}>
              See where your friends are on the live map, if they share their
              location, and meet up at the lift or the hut.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Snowflake aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>Your ski day, tracked</h3>
            <p className={styles.featureText}>
              Piste and lift kept apart, with your runs, top speed and vertical
              meters. Keeps going with your screen off and without signal.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Map aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>130 ski areas</h3>
            <p className={styles.featureText}>
              Piste maps with relief in seven countries, weather in the village
              and at the top, measured snow depth and avalanche danger.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Watch aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>On your wrist</h3>
            <p className={styles.featureText}>
              Start your day from your Apple Watch and see your speed, your top
              speed and your pack.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Baby aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>Kids ski along</h3>
            <p className={styles.featureText}>
              Children under 13 don&apos;t get an account of their own. A parent
              adds them, and they&apos;re only connected to their family.
            </p>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Share2 aria-hidden="true" />
            </div>
            <h3 className={styles.featureTitle}>Share your day</h3>
            <p className={styles.featureText}>
              Film your run, see your day on the map and share your day summary
              in the group chat.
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
              <h3 className={styles.stepTitle}>Pick your area and your group</h3>
              <p className={styles.stepText}>
                Choose your ski area. Going with friends? Create a group; they
                join with a code or by scanning the QR code.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <h3 className={styles.stepTitle}>Phone in your pocket</h3>
              <p className={styles.stepText}>
                Start your ski day and put your phone in your pocket. Mountain
                Pack tracks your day.
              </p>
            </div>
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <h3 className={styles.stepTitle}>Check your day summary</h3>
              <p className={styles.stepText}>
                At the end of the day, it&apos;s all in your day summary. Share
                it in the group chat.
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
                  <strong>You choose who sees you:</strong> your location is
                  only shared with your pack or friends, and only if you switch
                  that on.
                </p>
              </li>
              <li className={styles.privacyItem}>
                <Shield aria-hidden="true" />
                <p>
                  <strong>Only during your ski day:</strong> location in the
                  background is only used while you record a ski day, until you
                  stop it yourself.
                </p>
              </li>
              <li className={styles.privacyItem}>
                <Shield aria-hidden="true" />
                <p>
                  <strong>Children stay with their family:</strong> a child
                  under 13 is linked only to their own family, never to other
                  users.
                </p>
              </li>
            </ul>
            <p className={styles.privacyMore}>
              Read the full{" "}
              <a href={`${SITE}/en/privacy`} target="_blank" rel="noopener noreferrer">
                Mountain Pack privacy policy
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className={styles.cta}>
        <div className={styles.ctaInner}>
          <h2 className={styles.ctaTitle}>Join the test.</h2>
          <p className={styles.ctaText}>
            Mountain Pack is still being tested. Join and try it on the mountain
            this winter.
          </p>
          <div className={styles.ctaButtons}>
            <a
              href={TESTFLIGHT}
              className={styles.ctaPrimary}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download aria-hidden="true" />
              iPhone: join on TestFlight
            </a>
            <a
              href={GOOGLE_PLAY}
              className={styles.ctaSecondary}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download aria-hidden="true" />
              Android: join on Google Play
            </a>
          </div>
          <p className={styles.ctaNote}>
            The Android link works as soon as Google has approved the app.
          </p>
          <a
            href={`${SITE}/en`}
            className={styles.ctaSiteLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            More on the Mountain Pack website <ExternalLink aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
