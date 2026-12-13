import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SEO } from '@/components/SEO';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PublicLayout, Prose, StartPracticeLink, QuickAnswer } from '@/components/PublicLayout';
import { calculateNetScore } from '@/lib/negativeMarking';

function Num({ id, label, value, onChange }: { id: string; label: string; value: number; onChange: (n: number) => void }) {
  return (
    <div className="space-y-1">
      <Label htmlFor={id}>{label}</Label>
      <Input id={id} type="number" inputMode="decimal" value={Number.isFinite(value) ? value : ''} onChange={(e) => onChange(parseFloat(e.target.value))} />
    </div>
  );
}

export default function NegativeMarkingPage() {
  const [correct, setCorrect] = useState(140);
  const [wrong, setWrong] = useState(25);
  const [plus, setPlus] = useState(4);
  const [minus, setMinus] = useState(1);
  const [total, setTotal] = useState(180);
  const r = calculateNetScore({ correct, wrong, marksPerCorrect: plus, marksPerWrong: minus, totalQuestions: total });

  return (
    <PublicLayout>
      <SEO title="NEET & JEE Negative Marking Calculator (+4 / −1)" description="Calculate raw marks for NEET or JEE Main practice with negative marking. See net marks, lost marks and accuracy, worked examples and official 2026 sources." breadcrumbs={[{ name: 'Negative Marking Calculator', path: '/neet-negative-marking-calculator' }]} />
      <Prose>
        <h1 className="text-3xl md:text-4xl font-bold">NEET & JEE Negative Marking Calculator</h1>
        <QuickAnswer updated="13 December 2026">NEET UG 2026 uses +4 for a correct answer, −1 for an incorrect answer and 0 for an unanswered question. JEE Main 2026 Paper 1 uses the same scheme for both MCQs and numerical-value questions. Enter your numbers below to calculate raw practice marks.</QuickAnswer>
        <p className="text-lg text-muted-foreground">Work out your net score in seconds and see exactly how many marks wrong answers are costing you.</p>

        <section aria-labelledby="calc" className="not-prose border rounded-lg bg-card p-5 space-y-4">
          <h2 id="calc" className="text-xl font-bold">Calculator</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <Num id="total" label="Total questions" value={total} onChange={setTotal} />
            <Num id="correct" label="Correct answers" value={correct} onChange={setCorrect} />
            <Num id="wrong" label="Wrong answers" value={wrong} onChange={setWrong} />
            <Num id="plus" label="Marks per correct" value={plus} onChange={setPlus} />
            <Num id="minus" label="Marks lost per wrong" value={minus} onChange={setMinus} />
          </div>
          {r.error ? (
            <p role="alert" className="text-destructive text-sm">{r.error}</p>
          ) : (
            <dl className="grid grid-cols-2 md:grid-cols-4 gap-3 text-center">
              {[['Net score', `${r.net} / ${r.maxScore}`], ['Marks lost', r.lost], ['Unattempted', r.unattempted], ['Accuracy', `${r.accuracy}%`]].map(([k, v]) => (
                <div key={k} className="border rounded-md p-3"><dt className="text-xs text-muted-foreground">{k}</dt><dd className="text-xl font-bold tabular-nums">{v}</dd></div>
              ))}
            </dl>
          )}
        </section>

        <h2>How negative marking works</h2>
        <p>Net score = (correct × marks per correct) − (wrong × marks lost per wrong). Unattempted questions score zero under the 2026 schemes described above. JEE Main is a computer-based examination, not an OMR-sheet examination; this calculator is for raw marks in practice and does not calculate NTA scores, percentiles, ranks or official results.</p>
        <p>Official exam rules can include special treatment for dropped questions or questions with multiple correct options. This simple calculator does not apply those exceptions, so always use the current bulletin and official answer-key notice for an actual examination result.</p>

        <h2>Worked example</h2>
        <p>A NEET student attempts 165 of 180 questions: 140 correct and 25 wrong. Score = 140 × 4 − 25 × 1 = 560 − 25 = <strong>535 out of 720</strong>. Those 25 wrong answers cost 125 marks in total: 100 they could have earned plus 25 deducted.</p>

        <h2>Compare two mock-test attempts</h2>
        <p>These illustrative attempts have the same 180 questions and 150 attempts. This makes it easier to see the effect of changing five wrong answers into correct answers.</p>
        <div className="overflow-x-auto not-prose">
          <table className="w-full min-w-[34rem] border-collapse text-sm">
            <caption className="text-left text-muted-foreground mb-2">Example comparison under the +4/−1 marking scheme</caption>
            <thead>
              <tr className="border-y bg-card">
                <th scope="col" className="text-left p-3">Measure</th>
                <th scope="col" className="text-right p-3">Attempt A</th>
                <th scope="col" className="text-right p-3">Attempt B</th>
              </tr>
            </thead>
            <tbody>
              {[
                ['Correct', '120', '125'],
                ['Wrong', '30', '25'],
                ['Blank', '30', '30'],
                ['Accuracy (correct ÷ attempted)', '80%', '83.3%'],
                ['Net score', '450 / 720', '475 / 720'],
              ].map(([label, a, b]) => (
                <tr key={label} className="border-b">
                  <th scope="row" className="text-left font-medium p-3">{label}</th>
                  <td className="text-right p-3 tabular-nums">{a}</td>
                  <td className="text-right p-3 tabular-nums">{b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p>Attempt B gains <strong>25 marks</strong>. Each answer that moves from wrong to correct adds the 4 marks earned and removes the 1-mark deduction: a five-mark improvement. Attempting more questions is not the reason for this gain because both attempts have 150 answered questions.</p>

        <h2>Understand the calculator results</h2>
        <h3>Accuracy is not the same as score percentage</h3>
        <p>On this calculator, <strong>accuracy = correct ÷ (correct + wrong) × 100</strong>. Blank questions are not attempts, so they do not appear in that denominator. Score percentage instead compares your net marks with the maximum marks. A student can have high accuracy but a low score if they leave many questions blank.</p>
        <h3>What “marks lost” includes</h3>
        <p>The calculator’s marks-lost figure combines the positive marks missed by answering wrongly and the negative-mark deduction. Under +4/−1, each wrong answer has a five-mark opportunity cost compared with answering it correctly. The direct deduction shown in the score formula is still only one mark.</p>
        <h3>Can a net score be below zero?</h3>
        <p>Yes. For example, 0 correct, 10 wrong and 170 blank gives 0 × 4 − 10 × 1 = <strong>−10 out of 720</strong>. A blank question has no direct deduction, but it also earns no positive marks.</p>

        <h2>When is guessing worth it?</h2>
        <p>With +4/−1 and four options, a pure random guess has an expected value of (¼ × 4) − (¾ × 1) = +0.25 marks. If you can confidently eliminate even one option, the expected value rises to about +0.67. Random guessing on many questions, however, adds risk and takes time from questions you can actually solve. Practise both approaches in mock tests and compare your results.</p>

        <h2>Reduce wrong answers in practice</h2>
        <ul>
          <li>Review every wrong answer after a test and note whether it was a concept, calculation or marking mistake.</li>
          <li>Run the <Link to="/neet-omr-mistakes">OMR mistakes checklist</Link> before submitting.</li>
          <li>Learn the full <Link to="/how-to-check-neet-omr-sheet">OMR checking method</Link> so your practice scores are reliable.</li>
        </ul>
        <h2>Official exam sources</h2>
        <ul>
          <li><a href="https://neet.nta.nic.in/document/information-bulletin-english/" target="_blank" rel="noopener noreferrer">NTA NEET UG 2026 information bulletin</a> — 180 compulsory questions, 720 marks, and +4/−1/0 marking.</li>
          <li><a href="https://jeemain.nta.nic.in/document/ib-2026/" target="_blank" rel="noopener noreferrer">NTA JEE Main 2026 information bulletin</a> — computer-based Paper 1 and +4/−1/0 marking for MCQs and numerical-value questions.</li>
        </ul>
        <StartPracticeLink />
        <h2>People also ask</h2>
        <h3>Is there negative marking in NEET?</h3>
        <p>Yes. In the 2026 bulletin, each wrong answer loses 1 mark and each correct answer gains 4. Check the bulletin and notices for your examination year.</p>
        <h3>Do unanswered questions lose marks?</h3>
        <p>No. An unanswered question scores 0 under both 2026 schemes described above. Whether to attempt a question is a separate risk decision.</p>
      </Prose>
    </PublicLayout>
  );
}
