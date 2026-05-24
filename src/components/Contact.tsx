import { motion } from 'framer-motion';
import { Mail, MapPin, ExternalLink, ArrowUpRight } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-32 px-6 md:px-10 lg:px-16 bg-surface overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* Big CTA heading */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <span className="text-[11px] text-camel uppercase tracking-[0.2em] mb-5 block">Get In Touch</span>
          <h2
            className="text-[clamp(3rem,8vw,7rem)] leading-[0.92] text-cream mb-6"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
          >
            Let's Create<br />
            <em
              className="text-camel"
              style={{ fontStyle: 'italic' }}
            >
              Together
            </em>
          </h2>
          <p className="text-cream/40 text-[15px] max-w-lg mx-auto leading-relaxed">
            Whether you're building a brand identity, designing a website, or crafting
            a digital campaign — I'd love to hear about your project.
          </p>
        </motion.div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">

          {/* Email CTA card */}
          <motion.a
            href="mailto:pritijijgogoi@gmail.com"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 group relative overflow-hidden rounded-3xl bg-camel p-10 flex flex-col justify-between"
            style={{ minHeight: '280px' }}
          >
            <div>
              <div className="w-12 h-12 rounded-full border border-navy/20 flex items-center justify-center mb-8 group-hover:bg-navy/10 transition-colors">
                <Mail size={20} className="text-navy" />
              </div>
              <p className="text-navy/50 text-xs uppercase tracking-widest mb-2">Drop me a line</p>
              <p
                className="text-navy text-2xl md:text-3xl font-semibold break-all"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                pritijijgogoi@gmail.com
              </p>
            </div>
            <div className="flex items-center justify-between mt-6">
              <span className="text-navy/50 text-xs uppercase tracking-widest">Open to projects</span>
              <div className="w-10 h-10 rounded-full border border-navy/20 flex items-center justify-center group-hover:bg-navy group-hover:border-navy transition-all">
                <ArrowUpRight size={16} className="text-navy group-hover:text-camel transition-colors" />
              </div>
            </div>

            {/* Decorative large text watermark */}
            <div
              className="absolute -right-8 -bottom-6 text-[9rem] font-bold text-navy/[0.06] leading-none select-none pointer-events-none"
              style={{ fontFamily: "'Playfair Display', serif" }}
              aria-hidden
            >
              PG
            </div>
          </motion.a>

          {/* Side info cards */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-2 flex flex-col gap-4"
          >
            {/* Location */}
            <div className="flex-1 rounded-3xl bg-navy border border-white/[0.05] p-7 flex flex-col justify-between">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center mb-6">
                <MapPin size={16} className="text-cream/50" />
              </div>
              <div>
                <p className="text-cream/30 text-[10px] uppercase tracking-widest mb-1.5">Based in</p>
                <p className="text-cream font-medium">Guwahati, Assam</p>
                <p className="text-cream/40 text-sm">India</p>
              </div>
            </div>

            {/* Profile links */}
            <div className="flex-1 rounded-3xl bg-navy border border-white/[0.05] p-7">
              <p className="text-cream/25 text-[10px] uppercase tracking-widest mb-5">Find me on</p>
              <div className="flex flex-col gap-3">
                {[
                  { label: 'Behance', href: 'https://www.behance.net/' },
                  { label: 'LinkedIn', href: '#' },
                  { label: 'Instagram', href: '#' },
                ].map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between text-cream/50 hover:text-cream text-sm transition-colors group/link"
                  >
                    <span>{link.label}</span>
                    <ExternalLink
                      size={13}
                      className="text-cream/20 group-hover/link:text-camel transition-colors"
                    />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
