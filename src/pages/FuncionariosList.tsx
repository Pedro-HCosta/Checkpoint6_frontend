import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Funcionario } from '../types/Funcionario';
import { funcionarioService } from '../services/api';

const FuncionariosList: React.FC = () => {
  const [funcionarios, setFuncionarios] = useState<Funcionario[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    carregarFuncionarios();
  }, []);

  const carregarFuncionarios = async () => {
    try {
      setLoading(true);
      const dados = await funcionarioService.listarFuncionarios();
      setFuncionarios(dados);
    } catch (err) {
      setError('Erro ao carregar funcionários');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleExcluir = async (id: number) => {
    if (window.confirm('Tem certeza que deseja excluir este funcionário?')) {
      try {
        await funcionarioService.excluirFuncionario(id);
        carregarFuncionarios();
      } catch (err) {
        setError('Erro ao excluir funcionário');
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="text-center">Carregando...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-4 md:mb-0">
              Lista de Funcionários
            </h1>
            <Link
              to="/funcionarios/novo"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition duration-300"
            >
              + Novo Funcionário
            </Link>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="min-w-full bg-white">
              <thead className="bg-gray-200">
                <tr>
                  <th className="py-3 px-4 text-left">Nome</th>
                  <th className="py-3 px-4 text-left">Cargo</th>
                  <th className="py-3 px-4 text-left">Setor</th>
                  <th className="py-3 px-4 text-left">Turno</th>
                  <th className="py-3 px-4 text-left">Salário</th>
                  <th className="py-3 px-4 text-left">Ações</th>
                </tr>
              </thead>
              <tbody>
                {funcionarios.map((funcionario) => (
                  <tr key={funcionario.id} className="border-b hover:bg-gray-50">
                    <td className="py-3 px-4">{funcionario.nome}</td>
                    <td className="py-3 px-4">{funcionario.cargo}</td>
                    <td className="py-3 px-4">{funcionario.setor}</td>
                    <td className="py-3 px-4">{funcionario.turno}</td>
                    <td className="py-3 px-4">
                      R$ {funcionario.salario.toFixed(2)}
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex space-x-2">
                        <Link
                          to={`/funcionarios/editar/${funcionario.id}`}
                          className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600 transition duration-300"
                        >
                          Editar
                        </Link>
                        <button
                          onClick={() => handleExcluir(funcionario.id!)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition duration-300"
                        >
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {funcionarios.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              Nenhum funcionário cadastrado.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default FuncionariosList;