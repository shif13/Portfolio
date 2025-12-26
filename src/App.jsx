import React, { useState, useEffect } from 'react';
import { Moon, Sun } from 'lucide-react';

const AnimatedThemeToggler = ({ isDark, setIsDark }) => {
  return (
    <button
      onClick={() => setIsDark(!isDark)}
      className="fixed top-6 right-6 z-50 p-3 rounded-full bg-white/80 backdrop-blur-md shadow-lg hover:shadow-xl transition-all transform hover:scale-110"
      style={{
        backgroundColor: isDark ? 'rgba(30, 41, 59, 0.8)' : 'rgba(255, 255, 255, 0.8)'
      }}
    >
      <div className="relative w-6 h-6">
        <Sun
          className="absolute inset-0 text-yellow-500 transition-all duration-500"
          style={{
            transform: isDark ? 'rotate(180deg) scale(0)' : 'rotate(0) scale(1)',
            opacity: isDark ? 0 : 1
          }}
        />
        <Moon
          className="absolute inset-0 transition-all duration-500"
          style={{
            transform: isDark ? 'rotate(0) scale(1)' : 'rotate(-180deg) scale(0)',
            opacity: isDark ? 1 : 0,
            color: '#334155'
          }}
        />
      </div>
    </button>
  );
};

export default function PortfolioLanding() {
  const [isDark, setIsDark] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollHeight = window.innerHeight * 1.5;
      const currentScroll = window.scrollY;
      const progress = Math.min(currentScroll / scrollHeight, 1);
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const getImageStyle = (index) => {
    const positions = [
      { top: '0%', left: '15%', width: '35%', height: '45%' },
      { top: '0%', left: '52%', width: '35%', height: '30%' },
      { top: '32%', left: '52%', width: '35%', height: '35%' },
      { top: '48%', left: '15%', width: '35%', height: '40%' },
      { top: '69%', left: '52%', width: '18%', height: '25%' },
      { top: '69%', left: '72%', width: '15%', height: '25%' },
    ];

    const startTop = 35;
    const startLeft = 35;
    const startWidth = 30;
    const startHeight = 40;

    const finalPos = positions[index];
    
    const top = startTop + (parseFloat(finalPos.top) - startTop) * scrollProgress;
    const left = startLeft + (parseFloat(finalPos.left) - startLeft) * scrollProgress;
    const width = startWidth + (parseFloat(finalPos.width) - startWidth) * scrollProgress;
    const height = startHeight + (parseFloat(finalPos.height) - startHeight) * scrollProgress;

    return {
      top: `${top}%`,
      left: `${left}%`,
      width: `${width}%`,
      height: `${height}%`,
      opacity: index === 0 ? 1 : scrollProgress,
      zIndex: index === 0 ? 10 : 5 - index,
      position: 'absolute',
      transition: 'all 0.7s ease-out'
    };
  };

  // Unsplash images with specific themes for portfolio
  const images = [
    { 
      url: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80', // Web design/analytics
      label: 'Web Analytics Dashboard',
      description: 'Interactive data visualization and analytics platform'
    },
    { 
      url: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800&q=80', // Coding/development
      label: 'E-Commerce Platform',
      description: 'Full-stack shopping experience with payment integration'
    },
    { 
      url: 'https://images.unsplash.com/photo-1557821552-17105176677c?w=800&q=80', // Mobile/UI design
      label: 'Mobile App Design',
      description: 'Cross-platform mobile application with modern UI'
    },
    { 
      url: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&q=80', // Creative workspace
      label: 'Creative Portfolio Site',
      description: 'Minimalist portfolio showcasing creative work'
    },
    { 
      url: 'https://images.unsplash.com/photo-1487058792275-0ad4aaf24ca7?w=800&q=80', // Tech/startup
      label: 'SaaS Dashboard',
      description: 'Cloud-based project management solution'
    },
    { 
      url: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&q=80', // Design tools
      label: 'Brand Identity System',
      description: 'Complete branding and design system documentation'
    },
  ];

  const bgColor = isDark ? '#0f172a' : '#f9fafb';
  const textColor = isDark ? '#ffffff' : '#0f172a';
  const subtextColor = isDark ? '#cbd5e1' : '#475569';
  const accentColor = isDark ? '#60a5fa' : '#2563eb';
  const cardBg = isDark ? '#1e293b' : '#f9fafb';
  const contentBg = isDark ? '#0f172a' : '#ffffff';

  return (
    <div style={{ 
      minHeight: '250vh',
      backgroundColor: bgColor,
      transition: 'background-color 0.3s'
    }}>
      <AnimatedThemeToggler isDark={isDark} setIsDark={setIsDark} />

      {/* Fixed Header Section */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 20,
        paddingTop: '5rem',
        paddingBottom: '2.5rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        opacity: scrollProgress > 0.8 ? 0 : 1,
        pointerEvents: scrollProgress > 0.8 ? 'none' : 'auto',
        transition: 'opacity 0.5s',
        backgroundColor: isDark ? 'rgba(15, 23, 42, 0.8)' : 'rgba(249, 250, 251, 0.8)',
        backdropFilter: 'blur(4px)'
      }}>
        <div style={{ maxWidth: '80rem', margin: '0 auto' }}>
          <h1 style={{ 
            fontSize: 'clamp(3rem, 7vw, 4.5rem)',
            fontWeight: 'bold',
            marginBottom: '0.75rem',
            color: textColor
          }}>
            Fatima Kingsy Shibani
          </h1>
          <p style={{ 
            fontSize: 'clamp(1.5rem, 3vw, 1.875rem)',
            marginBottom: '0.5rem',
            color: accentColor
          }}>
            Web Developer
          </p>
          <p style={{ 
            fontSize: '1.125rem',
            color: subtextColor
          }}>
            Can't Believe It's Free — A Creative Portfolio
          </p>
        </div>
      </div>

      {/* Image Gallery - Expandable on Scroll */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100vh',
        zIndex: 10
      }}>
        {images.map((image, index) => (
          <div
            key={index}
            style={getImageStyle(index)}
          >
            <div
              style={{
                width: '100%',
                height: '100%',
                borderRadius: '1.5rem',
                boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
                overflow: 'hidden',
                position: 'relative'
              }}
            >
              <img 
                src={image.url}
                alt={image.label}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                padding: '2rem 1.5rem 1.5rem',
                color: 'white'
              }}>
                <p style={{ 
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  marginBottom: '0.25rem'
                }}>
                  {image.label}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Spacer for scroll */}
      <div style={{ height: '150vh' }} />

      {/* Content Section */}
      <div style={{
        position: 'relative',
        zIndex: 30,
        backgroundColor: contentBg,
        paddingTop: '5rem',
        paddingBottom: '5rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem'
      }}>
        <div style={{ maxWidth: '72rem', margin: '0 auto' }}>
          <div style={{
            textAlign: 'center',
            marginBottom: '4rem',
            transform: scrollProgress > 0.7 ? 'translateY(0)' : 'translateY(5rem)',
            opacity: scrollProgress > 0.7 ? 1 : 0,
            transition: 'all 0.7s'
          }}>
            <h2 style={{
              fontSize: '3rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: textColor
            }}>
              A quick look at my process
            </h2>
            <p style={{
              fontSize: '1.25rem',
              color: subtextColor
            }}>
              How I stay curious
            </p>
          </div>

          {/* Project Details Grid */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '2rem',
            marginTop: '4rem'
          }}>
            {images.map((image, index) => (
              <div
                key={index}
                style={{
                  transform: scrollProgress > 0.8 ? 'translateY(0)' : 'translateY(5rem)',
                  opacity: scrollProgress > 0.8 ? 1 : 0,
                  transition: `all 0.7s ${index * 100}ms`
                }}
              >
                <div style={{
                  padding: '1.5rem',
                  borderRadius: '1rem',
                  backgroundColor: cardBg,
                  boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
                  transition: 'box-shadow 0.3s',
                  cursor: 'pointer'
                }}
                onMouseEnter={(e) => e.currentTarget.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)'}
                onMouseLeave={(e) => e.currentTarget.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}
                >
                  <div style={{
                    width: '100%',
                    height: '12rem',
                    borderRadius: '0.75rem',
                    marginBottom: '1rem',
                    overflow: 'hidden'
                  }}>
                    <img 
                      src={image.url}
                      alt={image.label}
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover'
                      }}
                    />
                  </div>
                  <h3 style={{
                    fontSize: '1.25rem',
                    fontWeight: 'bold',
                    marginBottom: '0.5rem',
                    color: textColor
                  }}>
                    {image.label}
                  </h3>
                  <p style={{
                    color: subtextColor
                  }}>
                    {image.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Section */}
          <div style={{
            marginTop: '5rem',
            textAlign: 'center',
            transform: scrollProgress > 0.9 ? 'translateY(0)' : 'translateY(5rem)',
            opacity: scrollProgress > 0.9 ? 1 : 0,
            transition: 'all 0.7s'
          }}>
            <h3 style={{
              fontSize: '1.875rem',
              fontWeight: 'bold',
              marginBottom: '1.5rem',
              color: textColor
            }}>
              Let's work together
            </h3>
            <a
              href="mailto:fatima@example.com"
              style={{
                display: 'inline-block',
                padding: '1rem 2.5rem',
                borderRadius: '9999px',
                fontWeight: '600',
                fontSize: '1.125rem',
                backgroundColor: isDark ? '#3b82f6' : '#2563eb',
                color: 'white',
                textDecoration: 'none',
                transition: 'all 0.3s',
                cursor: 'pointer'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#2563eb' : '#1d4ed8';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = isDark ? '#3b82f6' : '#2563eb';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Get in touch
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}