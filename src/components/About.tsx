import { motion } from 'framer-motion';
import { logoImg } from '../lib/assets';

const stats = [
  { value: '3+', label: 'Years Experience' },
  { value: '25+', label: 'Projects Delivered' },
  { value: '12+', label: 'Happy Clients' },
  { value: '6+', label: 'Brand Identities' },
];

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-10 lg:px-16 bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Visual side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative aspect-square max-w-md mx-auto lg:mx-0">
              {/* Outer ring */}
              <div className="absolute inset-0 rounded-3xl border border-white/[0.06] bg-navy" />

              {/* Inner glow */}
              <div className="absolute inset-8 rounded-2xl bg-camel/[0.03] flex items-center justify-center">
                <img src={logoImg} alt="PG" className="w-3/4 opacity-80" />
              </div>

              {/* Floating stat chips */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-5 -right-5 bg-camel px-5 py-3 rounded-2xl shadow-xl"
              >
                <p className="text-navy text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>3+</p>
                <p className="text-navy/70 text-xs uppercase tracking-wider">Years in Design</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
                className="absolute -top-5 -left-5 bg-surface-2 border border-white/10 px-5 py-3 rounded-2xl shadow-xl"
              >
                <p className="text-cream text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>25+</p>
                <p className="text-cream/40 text-xs uppercase tracking-wider">Projects</p>
              </motion.div>

              {/* Decorative ring */}
              <div className="absolute -inset-4 rounded-[2rem] border border-camel/[0.08] pointer-events-none" />
            </div>
          </motion.div>

          {/* Text side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 lg:order-2"
          >
            <span className="text-[11px] text-camel uppercase tracking-[0.2em] mb-4 block">
              About Me
            </span>

            <h2
              className="text-4xl md:text-[3rem] leading-[1.1] text-cream mb-7"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
            >
              Designing Experiences<br />
              <em className="text-camel not-italic" style={{ fontStyle: 'italic' }}>That Speak</em>
            </h2>

            <div className="space-y-4 text-cream/50 text-[15px] leading-[1.85]">
              <p>
                I'm a UI/UX designer and visual creative based in Guwahati, India, with
                a passion for crafting meaningful, aesthetic-driven design experiences.
                My work spans brand identities, digital interfaces, illustrations, and
                campaign design.
              </p>
              <p>
                With a deep love for storytelling through visuals, I collaborate with
                brands to build cohesive identities that feel both timeless and contemporary.
                From packaging to web, every design decision is intentional.
              </p>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-x-8 gap-y-6 mt-10 pt-10 border-t border-white/[0.06]">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p
                    className="text-[2.5rem] leading-none text-camel mb-1.5"
                    style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-cream/30 uppercase tracking-[0.14em]">{stat.label}</p>
                </div>
              ))}
            </div>

            <a
              href="#work"
              className="inline-flex items-center gap-2 mt-10 text-[13px] text-cream/50 hover:text-camel border-b border-cream/15 hover:border-camel pb-1 transition-all duration-300 tracking-wide"
            >
              View my work →
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
