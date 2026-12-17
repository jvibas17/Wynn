import { useState, useEffect } from 'react';
import { Crown, Menu, X } from 'lucide-react';
import { AnimatedSection } from './components/AnimatedSection';
import { LanguageSwitch } from './components/LanguageSwitch';
import { StatCard } from './components/StatCard';
import { HostProfile } from './components/HostProfile';
import { FAQSection } from './components/FAQSection';
import { SEOOptimizedContent } from './components/SEOOptimizedContent';
import { HeroSection } from './sections/HeroSection';
import { ServicesSection } from './sections/ServicesSection';
import { ExperienceSection } from './sections/ExperienceSection';
import { ContactSection } from './sections/ContactSection';
import { useLanguage } from './contexts/LanguageContext';
import { Link } from 'react-router-dom';
import { BRAND } from './brand';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, path } = useLanguage();

  useEffect(() => {
    document.title = t('ui.meta.title');
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('ui.meta.description'));
  }, [language]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (isMobileMenuOpen && !(event.target as Element).closest('nav')) {
        setIsMobileMenuOpen(false);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, [isMobileMenuOpen]);

  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="min-h-screen bg-gradient-to-b from-navy-950 via-navy-900 to-navy-950">
      {/* Header / Hero */}
      <header className="relative min-h-screen flex flex-col">
        <div className="absolute inset-0">
          <picture>
            <source
              type="image/webp"
              srcSet="/images/wynn-encore-exterior-night-640.webp 640w, /images/wynn-encore-exterior-night-800.webp 800w, /images/wynn-encore-exterior-night-1600.webp 1600w"
              sizes="100vw"
            />
            <img
              src="/images/wynn-encore-exterior-night-1600.jpg"
              srcSet="/images/wynn-encore-exterior-night-640.jpg 640w, /images/wynn-encore-exterior-night-800.jpg 800w, /images/wynn-encore-exterior-night-1600.jpg 1600w"
              sizes="100vw"
              alt=""
              aria-hidden="true"
              width={1600}
              height={900}
              {...({ fetchpriority: "high" } as Record<string, string>)}
              loading="eager"
              decoding="async"
              className="absolute inset-0 w-full h-full object-contain object-center opacity-50"
            />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-transparent to-navy-950"></div>
          <div className="absolute inset-0 bg-gradient-to-r from-royal-500/10 via-transparent to-royal-500/10"></div>
        </div>

        <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-navy-950/95 backdrop-blur-md py-2 sm:py-4 shadow-navy' : 'py-4 sm:py-6'}`}>
          <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
            <div className="flex items-center justify-between h-16 lg:h-20">
              <button onClick={scrollToTop} className="flex items-center gap-3 group flex-shrink-0" aria-label={t('ui.scrollTopAria')}>
                <span className="w-px h-7 sm:h-8 lg:h-10 bg-royal-500/60 group-hover:bg-royal-500 transition-colors duration-300 flex-shrink-0" />
                <div className="flex flex-col leading-none">
                  <span className="font-serif italic text-white text-lg sm:text-xl lg:text-2xl leading-none tracking-wide group-hover:text-royal-300 transition-colors duration-300 whitespace-nowrap">{BRAND.name}</span>{' '}
                  <span className="text-[0.45rem] sm:text-[0.5rem] tracking-[0.32em] uppercase text-cream-100/60 group-hover:text-royal-300 transition-colors duration-300 mt-1">{BRAND.person}</span>
                </div>
              </button>

              {/* Desktop Navigation */}
              <div className="hidden md:flex items-center justify-center flex-1 mx-6 lg:mx-10 xl:mx-16">
                <div className="flex items-center gap-7 xl:gap-10">
                  {[
                    { href: '#services', label: t('nav.services'), num: '01', ariaLabel: t('ui.navAria.services') },
                    { href: '#experience', label: t('nav.experience'), num: '02', ariaLabel: t('ui.navAria.experience') },
                    { href: '#faq', label: t('nav.faq'), num: '03', ariaLabel: t('ui.navAria.faq') },
                    { href: '#contact', label: t('nav.contact'), num: '04', ariaLabel: t('ui.navAria.contact') },
                  ].map(({ href, label, num, ariaLabel }) => (
                    <a
                      key={href}
                      href={href}
                      aria-label={ariaLabel}
                      className="group relative flex flex-col items-center gap-0.5 py-1"
                    >
                      <span className="font-serif italic text-[0.5rem] text-royal-500/25 group-hover:text-royal-500/60 transition-colors duration-300 leading-none select-none">{num}</span>
                      <span className="text-[0.65rem] lg:text-[0.7rem] tracking-[0.2em] uppercase text-white/55 group-hover:text-white transition-colors duration-300 whitespace-nowrap font-medium">{label}</span>
                      <span className="absolute bottom-0 left-0 right-0 h-px bg-royal-500/0 group-hover:bg-royal-500/40 transition-all duration-300" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Desktop Language Switch & CTA */}
              <div className="hidden md:flex items-center gap-4 lg:gap-6 xl:gap-8 flex-shrink-0">
                <LanguageSwitch />
                <a
                  href="#contact"
                  aria-label={t('ui.contactCtaAria')}
                  onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="group flex items-center gap-2.5 border border-royal-500/35 hover:border-royal-500/70 px-4 lg:px-5 py-2 lg:py-2.5 transition-all duration-300 hover:bg-royal-500/5 flex-shrink-0"
                >
                  <span className="text-[0.6rem] lg:text-[0.65rem] tracking-[0.18em] uppercase text-royal-400/90 group-hover:text-royal-300 transition-colors duration-300 whitespace-nowrap">{t('hero.cta.contact')}</span>
                  <span className="text-royal-400/50 group-hover:text-royal-300 group-hover:translate-x-0.5 transition-all duration-300 text-xs leading-none">→</span>
                </a>
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden text-white p-2 sm:p-3 rounded-lg hover:bg-royal-500/10 transition-colors touch-manipulation flex-shrink-0"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label={t('ui.toggleMenuAria')}
                aria-expanded={isMobileMenuOpen}
              >
                {isMobileMenuOpen ? <X className="h-5 w-5 sm:h-6 sm:w-6" /> : <Menu className="h-5 w-5 sm:h-6 sm:w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden absolute top-full left-0 right-0 bg-navy-950/98 backdrop-blur-md border-t border-royal-500/20">
              <div className="container mx-auto px-3 sm:px-4 md:px-6 py-4 sm:py-6">
                <div className="flex flex-col space-y-6">
                  {[
                    { href: '#services', key: 'services', num: '01' },
                    { href: '#experience', key: 'experience', num: '02' },
                    { href: '#faq', key: 'faq', num: '03' },
                    { href: '#contact', key: 'contact', num: '04' },
                  ].map(({ href, key, num }) => (
                    <a
                      key={href}
                      href={href}
                      className="group flex items-center gap-4 py-3 sm:py-4 border-b border-royal-500/10 touch-manipulation"
                      onClick={() => setIsMobileMenuOpen(false)}
                      aria-label={t(`ui.navAria.${key}`)}
                    >
                      <span className="font-serif italic text-royal-500/30 text-sm w-6 flex-shrink-0 group-hover:text-royal-500/60 transition-colors">{num}</span>
                      <span className="w-px h-4 bg-royal-500/15 flex-shrink-0 group-hover:bg-royal-500/40 transition-colors" />
                      <span className="text-sm sm:text-base tracking-[0.18em] uppercase text-white/65 group-hover:text-white transition-colors duration-300">{t(`nav.${key}`)}</span>
                    </a>
                  ))}
                  <div className="py-3"><LanguageSwitch /></div>
                  <a
                    href="#contact"
                    aria-label={t('ui.contactCtaAria')}
                    onClick={(e) => { e.preventDefault(); setIsMobileMenuOpen(false); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                    className="group flex items-center justify-between border border-royal-500/40 hover:border-royal-500/80 px-5 py-4 transition-all duration-300 hover:bg-royal-500/5"
                  >
                    <span className="text-sm tracking-[0.18em] uppercase text-royal-400/80 group-hover:text-royal-300 transition-colors">{t('hero.cta.contact')}</span>
                    <span className="text-royal-400/50 group-hover:text-royal-300 group-hover:translate-x-1 transition-all duration-300">→</span>
                  </a>
                </div>
              </div>
            </div>
          )}
        </nav>

        <HeroSection />

        <div className="absolute bottom-0 left-0 right-0 h-24 sm:h-32 lg:h-40 bg-gradient-to-t from-navy-950 to-transparent"></div>
      </header>

      {/* SEO Content */}
      <SEOOptimizedContent />

      {/* Host Profile */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-32 xl:py-40 relative">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[url('/images/wynn-encore-exterior-night-bg.webp')] bg-cover bg-center opacity-30 md:opacity-20"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 to-navy-950/90"></div>
        </div>
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12 relative">
          <AnimatedSection>
            <HostProfile />
          </AnimatedSection>
        </div>
      </section>

      {/* Marquee ribbon — scrolling banner of values */}
      <div className="marquee">
        <div className="marquee-track">
          {[...t('ui.marquee'), ...t('ui.marquee')].map((item: string, i: number) => (
            <span key={i} className="marquee-item">{item}</span>
          ))}
        </div>
      </div>

      {/* Services */}
      <ServicesSection />

      {/* Experience */}
      <ExperienceSection />

      {/* Stats */}
      <section className="py-12 sm:py-16 md:py-24 lg:py-32">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 md:gap-8 lg:gap-12">
            <AnimatedSection><StatCard number="4"text={t('stats.tiers')} /></AnimatedSection>
            <AnimatedSection><StatCard number="1:1" text={t('stats.directService')} /></AnimatedSection>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <FAQSection />

      {/* Contact */}
      <ContactSection />

      {/* Footer */}
      <footer className="bg-navy-950 text-white py-8 sm:py-12 lg:py-16">
        <div className="container mx-auto px-3 sm:px-4 md:px-6 lg:px-8 xl:px-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="flex items-center">
              <Crown className="h-6 w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 lg:h-12 lg:w-12 text-royal-500" />
              <span className="ml-2 sm:ml-3 text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold font-serif">{BRAND.name}<span className="text-cream-200/60 font-normal"> / {BRAND.person}</span></span>
            </div>
            <div className="text-center md:text-right">
              <p className="text-cream-100 text-sm sm:text-base md:text-lg lg:text-xl">© {new Date().getFullYear()} {BRAND.name} · {BRAND.person}</p>
              <p className="text-cream-200 text-xs sm:text-sm md:text-base lg:text-lg mt-1 sm:mt-2">{t('footer.subtitle')}</p>
              <p className="text-cream-200/70 text-xs sm:text-sm mt-3">{t('ui.privacy.disclaimer')} · <Link to={path('/privacy-policy')} className="underline underline-offset-2 hover:text-royal-300">{t('ui.privacy.link')}</Link></p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
