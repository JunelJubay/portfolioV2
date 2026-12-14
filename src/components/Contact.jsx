import { motion } from 'framer-motion';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { FiSend, FiCheckCircle, FiMail, FiMapPin, FiGithub, FiLinkedin } from 'react-icons/fi';

export default function Contact() {
  const form = useRef();
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const sendEmail = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);

    emailjs
      .sendForm('service_w7vnzm3', 'template_qcta5l5', form.current, {
        publicKey: 'cpf-_tiMB0Vby_mZs',
      })
      .then(
        () => {
          setIsSubmitted(true);
          setIsLoading(false);
          form.current?.reset();
        },
        (err) => {
          console.error('EmailJS error:', err);
          const message =
            (typeof err === 'string' && err) ||
            err?.text ||
            err?.message ||
            'Failed to send message. Please try again later.';
          setError(message);
          setIsLoading(false);
        }
      );
  };

  const inputStyle = {
    width: '100%',
    padding: '0.9rem 1rem',
    borderRadius: '12px',
    border: '1px solid rgba(255, 255, 255, 0.12)',
    backgroundColor: 'rgba(255, 255, 255, 0.04)',
    color: 'white',
    fontSize: '0.98rem',
    outline: 'none',
    transition: 'border-color 0.25s ease, box-shadow 0.25s ease, background-color 0.25s ease'
  };

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="section"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="section-header">
        <span className="section-kicker">Get in touch</span>
        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>
        <div className="section-line" />
        <p className="section-subtitle">
          Have a project in mind or want to work together? I&apos;d love to hear from you.
        </p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 0.9fr) minmax(0, 1.1fr)',
          gap: '1.5rem',
          alignItems: 'stretch'
        }}
        className="contact-grid"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{
            background: 'linear-gradient(180deg, rgba(24, 28, 62, 0.9), rgba(18, 20, 46, 0.85))',
            border: '1px solid rgba(255,255,255,0.08)',
            borderRadius: '20px',
            padding: '2rem',
            boxShadow: '0 16px 40px rgba(0,0,0,0.2)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: '2rem',
            position: 'relative',
            overflow: 'hidden'
          }}
        >
          <div style={{ position: 'absolute', top: -60, right: -60, width: 180, height: 180, borderRadius: '50%', background: 'rgba(0,219,222,0.12)', filter: 'blur(30px)' }} />
          <div>
            <h3 style={{ fontSize: '1.6rem', color: '#fff', marginBottom: '0.75rem', lineHeight: 1.25 }}>
              Let&apos;s build something <span style={{ color: '#00dbde' }}>great</span> together.
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', lineHeight: 1.8, fontSize: '0.98rem' }}>
              I&apos;m open to full-time roles, freelance work, and collaborations. Send a message and I&apos;ll get back to you as soon as I can.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', color: 'rgba(255,255,255,0.82)' }}>
              <span style={{ width: 42, height: 42, borderRadius: '12px', background: 'rgba(0,219,222,0.1)', border: '1px solid rgba(0,219,222,0.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#00dbde', flexShrink: 0 }}>
                <FiMail />
              </span>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Email</div>
                <div style={{ fontSize: '0.95rem', marginTop: 2 }}>Send me a message anytime</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem', color: 'rgba(255,255,255,0.82)' }}>
              <span style={{ width: 42, height: 42, borderRadius: '12px', background: 'rgba(0,219,222,0.1)', border: '1px solid rgba(0,219,222,0.2)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: '#00dbde', flexShrink: 0 }}>
                <FiMapPin />
              </span>
              <div>
                <div style={{ fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Location</div>
                <div style={{ fontSize: '0.95rem', marginTop: 2 }}>Philippines</div>
              </div>
            </div>
          </div>

          <div>
            <div style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)', marginBottom: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Connect</div>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              {[
                { icon: <FiGithub />, url: 'https://github.com/MrLamoy', label: 'GitHub' },
                { icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/junel-jubay-41a9092a2/', label: 'LinkedIn' }
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: '12px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'rgba(255,255,255,0.82)',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontSize: '1.1rem'
                  }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </motion.div>

        {isSubmitted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            style={{
              backgroundColor: 'rgba(20, 22, 48, 0.78)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '3rem 2rem',
              textAlign: 'center',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.2)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              minHeight: '100%'
            }}
          >
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: '20px',
                background: 'rgba(0, 219, 222, 0.12)',
                border: '1px solid rgba(0, 219, 222, 0.25)',
                color: '#00dbde',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '2rem',
                marginBottom: '1.25rem'
              }}
            >
              <FiCheckCircle />
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'white', marginBottom: '0.75rem' }}>
              Message sent!
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.72)', lineHeight: 1.7, marginBottom: '1.5rem', maxWidth: '340px' }}>
              Thank you for reaching out. I&apos;ll get back to you as soon as possible.
            </p>
            <motion.button
              onClick={() => setIsSubmitted(false)}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '0.85rem 1.4rem',
                backgroundColor: 'rgba(255,255,255,0.06)',
                color: 'white',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px',
                cursor: 'pointer',
                fontWeight: 600,
                fontSize: '0.95rem'
              }}
            >
              Send another message
            </motion.button>
          </motion.div>
        ) : (
          <motion.form
            ref={form}
            onSubmit={sendEmail}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
            style={{
              backgroundColor: 'rgba(20, 22, 48, 0.72)',
              backdropFilter: 'blur(10px)',
              borderRadius: '20px',
              padding: '2rem',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 16px 40px rgba(0, 0, 0, 0.2)'
            }}
          >
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }} className="contact-fields">
              <div style={{ marginBottom: '1.1rem' }}>
                <label htmlFor="name" style={{ display: 'block', color: 'rgba(255, 255, 255, 0.82)', marginBottom: '0.5rem', fontSize: '0.88rem', fontWeight: 500 }}>
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  placeholder="John Doe"
                  required
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(0,219,222,0.6)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(0,219,222,0.08)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>

              <div style={{ marginBottom: '1.1rem' }}>
                <label htmlFor="email" style={{ display: 'block', color: 'rgba(255, 255, 255, 0.82)', marginBottom: '0.5rem', fontSize: '0.88rem', fontWeight: 500 }}>
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  placeholder="you@example.com"
                  required
                  style={inputStyle}
                  onFocus={(e) => {
                    e.target.style.borderColor = 'rgba(0,219,222,0.6)';
                    e.target.style.boxShadow = '0 0 0 4px rgba(0,219,222,0.08)';
                  }}
                  onBlur={(e) => {
                    e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                    e.target.style.boxShadow = 'none';
                  }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '1.25rem' }}>
              <label htmlFor="message" style={{ display: 'block', color: 'rgba(255, 255, 255, 0.82)', marginBottom: '0.5rem', fontSize: '0.88rem', fontWeight: 500 }}>
                Your Message
              </label>
              <textarea
                id="message"
                name="message"
                placeholder="Hello, I'd like to talk about..."
                required
                rows="6"
                style={{ ...inputStyle, resize: 'vertical', minHeight: '160px', lineHeight: 1.6 }}
                onFocus={(e) => {
                  e.target.style.borderColor = 'rgba(0,219,222,0.6)';
                  e.target.style.boxShadow = '0 0 0 4px rgba(0,219,222,0.08)';
                }}
                onBlur={(e) => {
                  e.target.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                  e.target.style.boxShadow = 'none';
                }}
              />
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                style={{
                  color: '#ff8a8a',
                  marginBottom: '1rem',
                  fontSize: '0.92rem',
                  padding: '0.75rem 1rem',
                  background: 'rgba(255,107,107,0.08)',
                  border: '1px solid rgba(255,107,107,0.2)',
                  borderRadius: '10px'
                }}
              >
                {error}
              </motion.p>
            )}

            <motion.button
              type="submit"
              disabled={isLoading}
              whileHover={{ scale: isLoading ? 1 : 1.02, boxShadow: isLoading ? 'none' : '0 10px 28px rgba(0,219,222,0.3)' }}
              whileTap={{ scale: isLoading ? 1 : 0.98 }}
              style={{
                width: '100%',
                padding: '0.95rem 1.5rem',
                background: 'linear-gradient(135deg, #00dbde, #3ef7c8)',
                color: '#082026',
                border: 'none',
                borderRadius: '12px',
                cursor: isLoading ? 'wait' : 'pointer',
                fontWeight: 700,
                fontSize: '1rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.6rem',
                opacity: isLoading ? 0.75 : 1,
                transition: 'all 0.25s ease',
                boxShadow: '0 8px 24px rgba(0,219,222,0.22)'
              }}
            >
              {isLoading ? <span>Sending...</span> : (<><FiSend /><span>Send Message</span></>)}
            </motion.button>
          </motion.form>
        )}
      </div>

      <style>{`
        @media (max-width: 900px) {
          .contact-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 640px) {
          .contact-fields { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </motion.section>
  );
}
