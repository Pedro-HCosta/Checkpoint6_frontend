import axios from 'axios';
import { Funcionario } from '../types/Funcionario';

const api = axios.create({
  baseURL: 'http://localhost:3001'
});

export const funcionarioService = {
  async listarFuncionarios(): Promise<Funcionario[]> {
    const response = await api.get('/funcionarios');
    return response.data;
  },

  async buscarFuncionario(id: number): Promise<Funcionario> {
    const response = await api.get(`/funcionarios/${id}`);
    return response.data;
  },

  async criarFuncionario(funcionario: Omit<Funcionario, 'id'>): Promise<Funcionario> {
    const response = await api.post('/funcionarios', funcionario);
    return response.data;
  },

  async atualizarFuncionario(id: number, funcionario: Funcionario): Promise<Funcionario> {
    const response = await api.put(`/funcionarios/${id}`, funcionario);
    return response.data;
  },

  async excluirFuncionario(id: number): Promise<void> {
    await api.delete(`/funcionarios/${id}`);
  }
};