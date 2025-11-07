import { Game, User, UserRegistration, UserUpdatePayload } from '../types';

const API_BASE_URL = 'http://localhost:3001/api';

/**
 * Helper para tratar as respostas da API de forma padronizada.
 * Lança um erro se a resposta não for 'ok'.
 */
async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({ 
      message: 'Ocorreu um erro desconhecido no servidor.' 
    }));
    throw new Error(errorData.message || `Erro HTTP: ${response.status}`);
  }
  return response.json();
}

// Busca os jogos do backend real
export const fetchGames = async (): Promise<Game[]> => {
  console.log('Buscando dados dos jogos do backend...');
  const response = await fetch(`${API_BASE_URL}/games`);
  return handleResponse<Game[]>(response);
};

// Envia os dados de cadastro para o backend real
export const registerUser = async (userData: UserRegistration): Promise<{ message: string }> => {
  console.log('Enviando dados de cadastro para o backend...', userData);
  const response = await fetch(`${API_BASE_URL}/users`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return handleResponse<{ message: string }>(response);
};

// Busca os usuários do backend real
export const fetchUsers = async (): Promise<User[]> => {
  console.log('Buscando dados dos usuários do backend...');
  const response = await fetch(`${API_BASE_URL}/users`);
  // O backend já remove a senha, então o tipo User (com senha opcional) é compatível.
  return handleResponse<User[]>(response);
};

// Atualiza um usuário no backend
export const updateUser = async (userId: number, userData: UserUpdatePayload): Promise<{ message: string; user: User }> => {
  console.log(`Enviando requisição para atualizar usuário ${userId}...`, userData);
  const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(userData),
  });
  return handleResponse<{ message: string; user: User }>(response);
};


// Deleta um usuário no backend real
export const deleteUser = async (userId: number): Promise<{ message: string }> => {
  console.log(`Enviando requisição para deletar usuário ${userId}...`);
  const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
    method: 'DELETE',
  });
  return handleResponse<{ message: string }>(response);
};