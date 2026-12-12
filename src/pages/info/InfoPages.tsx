import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { PublicLayout, Prose, StartPracticeLink } from '@/components/PublicLayout';

export const CONTACT_EMAIL = 'pankajsaini636741@gmail.com';
const UPDATED = '12 December 2026';

export function AboutPage() {
  return (
    <PublicLayout>
      <SEO title="About Smart AI OMR Analysis" description="Who builds Smart AI OMR Analysis, why it exists, and how the free OMR checker helps NEET and JEE students practise exam-day marking." breadcrumbs={[{ name: 'About', path: '/about' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">About Smart AI OMR Analysis</h1>
        <p className="text-sm text-muted-foreground">Last updated: <time dateTime="2026-12-12">{UPDATED}</time></p>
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
        <p>In NEET and JEE, a correct answer marked in the wrong circle costs the same as a wrong answer. Most students practise solving questions but rarely practise the OMR sheet itself. This tool lets you take a timed test on a digital OMR sheet, enter the answer key, and see your score with negative marking applied.</p>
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
      <SEO title="Contact Smart AI OMR Analysis" description="Get help with the Smart AI OMR checker, report a problem, or send feedback to the team." breadcrumbs={[{ name: 'Contact', path: '/contact' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">Contact us</h1>
        <p className="text-sm text-muted-foreground">Last updated: <time dateTime="2026-12-12">{UPDATED}</time></p>
        <p className="text-lg text-muted-foreground">Questions, bug reports, corrections to our guides, or account deletion requests — we read every message.</p>
        <h2>Email</h2>
        <p><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
        <p>For account-specific help, include the email or phone you signed in with and a description of what happened. Never send your password or one-time sign-in code. For a content correction, include the public page address and the statement you believe is wrong.</p>
        <h2>Helpful links</h2>
        <ul>
          <li><Link to="/how-to-check-neet-omr-sheet">How to check a NEET OMR sheet</Link></li>
          <li><Link to="/neet-negative-marking-calculator">Negative marking calculator</Link></li>
          <li><Link to="/privacy-policy">Privacy policy</Link></li>
        </ul>
      </Prose>
    </PublicLayout>
  );
}

export function PrivacyPage() {
  return (
    <PublicLayout>
      <SEO title="Privacy Policy | Smart AI OMR Analysis" description="What data Smart AI OMR Analysis collects, how it is used, advertising cookies, and how to delete your data." breadcrumbs={[{ name: 'Privacy Policy', path: '/privacy-policy' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">Privacy Policy</h1>
        <p className="text-sm text-muted-foreground">Last updated: {UPDATED}</p>
        <h2>Information we collect</h2>
        <ul>
          <li><strong>Account details</strong> you enter, such as name, class, school, phone or email.</li>
          <li><strong>Practice data</strong>: OMR sheets, answer keys, responses and results you create.</li>
          <li><strong>Usage data</strong>: pages visited, device and browser type, used to improve the site.</li>
        </ul>
        <h2>How we use it</h2>
        <p>To run your account, save and sync your tests across devices, calculate scores and analytics, answer AI assistant questions, and keep the service secure. We do not sell your personal information.</p>
        <h2>AI assistant</h2>
        <p>Messages you send to the AI study assistant are processed by an AI provider to generate a reply. Do not share sensitive personal information in chat.</p>
        <h2>Advertising and cookies</h2>
        <p>We use Google AdSense to show ads. Google and its partners use cookies to serve ads based on your visits to this and other websites. You can opt out of personalised advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">Google Ads Settings</a>. Learn more in <a href="https://policies.google.com/technologies/ads" target="_blank" rel="noopener noreferrer">how Google uses data from partner sites</a>.</p>
        <h2>Children</h2>
        <p>The service is designed for school and college students. If you are under 13, use it only with a parent or guardian's permission.</p>
        <h2>Your choices</h2>
        <p>You can edit your profile in the app, or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> to request a copy or deletion of your data.</p>
        <h2>Changes</h2>
        <p>We will update this page when our practices change and revise the date above.</p>
      </Prose>
    </PublicLayout>
  );
}

export function TermsPage() {
  return (
    <PublicLayout>
      <SEO title="Terms of Use | Smart AI OMR Analysis" description="The rules for using the Smart AI OMR Analysis practice tool." breadcrumbs={[{ name: 'Terms of Use', path: '/terms' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">Terms of Use</h1>
        <p className="text-sm text-muted-foreground">Last updated: {UPDATED}</p>
        <h2>Practice tool only</h2>
        <p>Smart AI OMR Analysis is for exam practice. Scores depend on the answer key and marking scheme you enter and are not official results. We are not affiliated with NTA or any exam authority.</p>
        <h2>Your account</h2>
        <p>Keep your sign-in details private. You are responsible for the content you add, such as answer keys and chat messages.</p>
        <h2>Acceptable use</h2>
        <p>Do not misuse the service, attempt to access other users' data, upload unlawful content, or manipulate the leaderboard.</p>
        <h2>No warranty</h2>
        <p>The service is provided "as is". We work to keep it accurate and available but cannot guarantee it will be error-free.</p>
        <h2>Contact</h2>
        <p>Questions about these terms: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </Prose>
    </PublicLayout>
  );
}
