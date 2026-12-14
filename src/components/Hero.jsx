import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';

const HeroSection = () => {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      const headerHeight = document.querySelector('header')?.offsetHeight || 0;
      window.scrollTo({
        top: element.offsetTop - headerHeight,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section
      id="hero"
      ref={ref}
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white',
        padding: '7.5rem clamp(1rem, 5vw, 4rem) 4rem',
        position: 'relative',
        overflow: 'hidden',
        scrollMarginTop: '80px'
      }}
    >
      <div
        style={{
          maxWidth: '1100px',
          width: '100%',
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
          gap: 'clamp(2rem, 5vw, 4rem)',
          alignItems: 'center',
          zIndex: 2
        }}
        className="hero-grid"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}
        >
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.6rem',
              alignSelf: 'flex-start',
              padding: '0.55rem 1rem',
              borderRadius: '999px',
              background: 'rgba(0, 219, 222, 0.08)',
              border: '1px solid rgba(0, 219, 222, 0.25)',
              color: '#9ffcff',
              fontSize: '0.9rem',
              fontWeight: 500,
              letterSpacing: '0.02em'
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#00dbde', boxShadow: '0 0 0 4px rgba(0,219,222,0.12)' }} />
            Available for opportunities
          </span>

          <p style={{ color: 'rgba(255,255,255,0.75)', fontSize: '1.05rem', fontWeight: 500, marginTop: '0.25rem' }}>
            Hi, I&apos;m
          </p>

          <h1
            style={{
              fontSize: 'clamp(2.4rem, 7vw, 4.6rem)',
              fontWeight: 800,
              lineHeight: 1.05,
              margin: 0,
              color: 'white',
              letterSpacing: '-0.02em'
            }}
          >
            Junel <span style={{ color: '#00dbde' }}>Jubay</span>
          </h1>

          <motion.h2
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.35 }}
            style={{
              fontSize: 'clamp(1.15rem, 3vw, 1.75rem)',
              fontWeight: 600,
              margin: 0,
              color: 'rgba(255,255,255,0.88)'
            }}
          >
            Full-Stack <span style={{ color: '#00dbde' }}>Web Developer</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            style={{
              fontSize: 'clamp(1rem, 2.2vw, 1.1rem)',
              color: 'rgba(255,255,255,0.72)',
              maxWidth: '640px',
              lineHeight: 1.8,
              margin: '0.25rem 0 0.5rem'
            }}
          >
            I build efficient, user-friendly web applications with 2 years of professional experience.
            A BS Information Technology graduate from Cebu Technological University and Zuitt Bootcamp alumnus,
            focused on crafting clean, reliable, and modern digital experiences.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.7 }}
            style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '0.75rem' }}
          >
            <motion.button
              onClick={() => scrollToSection('qualifications')}
              whileHover={{ scale: 1.03, boxShadow: '0 10px 30px rgba(0, 219, 222, 0.35)' }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '0.95rem 1.8rem',
                fontSize: '1rem',
                fontWeight: 600,
                color: '#08131a',
                background: 'linear-gradient(135deg, #00dbde, #3ef7c8)',
                border: 'none',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem',
                boxShadow: '0 8px 24px rgba(0, 219, 222, 0.25)'
              }}
            >
              View My Work
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </motion.button>

            <motion.button
              onClick={() => scrollToSection('contact')}
              whileHover={{ scale: 1.03, borderColor: '#00dbde', backgroundColor: 'rgba(0, 219, 222, 0.08)' }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '0.95rem 1.8rem',
                fontSize: '1rem',
                fontWeight: 600,
                color: '#eaffff',
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255, 255, 255, 0.18)',
                borderRadius: '10px',
                cursor: 'pointer',
                transition: 'all 0.3s ease',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.6rem'
              }}
            >
              Contact Me
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.9 }}
            style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', marginTop: '1.25rem' }}
          >
            <span style={{ color: 'rgba(255,255,255,0.55)', fontSize: '0.9rem' }}>Find me on</span>
            <div style={{ width: 28, height: 1, background: 'rgba(255,255,255,0.2)' }} />
            {[
              { icon: <FaGithub />, url: 'https://github.com/MrLamoy', label: 'GitHub' },
              { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/junel-jubay-41a9092a2/', label: 'LinkedIn' },
              { icon: <FaFacebook />, url: 'https://www.facebook.com/junel.jubay.2025', label: 'Facebook' }
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                whileHover={{ y: -3, color: '#00dbde', borderColor: 'rgba(0,219,222,0.45)' }}
                style={{
                  width: 42,
                  height: 42,
                  borderRadius: '10px',
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'rgba(255,255,255,0.78)',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  fontSize: '1.1rem',
                  transition: 'all 0.25s ease'
                }}
              >
                {social.icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.3 }}
          style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}
        >
          <div
            style={{
              position: 'relative',
              width: 'min(340px, 78vw)',
              aspectRatio: '1 / 1',
              padding: '10px',
              borderRadius: '28px',
              background: 'linear-gradient(180deg, rgba(255,255,255,0.12), rgba(255,255,255,0.02))',
              border: '1px solid rgba(255,255,255,0.12)',
              boxShadow: '0 20px 60px rgba(0,0,0,0.35)'
            }}
          >
            <div
              style={{
                position: 'absolute',
                inset: -2,
                borderRadius: '30px',
                background: 'linear-gradient(135deg, rgba(0,219,222,0.35), rgba(252,0,255,0.15), transparent 60%)',
                zIndex: 0,
                pointerEvents: 'none'
              }}
            />
            <img
              src="/images/profile.jpg"
              alt="Junel Jubay portrait"
              style={{
                position: 'relative',
                zIndex: 1,
                width: '100%',
                height: '100%',
                borderRadius: '20px',
                objectFit: 'cover',
                display: 'block',
                filter: 'saturate(0.9) contrast(1.02)'
              }}
            />
            <div
              style={{
                position: 'absolute',
                bottom: '18px',
                left: '18px',
                right: '18px',
                zIndex: 2,
                padding: '0.9rem 1rem',
                borderRadius: '14px',
                background: 'rgba(15, 16, 36, 0.72)',
                border: '1px solid rgba(255,255,255,0.12)',
                backdropFilter: 'blur(10px)',
                display: 'flex',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Experience</div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#fff', marginTop: 2 }}>2+ Years</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.72rem', color: 'rgba(255,255,255,0.6)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Focus</div>
                <div style={{ fontSize: '1rem', fontWeight: 700, color: '#00dbde', marginTop: 2 }}>Web Apps</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          zIndex: 1,
          opacity: 0.035,
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
          pointerEvents: 'none'
        }}
      />

      <div
        style={{
          position: 'absolute',
          right: '8%',
          top: '18%',
          width: '220px',
          height: '220px',
          borderRadius: '50%',
          backgroundColor: '#00dbde',
          filter: 'blur(90px)',
          opacity: 0.12,
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <div
        style={{
          position: 'absolute',
          left: '8%',
          bottom: '10%',
          width: '260px',
          height: '260px',
          borderRadius: '50%',
          backgroundColor: '#fc00ff',
          filter: 'blur(100px)',
          opacity: 0.1,
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />

      <style>{`
        @media (max-width: 900px) {
          .hero-grid {
            grid-template-columns: 1fr !important;
            text-align: center;
          }
          .hero-grid > div:first-child {
            align-items: center;
          }
          .hero-grid > div:first-child > span,
          .hero-grid > div:first-child p:first-of-type {
            align-self: center;
          }
          .hero-grid > div:first-child > div:last-child {
            justify-content: center;
          }
        }
      `}</style>
    </section>
  );
};

export default HeroSection;