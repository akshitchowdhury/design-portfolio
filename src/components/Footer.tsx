import { logoImg } from '../lib/assets';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="py-10 px-6 md:px-10 bg-navy border-t border-white/[0.04]">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">

        <a href="#home" className="flex items-center opacity-40 hover:opacity-70 transition-opacity">
          <img src={logoImg} alt="PG" className="h-10 w-10 object-contain" />
        </a>

        <p className="text-cream/20 text-[12px] text-center tracking-wider">
          © {year} Priti Gogoi — UI/UX Designer & Visual Creative
        </p>

        <div className="flex items-center gap-6">
          {[['Work', '#work'], ['About', '#about'], ['Contact', '#contact']].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-[10px] text-cream/20 hover:text-cream/50 uppercase tracking-[0.15em] transition-colors"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
