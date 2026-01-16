import React, { useState, useEffect } from 'react'

const Navbar = ({ setPage, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { id: 'home', label: 'Home' },
    { id: 'sobre', label: 'Sobre' },
    { id: 'mergulhos', label: 'Mergulhos' },
    { id: 'cursos', label: 'Cursos' },
    { id: 'hospedagem', label: 'Hospedagem' },
    { id: 'apoio', label: 'Apoio Científico' },
    { id: 'peixe-leao', label: 'Peixe-leão' },
    { id: 'blog', label: 'Blog' },
  ]

  return (
    <nav className={`navbar ${isScrolled ? 'nav-scrolled' : ''}`}>
      <div className="nav-container">
        <div className="logo" onClick={() => setPage('home')}>
          ECO<span>DIVE</span>
        </div>

        <div className="nav-toggle" onClick={() => setIsOpen(!isOpen)}>
          <div className={`bar ${isOpen ? 'active' : ''}`}></div>
        </div>

        <ul className={`nav-links ${isOpen ? 'active' : ''}`}>
          {navItems.map(item => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={currentPage === item.id ? 'active' : ''}
                onClick={(e) => {
                  e.preventDefault()
                  setPage(item.id)
                  setIsOpen(false)
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          width: 100%;
          padding: 25px 0;
          z-index: 1000;
          transition: var(--transition);
        }
        .nav-scrolled {
          background: rgba(0, 18, 25, 0.8);
          backdrop-filter: blur(15px);
          -webkit-backdrop-filter: blur(15px);
          padding: 15px 0;
          border-bottom: 1px solid var(--glass-border);
        }
        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0 2rem;
        }
        .logo {
          font-family: var(--font-heading);
          font-weight: 800;
          font-size: 1.6rem;
          color: white;
          cursor: pointer;
          letter-spacing: 2px;
        }
        .logo span { color: var(--teal); }
        .nav-links {
          display: flex;
          list-style: none;
          gap: 25px;
        }
        .nav-links a {
          color: white;
          text-decoration: none;
          font-weight: 500;
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          opacity: 0.7;
          transition: var(--transition);
        }
        .nav-links a:hover, .nav-links a.active {
          opacity: 1;
          color: var(--cyan);
        }
        .nav-toggle {
          display: none;
          cursor: pointer;
          width: 30px;
          height: 20px;
          position: relative;
        }
        .bar, .bar::before, .bar::after {
          width: 30px;
          height: 2px;
          background: white;
          position: absolute;
          transition: var(--transition);
        }
        .bar::before { content: ''; top: -8px; }
        .bar { top: 9px; }
        .bar::after { content: ''; top: 8px; }
        
        .bar.active { background: transparent; }
        .bar.active::before { transform: rotate(45deg); top: 0; }
        .bar.active::after { transform: rotate(-45deg); top: 0; }

        @media (max-width: 1024px) {
          .nav-toggle { display: block; }
          .nav-links {
            position: fixed;
            top: 0;
            right: -100%;
            height: 100vh;
            width: 100%;
            background: var(--mid-night);
            flex-direction: column;
            justify-content: center;
            align-items: center;
            transition: 0.5s cubic-bezier(0.4, 0, 0.2, 1);
            gap: 40px;
          }
          .nav-links.active { right: 0; }
          .nav-links a { font-size: 1.2rem; }
        }
      `}} />
    </nav>
  )
}

export default Navbar
