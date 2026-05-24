import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { logoImg } from '../lib/assets';

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-navy"
    >
      {/* Atmospheric glows */}
      <div className="absolute inset-0 pointer-events-none select-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[700px] rounded-full bg-blue/[0.06] blur-[150px]" />
        <div className="absolute top-1/4 right-1/4 w-[500px] h-[400px] rounded-full bg-camel/[0.04] blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[400px] rounded-full bg-choc/[0.08] blur-[120px]" />
      </div>

      {/* Giant PG watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <img
          src={logoImg}
          alt=""
          className="w-[80vw] max-w-4xl opacity-[0.035]"
          draggable={false}
        />
      </div>

      {/* Main content */}
      <div className="relative z-10 text-center px-6 max-w-6xl mx-auto w-full">

        {/* Availability badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2.5 mb-10 px-5 py-2 rounded-full border border-white/[0.08] bg-white/[0.04] backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399] animate-pulse" />
          <span className="text-[11px] text-cream/50 uppercase tracking-[0.18em] font-medium">
            Available for freelance work
          </span>
        </motion.div>

        {/* Name — "Priti" italic */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 130, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="block leading-[0.86] tracking-tight text-cream"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontStyle: 'italic',
              fontWeight: 600,
              fontSize: 'clamp(5rem, 14vw, 17rem)',
            }}
          >
            Priti
          </motion.h1>
        </div>

        {/* Name — "Gogoi" upright */}
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: 130, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.46, ease: [0.16, 1, 0.3, 1] }}
            className="block leading-[0.86] tracking-tight text-camel"
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              fontWeight: 700,
              fontSize: 'clamp(5rem, 14vw, 17rem)',
            }}
          >
            Gogoi
          </motion.h1>
        </div>

        {/* Role & location */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-3 mt-9"
        >
          {['UI/UX Designer', 'Visual Creative', 'Guwahati, India'].map((item, i) => (
            <span key={item} className="flex items-center gap-3">
              <span className="text-sm text-cream/35 uppercase tracking-[0.15em]">{item}</span>
              {i < 2 && <span className="w-1 h-1 rounded-full bg-camel/40" />}
            </span>
          ))}
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-[9px] text-cream/25 uppercase tracking-[0.25em]">Scroll</span>
        <motion.div
          animate={{ y: [0, 7, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
        >
          <ArrowDown size={13} className="text-camel/40" />
        </motion.div>
      </motion.div>

      {/* Year label */}
      <motion.span
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-10 right-8 hidden md:block text-[10px] text-cream/15 uppercase tracking-[0.2em]"
      >
        © 2026
      </motion.span>
    </section>
  );
}
