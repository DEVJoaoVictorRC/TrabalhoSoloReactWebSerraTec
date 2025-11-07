
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-card mt-8 py-4">
      <div className="container mx-auto px-4 text-center text-gray-400 text-sm">
        <p>&copy; {new Date().getFullYear()} Pixel Alerta. Todos os direitos reservados.</p>
        <p>Desenvolvido por um entusiasta de React.</p>
        <p>João Víctor Ramos de Campos.</p>
      </div>
    </footer>
  );
};

export default Footer;
