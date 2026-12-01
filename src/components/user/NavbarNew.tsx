import React, { useEffect, useState } from "react";

/* ------------------------------------------------------------------
   CODE — SiteHeader / NavbarNew  (Tailwind-only version)

   Mobile: language toggle is always visible in the top bar (next to
   the menu button) AND repeated at the bottom of the open menu.
------------------------------------------------------------------- */

export const LANGUAGE_EVENT = "code-language-change";

const ACTIVE_LOGO = "/logo/backgroundless-2.png";

type Language = "en" | "ar";

const LANGUAGE_STORAGE_KEY = "code-language";

const TRANSLATIONS = {
  en: {
    links: [
      { label: "What We Solve", href: "/what-we-solve" },
      { label: "How We Work", href: "/how-we-work" },
      { label: "Engagements", href: "/engagements" },
      { label: "Services", href: "/services" },
      { label: "Industries", href: "/industries" },
    ],
    startConversation: "Start a Conversation",
    // Label shows the language you will switch TO
    switchLanguage: "العربية",
  },

  ar: {
    links: [
      { label: "خدماتنا", href: "/what-we-solve" },
      { label: "طريقة عملنا", href: "/how-we-work" },
      { label: "نماذج التعاقد", href: "/engagements" },
      { label: "الخدمات", href: "/services" },
      { label: "القطاعات", href: "/industries" },
    ],
    startConversation: "ابدأ الحديث معنا",
    switchLanguage: "English",
  },
};

const Logo = () => (
  <a
    href="/"
    aria-label="CODE - Home"
    className="group flex h-20 w-20 shrink-0 items-center justify-center"
  >
    <img
      src={ACTIVE_LOGO}
      alt="CODE Logo"
      className="h-15 w-auto object-contain lg:h-15"
      onError={(e) => {
        (e.currentTarget as HTMLImageElement).style.display = "none";
        const fallback = e.currentTarget
          .nextElementSibling as HTMLElement | null;
        if (fallback) fallback.classList.remove("hidden");
      }}
    />
    <span className="hidden font-['Space_Grotesk',sans-serif] text-[34px] font-bold leading-none text-[var(--code-white)]">
      C
    </span>
  </a>
);

const NavLink = ({
  href,
  children,
  onClick,
  large = false,
  language,
}: {
  href: string;
  children: React.ReactNode;
  onClick?: () => void;
  large?: boolean;
  language: Language;
}) => {
  const isActive =
    typeof window !== "undefined" && window.location.pathname === href;

  return (
    <a
      href={href}
      onClick={onClick}
      className={`hover-glow relative ${
        language === "ar"
          ? "font-['Alexandria',sans-serif] font-light"
          : "font-['Space_Grotesk',sans-serif] font-normal"
      } transition-colors duration-200 ${
        large ? "text-[28px]" : "text-[14.5px]"
      } ${isActive ? "text-[var(--code-white)]" : "text-[var(--mist)]"}`}
    >
      {children}
    </a>
  );
};

const StartConversationLink = ({
  onClick,
  language,
  className = "",
}: {
  onClick?: () => void;
  language: Language;
  className?: string;
}) => (
  <a
    href="/contact"
    onClick={onClick}
    className={`hover-glow whitespace-nowrap ${
      language === "ar"
        ? "font-['Alexandria',sans-serif] font-light"
        : "font-['Space_Grotesk',sans-serif] font-medium"
    } text-[15px] tracking-[0.10em] ${className}`}
  >
    {TRANSLATIONS[language].startConversation}
  </a>
);

/* Reusable language toggle — used on desktop, in the mobile top bar,
   and at the bottom of the mobile menu. */
const LanguageToggle = ({
  language,
  onToggle,
  className = "",
}: {
  language: Language;
  onToggle: () => void;
  className?: string;
}) => {
  const target: Language = language === "en" ? "ar" : "en";

  return (
    <button
      type="button"
      onClick={onToggle}
      lang={target}
      aria-label={
        target === "ar" ? "التبديل إلى العربية" : "Switch to English"
      }
      className={`hover-glow text-[var(--mist)] transition-colors duration-200 ${
        target === "ar"
          ? "font-['Alexandria',sans-serif] font-light"
          : "font-['Space_Grotesk',sans-serif] font-normal"
      } ${className}`}
    >
      {TRANSLATIONS[language].switchLanguage}
    </button>
  );
};

const getInitialLanguage = (): Language => {
  if (typeof window === "undefined") {
    return "en";
  }

  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);

  return savedLanguage === "ar" ? "ar" : "en";
};

const NavbarNew = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const [language, setLanguage] = useState<Language>(getInitialLanguage);

  const content = TRANSLATIONS[language];
  const dir = language === "ar" ? "rtl" : "ltr";

  const toggleLanguage = () =>
    setLanguage((prev) => (prev === "en" ? "ar" : "en"));

  useEffect(() => {
    // Set complete website direction + language
    document.documentElement.dir = dir;
    document.documentElement.lang = language;

    // Save selected language
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);

    // Tell other components/pages about the language change
    window.dispatchEvent(
      new CustomEvent(LANGUAGE_EVENT, {
        detail: language,
      })
    );
  }, [language, dir]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Alexandria:wght@300;400;500;600;700&family=Space+Grotesk:wght@300;400;500;600;700&display=swap');
        :root {
          --charcoal: #151518;
          --graphite: #1E1F24;
          --steel: #2B2C31;
          --slate-muted: #7D7D86;
          --mist: #D8D8DE;
          --code-white: #FFFFFF;
          --code-purple: #6F4BFF;
          --code-electric: #8468FF;
          --violet-glow: #9B83FF;
        }

        * { font-synthesis: none; }

        .hover-glow:hover {
          color: var(--violet-glow) !important;
          text-shadow: 0 0 14px rgba(155, 131, 255, 0.55);
        }
      `}</style>

      <header
        dir={dir}
        lang={language}
        className={`fixed inset-x-0 top-0 z-50 border-b bg-black transition-colors duration-300 ${
          scrolled ? "border-white/10" : "border-white/[0.06]"
        }`}
      >
        <nav className="mx-auto flex h-[88px] max-w-[1440px] items-center justify-between px-6 md:px-16">
          <Logo />

          {/* Desktop nav */}
          <div className="hidden items-center gap-10 lg:flex">
            {content.links.map((link) => (
              <NavLink key={link.href} href={link.href} language={language}>
                {link.label}
              </NavLink>
            ))}
          </div>

          {/* Desktop language + CTA */}
          <div className="hidden items-center gap-8 lg:flex">
            <LanguageToggle
              language={language}
              onToggle={toggleLanguage}
              className="text-[14.5px]"
            />

            <StartConversationLink language={language} />
          </div>

          {/* Mobile: language toggle (always visible) + menu button */}
          <div className="flex items-center gap-4 lg:hidden">
            {/* <LanguageToggle
              language={language}
              onToggle={toggleLanguage}
              className="rounded-full border border-white/15 px-3.5 py-1.5 text-[13px]"
            /> */}

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
              className="relative flex h-8 w-8 flex-col items-end justify-center gap-[6px]"
            >
              <span
                className={`block h-[1.5px] w-6 bg-[var(--mist)] transition-transform duration-300 ${
                  menuOpen ? "translate-y-[3.5px] rotate-45" : ""
                }`}
              />
              <span
                className={`block h-[1.5px] bg-[var(--mist)] transition-all duration-300 ${
                  menuOpen ? "w-6 -translate-y-[3.5px] -rotate-45" : "w-4"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile full-screen sheet */}
      <div
        dir={dir}
        lang={language}
        className={`fixed inset-0 z-40 bg-black transition-opacity duration-300 lg:hidden ${
          menuOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col px-8 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-[88px]">
          {/* Links */}
          <div className="flex flex-1 flex-col justify-center gap-8">
            {content.links.map((link, index) => (
              <div
                key={link.href}
                className={`transition-all duration-300 ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-3 opacity-0"
                }`}
                style={{ transitionDelay: `${index * 45}ms` }}
              >
                <NavLink
                  href={link.href}
                  onClick={closeMenu}
                  large
                  language={language}
                >
                  {link.label}
                </NavLink>
              </div>
            ))}
          </div>

          {/* Bottom: language toggle + CTA */}
          <div
            className={`flex items-center justify-between gap-6 border-t border-white/10 pt-6 transition-all duration-300 ${
              menuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-3 opacity-0"
            }`}
            style={{ transitionDelay: `${content.links.length * 45}ms` }}
          >
            <LanguageToggle
              language={language}
              onToggle={toggleLanguage}
              className="rounded-full border border-white/15 px-5 py-2.5 text-[16px]"
            />

            <StartConversationLink language={language} onClick={closeMenu} />
          </div>
        </div>
      </div>
    </>
  );
};

export default NavbarNew;