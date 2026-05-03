import React from 'react';

function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="nav-left">
        <div className="brand">
          <div className="brand-icon">P</div>
          <span>Painel Cambial</span>
        </div>
        <div className="nav-links">
          <a href="#" className={`nav-link ${activeTab === 'mercados' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('mercados') }}>Mercados</a>
          <a href="#" className={`nav-link ${activeTab === 'trade' ? 'active' : ''}`} onClick={(e) => { e.preventDefault(); setActiveTab('trade') }}>Swap</a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
