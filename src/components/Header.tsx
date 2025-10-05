import React from 'react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-3">
            <img 
              src="/logo_HC.png" 
              alt="Hospital das Clínicas" 
              className="h-10 md:h-12 lg:h-14"
            />
            <div className="hidden md:block">
              <h1 className="text-xl lg:text-2xl font-bold">Hospital das Clínicas</h1>
              <p className="text-blue-100 text-sm">Excelência em saúde</p>
            </div>
          </Link>

          <nav className="flex space-x-4 md:space-x-6">
            <Link 
              to="/" 
              className="hover:text-blue-200 transition duration-300 font-medium text-sm md:text-base"
            >
              Início
            </Link>
            <Link 
              to="/funcionarios" 
              className="hover:text-blue-200 transition duration-300 font-medium text-sm md:text-base"
            >
              Funcionários
            </Link>
            <Link 
              to="/funcionarios/novo" 
              className="bg-blue-500 hover:bg-blue-400 px-3 py-2 rounded transition duration-300 font-medium text-sm md:text-base"
            >
              + Novo Funcionário
            </Link>
          </nav>
        </div>

        <div className="md:hidden text-center mt-2">
          <h1 className="text-lg font-bold">Hospital das Clínicas</h1>
          <p className="text-blue-100 text-xs">Excelência em saúde</p>
        </div>
      </div>
    </header>
  );
};

export default Header;