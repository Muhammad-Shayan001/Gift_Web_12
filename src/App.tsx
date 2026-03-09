import { motion, useScroll, useTransform } from "motion/react";
import { Trophy, Star, Heart, Activity, Goal, PartyPopper } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import confetti from "canvas-confetti";

const TypingText = ({ text }: { text: string }) => {
  const [displayedText, setDisplayedText] = useState("");
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(timer);
    }, 100);
    return () => clearInterval(timer);
  }, [text]);

  return <span>{displayedText}</span>;
};

const StatBar = ({ label, value, color }: { label: string; value: number; color: string }) => {
  return (
    <div className="mb-6">
      <div className="flex justify-between mb-2">
        <span className="font-display font-bold uppercase tracking-wider text-sm">{label}</span>
        <span className="font-mono text-sm">{value}%</span>
      </div>
      <div className="h-3 bg-white/10 rounded-full overflow-hidden border border-white/5">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${value}%` }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className={`h-full ${color} neon-glow-blue`}
        />
      </div>
    </div>
  );
};

const GoalCard = ({ title, caption, image, index }: { title: string; caption: string; image: string; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.2 }}
      whileHover={{ scale: 1.05, y: -10 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer"
    >
      <div className="h-64 overflow-hidden relative">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
        <div className="absolute bottom-4 left-4">
          <span className="bg-neon-green text-black px-3 py-1 rounded-full text-xs font-bold uppercase tracking-tighter">
            Match Highlight #{index + 1}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="font-display text-xl font-bold mb-2 text-neon-gold">{title}</h3>
        <p className="text-white/70 text-sm leading-relaxed italic">"{caption}"</p>
      </div>
    </motion.div>
  );
};

export default function App() {
  const [showSurprise, setShowSurprise] = useState(false);
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const stadiumY = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const handleSurprise = () => {
    setShowSurprise(true);
    const duration = 5 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 } });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 } });
    }, 250);
  };

  return (
    <div ref={containerRef} className="relative min-h-screen stadium-gradient selection:bg-neon-green selection:text-black">
      {/* Background Stadium Elements */}
      <motion.div 
        style={{ y: stadiumY }}
        className="fixed inset-0 pointer-events-none z-0 opacity-30"
      >
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://picsum.photos/seed/stadium/1920/1080')] bg-cover bg-center mix-blend-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black" />
      </motion.div>

      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="relative z-10 text-center"
        >
          <div className="mb-8 relative inline-block">
            <motion.div
              animate={{ rotate: [0, 5, -5, 0] }}
              transition={{ repeat: Infinity, duration: 4 }}
              className="w-48 h-48 md:w-64 md:h-64 rounded-full border-4 border-neon-green p-2 neon-glow-green overflow-hidden"
            >
              <img
                src="https://picsum.photos/seed/footballer-husband/500/500"
                alt="My Champion"
                className="w-full h-full object-cover rounded-full"
                referrerPolicy="no-referrer"
              />
            </motion.div>
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -top-4 -right-4 bg-neon-gold text-black p-3 rounded-full shadow-lg"
            >
              <Trophy size={32} />
            </motion.div>
          </div>

          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="font-display text-5xl md:text-8xl font-black mb-4 tracking-tighter neon-text-green"
          >
            HAPPY BIRTHDAY <br />
            <span className="text-white">TO MY CHAMPION ❤️</span>
          </motion.h1>

          <p className="font-mono text-lg md:text-2xl text-neon-blue">
            <TypingText text="You score goals in my heart every day..." />
          </p>
        </motion.div>

        {/* Stadium Lights Animation */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              animate={{ opacity: [0.2, 0.8, 0.2] }}
              transition={{ repeat: Infinity, duration: 2 + i, delay: i * 0.5 }}
              className="absolute w-1 h-64 bg-white/20 blur-xl"
              style={{
                left: `${15 + i * 15}%`,
                top: '-10%',
                transform: `rotate(${15 - i * 5}deg)`
              }}
            />
          ))}
        </div>
        
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs uppercase tracking-widest font-mono">Scroll for Highlights</span>
            <div className="w-px h-12 bg-gradient-to-b from-neon-green to-transparent" />
          </div>
        </motion.div>
      </section>

      {/* Goal Moments Timeline */}
      <section className="relative py-32 px-4 max-w-7xl mx-auto z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6"
          >
            <Star className="text-neon-gold fill-neon-gold" size={16} />
            <span className="text-xs font-bold uppercase tracking-widest">Season Highlights</span>
          </motion.div>
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-4">Goal Moments</h2>
          <p className="text-white/60 max-w-2xl mx-auto">Every year with you is a championship season. Here are some of our best match highlights.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <GoalCard
            index={0}
            title="The Perfect Assist"
            caption="When you supported me through my toughest days, you were the ultimate teammate."
            image="https://picsum.photos/seed/football1/600/800"
          />
          <GoalCard
            index={1}
            title="The Winning Goal"
            caption="The day we said 'I do' was the biggest victory of my life."
            image="https://picsum.photos/seed/football2/600/800"
          />
          <GoalCard
            index={2}
            title="Golden Boot Winner"
            caption="For being the best husband, father, and friend anyone could ask for."
            image="https://picsum.photos/seed/football3/600/800"
          />
        </div>
      </section>

      {/* Love Stats Section */}
      <section className="relative py-32 px-4 z-10 bg-black/40">
        <div className="max-w-4xl mx-auto glass rounded-3xl p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-8 opacity-10">
            <Activity size={200} className="text-neon-blue" />
          </div>
          
          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-12">
              <div className="p-4 bg-neon-blue/20 rounded-2xl">
                <Activity className="text-neon-blue" size={32} />
              </div>
              <div>
                <h2 className="font-display text-3xl font-bold uppercase tracking-tighter">Player Stats</h2>
                <p className="text-white/50 text-sm">Season 2025/26 Performance Analysis</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16">
              <StatBar label="Love & Affection" value={100} color="bg-neon-green" />
              <StatBar label="Happiness Index" value={100} color="bg-neon-blue" />
              <StatBar label="Support & Loyalty" value={100} color="bg-neon-gold" />
              <StatBar label="Champion Spirit" value={100} color="bg-white" />
            </div>

            <div className="mt-12 p-6 rounded-2xl bg-white/5 border border-white/10">
              <p className="font-mono text-sm italic text-white/80">
                "Scouting Report: Unstoppable force of love. A true champion on and off the field. Contract extension: Forever."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final Celebration Section */}
      <section className="relative py-32 px-4 text-center z-10 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="max-w-2xl mx-auto"
        >
          {!showSurprise ? (
            <div className="relative">
              <motion.div
                animate={{ 
                  x: [0, 20, -20, 0],
                  y: [0, -10, 10, 0]
                }}
                transition={{ repeat: Infinity, duration: 5 }}
                className="mb-12 inline-block"
              >
                <img 
                  src="https://picsum.photos/seed/cake/400/400" 
                  alt="Birthday Cake" 
                  className="w-48 h-48 md:w-64 md:h-64 object-cover rounded-full border-4 border-white/20 shadow-2xl"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              
              <h2 className="font-display text-4xl md:text-6xl font-bold mb-8">Ready to Score?</h2>
              
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={handleSurprise}
                className="group relative px-8 py-4 bg-neon-green text-black font-black uppercase tracking-widest rounded-full shadow-2xl hover:neon-glow-green transition-all"
              >
                <span className="flex items-center gap-2">
                  Score Your Surprise <PartyPopper size={20} />
                </span>
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-12 rounded-3xl border-2 border-neon-gold neon-glow-gold"
            >
              <Trophy className="mx-auto text-neon-gold mb-6" size={80} />
              <h2 className="font-display text-4xl md:text-7xl font-black mb-6 neon-text-gold">CHAMPION!</h2>
              <p className="text-xl md:text-3xl font-display italic mb-8">
                "You are my ultimate goal in life. Happy Birthday, my love!"
              </p>
              <div className="flex justify-center gap-4">
                <Heart className="text-red-500 fill-red-500 animate-pulse" size={40} />
                <Goal className="text-neon-green" size={40} />
                <Heart className="text-red-500 fill-red-500 animate-pulse" size={40} />
              </div>
            </motion.div>
          )}
        </motion.div>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            animate={{
              y: [0, -1000],
              opacity: [0, 1, 0],
              x: [0, (Math.random() - 0.5) * 200]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              repeat: Infinity,
              delay: Math.random() * 5
            }}
            className="absolute bottom-0 w-1 h-1 bg-white rounded-full"
            style={{ left: `${Math.random() * 100}%` }}
          />
        ))}
      </section>

      {/* Footer */}
      <footer className="relative py-12 px-4 text-center z-10 border-t border-white/5 bg-black">
        <p className="font-mono text-xs text-white/30 tracking-widest uppercase">
          Match Day: March 22, 2026 • Venue: Our Home Stadium • Attendance: 100% Love
        </p>
      </footer>
    </div>
  );
}
