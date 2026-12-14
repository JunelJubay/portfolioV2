import { motion } from 'framer-motion';
import { FaBars, FaTimes } from 'react-icons/fa';
import { useState, useEffect } from 'react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'skills', label: 'Skills' },
    { id: 'qualifications', label: 'Qualifications' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (!mobile) setIsMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = navItems.map((item) => {
        const element = document.getElementById(item.id);
        return {
          id: item.id,
          element,
          top: element ? element.offsetTop : 0,
          height: element ? element.offsetHeight : 0
        };
      });

      const scrollPosition = window.scrollY + 120;
      let currentSection = 'hero';
      for (const section of sections) {
        if (!section.element) continue;
        const sectionBottom = section.top + section.height;
        if (scrollPosition >= section.top && scrollPosition < sectionBottom) {
          currentSection = section.id;
          break;
        }
      }
      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'auto';
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isMenuOpen]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = document.querySelector('header')?.offsetHeight || 0;
      window.scrollTo({
        top: element.offsetTop - headerHeight,
        behavior: 'smooth'
      });
    }
    setIsMenuOpen(false);
  };

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        style={{
          height: '76px',
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          padding: '0 clamp(1rem, 5vw, 2.5rem)',
          background: scrolled ? 'rgba(15, 16, 36, 0.92)' : 'rgba(15, 16, 36, 0.72)',
          backdropFilter: 'blur(14px)',
          WebkitBackdropFilter: 'blur(14px)',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          borderBottom: scrolled ? '1px solid rgba(255, 255, 255, 0.1)' : '1px solid rgba(255, 255, 255, 0.04)',
          boxShadow: scrolled ? '0 10px 30px rgba(0,0,0,0.2)' : 'none',
          transition: 'all 0.3s ease'
        }}
      >
        <motion.button
          onClick={() => scrollToSection('hero')}
          aria-label="Go to top"
          style={{
            fontSize: '1.55rem',
            fontWeight: 800,
            color: '#ffffff',
            cursor: 'pointer',
            background: 'none',
            border: 'none',
            padding: 0,
            letterSpacing: '-0.02em'
          }}
          whileHover={{ scale: 1.02 }}
        >
          Junel<span style={{ color: '#00dbde' }}>.</span>
        </motion.button>

        {!isMobile && (
          <motion.nav
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}
          >
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                style={{
                  color: activeSection === item.id ? '#ffffff' : 'rgba(255,255,255,0.72)',
                  fontSize: '0.95rem',
                  fontWeight: 500,
                  position: 'relative',
                  padding: '0.7rem 1rem',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  background: activeSection === item.id ? 'rgba(255,255,255,0.05)' : 'transparent',
                  border: 'none',
                  borderRadius: '10px',
                  transition: 'all 0.25s ease'
                }}
                whileHover={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.06)' }}
              >
                {item.label}
                {activeSection === item.id && (
                  <motion.span
                    style={{
                      position: 'absolute',
                      bottom: '6px',
                      left: '50%',
                      transform: 'translateX(-50%)',
                      width: '16px',
                      height: '3px',
                      background: 'linear-gradient(90deg, #00dbde, #7af7d8)',
                      borderRadius: '999px'
                    }}
                    layoutId="activeIndicator"
                  />
                )}
              </motion.button>
            ))}
            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.03, boxShadow: '0 8px 24px rgba(0,219,222,0.28)' }}
              whileTap={{ scale: 0.98 }}
              style={{
                marginLeft: '0.75rem',
                padding: '0.75rem 1.25rem',
                background: 'linear-gradient(135deg, #00dbde, #37e7c0)',
                color: '#082026',
                border: 'none',
                borderRadius: '10px',
                fontWeight: 700,
                fontSize: '0.9rem',
                cursor: 'pointer',
                boxShadow: '0 6px 18px rgba(0,219,222,0.2)'
              }}
            >
              Let&apos;s Talk
            </motion.button>
          </motion.nav>
        )}

        {isMobile && (
          <motion.button
            aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
            style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'white',
              fontSize: '1.2rem',
              cursor: 'pointer',
              zIndex: 1001,
              width: 44,
              height: 44,
              borderRadius: '10px',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.96 }}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        )}
      </motion.header>

      {isMobile && isMenuOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          style={{
            position: 'fixed',
            top: 76,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(10, 11, 28, 0.96)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            zIndex: 999,
            display: 'flex',
            flexDirection: 'column',
            padding: '1.25rem',
            gap: '0.5rem'
          }}
        >
          {navItems.map((item, index) => (
            <motion.button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.04 }}
              style={{
                color: activeSection === item.id ? '#00dbde' : 'rgba(255,255,255,0.9)',
                fontSize: '1.05rem',
                fontWeight: 500,
                padding: '1rem 1rem',
                cursor: 'pointer',
                width: '100%',
                textAlign: 'left',
                background: activeSection === item.id ? 'rgba(0, 219, 222, 0.08)' : 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.06)',
                borderRadius: '12px'
              }}
            >
              {item.label}
            </motion.button>
          ))}
          <motion.button
            onClick={() => scrollToSection('contact')}
            style={{
              marginTop: '0.75rem',
              padding: '1rem 1.25rem',
              background: 'linear-gradient(135deg, #00dbde, #37e7c0)',
              color: '#082026',
              border: 'none',
              borderRadius: '12px',
              fontWeight: 700,
              fontSize: '1rem',
              cursor: 'pointer'
            }}
          >
            Let&apos;s Talk
          </motion.button>
        </motion.div>
      )}
    </>
  );
}