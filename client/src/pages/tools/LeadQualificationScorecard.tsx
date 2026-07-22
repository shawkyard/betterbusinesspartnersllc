/**
 * Lead Qualification Scorecard — AI Growth Lab Tool
 */
import { useState } from 'react';
import { Link } from 'wouter';
import { ArrowRight, ArrowLeft, CheckCircle, Star, AlertTriangle, XCircle } from 'lucide-react';

interface Question {
  id: string;
  question: string;
  options: { label: string; score: number }[];
}

const QUESTIONS: Question[] = [
  {
    id: 'budget',
    question: 'Does the prospect have a defined budget?',
    options: [
      { label: 'Yes, confirmed budget in range', score: 25 },
      { label: 'Budget exists but not confirmed', score: 15 },
      { label: 'Exploring options, budget unclear', score: 8 },
      { label: 'No budget / price shopping only', score: 0 },
    ],
  },
  {
    id: 'authority',
    question: 'Who are you talking to?',
    options: [
      { label: 'Decision maker (owner / CEO / director)', score: 25 },
      { label: 'Strong influencer with access to decision maker', score: 15 },
      { label: 'Influencer but limited access', score: 8 },
      { label: 'No access to decision maker', score: 0 },
    ],
  },
  {
    id: 'need',
    question: 'How urgent is their need?',
    options: [
      { label: 'Active pain — needs solution now', score: 25 },
      { label: 'Growing problem — wants to solve in 30–60 days', score: 18 },
      { label: 'Future need — planning for next quarter', score: 10 },
      { label: 'Just exploring — no urgency', score: 2 },
    ],
  },
  {
    id: 'timeline',
    question: 'What is their decision timeline?',
    options: [
      { label: 'Ready to decide this week', score: 25 },
      { label: 'Decision in 2–4 weeks', score: 18 },
      { label: 'Decision in 1–3 months', score: 10 },
      { label: 'No timeline / just researching', score: 2 },
    ],
  },
];

function getScoreLabel(score: number): { label: string; color: string; icon: React.ReactNode; action: string } {
  if (score >= 80) return { label: 'Hot Lead — Priority Follow-Up', color: '#22C55E', icon: <Star size={20} color="#22C55E" />, action: 'Call within 1 hour. Prepare a custom proposal. This lead is ready to buy.' };
  if (score >= 55) return { label: 'Warm Lead — Active Nurture', color: '#F97316', icon: <CheckCircle size={20} color="#F97316" />, action: 'Follow up within 24 hours. Send case study and schedule a discovery call.' };
  if (score >= 30) return { label: 'Cool Lead — Long-Term Nurture', color: '#EAB308', icon: <AlertTriangle size={20} color="#EAB308" />, action: 'Add to monthly nurture sequence. Check back in 30–60 days.' };
  return { label: 'Cold Lead — Deprioritize', color: '#EF4444', icon: <XCircle size={20} color="#EF4444" />, action: 'Add to long-term drip. Don\'t invest heavy resources until situation changes.' };
}

export default function LeadQualificationScorecard() {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [prospectName, setProspectName] = useState('');

  const totalScore = Object.values(answers).reduce((a, b) => a + b, 0);
  const answeredAll = Object.keys(answers).length === QUESTIONS.length;
  const scoreInfo = getScoreLabel(totalScore);

  return (
    <div style={{ background: '#080810', minHeight: '100vh' }}>
      <div style={{ paddingTop: '80px' }}>
        <div style={{ background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)', padding: '60px 24px 40px', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 14px', marginBottom: '20px' }}>
            <Star size={14} color="#F97316" />
            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: '#F97316' }}>AI-Powered · Sales Intelligence</span>
          </div>
          <h1 style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: 'clamp(28px, 5vw, 48px)', color: 'white', margin: '0 0 16px', lineHeight: 1.1 }}>
            Lead Qualification <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Scorecard</span>
          </h1>
          <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '18px', color: 'rgba(255,255,255,0.6)', maxWidth: '560px', margin: '0 auto', lineHeight: 1.6 }}>
            Score any lead in 60 seconds using the BANT framework — and know exactly how much time to invest in them.
          </p>
        </div>

        <div style={{ maxWidth: '720px', margin: '0 auto', padding: '0 24px 80px' }}>
          <div style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '20px', padding: '40px' }}>

            {!submitted ? (
              <div>
                <div style={{ marginBottom: '28px' }}>
                  <label style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '13px', color: 'rgba(255,255,255,0.7)', display: 'block', marginBottom: '8px' }}>Prospect Name (optional)</label>
                  <input value={prospectName} onChange={e => setProspectName(e.target.value)} placeholder="e.g. John Smith — ABC Roofing" style={{ width: '100%', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px', padding: '12px 16px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', outline: 'none', boxSizing: 'border-box' }} />
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                  {QUESTIONS.map((q, qi) => (
                    <div key={q.id}>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '4px' }}>
                        {qi + 1}. {q.question}
                      </div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '12px' }}>BANT: {['Budget', 'Authority', 'Need', 'Timeline'][qi]}</div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        {q.options.map(opt => (
                          <button key={opt.label} onClick={() => setAnswers(a => ({ ...a, [q.id]: opt.score }))} style={{ background: answers[q.id] === opt.score ? 'rgba(249,115,22,0.15)' : 'rgba(255,255,255,0.03)', border: `1px solid ${answers[q.id] === opt.score ? 'rgba(249,115,22,0.5)' : 'rgba(255,255,255,0.08)'}`, borderRadius: '10px', padding: '12px 16px', color: answers[q.id] === opt.score ? '#F97316' : 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', cursor: 'pointer', textAlign: 'left', transition: 'all 0.2s', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                            <span>{opt.label}</span>
                            <span style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '12px', color: answers[q.id] === opt.score ? '#F97316' : 'rgba(255,255,255,0.3)' }}>{opt.score} pts</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Score preview */}
                <div style={{ marginTop: '28px', background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '14px', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginBottom: '4px' }}>Current Score</div>
                    <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '36px', color: answeredAll ? scoreInfo.color : 'white' }}>{totalScore}<span style={{ fontSize: '18px', color: 'rgba(255,255,255,0.4)' }}>/100</span></div>
                  </div>
                  <button onClick={() => setSubmitted(true)} disabled={!answeredAll} style={{ background: answeredAll ? 'linear-gradient(135deg, #F97316, #ea580c)' : 'rgba(255,255,255,0.08)', border: 'none', borderRadius: '12px', padding: '14px 24px', color: answeredAll ? 'white' : 'rgba(255,255,255,0.3)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '15px', cursor: answeredAll ? 'pointer' : 'not-allowed', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    Score This Lead <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <div style={{ marginBottom: '12px' }}>{scoreInfo.icon}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '64px', color: scoreInfo.color, lineHeight: 1 }}>{totalScore}</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '12px', color: 'rgba(255,255,255,0.4)', marginBottom: '8px' }}>out of 100</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '22px', color: scoreInfo.color }}>{scoreInfo.label}</div>
                  {prospectName && <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>for {prospectName}</div>}
                </div>

                <div style={{ background: 'rgba(255,255,255,0.04)', border: `1px solid ${scoreInfo.color}33`, borderRadius: '14px', padding: '20px', marginBottom: '24px' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '14px', color: scoreInfo.color, marginBottom: '8px' }}>Recommended Action</div>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '15px', color: 'rgba(255,255,255,0.8)', lineHeight: 1.6 }}>{scoreInfo.action}</div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '28px' }}>
                  {QUESTIONS.map((q, qi) => (
                    <div key={q.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: '10px' }}>
                      <div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '11px', color: 'rgba(255,255,255,0.4)', marginBottom: '2px' }}>{['Budget', 'Authority', 'Need', 'Timeline'][qi]}</div>
                        <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>{q.options.find(o => o.score === answers[q.id])?.label || 'Not answered'}</div>
                      </div>
                      <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '18px', color: answers[q.id] >= 20 ? '#22C55E' : answers[q.id] >= 10 ? '#F97316' : '#EF4444' }}>{answers[q.id] || 0}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                  <button onClick={() => { setSubmitted(false); setAnswers({}); setProspectName(''); }} style={{ flex: 1, background: 'transparent', border: '1px solid rgba(255,255,255,0.15)', borderRadius: '10px', padding: '12px', color: 'rgba(255,255,255,0.6)', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 600, fontSize: '14px', cursor: 'pointer' }}>Score Another Lead</button>
                </div>

                <div style={{ background: 'linear-gradient(135deg, rgba(249,115,22,0.12), rgba(249,115,22,0.05))', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '16px', padding: '28px', textAlign: 'center' }}>
                  <div style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 800, fontSize: '20px', color: 'white', marginBottom: '8px' }}>Want This Automated in Your CRM?</div>
                  <p style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.6)', marginBottom: '20px' }}>Better Business Partners can build an automated lead scoring system that qualifies every lead the moment they come in — no manual work needed.</p>
                  <Link href="/request"><button style={{ background: 'linear-gradient(135deg, #F97316, #ea580c)', border: 'none', borderRadius: '12px', padding: '14px 32px', color: 'white', fontFamily: "'Plus Jakarta Sans', sans-serif", fontWeight: 700, fontSize: '16px', cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>Build My Lead Scoring System <ArrowRight size={16} /></button></Link>
                </div>
              </div>
            )}
          </div>
          <div style={{ textAlign: 'center', marginTop: '24px' }}>
            <Link href="/ai-growth-lab" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", fontSize: '14px', color: 'rgba(255,255,255,0.4)', textDecoration: 'none' }}>← Back to AI Growth Lab</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
