import type { Metadata } from "next";
import Link from "next/link";
import "../mumsterclass.css";

export const metadata: Metadata = {
  title: { absolute: "MumsterClass privacy notice | Trybe" },
  description: "What happens to your name and email when you sign up for the free MumsterClass video.",
  alternates: { canonical: "/mumsterclass/privacy" },
  // Hidden from search until launch. Remove this and add the page to app/sitemap.ts.
  robots: { index: false, follow: false },
};

const SECTIONS: { heading: string; body: React.ReactNode[] }[] = [
  {
    heading: "Who we are",
    body: [
      <>
        Tired Ass Mum LTD, trading as Trybe, looks after your information. For anything about
        privacy, email <a href="mailto:tiredassmum@gmail.com">tiredassmum@gmail.com</a>.
      </>,
    ],
  },
  {
    heading: "What we collect",
    body: [
      "Your email address, and your first name if you give it. Our sign-up form also records basic technical details, such as when the form was viewed and when you signed up.",
      "Please don't send us your children's details. We don't need them for this.",
    ],
  },
  {
    heading: "What we use it for",
    body: [
      "To send you the free video and Starter Guide, and then emails with news, events and offers from Trybe, including MumsterClass.",
      "We do this because you agreed to it when you signed up. You can change your mind at any time.",
    ],
  },
  {
    heading: "Who else handles it",
    body: [
      "We use Sender to run our sign-up form and send our emails, and Vercel to host this website. They handle your information so they can provide those services to us, and this may involve other countries. We never sell your details.",
    ],
  },
  {
    heading: "The apps in the video",
    body: [
      "The helpers run on apps made by other companies. If you choose to use one, its own privacy policy covers whatever you tell it. Have a read before you share anything about your family.",
    ],
  },
  {
    heading: "How long we keep it",
    body: [
      "Until you unsubscribe or ask us to delete it. We may keep a small record that you unsubscribed, so we don't email you again by mistake.",
    ],
  },
  {
    heading: "Your choices",
    body: [
      "Every email has an unsubscribe link. You can also ask to see, correct, delete or get a copy of your information, or ask us to stop or limit how we use it. Just email us.",
      <>
        If you&apos;re not happy with how we handle it, you can complain to the Information
        Commissioner&apos;s Office at{" "}
        <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noreferrer">
          ico.org.uk
        </a>
        .
      </>,
    ],
  },
];

export default function MumsterClassPrivacyPage() {
  return (
    <div className="mc">
      <main id="main-content" className="white">
        <div className="in pad0 notice">
          <Link href="/mumsterclass">Back to MumsterClass</Link>
          <h1>Your details, and what we do with them.</h1>
          <p>Last updated: 1 January 2027</p>
          {SECTIONS.map(({ heading, body }) => (
            <section key={heading}>
              <h2>{heading}</h2>
              {body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </section>
          ))}
          <p>
            This covers the MumsterClass sign-up. For events, bookings and everything else, see the{" "}
            <Link href="/privacy">main Trybe privacy policy</Link>.
          </p>
        </div>
      </main>
    </div>
  );
}
