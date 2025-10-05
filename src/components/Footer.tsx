import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-800 text-white py-8 mt-12">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <h3 className="text-xl font-bold mb-4">Hospital das Clínicas</h3>
          <p className="text-gray-400">
            R. Dr. Ovídio Pires de Campos, 225 - Cerqueira César, São Paulo - SP, 05403-010
          </p>
          <p className="text-gray-400">
            Tel: (11) 3456-7890
          </p>
          <p className="text-gray-400 mt-2">
            © 2025 Hospital das Clínicas. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;