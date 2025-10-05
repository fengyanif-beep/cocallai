import React from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { CtaButton } from './components/CtaButton';
import { VoiceIcon, MissionIcon, VictoryIcon, CheckmarkIcon } from './components/icons';

const HeroSection = () => (
  <section className="relative min-h-screen flex items-center justify-center text-center overflow-hidden py-20 md:py-32">
    <div 
      className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-gray-800 via-gray-900 to-black rounded-full blur-[150px] animate-pulse"
      style={{ animationDuration: '8s' }}
    ></div>
    <div className="relative z-10 container mx-auto px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-4">
          Co Call AI
        </h1>
        <p className="text-2xl md:text-3xl text-gray-300 max-w-2xl mx-auto mb-2">
          The world's first AI Phone Secretary.
        </p>
        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-10">
          You don't need to spend €2,000 a month to hire a trilingual secretary.
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-4">
           <button className="font-bold py-4 px-8 rounded-full transition-all transform hover:scale-105 text-lg w-full sm:w-auto border border-gray-400 text-gray-200 hover:bg-white/10">
              Join the waiting list
           </button>
           <CtaButton className="w-full sm:w-auto">⚡️ Pre-pay €8.99 and join NOW</CtaButton>
        </div>
    </div>
  </section>
);

const ValuePropositionSection = () => (
  <section className="py-20 md:py-24">
    <div className="container mx-auto px-6 grid md:grid-cols-2 gap-12 md:gap-16 items-center">
      <div className="text-left">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-4">
          Your Personal Trilingual Secretary.
        </h2>
        <div className="flex items-baseline gap-4 mb-8">
            <span className="text-4xl font-bold text-gray-500 line-through">€2,000</span>
            <span className="text-6xl font-extrabold text-white">€19.99<span className="text-2xl font-semibold text-gray-400">/month</span></span>
        </div>
        <ul className="space-y-4">
          <li className="flex items-center text-lg">
            <CheckmarkIcon className="w-6 h-6 text-white mr-3 flex-shrink-0" />
            <span>Save time and focus on what matters.</span>
          </li>
          <li className="flex items-center text-lg">
            <CheckmarkIcon className="w-6 h-6 text-white mr-3 flex-shrink-0" />
            <span>Eliminate anxiety before every call.</span>
          </li>
          <li className="flex items-center text-lg">
            <CheckmarkIcon className="w-6 h-6 text-white mr-3 flex-shrink-0" />
            <span>Seize opportunities you might have missed.</span>
          </li>
          <li className="flex items-center text-lg">
            <CheckmarkIcon className="w-6 h-6 text-white mr-3 flex-shrink-0" />
            <span>Defend your dignity with perfect communication.</span>
          </li>
        </ul>
      </div>
      <div className="relative">
        <div className="absolute -inset-2 bg-gradient-to-r from-gray-800 to-gray-900 rounded-3xl blur-xl opacity-50"></div>
        <div className="relative aspect-[9/19] bg-[#0A0A0A] rounded-3xl border-4 border-gray-800 p-4 overflow-hidden">
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-24 h-6 bg-black rounded-full flex items-center justify-center">
            <div className="w-2 h-2 bg-gray-700 rounded-full mr-2"></div>
            <div className="w-8 h-1 bg-gray-700 rounded-full"></div>
          </div>
          <div className="mt-10 p-2 text-sm font-mono text-gray-300 animate-pulse-slow">
            <p className="text-gray-500">[STATUS: CALLING URSSAF...]</p>
            <p className="text-white mt-4">&gt; AI: Bonjour, je vous appelle de la part de [Votre Nom] concernant le dossier numéro 845-2B...</p>
            <p className="text-gray-400 mt-2">&gt; Agent: Bonjour, un instant s'il vous plaît...</p>
            <p className="text-white mt-4">&gt; AI: Bien sûr, je patiente.</p>
            <p className="text-gray-500 mt-6">[ANALYZING RESPONSE...]</p>
            <p className="text-gray-500">[PREPARING NEXT STATEMENT...]</p>
            <div className="w-full h-1 bg-gray-700 rounded-full mt-8 animate-pulse"></div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 h-16 bg-gray-900/50 rounded-lg backdrop-blur-sm flex items-center justify-center">
             <p className="text-white/80 text-lg font-bold">LIVE TRANSCRIPT</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ProblemPromiseSection = () => (
  <section className="py-20 md:py-24 bg-gray-900/50">
    <div className="container mx-auto px-6 text-center">
      <h2 className="text-4xl md:text-5xl font-bold tracking-tight leading-tight mb-12">The Fear of the Phone Call is Over.</h2>
      <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-8 text-left">
        <p className="text-gray-400">The dread of calling official services like URSSAF, knowing a small language slip could lead to misunderstandings and complications.</p>
        <p className="text-gray-400">The feeling of powerlessness when trying to book a simple doctor's appointment, struggling to understand the receptionist or explain your needs clearly.</p>
        <p className="text-gray-400">The constant lack of confidence due to an accent, fearing judgment and the loss of dignity in professional and personal conversations.</p>
      </div>
      <p className="mt-12 text-xl max-w-3xl mx-auto text-white">
        Co Call AI is your 24/7, multilingual, perfect personal secretary that speaks with <span className="font-bold">your own voice.</span>
      </p>
    </div>
  </section>
);

const HowItWorksSection = () => (
    <section className="py-20 md:py-24">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl font-bold mb-12">How It Works</h2>
            <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
                    <div className="inline-block p-4 rounded-full mb-6 bg-white/10"><VoiceIcon className="w-10 h-10 text-white" /></div>
                    <h3 className="text-xl font-bold mb-2">1. Clone Your Voice</h3>
                    <p className="text-gray-400">Upload a 30-second voice sample, and our AI will perfectly replicate it.</p>
                </div>
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
                     <div className="inline-block p-4 rounded-full mb-6 bg-white/10"><MissionIcon className="w-10 h-10 text-white" /></div>
                    <h3 className="text-xl font-bold mb-2">2. Give Your Mission</h3>
                    <p className="text-gray-400">Tell your AI secretary your objective and provide all necessary information.</p>
                </div>
                <div className="bg-white/5 p-8 rounded-2xl border border-white/10 text-center">
                    <div className="inline-block p-4 rounded-full mb-6 bg-white/10"><VictoryIcon className="w-10 h-10 text-white" /></div>
                    <h3 className="text-xl font-bold mb-2">3. Receive Your Victory</h3>
                    <p className="text-gray-400">The AI completes the call for you and sends you the full transcript and outcome.</p>
                </div>
            </div>
        </div>
    </section>
);

const CrazyPromiseSection = () => (
    <section className="py-20 md:py-24">
        <div className="container mx-auto px-6 text-center max-w-4xl">
            <h2 className="text-4xl font-bold mb-6">Our mission: to make you so strong that you no longer need us.</h2>
            <blockquote className="text-xl italic text-gray-400 border-l-4 border-gray-600 pl-6 py-2 mb-10 mx-auto max-w-3xl text-left">
              "He who would one day learn to fly must first learn to stand and walk and run and climb and dance; one cannot fly into flying."
            </blockquote>
            <p className="text-lg text-gray-300">
                This is why we created the “Language Freedom Scholarship” program: Every year, the first 1,000 "Founding Members" to achieve a C1 certificate in French will get a 50% refund on their annual fee.
            </p>
        </div>
    </section>
);

const FinalCtaSection = () => (
    <section id="final-cta" className="text-center py-20 my-20 bg-white/5 rounded-3xl border border-white/10 container mx-auto px-6">
         <h2 className="text-4xl font-bold mb-4">Join the first believers. The future is under construction.</h2>
         <p className="text-gray-300 mb-8 max-w-3xl mx-auto">Pre-pay your first month (€8.99) and instantly join the exclusive ‘Founding Members’ community, plus receive our ‘High-Frequency French Phone Call Scenarios’ handbook for free!</p>
         <CtaButton>
            Pre-pay €8.99 and Join Now
         </CtaButton>
    </section>
);


const App = () => {
    return (
        <div className="bg-black text-white min-h-screen font-sans">
            <Header />
            <main>
                <HeroSection />
                <ValuePropositionSection />
                <ProblemPromiseSection />
                <HowItWorksSection />
                <CrazyPromiseSection />
                <FinalCtaSection />
            </main>
            <Footer />
        </div>
    );
};

export default App;