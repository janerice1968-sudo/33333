/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import { Lock, CheckCircle, Eye } from "lucide-react";

const NAMES = ['Amanda_xo', 'LatinaHeat', 'BlondeBabe22', 'NY_Angel', 'Sweet_Tina', 'Jessica_99'];
const ACTIONS = ['is now online', 'just uploaded a new photo', 'is looking for a chat', 'just joined your area'];

export default function App() {
  const [tickerText, setTickerText] = useState(`User 'Jessica_99' just updated her private gallery in your area.`);

  useEffect(() => {
    const interval = setInterval(() => {
      const name = NAMES[Math.floor(Math.random() * NAMES.length)];
      const action = ACTIONS[Math.floor(Math.random() * ACTIONS.length)];
      setTickerText(`User '${name}' ${action}.`);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center bg-[#0a0f16] text-[#e4e6eb] font-sans">
      {/* Header */}
      <header className="w-full bg-[#161b22] py-4 text-center border-b border-[#30363d] shadow-lg">
        <h1 className="text-[#ff4757] text-xl font-black tracking-[0.2em] uppercase">
          Secret Desire Lounge
        </h1>
      </header>

      <main className="w-[90%] max-w-[450px] mt-8 flex flex-col">
        {/* Live Ticker */}
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#2ecc71]/10 border-l-4 border-[#2ecc71] p-3 text-sm rounded-r flex items-center mb-6"
        >
          <div className="w-2 h-2 bg-[#2ecc71] rounded-full mr-3 animate-blink" />
          <AnimatePresence mode="wait">
            <motion.span 
              key={tickerText}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.3 }}
            >
              {tickerText}
            </motion.span>
          </AnimatePresence>
        </motion.div>

        {/* Warning Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="bg-[#161b22] border border-[#30363d] rounded-lg p-6 text-center shadow-xl"
        >
          <h2 className="text-2xl font-bold text-white mb-4">Confidentiality Notice</h2>
          
          <ul className="text-left text-sm text-[#8b949e] leading-relaxed mb-6 space-y-2 pl-5 list-disc">
            <li><strong className="text-white/80">Rule 1:</strong> Do not share profiles or identities of other members.</li>
            <li><strong className="text-white/80">Rule 2:</strong> Respect boundaries. Explicit content is user-generated.</li>
            <li><strong className="text-white/80">Rule 3:</strong> You must be 18 years or older to proceed.</li>
          </ul>

          <motion.a 
            id="enterBtn"
            href="https://t.crdtg2.com/406599/9953/37712?bo=2753,2754,2755,2756&po=6456&aff_sub5=SF_006OG000004lmDN"
            whileTap={{ scale: 0.98 }}
            className="block w-full py-4 bg-[#ff4757] text-white no-underline text-lg font-bold rounded-md uppercase tracking-widest transition-colors hover:bg-[#ff6b81]"
          >
            I Agree - Enter Now
          </motion.a>

          <div className="flex justify-center gap-4 mt-6 text-[10px] text-[#58a6ff] font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1"><Lock className="w-3 h-3" /> SSL Secured</span>
            <span className="flex items-center gap-1"><CheckCircle className="w-3 h-3" /> Verified 18+</span>
            <span className="flex items-center gap-1"><Eye className="w-3 h-3" /> 100% Anonymous</span>
          </div>
        </motion.div>

        {/* Legal Footer */}
        <footer className="mt-10 mb-10 text-center text-[11px] text-[#484f58] leading-relaxed max-w-[80%] mx-auto">
          <p>
            This site contains adult content. By entering, you confirm you are 18+ and consent to the viewing of adult material. We use cookies to enhance your experience.
          </p>
          <div className="flex justify-center gap-4 mt-3">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <a href="#" className="hover:underline">Terms of Service</a>
            <a href="#" className="hover:underline">DMCA</a>
            <a href="#" className="hover:underline">Contact Us</a>
          </div>
          <p className="mt-4">
            © 2026 Secret Desire Lounge. All rights reserved.
          </p>
        </footer>
      </main>
    </div>
  );
}
