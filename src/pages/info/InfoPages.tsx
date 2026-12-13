import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { PublicLayout, Prose, StartPracticeLink } from '@/components/PublicLayout';
import { CONTACT_EMAIL } from '@/lib/site';

export { CONTACT_EMAIL };
const UPDATED = '13 December 2026';

export function AboutPage() {
  return (
    <PublicLayout>
      <SEO title="About Smart AI OMR Analysis" description="Who builds Smart AI OMR Analysis, why it exists, and how the free OMR checker helps NEET and JEE students practise exam-day marking." breadcrumbs={[{ name: 'About', path: '/about' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">About Smart AI OMR Analysis</h1>
        <p className="text-sm text-muted-foreground">Last updated: <time dateTime="2026-12-13">{UPDATED}</time></p>
        <p className="text-lg text-muted-foreground">Smart AI OMR Analysis is a free practice tool that helps students fill, check and learn from OMR answer sheets before the real exam.</p>
        <h2>Key facts</h2>
        <ul>
          <li><strong>Name:</strong> Smart AI OMR Analysis</li>
          <li><strong>Made by:</strong> Pankaj Saini (Saini Techlabs), India</li>
          <li><strong>What it does:</strong> Checks practice OMR sheets and calculates scores with negative marking</li>
          <li><strong>Exams:</strong> NEET UG, JEE Main and other multiple-choice practice tests</li>
          <li><strong>Price:</strong> Free for students</li>
          <li><strong>Contact:</strong> pankajsaini636741@gmail.com</li>
        </ul>
        <h2>Why we built it</h2>
        <p>In an OMR-based mock or examination, a correct answer marked in the wrong circle can lose marks. Many students practise solving questions but rarely practise transferring answers accurately. This tool lets you take a timed test on a digital OMR-style sheet, enter the answer key, and see your score with negative marking applied. JEE Main and CUET are computer-based examinations, so this workflow is for coaching mocks and answer review rather than the official test interface.</p>
        <h2>What you can do</h2>
        <ul>
          <li>Create OMR sheets with your own number of questions, options and marking scheme.</li>
          <li>Take timed practice tests and get an instant score, accuracy and subject-wise breakdown.</li>
          <li>Track progress over time and ask the AI study assistant about weak topics.</li>
          <li>Download a free printable <Link to="/free-neet-omr-sheet-pdf">NEET OMR sheet PDF</Link>.</li>
        </ul>
        <h2>Who runs it</h2>
        <p>The site is created and maintained by Pankaj Saini (Saini Techlabs) in India. It is an independent practice tool and is not affiliated with the National Testing Agency (NTA) or any exam body. Always follow the official instructions published for your exam.</p>
        <h2>How we keep it accurate</h2>
        <p>Scores are calculated from the answer key and marking scheme you enter. Our guides are reviewed when exam patterns change; if you spot a mistake, please <Link to="/contact">contact us</Link>.</p>
        <h2>Editorial review and corrections</h2>
        <p>Pankaj Saini writes and maintains the public OMR guides for this site. Worked examples are illustrative teaching examples, not reports of real student performance. Guides distinguish current app capabilities from features that are not available, including photo-based sheet scanning.</p>
        <p>Exam-pattern statements are checked against official exam instructions when the guides are reviewed. Because exam authorities can revise their rules, the official information bulletin for your year always takes priority. AI-generated study feedback can also make mistakes and should be checked against the question, answer explanation or a teacher.</p>
        <p>Correction requests should include the page address and the statement that needs review. We check the claim, update the page where needed and revise its visible review date. Use the <Link to="/contact">contact page</Link> to send a correction.</p>
        <StartPracticeLink />
      </Prose>
    </PublicLayout>
  );
}

export function ContactPage() {
  return (
    <PublicLayout>
      <SEO title="Contact Smart AI OMR Analysis" description="Contact Pankaj Saini about the OMR checker, account or data requests, guide corrections, technical problems and public-review reports." breadcrumbs={[{ name: 'Contact', path: '/contact' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">Contact us</h1>
        <p className="text-sm text-muted-foreground">Last updated: <time dateTime="2026-12-13">{UPDATED}</time></p>
        <p className="text-lg text-muted-foreground">Email Pankaj Saini, the site maintainer, about technical problems, account or data requests, guide corrections and public reviews.</p>
        <h2>Email</h2>
        <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <p>Include only the information needed to investigate your request. Never send your password or one-time sign-in code.</p>
        <h2>What to include</h2>
        <ul>
          <li><strong>Technical problem:</strong> the page address, your device and browser, the approximate time, and the exact error message.</li>
          <li><strong>Account or data request:</strong> the email used for a full account and whether you want help, a copy or deletion. For a guest account, include the name and class entered and the approximate date it was created.</li>
          <li><strong>Guide correction:</strong> the public page address, the statement that needs review, and an official source when one is available.</li>
          <li><strong>Public-review report:</strong> use the Report link below the review, or include its reviewer name, date, comment and the reason for your report.</li>
        </ul>
        <h2>Before emailing</h2>
        <p>The guides below answer common questions about checking responses and negative marking. Account-specific information is not posted publicly.</p>
        <ul>
          <li><Link to="/how-to-check-neet-omr-sheet">How to check a NEET OMR sheet</Link></li>
          <li><Link to="/neet-negative-marking-calculator">Negative marking calculator</Link></li>
          <li><Link to="/privacy-policy">Privacy policy and data choices</Link></li>
        </ul>
      </Prose>
    </PublicLayout>
  );
}

export function PrivacyPage() {
  return (
    <PublicLayout>
      <SEO title="Privacy Policy | Smart AI OMR Analysis" description="How Smart AI OMR Analysis handles accounts, practice data, public reviews, AI requests, analytics, advertising and deletion requests." breadcrumbs={[{ name: 'Privacy Policy', path: '/privacy-policy' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: <time dateTime="2026-12-13">{UPDATED}</time></p>
        <p>This policy explains how Pankaj Saini (Saini Techlabs), the maintainer of Smart AI OMR Analysis, handles information when you use the website.</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Account details</strong> you enter, such as name, class, school, country, phone or email. Guest accounts and full email accounts are supported.</li>
          <li><strong>Practice data</strong>: OMR sheets, answer keys, responses, timing and results you create.</li>
          <li><strong>Reviews and messages</strong>: review ratings and comments, AI study-assistant messages, study-group content and support requests you choose to submit.</li>
          <li><strong>Usage data</strong>: pages visited, approximate interaction events, device and browser information collected through our analytics tools.</li>
        </ul>
        <h2>How information is stored and used</h2>
        <p>Some practice information is stored in your browser so the app can work on your device. When account sync is available, information is also stored in our Lovable Cloud backend to run your account, sync tests, calculate results and analytics, provide study features and keep the service secure. We do not sell your personal information.</p>
        <h2>Public reviews</h2>
        <p>If you submit a review, your first name, rating, comment and submission date may be displayed publicly. Reviews require a full account and at least one completed practice test. Do not include your phone number, email address or other private information. You can edit or delete your own review, and you can report another review through the <Link to="/contact">contact page</Link>.</p>
        <h2>AI features</h2>
        <p>Messages and relevant practice information you choose to send to an AI feature are processed by an AI provider to generate feedback. AI output can be wrong. Do not send passwords, identity documents, health information or other sensitive personal information.</p>
        <h2>Analytics, advertising and browser storage</h2>
        <p>We use Google Analytics to understand site use and Google AdSense to provide advertising. The site also uses browser storage for sign-in and app data. Google and its partners may use cookies or similar technologies to measure traffic and serve or personalise ads, subject to your choices and applicable consent settings.</p>
        <p>You can manage personalised advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. Read <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.</p>
        <h2>Service providers</h2>
        <p>We rely on Lovable Cloud for application hosting and data services, AI providers for requested AI feedback, and Google for analytics and advertising. These providers process information to supply their services under their own terms and privacy documentation.</p>
        <h2>Your choices and deletion</h2>
        <p>You can edit your profile and use available app controls to delete individual practice records or your own review. Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> to request a copy or deletion of account-held data. Browser-only copies are not removed by a cloud deletion request; clear this site’s browser data on each device you have used.</p>
        <h2>Security and children</h2>
        <p>We use access controls to protect account data, but no online service can guarantee absolute security. The service is designed for school and college students. If you are under 13, use it only with a parent or guardian’s permission.</p>
        <h2>Changes and contact</h2>
        <p>We will update this page when our practices change and revise the date above. Questions and data requests can be sent through the <Link to="/contact">contact page</Link>.</p>
      </Prose>
    </PublicLayout>
  );
}

export function TermsPage() {
  return (
    <PublicLayout>
      <SEO title="Terms of Use | Smart AI OMR Analysis" description="Rules for accounts, practice results, public reviews, AI features and acceptable use of Smart AI OMR Analysis." breadcrumbs={[{ name: 'Terms of Use', path: '/terms' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">Terms of Use</h1>
        <p className="text-sm text-muted-foreground">Last updated: <time dateTime="2026-12-13">{UPDATED}</time></p>
        <h2>Practice tool only</h2>
        <p>Smart AI OMR Analysis is an independent practice tool, not an official examination service. Scores depend on the answer key and marking scheme you enter and are not official results. We are not affiliated with NTA or any exam authority.</p>
        <p>You currently enter responses manually or copy them from a paper practice sheet. Photo upload and OMR photo scanning are not available. JEE Main and CUET are computer-based examinations; OMR-style workflows for them are intended for coaching mocks and answer review.</p>
        <h2>Your account and content</h2>
        <p>Keep your sign-in details private. You are responsible for the answer keys, messages and other content you add. Do not rely on a shared device to keep guest or browser-only information private.</p>
        <h2>Public reviews</h2>
        <p>Reviews require a full account and a completed practice test. By submitting one, you allow us to display your first name, rating, comment and submission date on the site. You can edit or delete your own review.</p>
        <p>Do not submit links, promotions, spam, abuse, unlawful material or another person’s private information. Automated checks may reject content, and reported or inappropriate reviews may be hidden or removed.</p>
        <h2>Acceptable use</h2>
        <p>Do not attempt to access another user’s data, create spam or automated accounts, scrape the service, interfere with its operation, upload unlawful content or manipulate rankings or review scores.</p>
        <h2>AI and third-party services</h2>
        <p>AI-generated feedback can be inaccurate and is not a substitute for a teacher, official answer explanation or examination notice. Google Analytics, Google AdSense and external exam-source links are provided by third parties with their own terms.</p>
        <h2>Availability and changes</h2>
        <p>Features may be changed, suspended or withdrawn. The service is provided “as is”; we work to keep it accurate and available but cannot guarantee uninterrupted access or error-free results.</p>
        <h2>Contact</h2>
        <p>Questions about these terms can be sent to <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> or through the <Link to="/contact">contact page</Link>.</p>
      </Prose>
    </PublicLayout>
  );
}
