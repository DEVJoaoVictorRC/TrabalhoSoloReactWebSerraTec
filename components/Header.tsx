import React from 'react';
import { NavLink } from 'react-router-dom';

const Header: React.FC = () => {
  const activeLinkClass = "bg-brand-blue text-white";
  const defaultLinkClass = "text-gray-300 hover:bg-brand-secondary hover:text-white";
  
  return (
    <header className="bg-brand-card shadow-md">
      <nav className="container mx-auto px-4 py-3 flex items-center relative">
        <h1 className="text-2xl font-bold text-white">Pixel Alerta</h1>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center space-x-2">
          <NavLink
            to="/"
            className={({ isActive }) => `${isActive ? activeLinkClass : defaultLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}
          >
            Home
          </NavLink>
          <NavLink
            to="/cadastro"
            className={({ isActive }) => `${isActive ? activeLinkClass : defaultLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}
          >
            Cadastre-se
          </NavLink>
          <NavLink
            to="/usuarios"
            className={({ isActive }) => `${isActive ? activeLinkClass : defaultLinkClass} px-3 py-2 rounded-md text-sm font-medium transition-colors`}
          >
            Usuários
          </NavLink>
        </div>
      </nav>
    </header>
  );
};

export default Header;
