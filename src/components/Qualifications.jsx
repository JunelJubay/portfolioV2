import { motion } from 'framer-motion';
import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { FaGraduationCap, FaBriefcase, FaAward, FaCode } from 'react-icons/fa';
import { FiX, FiExternalLink, FiGithub } from 'react-icons/fi';

export default function Qualifications() {
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: true
  });

  const [activeTab, setActiveTab] = useState('education');
  const [selectedProject, setSelectedProject] = useState(null);
  const [expandedImage, setExpandedImage] = useState(null);

  const handleImageClick = (e, image) => {
    e.stopPropagation();
    setExpandedImage(image);
  };

  const educationData = [
    {
      id: 1,
      title: "Information Technology Degree",
      institution: "Cebu Technological University",
      year: "2022 - 2023",
      description: "Specialized in Web Development, Application Development and Software Engineering."
    },
    {
      id: 2,
      title: "Senior High School Diploma",
      institution: "Bantayan Senior High School",
      year: "2018 - 2019",
      description: "Intensive 2-years program focusing on Research, History and Technology"
    },
    {
      id: 3,
      title: "High School Diploma",
      institution: "Bantayan National High School",
      year: "2016 - 2017",
      description: "Gained essential knowledge in math, science, and computer fundamentals to prepare for further studies."
    }
  ];

  const experienceData = [
    {
      id: 1,
      title: "Software Engineer",
      institution: "O.C.S. Software Development Services",
      year: "Aug 18, 2026 - Present",
      description: "Building and maintaining full-stack web applications and business solutions for client projects, including insurance websites such as Insurica (https://insurica.com/). Developing features and supporting reporting and document workflow needs using Report Designer and Builder (including prebuilt components)."
    },
    {
      id: 2,
      title: "Web Developer",
      institution: "Kumosoft Inc (School System Management)",
      year: "2024 - Aug 2026",
      description: "Developed and maintained a comprehensive School System Management platform, including student enrollment, class scheduling, grade management, and reporting modules. Implemented responsive web interfaces using modern front-end technologies and integrated secure back-end functionality to streamline administrative processes and enhance user experience for students, teachers, and administrators."
    }
  ];

  const certificationData = [
    {
      id: 1,
      title: "Outstanding Developer Award",
      institution: "Kumosoft Inc",
      year: "2025",
      description: "Recognized for exceptional performance, code quality, and strong contributions to company projects, including problem-solving, collaboration, and timely delivery of high-impact features.",
      image: "/images/award.jpg"
    },
    {
      id: 2,
      title: "Participating in Gakkousoft Cybersecurity Data Privacy and Security Seminar",
      institution: "Kumosoft Inc",
      year: "2025",
      description: "Attended a cybersecurity seminar covering data privacy, security best practices, and risk awareness in web development.",
      image: "/images/participation.jpg"
    },
    {
      id: 3,
      title: "Front End Certification",
      institution: "Zuitt",
      year: "2024",
      description: "Demonstrated proficiency in HTML, CSS, JavaScript, and modern front-end frameworks to build responsive and interactive web interfaces, focusing on usability and performance.",
      image: "/images/cert1.jpeg"
    },
    {
      id: 4,
      title: "Back End Certification",
      institution: "Zuitt",
      year: "2024",
      description: "Developed server-side applications, APIs, and database integrations using modern back-end technologies, ensuring secure, scalable, and efficient web solutions.",
      image: "/images/cert2.jpeg"
    },
    {
      id: 5,
      title: "Full Stack Certification",
      institution: "Zuitt",
      year: "2024",
      description: "Acquired comprehensive full-stack development skills, combining front-end and back-end expertise to build complete, functional web applications from design to deployment.",
      image: "/images/cert3.jpeg"
    }
  ];


  const projectsData = [
    {
      id: 1,
      title: "School System Management",
      institution: "Work Project",
      year: "2025",
      description: "Web-based school management system designed to streamline academic and administrative processes.",
      image: "/images/school.png",
      technologies: ["Laravel", "MySQL", "JavaScript", "jQuery"],
      liveLink: "",
      githubLink: "",
      moreDescription: "A comprehensive school system management platform developed to manage student records, enrollment, grading, scheduling, and reporting. I worked on backend development, database design, and system optimization. Due to company policy and data privacy, the live system and source code cannot be shared.",
    },
    {
      id: 2,
      title: "Insurica Website",
      institution: "Work Project (O.C.S.)",
      year: "2026",
      description: "Insurance company website project I worked on through O.C.S. Software Development Services.",
      image: "/images/insurica-website.jpg",
      technologies: ["Sails.js", "React", "Node.js", "HTML/CSS"],
      liveLink: "https://insurica.com/",
      githubLink: "",
      moreDescription: "Insurica is one of the insurance website projects I handled at O.C.S. Software Development Services. I contributed to building and maintaining web features and UI implementation for this client project.",
    },
    {
      id: 3,
      title: "SpendWise Expense Tracker",
      institution: "Personal Project",
      year: "2026",
      description: "A personal expense tracker and budget dashboard for managing daily spending and monthly budgets.",
      image: "/images/spendwise.svg",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      liveLink: "https://junel-spendwise.netlify.app/",
      githubLink: "",
      moreDescription: "SpendWise is a personal project I built to make expense tracking simple and practical. It lets users add, edit, and delete transactions, set a monthly budget, filter records by month/category/search, and view spending breakdowns by category. Data is saved in localStorage so expenses persist after refresh.",
    },
    {
      id: 4,
      title: "BookEase Appointment System",
      institution: "Personal Project",
      year: "2026",
      description: "A working appointment booking and management app for scheduling services with an admin workflow.",
      image: "/images/bookease.svg",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      liveLink: "https://mrbookease.netlify.app/",
      githubLink: "",
      moreDescription: "BookEase is a personal project I built to handle real appointment booking flows. Users can select a service, choose an available date and time slot, and submit a booking, while the admin view can approve, complete, cancel, or delete appointments. It includes slot-conflict prevention and saves bookings in localStorage so data persists after refresh.",
    },
    {
      id: 5,
      title: "Snake Identification App",
      institution: "Capstone Project",
      year: "2025",
      description: "Accessible application for identifying snake species native to the Philippines",
      image: "/images/Snake.jpg",
      technologies: ["Flutter", "TensorFlow"],
      liveLink: "https://snake.io/",
      githubLink: "https://github.com/project1",
      moreDescription: "This app helps users identify Philippine snake species through image recognition. Built with Flutter for cross-platform compatibility and TensorFlow for machine learning capabilities.",
    },
    {
      id: 6,
      title: "PokÃƒÂ©mon Web",
      institution: "Weekly Project",
      year: "2025",
      description: "Comprehensive PokÃƒÂ©mon encyclopedia with team building features",
      image: "/images/project2.jpg",
      technologies: ["React", "CSS", "JSON Server"],
      liveLink: "https://pokemonhehe.netlify.app/",
      githubLink: "https://github.com/Vin0210/Pokemon",
      moreDescription: "A feature-rich PokÃƒÂ©mon web app that allows users to explore detailed PokÃƒÂ©mon information, build custom teams, simulate battles, and track battle history. Uses React for the frontend and JSON Server for mock API responses.",
    },
    {
      id: 7,
      title: "Todo List",
      institution: "Weekly Project 2",
      year: "2025",
      description: "Productivity app for task management",
      image: "/images/project3.jpg",
      technologies: ["React", "CSS"],
      liveLink: "https://todotodo1222.netlify.app/",
      githubLink: "https://github.com/Vin0210/ToDo",
      moreDescription: "A clean, intuitive to-do list application with task prioritization, completion tracking, and responsive design. Built with React for state management and modern CSS for styling.",
    },
    {
      id: 8,
      title: "Fast Food E-Commerce",
      institution: "IT Elective 2 Project",
      year: "2023",
      description: "Online ordering platform for food delivery",
      image: "/images/project5.jpg",
      technologies: ["PHP", "phpMyAdmin", "XAMPP"],
      liveLink: "",
      githubLink: "https://github.com/Annur12/e-commerce",
      moreDescription: "A full-featured fast food ordering system with menu browsing, cart functionality, and order tracking. Features responsive design for optimal viewing on all devices.",
    }
  ];

  const getActiveData = () => {
    switch (activeTab) {
      case 'education': return educationData;
      case 'experience': return experienceData;
      case 'certifications': return certificationData;
      case 'projects': return projectsData;
      default: return educationData;
    }
  };

  const getIcon = () => {
    switch (activeTab) {
      case 'education': return <FaGraduationCap />;
      case 'experience': return <FaBriefcase />;
      case 'certifications': return <FaAward />;
      case 'projects': return <FaCode />;
      default: return <FaGraduationCap />;
    }
  };

  const renderContent = (item) => {
    if (activeTab === 'projects') {
      return (
        <div
          id="projects"
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: '0.3rem',
          }}>
          {/* Project header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '0.5rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 219, 222, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#00dbde',
              fontSize: '1.2rem'
            }}>
              {getIcon()}
            </div>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: '600',
              color: 'white',
              margin: 0
            }}>
              {item.title}
            </h3>
          </div>

          {/* Project meta */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            marginBottom: '0.5rem'
          }}>
            <span style={{
              color: '#00dbde',
              fontWeight: '500',
              fontSize: '0.9rem'
            }}>
              {item.institution}
            </span>
            <span style={{
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '0.9rem'
            }}>
              {item.year}
            </span>
          </div>

          {/* Project image */}
          <div
            onClick={(e) => handleImageClick(e, item.image)}
            style={{
              cursor: 'zoom-in',
              height: '210px',
              width: '100%',
              overflow: 'hidden',
              borderRadius: '12px',
              marginBottom: '1rem',
              border: '1px solid rgba(255,255,255,0.06)',
              background: 'rgba(255,255,255,0.03)'
            }}
          >
            <img
              src={item.image}
              alt={item.title}
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                transition: 'transform 0.35s ease'
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.04)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            />
          </div>

          {/* Project description */}
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            margin: 0,
            marginBottom: '1rem'
          }}>
            {item.description}
          </p>

          {/* Technologies */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
            marginBottom: '1rem'
          }}>
            {item.technologies.map((tech, techIndex) => (
              <span
                key={techIndex}
                style={{
                  padding: '0.25rem 0.75rem',
                  borderRadius: '20px',
                  backgroundColor: 'rgba(0, 219, 222, 0.1)',
                  color: '#00dbde',
                  fontSize: '0.8rem',
                  border: '1px solid rgba(0, 219, 222, 0.3)'
                }}
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div
            style={{
              display: 'flex',
              gap: '0.75rem',
              flexWrap: 'wrap',
              marginTop: 'auto'
            }}
          >
            {item.liveLink ? (
              <a
                href={item.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.7rem 1rem',
                  backgroundColor: '#00dbde',
                  color: '#082026',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  transition: 'all 0.25s ease'
                }}
              >
                <FiExternalLink size={15} /> {item.institution.includes("O.C.S.") ? "Live Site" : "Live Demo"}
              </a>
            ) : (
              <span
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.7rem 1rem',
                  backgroundColor: 'rgba(255,255,255,0.04)',
                  color: 'rgba(255,255,255,0.55)',
                  borderRadius: '10px',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  border: '1px solid rgba(255,255,255,0.08)'
                }}
              >
                Private / Internal
              </span>
            )}
            {item.githubLink ? (
              <a
                href={item.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.5rem',
                  padding: '0.7rem 1rem',
                  backgroundColor: 'rgba(255, 255, 255, 0.05)',
                  color: 'white',
                  borderRadius: '10px',
                  textDecoration: 'none',
                  fontWeight: 600,
                  fontSize: '0.88rem',
                  border: '1px solid rgba(255, 255, 255, 0.12)',
                  transition: 'all 0.25s ease'
                }}
              >
                <FiGithub size={15} /> Code
              </a>
            ) : null}
          </div>
        </div>
      );
    } else if (activeTab === 'certifications') {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
        }}>
          {/* Item header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '0.5rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 219, 222, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#00dbde',
              fontSize: '1.2rem'
            }}>
              {getIcon()}
            </div>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: '600',
              color: 'white',
              margin: 0
            }}>
              {item.title}
            </h3>
          </div>

          {/* Item meta */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            marginBottom: '0.5rem'
          }}>
            <span style={{
              color: '#00dbde',
              fontWeight: '500',
              fontSize: '0.9rem'
            }}>
              {item.institution}
            </span>
            <span style={{
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '0.9rem'
            }}>
              {item.year}
            </span>
          </div>

          {/* Certification image */}
          {item.image && (
            <div
              onClick={(e) => handleImageClick(e, item.image)}
              style={{
                cursor: 'zoom-in',
                height: '200px',
                width: '100%',
                overflow: 'hidden',
                borderRadius: '8px',
                marginBottom: '1rem',
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>
          )}

          {/* Description */}
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            margin: 0
          }}>
            {item.description}
          </p>
        </div>
      );
    } else {
      return (
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          gap: '0.5rem',
          paddingLeft: '3rem'
        }}>
          {/* Item header */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '0.5rem'
          }}>
            <div style={{
              width: '40px',
              height: '40px',
              borderRadius: '50%',
              backgroundColor: 'rgba(0, 219, 222, 0.1)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#00dbde',
              fontSize: '1.2rem'
            }}>
              {getIcon()}
            </div>
            <h3 style={{
              fontSize: '1.3rem',
              fontWeight: '600',
              color: 'white',
              margin: 0
            }}>
              {item.title}
            </h3>
          </div>

          {/* Item meta */}
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '1rem',
            alignItems: 'center',
            marginBottom: '0.5rem'
          }}>
            <span style={{
              color: '#00dbde',
              fontWeight: '500',
              fontSize: '0.9rem'
            }}>
              {item.institution}
            </span>
            <span style={{
              color: 'rgba(255, 255, 255, 0.6)',
              fontSize: '0.9rem'
            }}>
              {item.year}
            </span>
          </div>

          {/* Description */}
          <p style={{
            color: 'rgba(255, 255, 255, 0.8)',
            lineHeight: '1.6',
            margin: 0
          }}>
            {item.description}
          </p>
        </div>
      );
    }
  };

  return (
    <motion.section
      ref={ref}
      id="qualifications"
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 0.8 }}
      className="section"
      style={{ scrollMarginTop: '80px' }}
    >
      <div className="section-header">
        <span className="section-kicker">My journey</span>
        <h2 className="section-title">
          Qualifications <span>&amp; Work</span>
        </h2>
        <div className="section-line" />
        <p className="section-subtitle">
          Education, experience, certifications, and projects that shaped my growth as a developer.
        </p>
      </div>

      {/* Tab navigation */}
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          gap: '0.75rem',
          marginBottom: '2.5rem',
          flexWrap: 'wrap'
        }}
      >
        {[
          { id: 'education', label: 'Education', icon: <FaGraduationCap /> },
          { id: 'experience', label: 'Experience', icon: <FaBriefcase /> },
          { id: 'certifications', label: 'Certifications', icon: <FaAward /> },
          { id: 'projects', label: 'Projects', icon: <FaCode /> }
        ].map((tab) => {
          const active = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.4 }}
              style={{
                padding: '0.85rem 1.35rem',
                borderRadius: '12px',
                backgroundColor: active ? 'rgba(0, 219, 222, 0.12)' : 'rgba(255, 255, 255, 0.04)',
                border: active ? '1px solid rgba(0, 219, 222, 0.45)' : '1px solid rgba(255, 255, 255, 0.08)',
                color: active ? '#eaffff' : 'rgba(255,255,255,0.78)',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.55rem',
                transition: 'all 0.25s ease',
                fontSize: '0.95rem',
                fontWeight: 600,
                boxShadow: active ? '0 8px 24px rgba(0, 219, 222, 0.12)' : 'none'
              }}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
            >
              {tab.icon}
              {tab.label}
            </motion.button>
          );
        })}
      </div>

      {/* Content grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: activeTab === 'projects' || activeTab === 'certifications' ? 'repeat(auto-fit, minmax(320px, 1fr))' : '1fr',
          gap: '1.25rem'
        }}
      >
        {getActiveData().map((item, index) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.25 + index * 0.08, duration: 0.5 }}
            style={{
              backgroundColor: 'rgba(20, 22, 48, 0.72)',
              backdropFilter: 'blur(10px)',
              borderRadius: '18px',
              padding: activeTab === 'projects' || activeTab === 'certifications' ? '1.5rem' : '2rem',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              boxShadow: '0 10px 30px rgba(0, 0, 0, 0.18)',
              position: 'relative',
              overflow: 'hidden',
              transition: 'all 0.3s ease',
              cursor: activeTab === 'projects' ? 'pointer' : 'default'
            }}
            whileHover={{
              y: -4,
              boxShadow: '0 18px 40px rgba(0, 0, 0, 0.28)',
              borderColor: 'rgba(0, 219, 222, 0.28)'
            }}
            onClick={activeTab === 'projects' ? () => setSelectedProject(item) : undefined}
          >
            {/* Timeline indicator for non-project items */}
            {activeTab !== 'projects' && activeTab !== 'certifications' && (
              <div
                style={{
                  position: 'absolute',
                  left: '2rem',
                  top: '2.2rem',
                  bottom: '2.2rem',
                  width: '3px',
                  background: 'linear-gradient(180deg, #00dbde, rgba(0,219,222,0.1))',
                  borderRadius: '999px'
                }}
              />
            )}

            {renderContent(item)}
          </motion.div>
        ))}
      </div>

      {/* Expanded Image Modal */}
      {expandedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setExpandedImage(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.95)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            cursor: 'zoom-out',
            padding: '2rem',
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              setExpandedImage(null);
            }}
            style={{
              position: 'absolute',
              top: '2rem',
              right: '2rem',
              background: 'transparent',
              border: 'none',
              color: 'white',
              fontSize: '1.5rem',
              cursor: 'pointer',
              zIndex: 1001,
            }}
          >
            <FiX />
          </button>
          <motion.img
            src={expandedImage}
            alt="Expanded view"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.2 }}
            style={{
              maxHeight: '90vh',
              maxWidth: '90vw',
              objectFit: 'contain',
              borderRadius: '8px',
            }}
          />
        </motion.div>
      )}

      {/* Project Details Modal */}
      {selectedProject && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setSelectedProject(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '1rem',
          }}
        >
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: 'rgba(26, 26, 46, 0.95)',
              borderRadius: '12px',
              padding: '2rem',
              maxWidth: '800px',
              width: '100%',
              maxHeight: '90vh',
              overflowY: 'auto',
              border: '1px solid rgba(255, 255, 255, 0.1)',
              position: 'relative',
            }}
          >
            <button
              onClick={() => setSelectedProject(null)}
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'transparent',
                border: 'none',
                color: 'white',
                fontSize: '1.5rem',
                cursor: 'pointer',
              }}
            >
              <FiX />
            </button>

            <h3 style={{
              fontSize: '2rem',
              fontWeight: '600',
              marginBottom: '1rem',
              color: '#00dbde',
            }}>
              {selectedProject.title}
            </h3>

            <div
              onClick={(e) => handleImageClick(e, selectedProject.image)}
              style={{
                cursor: 'zoom-in',
                marginBottom: '1.5rem',
                borderRadius: '8px',
                overflow: 'hidden',
                height: '300px',
              }}
            >
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  transition: 'transform 0.3s ease',
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
                onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
              />
            </div>

            <p style={{
              color: 'rgba(255, 255, 255, 0.8)',
              lineHeight: '1.6',
              marginBottom: '2rem',
            }}>
              {selectedProject.moreDescription}
            </p>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{
                color: 'white',
                fontSize: '1.2rem',
                marginBottom: '1rem',
              }}>
                Technologies Used:
              </h4>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}>
                {selectedProject.technologies.map((tech, index) => (
                  <span
                    key={index}
                    style={{
                      padding: '0.5rem 1rem',
                      borderRadius: '20px',
                      backgroundColor: 'rgba(0, 219, 222, 0.1)',
                      color: '#00dbde',
                      border: '1px solid rgba(0, 219, 222, 0.3)'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.85rem', marginTop: '2rem', flexWrap: 'wrap' }}>
              {selectedProject.liveLink ? (
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.85rem 1.35rem',
                    backgroundColor: '#00dbde',
                    color: '#082026',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    fontWeight: 700,
                    transition: 'all 0.3s ease'
                  }}
                >
                  <FiExternalLink /> {selectedProject.institution.includes("O.C.S.") ? "Live Site" : "Live Demo"}
                </a>
              ) : (
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.85rem 1.35rem',
                    backgroundColor: 'rgba(255,255,255,0.05)',
                    color: 'rgba(255,255,255,0.6)',
                    borderRadius: '10px',
                    border: '1px solid rgba(255,255,255,0.1)',
                    fontWeight: 600
                  }}
                >
                  Private project
                </span>
              )}
              {selectedProject.githubLink ? (
                <a
                  href={selectedProject.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.85rem 1.35rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.06)',
                    color: 'white',
                    borderRadius: '10px',
                    textDecoration: 'none',
                    fontWeight: 600,
                    border: '1px solid rgba(255, 255, 255, 0.14)',
                    transition: 'all 0.3s ease'
                  }}
                >
                  <FiGithub /> View Code
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      )}
    </motion.section>
  );
}
