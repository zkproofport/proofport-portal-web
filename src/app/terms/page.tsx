import type { Metadata } from "next";
import Link from "next/link";
import Header from "../components/Header";
import styles from "../product.module.css";
import legal from "../legal.module.css";

export const metadata: Metadata = {
  title: "ZKProofport Terms of Service",
  description: "The conditions for using ZKProofport and the rights and obligations of users and the Company.",
  alternates: { canonical: "https://zkproofport.com/terms", languages: { ko: "https://zkproofport.com/terms/ko" } },
};

export default function Terms() {
  return (
    <div className={styles.site}>
      <a href="#main" className={styles.skipLink}>Skip to content</a><Header />
      <main id="main" className={legal.legal}>
        <h1>Terms of Service</h1>
        <p className={legal.meta}>Effective December 2, 2026</p>
        <nav className={legal.langs} aria-label="Legal"><Link href="/privacy">Privacy</Link><Link href="/terms" aria-current="page">Terms</Link><Link href="/terms/ko" hrefLang="ko" lang="ko">한국어</Link></nav>
        <p>This English version is provided for convenience; if it differs from the <Link href="/terms/ko" hrefLang="ko">Korean version</Link>, the Korean version prevails.</p>

        <h2>Article 1 Purpose</h2>
        <p>These terms set out the conditions and procedures for using the ZKProofport mobile app, web proof portal, proof relay server, developer SDKs, agent proving API and website (together, &quot;the Service&quot;) provided by Masse Labs Inc. (&quot;the Company&quot;), and the rights, obligations and responsibilities of the Company and users.</p>

        <h2>Article 2 Definitions</h2>
        <ol>
          <li><strong>User:</strong> anyone who uses the Service under these terms, including individuals who create proofs and developers or businesses that request or receive proofs through the SDKs or API</li>
          <li><strong>Proof:</strong> a zero-knowledge proof that shows only that a requested condition is met (for example, a KYC-verified wallet or an email at a given domain), without revealing the user&apos;s information</li>
          <li><strong>Requesting service:</strong> a website, app, AI agent or smart contract that asks a user for a proof through ZKProofport</li>
          <li><strong>Duplicate-prevention value:</strong> a value used to confirm that a user takes part in the same requesting service only once. It differs for each requesting service.</li>
        </ol>

        <h2>Article 3 Effect and changes</h2>
        <ol>
          <li>These terms are posted on the website and take effect when a user uses the Service.</li>
          <li>The Company may change these terms within the limits of applicable law, announcing the effective date and the changes at least 7 days in advance (30 days for changes unfavorable to users).</li>
          <li>A user who does not agree to the changed terms may stop using the Service.</li>
        </ol>

        <h2>Article 4 The Service and fees</h2>
        <ol>
          <li>Creating proofs from information the user holds, such as wallet attestations or a work email domain, and delivering them to requesting services only when the user approves</li>
          <li>SDKs, verifier contracts and circuits for requesting services</li>
          <li>An agent proving API that lets developers and AI agents create proofs on our servers</li>
        </ol>
        <p>The mobile app and web proof portal are free. The agent proving API charges the fee shown at the time of the request, paid on a blockchain. <strong>Because blockchain payments cannot be reversed</strong>, they are not refunded except where a proof was not created due to the Company&apos;s fault.</p>

        <h2>Article 5 User obligations</h2>
        <p>Users must not:</p>
        <ol>
          <li>use another person&apos;s wallet, account or attestations to create a proof;</li>
          <li>forge or alter proofs or duplicate-prevention values, or try to get around participation limits;</li>
          <li>analyze or modify the app or servers to bypass security or interfere with the Service; or</li>
          <li>use the Service for unlawful purposes.</li>
        </ol>
        <p>Users must keep their wallet private keys and devices secure. The Company does not hold users&apos; private keys and cannot recover them.</p>

        <h2>Article 6 Company obligations</h2>
        <ol>
          <li>The Company complies with applicable law and these terms and strives to provide the Service reliably.</li>
          <li>The Company protects users&apos; personal information under its <Link href="/privacy">Privacy Policy</Link> and does not deliver proofs to requesting services without the user&apos;s approval.</li>
          <li>The Company handles users&apos; opinions and complaints without delay when they are justified.</li>
        </ol>

        <h2>Article 7 Nature of proofs and requesting services</h2>
        <ol>
          <li>A proof shows only whether a specific condition is met. The Company does not guarantee the accuracy of the external attestations a proof is based on (for example, an exchange&apos;s KYC verification).</li>
          <li>Decisions a requesting service makes based on a proof (signup, participation, allowing a transaction and so on) and the operation of that service are the requesting service&apos;s responsibility. The Company is not involved in transactions between requesting services and users, and does not initiate or broker transfers of virtual assets.</li>
          <li>If a requesting service verifies a proof on a blockchain, the proof and the duplicate-prevention value may remain on the blockchain, and no one can delete or change that record.</li>
        </ol>

        <h2>Article 8 Changes and interruptions</h2>
        <ol>
          <li>The Company may change all or part of the Service for operational or technical reasons and will announce important changes in advance.</li>
          <li>The Company may suspend the Service temporarily for maintenance, outages or policy changes of blockchain networks or external attestation services, natural disasters or other unavoidable reasons.</li>
          <li>The Company will announce the end of the Service 30 days in advance.</li>
        </ol>

        <h2>Article 9 Restrictions</h2>
        <p>The Company may restrict the use of the Service by a user who breaches Article 5. It will inform the user of the reason and period, and the user may object.</p>

        <h2>Article 10 Limitation of liability</h2>
        <ol>
          <li>The Company is not liable for damage caused by natural disasters, outages of external systems (blockchain networks, wallet services, external attestation services and others) or reasons attributable to the user, except in cases of the Company&apos;s intent or negligence.</li>
          <li>The Company is not liable for damage caused by a user failing to keep their wallet private keys or devices secure.</li>
          <li>The Company has no duty to intervene in disputes between requesting services and users and is not liable for resulting damage, except in cases of the Company&apos;s intent or negligence.</li>
        </ol>

        <h2>Article 11 Intellectual property and open source</h2>
        <p>Rights in the trademarks, designs and software of the Service belong to the Company or their lawful owners. Circuits, SDKs and other parts released as open source follow the licenses stated in their repositories.</p>

        <h2>Article 12 Disputes and jurisdiction</h2>
        <ol>
          <li>The Company and users will try in good faith to resolve disputes by consultation.</li>
          <li>Lawsuits over disputes not resolved by consultation are filed with the court having jurisdiction under the Civil Procedure Act of Korea, and the laws of the Republic of Korea apply.</li>
        </ol>

        <h2>Article 13 Contact</h2>
        <p>Questions about the Service: <a href="mailto:support@masselabs.com">support@masselabs.com</a></p>

        <h2>Addendum</h2>
        <p>These terms apply from December 2, 2026.</p>
      </main>
    </div>
  );
}
