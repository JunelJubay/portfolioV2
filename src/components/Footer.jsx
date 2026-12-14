import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FaFacebook, FaDiscord, FaLinkedin, FaGithub, FaArrowUp } from 'react-icons/fa';

export default function Footer() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socials = [
    { icon: <FaFacebook />, url: 'https://www.facebook.com/junel.jubay.2025', label: 'Facebook' },
    { icon: <FaDiscord />, url: 'https://discord.com/channels/@me', label: 'Discord' },
    { icon: <FaLinkedin />, url: 'https://www.linkedin.com/in/junel-jubay-41a9092a2/', label: 'LinkedIn' },
    { icon: <FaGithub />, url: 'https://github.com/MrLamoy', label: 'GitHub' }
  ];

  return (
    <motion.footer
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7 }}
      style={{
        padding: '2.25rem 1.5rem 2.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        background: 'rgba(10, 11, 28, 0.55)',
        position: 'relative'
      }}
    >
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1.5rem',
          flexWrap: 'wrap'
        }}
      >
        <div>
          <div style={{ fontSize: '1.2rem', fontWeight: 800, color: '#fff', letterSpacing: '-0.02em' }}>
            Junel<span style={{ color: '#00dbde' }}>.</span>
          </div>
          <p style={{ color: 'rgba(255, 255, 255, 0.55)', fontSize: '0.9rem', marginTop: '0.35rem' }}>
            &copy; {new Date().getFullYear()} Junel Jubay. Built with care.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          {socials.map((social) => (
            <motion.a
              key={social.label}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              whileHover={{ y: -3, color: '#00dbde', borderColor: 'rgba(0,219,222,0.4)', backgroundColor: 'rgba(0,219,222,0.08)' }}
              whileTap={{ scale: 0.96 }}
              style={{
                fontSize: '1.1rem',
                color: 'rgba(255, 255, 255, 0.72)',
                transition: 'all 0.25s ease',
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '44px',
                height: '44px',
                borderRadius: '12px',
                background: 'rgba(255, 255, 255, 0.04)',
                border: '1px solid rgba(255, 255, 255, 0.1)'
              }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>
      </div>

      <motion.button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.4, duration: 0.4 }}
        whileHover={{ y: -4, boxShadow: '0 12px 28px rgba(0,219,222,0.28)' }}
        whileTap={{ scale: 0.96 }}
        style={{
          position: 'fixed',
          bottom: '1.5rem',
          right: '1.5rem',
          width: '48px',
          height: '48px',
          borderRadius: '14px',
          background: 'rgba(15, 16, 36, 0.9)',
          border: '1px solid rgba(0, 219, 222, 0.35)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          zIndex: 100,
          color: '#00dbde',
          fontSize: '1rem',
          backdropFilter: 'blur(10px)',
          boxShadow: '0 8px 24px rgba(0,0,0,0.25)'
        }}
      >
        <FaArrowUp />
      </motion.button>
    </motion.footer>
  );
}