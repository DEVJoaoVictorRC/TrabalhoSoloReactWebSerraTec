import React, { useState, useEffect } from 'react';
import { User, UserUpdatePayload } from '../types';
import { fetchUsers, deleteUser, updateUser } from '../services/api';
import Spinner from '../components/Spinner';
import Modal from '../components/Modal';
import Input from '../components/Input';
import Button from '../components/Button';

const UsuariosPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // State para o modal de edição
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<User | null>(null);
  const [formData, setFormData] = useState<UserUpdatePayload>({ name: '', email: '' });
  const [isUpdating, setIsUpdating] = useState(false);
  
  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const usersData = await fetchUsers();
      setUsers(usersData);
    } catch (err: any) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        setError('Não foi possível conectar ao servidor. Por favor, certifique-se de que o backend está rodando na porta 3001.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleDelete = async (userId: number) => {
    if (window.confirm('Tem certeza que deseja deletar este usuário?')) {
      try {
        setError(null);
        await deleteUser(userId);
        setUsers(currentUsers => currentUsers.filter(user => user.id !== userId));
      } catch (err: any) {
        setError(err.message);
      }
    }
  };

  const handleEditClick = (user: User) => {
    setEditingUser(user);
    setFormData({ name: user.name, email: user.email });
    setIsModalOpen(true);
    setError(null);
  };

  const handleFormChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleUpdateSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingUser) return;

    setIsUpdating(true);
    setError(null);

    try {
      const { user: updatedUser } = await updateUser(editingUser.id, formData);
      setUsers(currentUsers =>
        currentUsers.map(user => (user.id === updatedUser.id ? { ...user, ...updatedUser } : user))
      );
      setIsModalOpen(false);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsUpdating(false);
    }
  };

  if (loading && users.length === 0) {
    return <div className="flex justify-center items-center h-64"><Spinner /></div>;
  }
  
  if (error && users.length === 0) {
    return (
      <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
        <h2 className="text-xl font-bold">Ocorreu um Erro</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-3xl font-bold text-white">Usuários Cadastrados</h1>
        <p className="mt-2 text-gray-400">Lista de todos os usuários da plataforma.</p>
      </section>

      {error && !isModalOpen && (
         <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
           <p>{error}</p>
         </div>
      )}

      <section className="bg-brand-card rounded-lg shadow-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-left text-sm text-gray-300">
            <thead className="bg-brand-secondary/50">
              <tr>
                <th scope="col" className="px-6 py-3 font-medium">ID</th>
                <th scope="col" className="px-6 py-3 font-medium">Nome</th>
                <th scope="col" className="px-6 py-3 font-medium">E-mail</th>
                <th scope="col" className="px-6 py-3 font-medium text-right">Ações</th>
              </tr>
            </thead>
            <tbody>
              {users.length > 0 ? (
                users.map((user, index) => (
                  <tr key={user.id} className={`${index % 2 === 0 ? 'bg-transparent' : 'bg-white/5'}`}>
                    <td className="px-6 py-4 whitespace-nowrap font-mono">{user.id}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.name}</td>
                    <td className="px-6 py-4 whitespace-nowrap">{user.email}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-right space-x-4">
                      <button
                        onClick={() => handleEditClick(user)}
                        className="text-brand-blue hover:text-blue-400 font-medium transition-colors"
                        aria-label={`Editar usuário ${user.name}`}
                      >
                        Editar
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        className="text-red-400 hover:text-red-300 font-medium transition-colors"
                        aria-label={`Deletar usuário ${user.name}`}
                      >
                        Deletar
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="text-center py-8 text-gray-400">
                    Nenhum usuário cadastrado ainda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={`Editar Usuário: ${editingUser?.name}`}
      >
        <form onSubmit={handleUpdateSubmit} className="space-y-4">
          <Input
            id="edit-name"
            label="Nome"
            type="text"
            name="name"
            required
            value={formData.name}
            onChange={handleFormChange}
          />
          <Input
            id="edit-email"
            label="E-mail"
            type="email"
            name="email"
            required
            value={formData.email}
            onChange={handleFormChange}
          />
          {error && (
              <div className="text-center p-2 bg-red-900/50 text-red-300 rounded-md text-sm">
                  {error}
              </div>
          )}
          <div className="flex justify-end gap-3 pt-4">
              <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-md bg-brand-secondary hover:bg-gray-600 transition-colors"
              >
                  Cancelar
              </button>
              <Button type="submit" isLoading={isUpdating}>
                  Salvar Alterações
              </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default UsuariosPage;