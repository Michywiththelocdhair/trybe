import type { Metadata } from "next";
import Link from "next/link";
import "./mumsterclass.css";
import { SignupForm } from "./signup-form";
import { StickyCta } from "./sticky-cta";
import { VoiceNote } from "./voice-note";

/*
 * Lives outside the (site) group on purpose: this page has one job, getting
 * mums to sign up for the free video, so it has no site menu or newsletter box.
 *
 * Copy rules from Nyah: no prices or paid offers, no money-back or refund
 * promises, no helper names, never name her daughter (alt text included),
 * and no em dashes.
 */

const TITLE = "MumsterClass: free 15-minute video for mums";
const DESCRIPTION =
  "You do everything for everyone. Get the dates, clubs and costumes sorted with one voice note. Free video and Starter Guide.";

export const metadata: Metadata = {
  title: { absolute: `${TITLE} | Trybe` },
  description: DESCRIPTION,
  alternates: { canonical: "/mumsterclass" },
  // Hidden from search until launch. Remove this and add the page to app/sitemap.ts.
  robots: { index: false, follow: false },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "/mumsterclass",
    siteName: "Trybe",
    type: "website",
    locale: "en_GB",
    images: [{ url: "/images/mumsterclass/nyah-family.jpg", width: 837, height: 750 }],
  },
};

const IMG = "/images/mumsterclass";

const HEAD_LIST = [
  "Book dentist appointment",
  "Pay performance club fees",
  "Book swimming lessons",
  "Book school open days",
  "Is it non-uniform day?",
  "When do the kids go back to school?",
  "What time do they break up, 1.30 or 12.30?",
  "When's the bake sale?",
];

const STEPS = [
  "Pop your name and email in.",
  "Check your inbox and watch the free 15-minute video.",
  "Say your week out loud and get it sorted.",
];

const HELPERS = [
  {
    job: "The one who remembers everything",
    color: "#7A3FB5",
    text: "Term dates, clubs, party invites, school emails. One diary, and she reminds you so you don't have to.",
  },
  {
    job: "The one who does homework with the kids",
    color: "#8A4A34",
    text: "Times tables, spellings, and lessons they actually enjoy, while you make dinner.",
  },
  {
    job: "The one who sorts it all out",
    color: "#2C1A17",
    text: "Chases lost deliveries, finds the best price on kids' trainers, shortlists days out. You just tap book.",
  },
];

const FOR_YOU = [
  "You're the one who remembers the inset days and the club kit.",
  "Even with one kid, somehow there's always another form. With two or three, it multiplies.",
  "You're not techy, and typing's a no thanks. If you can send your mate a voice note, you can do this.",
];

const FAQ = [
  ["I'm too busy. How long is it?", "15 minutes. Pause it whenever the kids need you."],
  ["I'm not techy. Will I cope?", "If you can send a voice note, you can do this."],
  [
    "Do I have to type anything?",
    "No. You start with one voice note. There's one document to upload, and I show you how.",
  ],
  ["Is it a live Zoom?", "No. It's pre-recorded. Watch it whenever suits you."],
  [
    "Do I need to buy anything?",
    "The video and guide are free. The helpers run on an app you talk to. There are lots to choose from, most have a free trial, and I show you one with a free version.",
  ],
  [
    "Do I need to pay for the AI app?",
    "No, you can start for free. Your helper works on the free version of apps like Grok, so you can try it and see if you love it. If you end up using it loads every day, you might hit the free limit, and then the app's own paid plan gives you more. That's up to you and paid to them, not to me. You only pay if you're actually using it.",
  ],
  [
    "What actually is a helper?",
    "Think of it as someone who remembers stuff for you. You just tell it, like a voice note to a mate.",
  ],
];

/* eslint-disable @next/next/no-img-element -- local photos served from /public, as on the home page */
export default function MumsterClassPage() {
  return (
    <div className="mc">
      <main id="main-content">
        <section className="split cover1">
          <div className="blush poster">
            <div className="big word">trybe</div>
            <img
              src={`${IMG}/nyah-lilac.webp`}
              alt="Nyah in a fitted lilac dress, looking straight at the camera"
            />
            <p>
              No typing.
              <br />
              15 minutes.
              <br />
              Start with one
              <br />
              voice note.
            </p>
          </div>
          <div className="dk pad mid">
            <h1>You do everything for everyone. Now let me do something for you.</h1>
            <p className="lead lil">
              Get the dates, clubs and costumes sorted with one voice note.
            </p>
            <SignupForm />
          </div>
        </section>

        <section className="dk chatwrap">
          <div className="who">
            <img src={`${IMG}/nyah-face.jpg`} alt="" />
            <div>
              <p className="big">Nyah</p>
              <p>from Trybe</p>
            </div>
          </div>
          <div className="chat">
            <p className="b">Sound like you? Tell me what you&apos;re trying to remember right now.</p>
            <div className="b me">
              <b>The list in my head</b>
              <ul>
                {HEAD_LIST.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <p className="b me">And I&apos;m the only one who remembers any of it.</p>
            <p className="b">Don&apos;t type it. Just say it.</p>
            <VoiceNote />
            <p className="b me">Shut up. That&apos;s it??</p>
            <img
              className="pic"
              src={`${IMG}/nyah-coffee.jpg`}
              alt="Nyah in sunglasses, sipping a coffee and holding her phone"
              loading="lazy"
            />
            <p className="b">That&apos;s it. One voice note, and next week&apos;s out of my head.</p>
            <p className="b me">Ok I need this. Show me.</p>
          </div>
        </section>

        <section className="blush">
          <div className="in pad0">
            <h2>Three steps. That&apos;s all.</h2>
            <ol className="steps">
              {STEPS.map((step, i) => (
                <li key={step}>
                  <i className="thin" aria-hidden="true">
                    {i + 1}
                  </i>
                  {step}
                </li>
              ))}
            </ol>
            <a className="btn" href="#signup" style={{ marginTop: 26 }}>
              Send me the free video
            </a>
          </div>
        </section>

        <section className="white">
          <div className="in pad0">
            <h2>Meet my three helpers.</h2>
            <p className="lead">
              They live in an app on my phone. I talk, they sort it. I&apos;ll introduce you in the
              free video.
            </p>
            <div className="three">
              {HELPERS.map(({ job, color, text }) => (
                <div key={job}>
                  <h3 className="thin" style={{ color }}>
                    {job}
                  </h3>
                  <p>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="lilac">
          <div className="in two pad0">
            <h2>This is for you if</h2>
            <ul className="lines">
              {FOR_YOU.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="milk split">
          <img
            className="cover"
            src={`${IMG}/nyah-family.jpg`}
            alt="Nyah and her daughter laughing together in matching lilac"
            style={{ objectPosition: "50% 0" }}
            loading="lazy"
          />
          <div className="pad mid">
            <h2 className="xl">You&apos;re the CEO of this house. Where&apos;s your staff?</h2>
            <p className="lead">
              Remembering everything is a job you&apos;ve been doing alone. It&apos;s not who you
              are.
            </p>
          </div>
        </section>

        <section className="dk split">
          <div className="lilac meet">
            <h2>
              I&apos;m
              <br />
              Nyah.
            </h2>
            <p>
              Mum.
              <br />
              Singer.
              <br />
              DJ.
              <br />A brain that never switches off.
            </p>
            <img
              src={`${IMG}/nyah-stage.webp`}
              alt="Nyah on stage, singing into a microphone"
              loading="lazy"
            />
          </div>
          <div className="pad mid">
            <p className="lead">
              <b>Even when I sleep, I blink. That&apos;s how much it&apos;s still going.</b>
            </p>
            <ul className="brag thin">
              <li>I&apos;ve performed all around the world.</li>
              <li>I&apos;ve guest spoken at huge tech events.</li>
              <li>I built Trybe, I run Pilates &amp; Party, and I host Car Pool every single week.</li>
            </ul>
            <p className="lead">
              <b>I can move mountains. I&apos;m nothing special though. All mums move mountains.</b>
            </p>
            <p className="big pk">But the school WhatsApp group? Nearly took me out. Every time.</p>
            <p className="lead">
              So I found a way to get it all out of my head. Now I&apos;m showing you.
            </p>
            <p className="lead lil">
              <b>
                In 2027 I&apos;m helping 1,000 mums crush the mental load. Want to be one of them?
              </b>
            </p>
          </div>
        </section>

        <section className="dk edge">
          <div className="in two pad0">
            <h2>Go on, ask.</h2>
            <div className="faq">
              {FAQ.map(([question, answer], i) => (
                <details key={question} open={i === 0}>
                  <summary>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="blush">
          <div className="in pad0">
            <h2 className="thin gate">
              Or, risk being at the school gate, ChatGPT&apos;ing &ldquo;World Book Day costume,
              made in the car&rdquo;.
            </h2>
            <a className="btn" href="#signup">
              Send me the free video
            </a>
            <p className="fine">Free. 15 minutes. No live calls.</p>
          </div>
        </section>
        <StickyCta />
      </main>

      <footer className="dk">
        <Link className="big" href="/" style={{ textDecoration: "none" }}>
          trybe
        </Link>
        <a href="https://www.instagram.com/trybeuk/" target="_blank" rel="noreferrer">
          @trybeuk
        </a>
        <span>
          Questions? <a href="mailto:trybeappuk@gmail.com">trybeappuk@gmail.com</a>
        </span>
        <Link href="/mumsterclass/privacy">Privacy</Link>
      </footer>
    </div>
  );
}
