import { useEffect, useState } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="brand">
        <img src="/assets/VLU_Logo-CaLIKHIO.png" alt="Vanlang University" style={{ height: '34px' }} />
      </div>
      <div className="nav-links">
        <a href="#loi-tri-an">Lời Tri Ân</a>
        <a href="#lich-trinh">Lịch Trình</a>
      </div>
      <div className="nav-icons">
        <a href="#" title="Facebook">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z"/></svg>
        </a>
        <a href="#" title="Zalo">
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.145 2 11.26c0 2.923 1.488 5.518 3.82 7.234v3.856l3.52-1.932c.843.232 1.737.355 2.66.355 5.523 0 10-4.145 10-9.26S17.523 2 12 2zm1.096 12.38l-2.793-2.984-5.44 2.984 5.969-6.335 2.89 2.984 5.341-2.984-5.967 6.335z"/></svg>
        </a>
      </div>
    </nav>
  );
}
