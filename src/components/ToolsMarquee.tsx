import React from 'react';
import mendeleyLogo from '../assets/logos/mendeley.svg';
import zoteroLogo from '../assets/logos/zotero.svg';
import googleScholarLogo from '../assets/logos/google-scholar.svg';
import grammarlyLogo from '../assets/logos/grammarly.svg';
import wordLogo from '../assets/logos/microsoft-word.svg';
import powerpointLogo from '../assets/logos/microsoft-powerpoint.svg';
import excelLogo from '../assets/logos/microsoft-excel.svg';
import canvaLogo from '../assets/logos/canva.svg';
import figmaLogo from '../assets/logos/figma.svg';
import githubLogo from '../assets/logos/github.svg';
import vscodeLogo from '../assets/logos/vscode.svg';
import pythonLogo from '../assets/logos/python.svg';
import phpLogo from '../assets/logos/php.svg';
import laravelLogo from '../assets/logos/laravel.svg';
import mysqlLogo from '../assets/logos/mysql.svg';
import ciscoLogo from '../assets/logos/cisco.svg';

interface BrandToolItem {
  id: string;
  name: string;
  src: string;
  /** True when the SVG already renders the brand wordmark cleanly on its own */
  wordmarkOnly?: boolean;
  /** Fine-tuned height classes to keep visual presence balanced across proportions */
  imgClass: string;
}

const BRAND_TOOLS: BrandToolItem[] = [
  {
    id: 'mendeley',
    name: 'Mendeley',
    src: mendeleyLogo,
    imgClass: 'h-6 sm:h-7 md:h-[30px] w-auto',
  },
  {
    id: 'zotero',
    name: 'Zotero',
    src: zoteroLogo,
    imgClass: 'h-7 sm:h-8 md:h-[34px] w-auto',
  },
  {
    id: 'google-scholar',
    name: 'Google Scholar',
    src: googleScholarLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'grammarly',
    name: 'Grammarly',
    src: grammarlyLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'microsoft-word',
    name: 'Microsoft Word',
    src: wordLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'microsoft-powerpoint',
    name: 'PowerPoint',
    src: powerpointLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'microsoft-excel',
    name: 'Microsoft Excel',
    src: excelLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'canva',
    name: 'Canva',
    src: canvaLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'figma',
    name: 'Figma',
    src: figmaLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'github',
    name: 'GitHub',
    src: githubLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'vscode',
    name: 'VS Code',
    src: vscodeLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'python',
    name: 'Python',
    src: pythonLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'php',
    name: 'PHP',
    src: phpLogo,
    wordmarkOnly: true,
    imgClass: 'h-8 sm:h-9 md:h-10 w-auto',
  },
  {
    id: 'laravel',
    name: 'Laravel',
    src: laravelLogo,
    imgClass: 'h-7 sm:h-8 md:h-9 w-auto',
  },
  {
    id: 'mysql',
    name: 'MySQL',
    src: mysqlLogo,
    wordmarkOnly: true,
    imgClass: 'h-8 sm:h-10 md:h-11 w-auto',
  },
  {
    id: 'cisco',
    name: 'Cisco',
    src: ciscoLogo,
    wordmarkOnly: true,
    imgClass: 'h-8 sm:h-9 md:h-10 w-auto',
  },
];

const LogoRow: React.FC<{ duplicate?: boolean }> = ({ duplicate = false }) => (
  <div
    className={`marquee-set ${duplicate ? 'marquee-set-duplicate' : ''}`}
    aria-hidden={duplicate ? true : undefined}
  >
    {BRAND_TOOLS.map((tool) => (
      <div
        key={`${duplicate ? 'dup-' : ''}${tool.id}`}
        className="marquee-logo-item"
      >
        <img
          src={tool.src}
          alt={tool.wordmarkOnly && !duplicate ? tool.name : ''}
          aria-hidden={tool.wordmarkOnly && !duplicate ? undefined : true}
          loading="eager"
          decoding="async"
          draggable={false}
          className={`marquee-logo-img shrink-0 object-contain ${tool.imgClass}`}
        />
        {!tool.wordmarkOnly && (
          <span className="relative z-[1] whitespace-nowrap font-display text-sm font-bold tracking-tight text-slate-900 sm:text-[15px] md:text-base">
            {tool.name}
          </span>
        )}
      </div>
    ))}
  </div>
);

const ToolsMarquee: React.FC = () => {
  return (
    <section
      aria-label="Tools dan platform yang relevan dengan layanan JokiTugas.plg"
      className="relative overflow-hidden border-y border-slate-200/70 bg-gradient-to-b from-white via-[#F6F9FF] to-white py-11 sm:py-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-blue-600">
            TOOLS &amp; PLATFORM
          </p>
          <h2 className="mt-1.5 font-display text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl md:text-2xl">
            Familiar dengan Berbagai Tools Digital
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-slate-500 sm:text-sm">
            Didukung pengalaman menggunakan berbagai tools akademik, produktivitas, desain,
            dan teknologi.
          </p>
        </div>
      </div>

      {/* Seamless Glossy Full-Color Infinite Horizontal Marquee */}
      <div className="mx-auto mt-6 max-w-[1440px] sm:mt-7">
        <div className="marquee-viewport">
          <div className="marquee-track">
            <LogoRow />
            <LogoRow duplicate />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ToolsMarquee;
