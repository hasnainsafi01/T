import React, { useState } from 'react';
import { Heart, Sparkles, Gift, Send, Star, Copy, Check, Moon } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function BirthdayMessage() {
  const [aminCount, setAminCount] = useState(786);
  const [hasSentAmin, setHasSentAmin] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isGiftOpen, setIsGiftOpen] = useState(false);

  const handleSendAmin = () => {
    setAminCount((prev) => prev + 1);
    setHasSentAmin(true);

    // Trigger subtle confetti burst
    confetti({
      particleCount: 50,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#f472b6', '#db2777', '#fef08a']
    });
  };

  const handleCopyMessage = () => {
    const fullText = `Happy Birthday, Tamanna! 🎂💖🌸\n\nAaj ka din bohat hi khaas hai, kyun ke aaj ek bohat hi khoobsurat aur pyare insaan ka birthday hai. ❤️\n\nAllah Ta'ala aap ko hamesha khush rakhe, sehatmand rakhe aur har qadam par kamyabi ata farmaye. Allah aap ki har achi dua qubool farmaye, har sapna poora kare aur aap ki zindagi ko hamesha muskurahaton, sukoon aur barkaton se bhar de. Ameen. 🤲✨\n\nSach kahun to, aap ki muskurahat bohat khoobsurat hai. Dua hai ke ye muskurahat hamesha isi tarah chamakti rahe aur aap ki zindagi mein hamesha khushiyan hi khushiyan hon. 🌸\n\nMain dil se dua karta hoon ke Allah aap ko duniya aur akhirat ki tamam bhalaiyan naseeb farmaye, har mushkil ko aasaan kare aur har naya din aap ke liye khushiyon ka paigham lekar aaye. 💕\n\nOnce Again... Happy Birthday, Tamanna! 🎉🎂\n\nStay Happy, Keep Smiling, and Always Shine. ✨💖`;

    navigator.clipboard.writeText(fullText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="relative min-h-screen py-20 px-4 sm:px-6 flex flex-col items-center justify-center bg-gradient-to-b from-pink-50 via-rose-100/40 to-pink-50 overflow-hidden">
      
      {/* Background Glowing Ambient Orbs */}
      <div className="absolute top-1/4 left-5 w-72 h-72 rounded-full bg-pink-300/30 blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-5 w-80 h-80 rounded-full bg-rose-400/25 blur-3xl pointer-events-none" />

      {/* Main Container */}
      <div className="relative z-10 max-w-3xl w-full mx-auto">
        
        {/* Glass Card Header Tag */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/80 backdrop-blur-md border border-pink-200 shadow-md">
            <Moon className="w-4 h-4 text-pink-600" />
            <span className="text-xs font-semibold tracking-wider text-pink-900 uppercase">
              Heartfelt Birthday Message 💌
            </span>
            <Star className="w-4 h-4 text-pink-600" />
          </div>
        </div>

        {/* Premium Frosted Glass Card */}
        <div className="glass-card p-6 sm:p-10 md:p-12 relative overflow-hidden transition-all duration-500 hover:shadow-2xl">
          
          {/* Card Corner Ornamentations */}
          <div className="absolute top-4 left-4 text-pink-300 opacity-60">
            <Sparkles className="w-6 h-6" />
          </div>
          <div className="absolute top-4 right-4 text-pink-300 opacity-60">
            <Heart className="w-6 h-6 fill-pink-300" />
          </div>

          {/* Heading */}
          <div className="text-center mb-8">
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-pink-950 tracking-tight">
              Happy Birthday, Tamanna! 🎂💖🌸
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-pink-300 via-pink-500 to-pink-300 mx-auto mt-4 rounded-full" />
          </div>

          {/* Message Paragraphs */}
          <div className="space-y-6 text-pink-950/90 font-serif text-base sm:text-lg md:text-xl leading-relaxed text-left sm:text-justify">
            
            <p className="bg-white/40 p-4 sm:p-6 rounded-2xl border border-white/60 shadow-sm hover:bg-white/60 transition-colors">
              Aaj ka din bohat hi khaas hai, kyun ke aaj ek bohat hi khoobsurat aur pyare insaan ka birthday hai. ❤️
            </p>

            <p className="bg-pink-100/50 p-4 sm:p-6 rounded-2xl border border-pink-200/60 shadow-sm hover:bg-pink-100/70 transition-colors">
              Allah Ta'ala aap ko hamesha khush rakhe, sehatmand rakhe aur har qadam par kamyabi ata farmaye. Allah aap ki har achi dua qubool farmaye, har sapna poora kare aur aap ki zindagi ko hamesha muskurahaton, sukoon aur barkaton se bhar de. Ameen. 🤲✨
            </p>

            <p className="bg-white/40 p-4 sm:p-6 rounded-2xl border border-white/60 shadow-sm hover:bg-white/60 transition-colors">
              Sach kahun to, aap ki muskurahat bohat khoobsurat hai. Dua hai ke ye muskurahat hamesha isi tarah chamakti rahe aur aap ki zindagi mein hamesha khushiyan hi khushiyan hon. 🌸
            </p>

            <p className="bg-pink-100/50 p-4 sm:p-6 rounded-2xl border border-pink-200/60 shadow-sm hover:bg-pink-100/70 transition-colors">
              Main dil se dua karta hoon ke Allah aap ko duniya aur akhirat ki tamam bhalaiyan naseeb farmaye, har mushkil ko aasaan kare aur har naya din aap ke liye khushiyon ka paigham lekar aaye. 💕
            </p>

            {/* Ending Wish */}
            <div className="text-center pt-4 border-t border-pink-200/80">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-pink-700">
                Once Again... Happy Birthday, Tamanna! 🎉🎂
              </h3>
              <p className="font-script text-3xl sm:text-4xl text-rose-600 mt-2">
                Stay Happy, Keep Smiling, and Always Shine. ✨💖
              </p>
            </div>

          </div>

          {/* Card Interactive Controls Footer */}
          <div className="mt-10 pt-6 border-t border-pink-200/60 flex flex-wrap items-center justify-between gap-4">
            
            {/* Send Amin Counter Button */}
            <button
              onClick={handleSendAmin}
              className={`btn-luxury flex-1 sm:flex-initial justify-center ${
                hasSentAmin ? 'opacity-90 scale-95' : ''
              }`}
            >
              <Send className="w-4 h-4" />
              <span>Say Ameen 🤲 ({aminCount})</span>
            </button>

            {/* Unwrap Surprise Gift Box Button */}
            <button
              onClick={() => setIsGiftOpen(!isGiftOpen)}
              className="btn-glass flex-1 sm:flex-initial justify-center flex items-center gap-2 border border-pink-300"
            >
              <Gift className="w-4 h-4 text-pink-600 animate-bounce" />
              <span>{isGiftOpen ? 'Close Surprise 🎁' : 'Open Birthday Gift 🎁'}</span>
            </button>

            {/* Copy Wish Button */}
            <button
              onClick={handleCopyMessage}
              className="p-3 rounded-full bg-white/70 hover:bg-white border border-pink-200 text-pink-700 transition-all shadow-sm"
              title="Copy Birthday Message"
            >
              {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
            </button>

          </div>

          {/* Interactive Gift Drawer Reveal */}
          {isGiftOpen && (
            <div className="mt-6 p-6 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-600 text-white shadow-xl animate-fade-in text-center relative overflow-hidden">
              <div className="absolute top-2 right-2 opacity-30">
                <Sparkles className="w-16 h-16" />
              </div>
              <h4 className="font-serif text-xl font-bold mb-2">
                A Special Virtual Blessing Box 🎁✨
              </h4>
              <p className="font-sans text-sm text-pink-100 leading-relaxed max-w-md mx-auto">
                "May your upcoming year be overflowing with endless smiles, peace in your heart, success in all your goals, and Allah's eternal protection." 🌸🤲
              </p>
            </div>
          )}

        </div>

      </div>

    </section>
  );
}
