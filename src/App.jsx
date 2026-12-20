import { useState, useRef } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import { X } from 'lucide-react';
import { proposalConfig } from './data/proposalConfig';
import FairyLights from './components/FairyLights';
import FloatingHearts from './components/FloatingHearts';
import RosePetals from './components/RosePetals';
import MusicPlayer from './components/MusicPlayer';
import LandingPage from './components/LandingPage';
import LoveLetter from './components/LoveLetter';
import LoveReasonCards from './components/LoveReasonCards';
import ProposalPage from './components/ProposalPage';
import CelebrationPage from './components/CelebrationPage';
import GentleEnding from './components/GentleEnding';

const SCENE_BACKDROPS = {
  landing: 'scene-backdrop',
  letter: 'scene-backdrop',
  reasons: 'scene-backdrop',
  proposal: 'scene-backdrop-proposal',
  celebration: 'scene-backdrop-celebration',
  gentle: 'scene-backdrop-gentle',
};

export default function App() {
  const [scene, setScene] = useState('landing');
  const [roseModalOpen, setRoseModalOpen] = useState(false);
  const musicRef = useRef(null);

  const handleOpenSurprise = () => {
    // Start romantic music safely on first explicit user interaction
    musicRef.current?.start();
    setScene('letter');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (nextScene) => {
    setScene(nextScene);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleYes = () => {
    musicRef.current?.start();
    handleNavigate('celebration');
  };

  const handleReplay = () => {
    handleNavigate('landing');
  };

  const backdropClass = SCENE_BACKDROPS[scene] || 'scene-backdrop';
  const showRichAtmosphere = scene !== 'gentle';

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-screen w-full overflow-x-hidden transition-colors duration-1000 ${backdropClass}`}
      >
        {/* Atmospheric background layers */}
        <FairyLights intensity={scene === 'celebration' ? 'high' : 'normal'} />

        {showRichAtmosphere && (
          <>
            <RosePetals count={scene === 'proposal' ? 18 : scene === 'celebration' ? 22 : 12} />
            <FloatingHearts
              count={scene === 'celebration' ? 18 : 13}
              messages={proposalConfig.easterEggs.heartMessages}
              interactive
            />
          </>
        )}

        {/* Persistent corner music control */}
        <MusicPlayer
          ref={musicRef}
          musicPath={proposalConfig.media.musicPath}
          title={proposalConfig.media.musicTitle}
        />

        {/* Subtle Easter Egg: Hidden Rose in bottom-left corner (except celebration where corner roses frame scene) */}
        {scene !== 'celebration' && (
          <button
            type="button"
            onClick={() => setRoseModalOpen(true)}
            aria-label="A hidden secret rose. Click to reveal a compliment."
            title="A secret rose..."
            className="fixed bottom-4 left-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-transparent opacity-45 transition duration-500 hover:scale-125 hover:border-rosegold-200/40 hover:bg-burgundy-800/40 hover:opacity-100 focus:opacity-100"
          >
            <svg viewBox="0 0 40 40" className="h-6 w-6" aria-hidden="true">
              <path d="M20 24 C12 20 10 30 19 31 Z" fill="#467a5c" />
              <circle cx="20" cy="18" r="9" fill="#b52447" />
              <circle cx="19" cy="17" r="6" fill="#e6557d" />
              <circle cx="21" cy="17" r="3" fill="#ffd2df" />
            </svg>
          </button>
        )}

        {/* Main Scene Flow */}
        <main className="relative z-20">
          <AnimatePresence mode="wait">
            {scene === 'landing' && (
              <LandingPage
                key="landing"
                config={proposalConfig.landing}
                onOpen={handleOpenSurprise}
              />
            )}

            {scene === 'letter' && (
              <LoveLetter
                key="letter"
                config={proposalConfig.letter}
                senderInitial={proposalConfig.senderInitial}
                receiverInitial={proposalConfig.receiverInitial}
                onContinue={() => handleNavigate('reasons')}
              />
            )}

            {scene === 'reasons' && (
              <LoveReasonCards
                key="reasons"
                section={proposalConfig.reasonsSection}
                reasons={proposalConfig.reasons}
                onContinue={() => handleNavigate('proposal')}
              />
            )}

            {scene === 'proposal' && (
              <ProposalPage
                key="proposal"
                config={proposalConfig.proposal}
                teddyReactions={proposalConfig.easterEggs.teddyReactions}
                onYes={handleYes}
                onGentleNo={() => handleNavigate('gentle')}
              />
            )}

            {scene === 'celebration' && (
              <CelebrationPage
                key="celebration"
                config={proposalConfig.celebration}
                senderInitial={proposalConfig.senderInitial}
                receiverInitial={proposalConfig.receiverInitial}
                photos={proposalConfig.media.photos}
                teddyReactions={proposalConfig.easterEggs.teddyReactions}
                onReplay={handleReplay}
              />
            )}

            {scene === 'gentle' && (
              <GentleEnding
                key="gentle"
                config={proposalConfig.gentleEnding}
                onReplay={handleReplay}
              />
            )}
          </AnimatePresence>
        </main>

        {/* Secret Rose Easter Egg Modal */}
        <AnimatePresence>
          {roseModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setRoseModalOpen(false)}
              className="fixed inset-0 z-50 flex items-center justify-center bg-burgundy-950/75 px-5 backdrop-blur-sm"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="secret-rose-title"
                initial={{ opacity: 0, scale: 0.88, y: 18 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 12 }}
                onClick={(e) => e.stopPropagation()}
                className="paper-texture relative w-full max-w-sm rounded-2xl p-8 text-center text-burgundy-900"
              >
                <button
                  type="button"
                  onClick={() => setRoseModalOpen(false)}
                  aria-label="Close secret rose message"
                  className="absolute right-3 top-3 rounded-full p-1.5 text-burgundy-700/70 transition hover:bg-blush-100 hover:text-burgundy-900"
                >
                  <X className="h-4 w-4" />
                </button>
                <span className="text-4xl" aria-hidden="true">
                  🌹
                </span>
                <h2
                  id="secret-rose-title"
                  className="mt-3 font-serif text-2xl font-semibold text-burgundy-800"
                >
                  {proposalConfig.easterEggs.hiddenRoseTitle}
                </h2>
                <p className="mt-3 font-script text-2xl leading-snug text-burgundy-900/90">
                  {proposalConfig.easterEggs.hiddenRoseMessage}
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
