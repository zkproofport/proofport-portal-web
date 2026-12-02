import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import styles from "../product.module.css";
import legal from "../legal.module.css";

export const metadata: Metadata = {
  title: "ZKProofport Privacy Policy",
  description: "What personal information the ZKProofport app, proof portal, relay server, agent proving API and website process, and how.",
  alternates: { canonical: "https://zkproofport.com/privacy", languages: { ko: "https://zkproofport.com/privacy/ko" } },
};

function Rows({ rows }: { rows: [string, React.ReactNode][] }) {
  return <div className={legal.tableWrap}><table><tbody>{rows.map(([k, v]) => <tr key={k}><th scope="row">{k}</th><td>{v}</td></tr>)}</tbody></table></div>;
}

export default function Privacy() {
  return (
    <div className={styles.site}>
      <a href="#main" className={styles.skipLink}>Skip to content</a><Header />
      <main id="main" className={legal.legal}>
        <h1>Privacy Policy</h1>
        <p className={legal.meta}>Effective December 2, 2026</p>
        <nav className={legal.langs} aria-label="Legal"><Link href="/privacy" aria-current="page">Privacy</Link><Link href="/terms">Terms</Link><Link href="/privacy/ko" hrefLang="ko" lang="ko">한국어</Link></nav>

        <p>Masse Labs Inc. (&quot;the Company&quot;) operates the ZKProofport mobile app, the web proof portal (zkproofport.com/portal), the proof relay server, the agent proving API and the website zkproofport.com (together, &quot;the Service&quot;). We comply with the Personal Information Protection Act of the Republic of Korea and related laws. This English version is provided for convenience; if it differs from the <Link href="/privacy/ko" hrefLang="ko">Korean version</Link>, the Korean version prevails.</p>

        <section className={legal.summary} aria-labelledby="summary">
          <h2 id="summary">Summary</h2>
          <ul>
            <li>Zero-knowledge proofs are created <strong>on your own device (phone or browser)</strong>. The underlying data (wallet signatures, identity tokens, attestation data) is not sent to our servers.</li>
            <li>We do not create user accounts and do not permanently keep your wallet address or proof history on our servers.</li>
            <li>Services receive <strong>a proof of only the condition they need</strong> (for example, &quot;a KYC-verified wallet&quot; or &quot;holds an email at a given company domain&quot;).</li>
            <li>We do not sell your personal information or use it for advertising.</li>
          </ul>
        </section>

        <nav aria-label="Contents"><ol className={legal.toc}>
          <li><a href="#purpose">Purposes</a></li><li><a href="#items">What we process and how</a></li><li><a href="#retention">Retention and deletion</a></li><li><a href="#provision">Third parties and proof delivery</a></li><li><a href="#entrust">Processors</a></li><li><a href="#overseas">Transfers abroad</a></li><li><a href="#rights">Your rights</a></li><li><a href="#security">Security measures</a></li><li><a href="#cookies">Cookies</a></li><li><a href="#children">Children under 14</a></li><li><a href="#officer">Privacy officer</a></li><li><a href="#remedy">Remedies</a></li><li><a href="#changes">Changes</a></li>
        </ol></nav>

        <h2 id="purpose">Article 1 Purposes of processing</h2>
        <ol>
          <li><strong>Creating and delivering proofs:</strong> to create zero-knowledge proofs for requests you approve and deliver them to the requesting service</li>
          <li><strong>Preventing abuse:</strong> to confirm that a proof was made by an unmodified app on a real device</li>
          <li><strong>Agent proving API:</strong> to create proofs on our servers for API callers and to confirm their payments</li>
          <li><strong>Operations:</strong> to handle outages, security checks, usage statistics and inquiries</li>
        </ol>

        <h2 id="items">Article 2 What we process and how</h2>

        <h3>1. Wallet connection and public blockchain lookups</h3>
        <Rows rows={[
          ["Items", "Wallet address, wallet signatures"],
          ["How", <>Wallets connect through WalletConnect (Reown AppKit) or a browser wallet, and private keys never leave your wallet app. To find the attestations a proof needs (for example, a Coinbase verification or a GIWA Dojang), the app and portal <strong>look up public blockchains by your wallet address</strong>. Your wallet address and IP address reach the services queried (public blockchain nodes and attestation lookup services).</>],
          ["Where it is kept", "Your wallet address and proof history are stored only on your device, not on our servers."],
        ]} />

        <h3>2. Work email domain proofs (optional)</h3>
        <Rows rows={[
          ["Items", "The identity token (including your email address) from signing in with Google or Microsoft"],
          ["How", <>If you choose this feature, you sign in on Google&apos;s or Microsoft&apos;s own sign-in screen. The token is used <strong>only on your device</strong> as a private input to the proof, and only your email domain (for example, company.com) is revealed to the service. The token and your email address are not sent to our servers.</>],
        ]} />

        <h3>3. Proof requests and results (relay server)</h3>
        <Rows rows={[
          ["Items", "Proof request details (proof type, requested condition, where to send the result), the requester's IP address, proof results (proof, public inputs, per-service duplicate-prevention value)"],
          ["How", "The relay passes a requesting service's proof request to the app and returns the proof you approve. Request details and the requester's IP address are kept for 10 minutes and proof results for 5 minutes, then deleted automatically. A per-request completion marker (no personal information) is kept for 7 days so the same request is not processed twice."],
        ]} />

        <h3>4. Device integrity checks</h3>
        <Rows rows={[
          ["Items", "App integrity results (iOS App Attest, Android key attestation and Play Integrity results) and the check keys created on the device"],
          ["How", "Used only to confirm that a proof was made by an unmodified app on a real device. On some Android devices the relay decrypts the integrity result issued by Google and returns it to the app unchanged, without storing it."],
        ]} />

        <h3>5. Usage statistics and access logs</h3>
        <Rows rows={[
          ["Items", "Daily counts by proof type and result, the website that sent the request, the request scope name, country, server access records (time, partially masked IP address)"],
          ["How", "Used to check reliability and for operating statistics. Statistics contain no IP addresses, wallet addresses, request numbers or duplicate-prevention values. IP addresses and long identifiers in logs are partially masked."],
        ]} />

        <h3>6. Agent proving API (for developers and AI agents)</h3>
        <Rows rows={[
          ["Items", "Proof inputs sent by API callers, proof results, the paying wallet address and payment transaction details, natural-language requests (if the conversational feature is used)"],
          ["How", <>A service separate from the mobile app that creates proofs on our servers from the inputs API callers send. Proof results and task records are kept for 24 hours, and a result cache that avoids recomputing identical requests for 1 hour. If the conversational feature is used, the request text may be sent to AI model providers (Article 5).</>],
        ]} />

        <h3>7. Website visits</h3>
        <Rows rows={[
          ["Items", "Cookie identifiers, pages visited and time, browser and device type, country"],
          ["How", "Collected automatically by our visit statistics tool (Google Analytics). Article 9 explains how to refuse."],
        ]} />

        <h3>8. Inquiries</h3>
        <Rows rows={[["Items", "Email address, name (if given), contents of the inquiry"], ["How", "Used to answer email inquiries and record how they were handled."]]} />
        <p className={legal.note}>We do not collect resident registration numbers or other unique identification numbers. The app uses no visit statistics, advertising trackers or crash reporting tools.</p>

        <h2 id="retention">Article 3 Retention and deletion</h2>
        <div className={legal.tableWrap}><table>
          <thead><tr><th>Information</th><th>Retention</th></tr></thead>
          <tbody>
            <tr><td>Wallet address, proof history and settings on your device</td><td>Until you delete them in the app or uninstall the app (not kept on our servers)</td></tr>
            <tr><td>Proof request details and the requester&apos;s IP address</td><td>10 minutes</td></tr>
            <tr><td>Proof results (relay)</td><td>5 minutes</td></tr>
            <tr><td>Per-request completion marker</td><td>7 days</td></tr>
            <tr><td>Usage statistics (daily aggregates that do not identify individuals)</td><td>400 days</td></tr>
            <tr><td>Server access records</td><td>30 days</td></tr>
            <tr><td>Agent API proof results and task records / result cache</td><td>24 hours / 1 hour</td></tr>
            <tr><td>Agent API payment records</td><td>The period required by applicable law, such as the Act on Consumer Protection in Electronic Commerce</td></tr>
            <tr><td>Website visit records</td><td>According to the Google Analytics data retention setting</td></tr>
            <tr><td>Inquiry records</td><td>1 year after the inquiry is resolved</td></tr>
          </tbody>
        </table></div>
        <p>Information whose retention period has ended or whose purpose has been fulfilled is destroyed without delay: electronic files by a method that makes recovery impossible, paper by shredding or incineration.</p>

        <h2 id="provision">Article 4 Third parties and proof delivery</h2>
        <ol>
          <li>We do not provide your personal information to third parties, except where a law specifically requires it or an investigative authority requests it under legal procedures.</li>
          <li>A proof you approve is delivered, at your request, to the service that asked for it. What is delivered is the proof, its public inputs and a per-service duplicate-prevention value; the underlying data is not. How that service handles the proof is governed by its own privacy policy.</li>
          <li>If a service verifies the proof in a smart contract on a blockchain, the proof and the per-service duplicate-prevention value may be recorded on the blockchain. <strong>Blockchain records are public and cannot be deleted or changed by anyone, including us.</strong> They do not contain the underlying data.</li>
        </ol>

        <h2 id="entrust">Article 5 Processors</h2>
        <p>We entrust the following processing to these companies. Our contracts prohibit processing outside the entrusted work and require security measures, restrict sub-processing and set liability, and we supervise the processors.</p>
        <div className={legal.tableWrap}><table>
          <thead><tr><th>Processor</th><th>Entrusted work</th></tr></thead>
          <tbody>
            <tr><td>Google LLC (Google Cloud)</td><td>Running the relay server and agent proving API, keeping access records</td></tr>
            <tr><td>Google LLC, OpenAI, L.L.C.</td><td>Interpreting request text in the agent proving API&apos;s conversational feature</td></tr>
            <tr><td>Amazon Web Services, Inc. (Seoul region)</td><td>Hosting the website (zkproofport.com) and processing its access records</td></tr>
          </tbody>
        </table></div>
        <p className={legal.note}>Wallet connection (WalletConnect), work email sign-in (Google, Microsoft) and device integrity checks (Apple, Google) are services you use directly from those companies, and their own privacy policies apply.</p>

        <h2 id="overseas">Article 6 Transfers abroad</h2>
        <p>To operate the Service, personal information is transferred abroad as follows. If you do not want this, you can stop using the feature (or refuse cookies on the website) or ask us to stop processing; the feature will then be unavailable.</p>
        <div className={legal.tableWrap}><table>
          <thead><tr><th>Recipient</th><th>Country</th><th>Items</th><th>Purpose and retention</th></tr></thead>
          <tbody>
            <tr><td>Google LLC (Google Cloud)</td><td>United States</td><td>Article 2, items 3, 5 and 6</td><td>Running servers / as in Article 3</td></tr>
            <tr><td>Google LLC, OpenAI, L.L.C.</td><td>United States</td><td>Request text in the conversational feature</td><td>Interpreting requests / per each company&apos;s policy</td></tr>
            <tr><td>Google LLC (Google Analytics)</td><td>United States and others</td><td>Article 2, item 7</td><td>Website visit statistics / as in Article 3</td></tr>
          </tbody>
        </table></div>
        <p className={legal.note}>When and how: sent over the network when you use the Service. Privacy contacts: Google <a href="https://support.google.com/policies/contact/general_privacy_form" rel="noopener">privacy form</a>, OpenAI privacy@openai.com</p>

        <h2 id="rights">Article 7 Your rights</h2>
        <ol>
          <li>You may at any time ask to access, correct or delete your personal information, to stop its processing, or withdraw consent.</li>
          <li>Proof history on your device can be cleared or exported from the app&apos;s <strong>More</strong> screen, and uninstalling the app removes everything on the device. We do not create accounts, so there is no server account to delete.</li>
          <li>For other requests, contact us at the address in Article 11 and we will act without delay. A representative may make the request on your behalf with a power of attorney.</li>
          <li>Blockchain records under Article 4(3) cannot technically be deleted.</li>
        </ol>

        <h2 id="security">Article 8 Security measures</h2>
        <ul>
          <li><strong>Designed not to collect:</strong> proofs are created on your device, and the underlying data is not sent to our servers.</li>
          <li><strong>Short retention:</strong> the relay uses only self-expiring storage, with no database.</li>
          <li><strong>Encryption:</strong> all communication is encrypted with TLS.</li>
          <li><strong>Access control:</strong> server secrets are kept in a dedicated secret manager, and operator access is kept to a minimum.</li>
          <li><strong>Minimal logs:</strong> IP addresses and identifiers are masked in logs, and proof contents are not logged.</li>
          <li><strong>Internal controls:</strong> the number of staff handling personal information is kept to a minimum and they are trained regularly.</li>
        </ul>

        <h2 id="cookies">Article 9 Cookies</h2>
        <ol>
          <li>The website (zkproofport.com) uses cookies for visit statistics. The mobile app uses no cookies or visit statistics tools.</li>
          <li>You can refuse cookies in your browser settings, for example Chrome: Settings → Privacy and security → Third-party cookies; Safari: Settings → Privacy → Block all cookies. Refusing cookies does not affect your use of the website.</li>
        </ol>

        <h2 id="children">Article 10 Children under 14</h2>
        <p>The Service is intended for people aged 14 and over, and we do not knowingly process personal information of children under 14. If we learn that such information has been processed, we delete it without delay.</p>

        <h2 id="officer">Article 11 Privacy officer</h2>
        <Rows rows={[["Privacy officer", "Sooyoung Hyun (CEO)"], ["Contact", <a key="m" href="mailto:support@masselabs.com">support@masselabs.com</a>]]} />
        <p>Requests for access, inquiries, complaints and requests for relief can be sent to the contact above, and we will respond without delay.</p>

        <h2 id="remedy">Article 12 Remedies</h2>
        <ul>
          <li>Personal Information Infringement Report Center (KISA): 118, <a href="https://privacy.kisa.or.kr" rel="noopener">privacy.kisa.or.kr</a></li>
          <li>Personal Information Dispute Mediation Committee: 1833-6972, <a href="https://www.kopico.go.kr" rel="noopener">www.kopico.go.kr</a></li>
          <li>Supreme Prosecutors&apos; Office: 1301, <a href="https://www.spo.go.kr" rel="noopener">www.spo.go.kr</a></li>
          <li>Korean National Police Agency: 182, <a href="https://ecrm.police.go.kr" rel="noopener">ecrm.police.go.kr</a></li>
        </ul>

        <h2 id="changes">Article 13 Changes to this policy</h2>
        <p>This policy applies from December 2, 2026. If it changes, we will announce the change on the website at least 7 days before it takes effect (30 days for changes unfavorable to you).</p>
      </main>
    </div>
  );
}
