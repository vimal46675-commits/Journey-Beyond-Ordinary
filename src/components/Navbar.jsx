import { Menu, X } from 'lucide-react'

function Navbar({ navItems, activeSection, menuOpen, setMenuOpen, onNavigate }) {
  return (
    <header className="topbar">
      <nav className={`nav-shell ${menuOpen ? 'nav-shell-open' : ''}`} aria-label="Main navigation">
        <a href="#home" className="brand" onClick={(event) => onNavigate(event, 'home')}>
          <span className="brand-mark">J</span>
          <span className="brand-text">Journey</span>
        </a>

        <button
          className="menu-button"
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <div className={`nav-links ${menuOpen ? 'show' : ''}`}>
          {navItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={activeSection === item.id ? 'active' : ''}
              onClick={(event) => onNavigate(event, item.id)}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
    </header>
  )
}

export default Navbar
