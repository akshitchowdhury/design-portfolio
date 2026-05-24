import { motion } from 'framer-motion';
import {
  figmaIcon, illustratorIcon, photoshopIcon, xdIcon,
  fireflyIcon, indesignIcon, htmlIcon, cssIcon,
} from '../lib/assets';

const tools = [
  { name: 'Figma', icon: figmaIcon },
  { name: 'Illustrator', icon: illustratorIcon },
  { name: 'Photoshop', icon: photoshopIcon },
  { name: 'Adobe XD', icon: xdIcon },
  { name: 'Firefly', icon: fireflyIcon },
  { name: 'InDesign', icon: indesignIcon },
  { name: 'HTML5', icon: htmlIcon },
  { name: 'CSS3', icon: cssIcon },
];

const services = [
  {
    num: '01',
    title: 'Brand Identity',
    description:
      'Logo design, visual systems, brand guidelines, and comprehensive identity packages that tell your story.',
  },
  {
    num: '02',
    title: 'UI/UX Design',
    description:
      'User-centred interfaces for web and mobile — from wireframes to pixel-perfect high-fidelity prototypes.',
  },
  {
    num: '03',
    title: 'Digital Campaigns',
    description:
      'Social media assets, banner ads, and multi-platform campaign design crafted for impact.',
  },
  {
    num: '04',
    title: 'Illustration',
    description:
      'Character design, editorial illustrations, print patterns and custom visual storytelling.',
  },
];

const doubledTools = [...tools, ...tools, ...tools, ...tools];

export default function Skills() {
  return (
    <section id="skills" className="py-28 bg-navy overflow-hidden">

      {/* Header */}
      <div className="px-6 md:px-10 lg:px-16 max-w-7xl mx-auto mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-[11px] text-camel uppercase tracking-[0.2em] mb-3 block">Expertise</span>
          <h2
            className="text-4xl md:text-[3.25rem] leading-tight text-cream"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
          >
            Skills & Tools
          </h2>
        </motion.div>
      </div>

      {/* Tool marquee */}
      <div className="relative mb-20 overflow-hidden">
        {/* Fade edges */}
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-navy to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-navy to-transparent z-10 pointer-events-none" />

        <div className="animate-marquee items-center gap-10 py-4">
          {doubledTools.map((tool, i) => (
            <div
              key={i}
              className="flex-shrink-0 flex flex-col items-center gap-2.5 group px-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-surface flex items-center justify-center border border-white/[0.06] group-hover:border-camel/25 group-hover:bg-surface-2 transition-all duration-300">
                <img src={tool.icon} alt={tool.name} className="w-9 h-9 object-contain" />
              </div>
              <span className="text-[10px] text-cream/25 group-hover:text-cream/55 transition-colors whitespace-nowrap uppercase tracking-wider">
                {tool.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Services grid */}
      <div className="px-6 md:px-10 lg:px-16 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {services.map((service, i) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="p-7 rounded-2xl bg-surface border border-white/[0.05] hover:border-camel/20 transition-all duration-300 group"
            >
              <span className="text-camel/30 text-xs font-medium tracking-widest mb-5 block group-hover:text-camel/60 transition-colors">
                {service.num}
              </span>
              <div className="w-6 h-px bg-camel/40 mb-5 group-hover:w-10 transition-all duration-400" />
              <h3
                className="text-cream text-lg font-medium mb-3"
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              >
                {service.title}
              </h3>
              <p className="text-cream/35 text-[13px] leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
