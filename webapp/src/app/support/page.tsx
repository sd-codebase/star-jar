import type { Metadata } from "next";
import Link from "next/link";
import LegalPage, { APP_NAME, DEVELOPER, Email } from "@/components/LegalPage";

export const metadata: Metadata = { title: `Support · ${APP_NAME}` };

export default function SupportPage() {
  return (
    <LegalPage title="Help & support" emoji="💬">
      <p>
        {APP_NAME} is a family star chart for the web, Android and iPhone, made by {DEVELOPER}. Stuck, found a bug, or have an idea? Email <Email /> and
        we&apos;ll get back to you as soon as we can. Please include your registered mobile number and what you were trying to do.
      </p>

      <h2>Getting started</h2>
      <ol>
        <li>Open the app and start. You don&apos;t need an account. (The website needs a login.)</li>
        <li>
          Tap <b>Grown-ups</b> (<b>Parents</b> on the website), create a 4-digit Parent PIN, and add your children. You can change the activities and gifts too.
        </li>
        <li>Each child opens their own jar with a code made from their birthday: day + month (for example 0507 for 5 July).</li>
      </ol>

      <h2>Common questions</h2>
      <h3>How do I keep my stars safe or move to a new phone?</h3>
      <p>
        In the app, go to <b>Parent Zone → More → Family</b> and verify your Indian (+91) mobile number with the code we send on WhatsApp. Your family is then
        saved online. On a new phone, verify the same number there. Already used {APP_NAME} with your number and the app looks empty? Verify it the same way.
      </p>
      <h3>I didn&apos;t get the login code</h3>
      <p>
        The code comes on WhatsApp, not SMS. Check that WhatsApp is set up on that number and connected to the internet, then wait a minute and request a new
        code.
      </p>
      <h3>I forgot the Parent PIN</h3>
      <p>
        Email us from any address with your registered mobile number. (If you never verified a number, removing and reinstalling the app starts afresh and erases the chart.) We&apos;ll confirm the number is yours and help you reset it.
      </p>
      <h3>How do two parents share one family?</h3>
      <p>
        In <b>Parent Zone → More → Family</b>, verify your number, then invite the other parent&apos;s mobile number. When they verify it they can join, and you both see the same stars on your own
        phones.
      </p>
      <h3>Can I undo a tap?</h3>
      <p>
        Yes. Parents can remove any entry, and add missed entries and bonus stars, in <b>Parent Zone → Log</b> (<b>Log &amp; Gifts</b> on the website).
      </p>
      <h3>How do I turn the sounds off?</h3>
      <p>
        <b>Parent Zone → More → Settings → Sound effects.</b> (On the website: Parent Zone → Settings.)
      </p>
      <h3>How do I log out or delete my account?</h3>
      <p>
        Both are in <b>Parent Zone → More → Family → Account</b> (on the website: Parent Zone → Family). See <Link href="/delete-account">deleting your account</Link> for what gets removed.
      </p>
    </LegalPage>
  );
}
