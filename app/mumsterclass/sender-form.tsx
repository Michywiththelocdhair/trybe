import Link from "next/link";
import Script from "next/script";

/** Sender's own embed code. Sign-ups join the "Trybe Master List". */
const SENDER_LOADER = `
  (function (s, e, n, d, er) {
    s['Sender'] = er;
    s[er] = s[er] || function () {
      (s[er].q = s[er].q || []).push(arguments)
    }, s[er].l = 1 * new Date();
    s[er].on = function(event, callback) {
      s[er].listeners = s[er].listeners || {};
      (s[er].listeners[event] = s[er].listeners[event] || []).push(callback);
    };
    var a = e.createElement(n),
        m = e.getElementsByTagName(n)[0];
    a.async = 1;
    a.src = d;
    m.parentNode.insertBefore(a, m)
  })(window, document, 'script', 'https://cdn.sender.net/accounts_resources/universal.js', 'sender');
  sender('fec0ce23c70565')
`;

/**
 * The loader runs after hydration, so Sender never changes the markup while
 * React is still checking it. Keep one form per page: the id must be unique.
 */
export function SenderForm() {
  return (
    <div id="signup" className="signup">
      <div
        style={{ textAlign: "left" }}
        className="sender-form-field"
        data-sender-form-id="2aa7c36806017b27fID"
        suppressHydrationWarning
      />
      <noscript>
        Please turn on JavaScript to sign up, or email trybeappuk@gmail.com.
      </noscript>
      <p className="signup-help">
        Free video and Starter Guide. Unsubscribe anytime.{" "}
        <Link href="/mumsterclass/privacy">Privacy policy</Link>
      </p>
      <Script id="sender-universal" strategy="afterInteractive">
        {SENDER_LOADER}
      </Script>
    </div>
  );
}
