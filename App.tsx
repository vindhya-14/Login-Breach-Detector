
import React, { useState, useCallback } from 'react';
import { Header } from './components/Header';
import { EmailForm } from './components/EmailForm';
import SecurityScore from './components/SecurityScore';
import { BreachResults } from './components/BreachResults';
import { SecurityRecommendations } from './components/SecurityRecommendations';
import { FaqModal } from './components/FaqModal';
import { BookOpenIcon, LightBulbIcon } from './components/Icons';
import { checkEmailBreaches } from './services/hibpService';
import { getPersonalizedAdvice } from './services/geminiService';
import type { Breach, AiAdvice, AppStatus } from './types';

const App: React.FC = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<AppStatus>('idle');
  const [breaches, setBreaches] = useState<Breach[]>([]);
  const [aiAdvice, setAiAdvice] = useState<AiAdvice | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isFaqOpen, setIsFaqOpen] = useState(false);

  const calculateScore = (foundBreaches: Breach[]): number => {
    if (foundBreaches.length === 0) return 100;
    let score = 100;
    score -= foundBreaches.length * 10;
    const passwordBreaches = foundBreaches.filter(b => b.DataClasses.includes('Passwords')).length;
    score -= passwordBreaches * 15;
    return Math.max(0, score);
  };

  const handleCheckEmail = useCallback(async (emailToCheck: string) => {
    setEmail(emailToCheck);
    setStatus('loading');
    setError(null);
    setBreaches([]);
    setAiAdvice(null);

    try {
      const foundBreaches = await checkEmailBreaches(emailToCheck);
      setBreaches(foundBreaches);

      if (foundBreaches.length > 0) {
        setStatus('generating-advice');
        const advice = await getPersonalizedAdvice(foundBreaches);
        setAiAdvice(advice);
      }
      
      setStatus('results');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unknown error occurred.';
      console.error(errorMessage);
      setError(`Failed to process your request. ${errorMessage}`);
      setStatus('error');
    }
  }, []);
  
  const resetState = () => {
    setStatus('idle');
    setEmail('');
    setBreaches([]);
    setAiAdvice(null);
    setError(null);
  };

  const score = calculateScore(breaches);

  return (
    <div className="min-h-screen bg-brand-dark font-sans antialiased">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        {status === 'idle' && (
          <div className="animate-fade-in text-center">
            <h2 className="text-2xl md:text-3xl font-bold text-brand-light mb-4">Has Your Account Been Compromised?</h2>
            <p className="text-lg text-slate-300 mb-8">Enter your email address to check for data breaches and get an AI-powered security action plan.</p>
          </div>
        )}

        <EmailForm onSubmit={handleCheckEmail} isLoading={status === 'loading' || status === 'generating-advice'} currentStatus={status} />
        
        {error && (
          <div className="mt-6 p-4 bg-red-900/50 border border-brand-danger text-brand-danger rounded-lg text-center animate-fade-in">
            <p>{error}</p>
          </div>
        )}

        {status === 'results' && (
          <div className="mt-10 animate-slide-in-up">
             <button onClick={resetState} className="mb-6 text-brand-accent hover:text-cyan-200 transition-colors">
                &larr; Check another email
            </button>
            <SecurityScore score={score} email={email} />
            {breaches.length > 0 ? (
              <>
                <BreachResults breaches={breaches} />
                {aiAdvice && <SecurityRecommendations advice={aiAdvice} />}
              </>
            ) : (
              <div className="mt-8 text-center p-8 bg-brand-secondary rounded-lg border border-brand-success">
                <h3 className="text-2xl font-bold text-brand-success">No Breaches Found!</h3>
                <p className="mt-2 text-slate-300">We couldn't find your email in any of the known data breaches. Keep up the great security practices!</p>
              </div>
            )}
          </div>
        )}
        
        <div className="mt-12 text-center text-slate-400">
            <button onClick={() => setIsFaqOpen(true)} className="inline-flex items-center gap-2 px-4 py-2 rounded-lg hover:bg-brand-secondary transition-colors">
                <BookOpenIcon className="w-5 h-5" />
                <span>FAQ & Security Basics</span>
            </button>
        </div>

      </main>
      <FaqModal isOpen={isFaqOpen} onClose={() => setIsFaqOpen(false)} />
      <footer className="text-center py-6 text-sm text-slate-500">
        <p>Login Breach Detector. Stay safe online.</p>
      </footer>
    </div>
  );
};

export default App;
