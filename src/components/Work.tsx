import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  brandingImg, crmImg, websiteImg, illustrationImg, printsImg, webAssetsImg,
  uspa1, greenberry1,
} from '../lib/assets';

interface Project {
  id: number;
  title: string;
  subtitle: string;
  category: string;
  year: string;
  image: string;
  tags: string[];
}

const projects: Project[] = [
  {
    id: 1,
    title: 'U.S. Polo Assn.',
    subtitle: 'Digital Campaign Design',
    category: 'Campaign',
    year: '2024',
    image: uspa1,
    tags: ['Digital', 'Campaigns', 'Art Direction'],
  },
  {
    id: 2,
    title: 'Green Berry',
    subtitle: 'Brand Identity & Packaging',
    category: 'Branding',
    year: '2024',
    image: greenberry1,
    tags: ['Branding', 'Packaging'],
  },
  {
    id: 3,
    title: 'Archiveat',
    subtitle: 'Packaging & Visual Identity',
    category: 'Branding',
    year: '2023',
    image: brandingImg,
    tags: ['Branding', 'Packaging'],
  },
  {
    id: 4,
    title: 'Bohnie',
    subtitle: 'Editorial Art Direction',
    category: 'Editorial',
    year: '2023',
    image: crmImg,
    tags: ['Editorial', 'Art Direction'],
  },
  {
    id: 5,
    title: 'Angela Bain',
    subtitle: 'Website & Identity Design',
    category: 'Web Design',
    year: '2024',
    image: websiteImg,
    tags: ['UI/UX', 'Web Design'],
  },
  {
    id: 6,
    title: 'Digital Illustration',
    subtitle: 'Character & Concept Art',
    category: 'Illustration',
    year: '2023',
    image: illustrationImg,
    tags: ['Illustration', 'Character'],
  },
  {
    id: 7,
    title: 'Abstract Prints',
    subtitle: 'Print & Pattern Design',
    category: 'Print',
    year: '2023',
    image: printsImg,
    tags: ['Print', 'Pattern'],
  },
  {
    id: 8,
    title: 'Mellowtone',
    subtitle: 'Editorial Web Design',
    category: 'Web',
    year: '2024',
    image: webAssetsImg,
    tags: ['Web', 'Editorial'],
  },
];

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.65, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer bg-surface"
      style={{ height: '420px' }}
    >
      {/* Image */}
      <img
        src={project.image}
        alt={project.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.07]"
      />

      {/* Permanent bottom gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-navy/95 via-navy/30 to-transparent" />

      {/* Hover overlay tint */}
      <div className="absolute inset-0 bg-navy/20 opacity-0 group-hover:opacity-100 transition-opacity duration-400" />

      {/* Arrow indicator */}
      <div className="absolute top-5 right-5 w-9 h-9 rounded-full border border-cream/20 bg-navy/30 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:translate-x-0 group-hover:translate-y-0 translate-x-2 -translate-y-2">
        <ArrowUpRight size={15} className="text-cream" />
      </div>

      {/* Category chip */}
      <div className="absolute top-5 left-5">
        <span className="px-3 py-1 rounded-full text-[10px] uppercase tracking-widest bg-navy/50 backdrop-blur-sm text-cream/50 border border-white/[0.08]">
          {project.category}
        </span>
      </div>

      {/* Info */}
      <div className="absolute bottom-0 left-0 right-0 p-6">
        <div className="flex flex-wrap gap-1.5 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-0.5 rounded-full text-[10px] bg-white/10 backdrop-blur-sm text-cream/60 border border-white/[0.08]"
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-end justify-between gap-4">
          <div>
            <h3
              className="text-cream font-semibold text-xl mb-0.5 group-hover:text-white transition-colors"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
            >
              {project.title}
            </h3>
            <p className="text-cream/45 text-sm">{project.subtitle}</p>
          </div>
          <span className="text-cream/20 text-xs shrink-0 pb-0.5">{project.year}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Work() {
  return (
    <section id="work" className="py-28 px-6 md:px-10 lg:px-16 bg-navy">
      <div className="max-w-7xl mx-auto">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6"
        >
          <div>
            <span className="text-[11px] text-camel uppercase tracking-[0.2em] mb-3 block">
              Portfolio
            </span>
            <h2
              className="text-4xl md:text-[3.25rem] leading-tight text-cream"
              style={{ fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 600 }}
            >
              Selected Work
            </h2>
          </div>
          <p className="text-muted text-sm max-w-xs md:text-right leading-relaxed">
            A curated collection spanning branding, UX, illustration and digital campaign design.
          </p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Featured: USPA spans 2 cols */}
          <div className="lg:col-span-2">
            <ProjectCard project={projects[0]} index={0} />
          </div>

          {/* Greenberry: 1 col */}
          <div>
            <ProjectCard project={projects[1]} index={1} />
          </div>

          {/* Row 2: 3 cards */}
          {projects.slice(2, 5).map((p, i) => (
            <div key={p.id}>
              <ProjectCard project={p} index={i + 2} />
            </div>
          ))}

          {/* Row 3: 3 cards */}
          {projects.slice(5, 8).map((p, i) => (
            <div key={p.id}>
              <ProjectCard project={p} index={i + 5} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
