import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Hospital das Clínicas
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Excelência em atendimento médico há mais de 50 anos
          </p>
          <Link
            to="/funcionarios"
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-blue-100 transition duration-300"
          >
            Ver Funcionários
          </Link>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:flex-shrink-0">
                <img
                  className="h-64 w-full object-cover md:w-96"
                  src="https://images.unsplash.com/photo-1551076805-e1869033e561?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80"
                  alt="Novo Centro Cirúrgico"
                />
              </div>
              <div className="p-8">
                <div className="uppercase tracking-wide text-sm text-blue-600 font-semibold">
                  Inovação Médica
                </div>
                <h2 className="text-3xl font-bold mt-2 text-gray-900">
                  Hospital das Clínicas Inaugura Novo Centro Cirúrgico de Última Geração
                </h2>
                <p className="mt-4 text-gray-600 text-lg">
                  Com investimento de R$ 5 milhões, o novo centro cirúrgico conta com 
                  equipamentos de ponta e tecnologia de realidade aumentada para auxiliar 
                  em procedimentos complexos. A modernização permite reduzir o tempo de 
                  recuperação dos pacientes em até 40%.
                </p>
                <p className="mt-4 text-gray-600 text-lg">
                  "Estamos comprometidos em oferecer o melhor atendimento à população. 
                  Esta nova estrutura nos coloca na vanguarda da medicina brasileira", 
                  afirma o diretor médico Dr. Roberto Almeida.
                </p>
                <div className="mt-6">
                  <span className="text-sm text-gray-500">
                    Publicado em 15 de Março, 2024
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Nossos Serviços
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">👨‍⚕️</div>
              <h3 className="text-xl font-semibold mb-4">Corpo Clínico</h3>
              <p className="text-gray-600">
                Mais de 200 médicos especialistas dedicados ao seu bem-estar
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🏥</div>
              <h3 className="text-xl font-semibold mb-4">Infraestrutura</h3>
              <p className="text-gray-600">
                500 leitos, 10 salas de cirurgia e UTI de última geração
              </p>
            </div>
            <div className="text-center p-6">
              <div className="text-4xl mb-4">📞</div>
              <h3 className="text-xl font-semibold mb-4">Atendimento</h3>
              <p className="text-gray-600">
                Plantão 24 horas com equipe multiprofissional qualificada
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;