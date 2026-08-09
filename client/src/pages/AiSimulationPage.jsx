import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Card } from '../components/common/Card';
import { Button } from '../components/common/Button';
import { Badge } from '../components/common/Badge';
import { Input } from '../components/common/Input';
import {
  Sparkles,
  Users,
  TrendingUp,
  Award,
  CheckCircle2,
  Send,
  Zap,
  ShieldCheck,
  AlertTriangle
} from 'lucide-react';

export const AiSimulationPage = () => {
  const { startupId } = useParams();
  const [active, setActive] = useState(false);
  const [sessionId, setSessionId] = useState('');
  const [currentQuestion, setCurrentQuestion] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(3);
  const [answer, setAnswer] = useState('');
  const [chatLog, setChatLog] = useState([]);
  const [loading, setLoading] = useState(false);
  const [scorecard, setScorecard] = useState(null);
  
  // Real-time metrics
  const [probability, setProbability] = useState(50);
  const [clarity, setClarity] = useState(60);
  const [confidence, setConfidence] = useState(65);

  const startInterview = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`/api/v1/ai/simulation/${startupId || 'startup_starlight_01'}/start`);
      if (res.data.success) {
        setSessionId(res.data.sessionId);
        setCurrentQuestion(res.data.nextQuestion);
        setCurrentIndex(res.data.currentQuestionIndex);
        setTotalQuestions(res.data.totalQuestions);
        setChatLog([{ type: 'bot', text: res.data.nextQuestion }]);
        setProbability(50);
        setClarity(60);
        setConfidence(65);
        setActive(true);
      }
    } catch (err) {
      console.error(err);
      const fallbackQ = "Why should Horizon Capital invest in your oncology diagnostics co-pilot today? What makes your diagnostic accuracy defensible?";
      setChatLog([{ type: 'bot', text: fallbackQ }]);
      setCurrentQuestion(fallbackQ);
      setActive(true);
    } finally {
      setLoading(false);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!answer.trim()) return;

    const userAns = answer;
    setAnswer('');
    setChatLog(prev => [...prev, { type: 'user', text: userAns }]);
    setLoading(true);

    try {
      const res = await axios.post(`/api/v1/ai/simulation/${startupId || 'startup_starlight_01'}/answer`, {
        sessionId,
        currentQuestionIndex: currentIndex,
        answer: userAns
      });

      if (res.data.success) {
        if (res.data.completed) {
          const finalScore = res.data.scorecard.overallScore;
          setScorecard({
            ...res.data.scorecard,
            investmentProbability: finalScore,
            verdict: finalScore >= 85 ? 'Highly Investable' : 'Needs Preparation Work'
          });
          setActive(false);
        } else if (res.data.isFollowUp) {
          setCurrentQuestion(res.data.followUpQuestion);
          setChatLog(prev => [
            ...prev,
            { type: 'bot', text: res.data.followUpQuestion }
          ]);
        } else {
          setCurrentQuestion(res.data.nextQuestion);
          setCurrentIndex(res.data.currentQuestionIndex);
          
          const evalData = res.data.evaluation;
          // Extract score number from string e.g. "7/10"
          const parsedScore = parseInt(evalData.score.split('/')[0]) * 10;
          setClarity(parsedScore);
          setConfidence(Math.min(100, parsedScore + 5));
          setProbability(prev => Math.min(98, Math.round((prev + parsedScore + parsedScore + 5) / 3)));

          setChatLog(prev => [
            ...prev,
            { type: 'system-eval', evaluation: evalData },
            { type: 'bot', text: res.data.nextQuestion }
          ]);
        }
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] pt-28 pb-16 px-4 max-w-5xl mx-auto space-y-8 text-left">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Badge variant="ai">AI Tools</Badge>
            <span className="text-xs text-[#CBD5E1]">Simulate VC Objections</span>
          </div>
          <h1 className="text-3xl font-extrabold text-white">AI Pitch Practice</h1>
          <p className="text-xs text-[#CBD5E1]">Pitch to a simulated VC partner and monitor real-time investment probability metrics</p>
        </div>
      </div>

      {!active && !scorecard && (
        <Card className="text-center p-12 max-w-2xl mx-auto space-y-6 bg-[#0E0F24]/50 border-purple-500/20">
          <div className="w-16 h-16 bg-purple-500/10 border border-purple-500/20 rounded-2xl flex items-center justify-center text-[#8B5CF6] mx-auto shadow-inner">
            <Users className="w-8 h-8" />
          </div>
          <h3 className="text-xl font-bold text-white">Practice Pitch Objection Handling</h3>
          <p className="text-xs text-[#CBD5E1] leading-relaxed">
            Obtain immediate AI analysis on your answers regarding product defensibility, FDA compliance runway, and unit economics.
          </p>
          <Button variant="ai" size="lg" icon={Sparkles} onClick={startInterview} isLoading={loading}>
            Start Practice
          </Button>
        </Card>
      )}

      {active && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Chat Window */}
          <div className="lg:col-span-2 flex flex-col h-[550px] bg-[#0B1220] border border-white/10 rounded-[20px] overflow-hidden shadow-2xl">
            {/* Topbar */}
            <div className="px-6 py-4 bg-[#020617]/60 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] flex items-center justify-center font-bold text-white text-xs">VC</div>
                <div>
                  <h4 className="text-xs font-bold text-white">Simulated Partner</h4>
                  <span className="text-[10px] text-[#10B981] flex items-center gap-1">● Boardroom active</span>
                </div>
              </div>
              <span className="text-[10px] text-[#64748B] font-semibold">Question {currentIndex + 1} of {totalQuestions}</span>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {chatLog.map((msg, i) => {
                if (msg.type === 'bot') {
                  return (
                    <div key={i} className="flex items-start gap-3 max-w-[85%]">
                      <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-[#8B5CF6] to-[#EC4899] flex items-center justify-center text-white text-xs shrink-0 font-bold">VC</div>
                      <div className="p-4 bg-[#1E293B] rounded-2xl rounded-tl-none border border-white/5 text-xs text-white leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  );
                } else if (msg.type === 'user') {
                  return (
                    <div key={i} className="flex items-start gap-3 justify-end max-w-[85%] ml-auto">
                      <div className="p-4 bg-gradient-to-r from-[#2563EB] to-[#7C3AED] rounded-2xl rounded-tr-none border border-white/5 text-xs text-white leading-relaxed">
                        {msg.text}
                      </div>
                    </div>
                  );
                } else if (msg.type === 'system-eval') {
                  const ev = msg.evaluation;
                  return (
                    <div key={i} className="p-5 bg-purple-950/20 border border-purple-500/25 rounded-2xl space-y-3.5 text-xs text-[#CBD5E1] text-left animate-in slide-in-from-bottom duration-200">
                      <div className="flex items-center justify-between border-b border-purple-500/10 pb-2">
                        <div className="flex items-center gap-2">
                          <Zap className="w-4 h-4 text-[#8B5CF6]" />
                          <span className="font-bold text-white uppercase tracking-wider text-[10px] font-mono">AI Pitch Coach Response Audit</span>
                        </div>
                        <span className="px-2 py-0.5 bg-[#8B5CF6]/15 border border-[#8B5CF6]/30 text-[#8B5CF6] text-xs font-mono font-bold rounded-lg">
                          Coach Score: {ev.score}
                        </span>
                      </div>

                      <div className="space-y-3">
                        {ev.acknowledgement && (
                          <p className="text-[#CBD5E1] italic">"{ev.acknowledgement}"</p>
                        )}

                        <div>
                          <span className="text-[10px] uppercase font-bold text-[#8B5CF6] block font-mono">Investor Assessment:</span>
                          <p className="text-[11px] text-white mt-1 leading-relaxed">{ev.reason}</p>
                        </div>
                        
                        {ev.missingInformation && ev.missingInformation.length > 0 && (
                          <div className="space-y-1">
                            <span className="text-[10px] uppercase font-bold text-rose-400 block font-mono">Areas to Strengthen:</span>
                            <ul className="list-disc list-inside pl-1 text-[11px] space-y-0.5 text-rose-300">
                              {ev.missingInformation.map((info, idx) => (
                                <li key={idx}>{info}</li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {ev.investorConcern && (
                          <div className="p-3 bg-red-950/15 border border-red-500/10 rounded-xl">
                            <span className="text-[10px] uppercase font-bold text-red-400 block font-mono">Potential Investor Concern:</span>
                            <p className="text-[11px] text-[#CBD5E1] mt-1 leading-relaxed">"{ev.investorConcern}"</p>
                          </div>
                        )}

                        {ev.improvementSuggestion && (
                          <div className="p-3 bg-emerald-950/15 border border-emerald-500/10 rounded-xl">
                            <span className="text-[10px] uppercase font-bold text-emerald-400 block font-mono">Improvement Guidance:</span>
                            <p className="text-[11px] text-[#CBD5E1] mt-1 leading-relaxed">{ev.improvementSuggestion}</p>
                          </div>
                        )}

                        {ev.improvedAnswer && (
                          <div className="p-3 bg-blue-950/15 border border-blue-500/10 rounded-xl">
                            <span className="text-[10px] uppercase font-bold text-blue-400 block font-mono">Suggested Improved Answer:</span>
                            <p className="text-[11px] text-white font-medium mt-1 leading-relaxed">"{ev.improvedAnswer}"</p>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                }
                return null;
              })}
            </div>

            {/* Input Footer */}
            <form onSubmit={handleSend} className="p-4 bg-[#020617]/60 border-t border-white/10 flex items-center gap-3">
              <input
                type="text"
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                placeholder="Formulate your pitch counter-argument..."
                disabled={loading}
                className="w-full bg-[#0B1220] border border-white/10 rounded-[14px] px-4 py-3 text-xs text-white focus:outline-none focus:border-[#8B5CF6]"
              />
              <button type="submit" disabled={loading || !answer.trim()} className="p-3 bg-[#8B5CF6] hover:bg-[#7C3AED] text-white rounded-xl transition-colors disabled:opacity-50">
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>

          {/* live gauges sidebar */}
          <div className="space-y-6">
            <Card>
              <h3 className="text-sm font-bold text-white mb-4">Boardroom Analytics</h3>
              
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#CBD5E1]">Investment Probability</span>
                    <span className="text-[#10B981] font-bold">{probability}%</span>
                  </div>
                  <div className="w-full bg-[#1E293B] h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-yellow-500 to-[#10B981] transition-all duration-500" style={{ width: `${probability}%` }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#CBD5E1]">Clarity</span>
                    <span className="text-[#3B82F6] font-bold">{clarity}%</span>
                  </div>
                  <div className="w-full bg-[#1E293B] h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-[#3B82F6] transition-all duration-500" style={{ width: `${clarity}%` }} />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-mono">
                    <span className="text-[#CBD5E1]">Confidence</span>
                    <span className="text-[#8B5CF6] font-bold">{confidence}%</span>
                  </div>
                  <div className="w-full bg-[#1E293B] h-2 rounded-full overflow-hidden">
                    <div className="h-full bg-[#8B5CF6] transition-all duration-500" style={{ width: `${confidence}%` }} />
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <h3 className="text-xs font-bold text-white uppercase tracking-wider mb-2">Live VC Stance</h3>
              <p className="text-xs text-[#CBD5E1] leading-relaxed">
                {probability >= 70 
                  ? 'Investor exhibits positive allocation interest. Address scaling barriers to secure approval.' 
                  : 'Stance is critical. Emphasize GTM defensibility and clinical pilot accuracy numbers.'}
              </p>
            </Card>
          </div>
        </div>
      )}

      {/* Final Scorecard */}
      {scorecard && (
        <Card className="max-w-3xl mx-auto p-8 border-emerald-500/20 bg-gradient-to-r from-emerald-950/20 via-[#0B1220] to-[#0B1220] rounded-[24px]">
          <div className="text-center space-y-3 mb-8">
            <div className="w-16 h-16 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-center justify-center text-[#10B981] mx-auto">
              <Award className="w-8 h-8 animate-bounce" />
            </div>
            <h2 className="text-2xl font-bold text-white">Simulation Completed!</h2>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-500/15 border border-emerald-500/30 rounded-full text-xs font-mono font-bold text-[#10B981]">
              <ShieldCheck className="w-4 h-4" /> Verdict: {scorecard.verdict}
            </div>
          </div>

          {/* Overall Score Banner */}
          <div className="bg-[#020617]/60 border border-white/5 rounded-2xl p-6 mb-8 text-center">
            <span className="text-[10px] text-[#CBD5E1] uppercase tracking-wider block mb-1 font-mono">Investment Readiness Score</span>
            <span className="text-4xl font-extrabold text-[#10B981]">{scorecard.overallScore} / 100</span>
          </div>

          <div className="space-y-6">
            {/* 7-Dimension Breakdown */}
            <div>
              <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4 font-mono border-b border-white/5 pb-2">
                Investor Criteria Evaluation Breakdown
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {Object.entries(scorecard.breakdown).map(([key, value]) => {
                  const titles = {
                    problemUnderstanding: 'Problem Understanding',
                    solution: 'Solution Validation',
                    marketOpportunity: 'Market Opportunity',
                    businessModel: 'Business Model Defensibility',
                    competition: 'Competition Defensibility',
                    growthStrategy: 'Growth Strategy',
                    fundingPlan: 'Funding & Allocation Plan'
                  };
                  return (
                    <div key={key} className="p-4 bg-white/5 border border-white/5 rounded-xl space-y-1">
                      <div className="flex justify-between items-center text-xs">
                        <span className="font-bold text-white">{titles[key] || key}</span>
                        <Badge variant="ai">{value.score}</Badge>
                      </div>
                      <p className="text-[11px] text-[#CBD5E1] leading-relaxed mt-1">{value.reason}</p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Final Diagnostic Output lists */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/5">
              <div className="space-y-4">
                <div>
                  <h5 className="text-[10px] uppercase font-bold text-emerald-400 block font-mono mb-2">1. Strongest Parts of Pitch:</h5>
                  <ul className="list-disc list-inside text-xs text-[#CBD5E1] space-y-1">
                    {scorecard.finalOutput.whatInvestorsWillLike.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-[10px] uppercase font-bold text-rose-400 block font-mono mb-2">2. Biggest Investor Concerns:</h5>
                  <ul className="list-disc list-inside text-xs text-[#CBD5E1] space-y-1">
                    {scorecard.finalOutput.investorConcerns.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-[10px] uppercase font-bold text-yellow-400 block font-mono mb-2">3. Missing Information:</h5>
                  <ul className="list-disc list-inside text-xs text-[#CBD5E1] space-y-1">
                    {scorecard.finalOutput.missingInformation.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <h5 className="text-[10px] uppercase font-bold text-emerald-400 block font-mono mb-2">4. Suggested Improvements:</h5>
                  <ul className="list-disc list-inside text-xs text-[#CBD5E1] space-y-1">
                    {scorecard.finalOutput.actionableImprovements.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h5 className="text-[10px] uppercase font-bold text-blue-400 block font-mono mb-2">5. Recommended Next Steps:</h5>
                  <ul className="list-disc list-inside text-xs text-[#CBD5E1] space-y-1">
                    {scorecard.finalOutput.recommendedChanges.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Mentor Rewrites Section */}
            {scorecard.finalOutput.weakSentences && scorecard.finalOutput.weakSentences.length > 0 && (
              <div className="pt-6 border-t border-white/5 space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                  💡 Pitch Polish: Sentences to Refine & Mentor Rewrites
                </h4>
                <div className="space-y-3">
                  {scorecard.finalOutput.weakSentences.map((sentence, idx) => (
                    <div key={idx} className="p-4 bg-[#020617]/50 border border-white/5 rounded-xl space-y-2 text-xs">
                      <div>
                        <span className="text-[10px] uppercase font-bold text-rose-400 block font-mono">Your Sentence:</span>
                        <p className="text-[#CBD5E1] italic mt-0.5">{sentence}</p>
                      </div>
                      <div className="pt-2 border-t border-white/5">
                        <span className="text-[10px] uppercase font-bold text-emerald-400 block font-mono">Suggested Rewrite:</span>
                        <p className="text-white font-medium mt-0.5">
                          {scorecard.finalOutput.rewrittenAnswers[idx] || "Provide specific numbers, target users, and expected results."}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-8 mt-8 border-t border-white/10 flex items-center justify-center">
            <Button variant="secondary" onClick={() => { setScorecard(null); setActive(false); }}>Run New Practice Session</Button>
          </div>
        </Card>
      )}
    </div>
  );
};
