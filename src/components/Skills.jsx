import { motion } from 'framer-motion';
import { useState } from 'react';

const Skills = () => {
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [activeCategory, setActiveCategory] = useState('Frontend');

  const skillsData = [
    {
      category: 'Frontend',
      icon: '💻',
      skills: [
        { name: 'React', icon: '/icons/react.jpg' },
        { name: 'JavaScript', icon: '/icons/js.jpg' },
        { name: 'HTML/CSS', icon: '/icons/html.jpg' },
        { name: 'Bootstrap', icon: '/icons/logo-bootstrap.png' }
      ]
    },
    {
      category: 'Backend',
      icon: '🔧',
      skills: [
        { name: 'Node.js', icon: '/icons/nodejs.jpg' },
        { name: 'Sails.js', icon: '/icons/nodejs.jpg' },
        { name: 'PHP', icon: '/icons/php.png' },
        { name: 'Postman', icon: '/icons/logo-postman.png' },
        { name: 'REST / JSON', icon: '/icons/logo-rest.png' },
        { name: 'MySQL', icon: '/icons/firebase.jpg' }
      ]
    },
    {
      category: 'Tools',
      icon: '🛠️',
      skills: [
        { name: 'Git', icon: '/icons/git.jpg' },
        { name: 'VS Code', icon: '/icons/vscode.jpg' },
        { name: 'Report Designer', icon: '' },
        { name: 'Builder (Prebuilt)', icon: '' }
      ]
    }
  ];

  const activeSkills = skillsData.find((cat) => cat.category === activeCategory)?.skills || [];

  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7 }}
      className="section"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="section-header">
        <span className="section-kicker">What I work with</span>
        <h2 className="section-title">
          My <span>Skills</span>
        </h2>
        <div className="section-line" />
        <p className="section-subtitle">
          A practical toolkit for building responsive interfaces, reliable backends, and smooth user experiences.
        </p>
      </div>

      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '2.25rem',
          flexWrap: 'wrap'
        }}
      >
        {skillsData.map((category) => {
          const active = activeCategory === category.category;
          return (
            <motion.button
              key={category.category}
              onClick={() => setActiveCategory(category.category)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              style={{
                padding: '0.85rem 1.35rem',
                borderRadius: '12px',
                backgroundColor: active ? 'rgba(0, 219, 222, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                border: active ? '1px solid rgba(0, 219, 222, 0.45)' : '1px solid rgba(255, 255, 255, 0.08)',
                color: active ? '#eaffff' : 'rgba(255,255,255,0.78)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                transition: 'all 0.25s ease',
                fontSize: '0.95rem',
                fontWeight: 600,
                boxShadow: active ? '0 8px 24px rgba(0, 219, 222, 0.12)' : 'none'
              }}
            >
              <span style={{ fontSize: '1.05rem' }}>{category.icon}</span>
              {category.category}
            </motion.button>
          );
        })}
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
          gap: '1.1rem'
        }}
      >
        {activeSkills.map((skill, index) => {
          const hovered = hoveredSkill === skill.name;
          return (
            <motion.div
              key={`${activeCategory}-${skill.name}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05, duration: 0.45 }}
              onMouseEnter={() => setHoveredSkill(skill.name)}
              onMouseLeave={() => setHoveredSkill(null)}
              style={{
                backgroundColor: hovered ? 'rgba(24, 27, 58, 0.95)' : 'rgba(20, 22, 48, 0.72)',
                backdropFilter: 'blur(10px)',
                borderRadius: '16px',
                padding: '1.25rem',
                border: hovered ? '1px solid rgba(0, 219, 222, 0.35)' : '1px solid rgba(255, 255, 255, 0.08)',
                transition: 'all 0.28s ease',
                transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
                boxShadow: hovered ? '0 18px 40px rgba(0, 0, 0, 0.28)' : '0 6px 18px rgba(0,0,0,0.12)'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <div
                  style={{
                    width: '52px',
                    height: '52px',
                    borderRadius: '14px',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                    flexShrink: 0
                  }}
                >
                  {skill.icon ? (
                    <img
                      src={skill.icon}
                      alt={skill.name}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                      }}
                    />
                  ) : (
                    <span style={{ fontSize: '1.5rem' }}>🛠️</span>
                  )}
                </div>
                <div>
                  <h3
                    style={{
                      fontSize: '1.05rem',
                      fontWeight: 600,
                      color: 'white',
                      margin: 0,
                      lineHeight: 1.3
                    }}
                  >
                    {skill.name}
                  </h3>
                  <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>
                    {activeCategory}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </motion.section>
  );
};

export default Skills;