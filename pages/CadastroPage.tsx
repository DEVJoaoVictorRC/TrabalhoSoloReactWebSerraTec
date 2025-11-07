import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../services/api';
import Button from '../components/Button';
import Input from '../components/Input';

const CadastroPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const navigate = useNavigate();

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      // Inclui a senha no objeto de registro
      const response = await registerUser({ name, email, password });
      setSuccess(response.message);
      setName('');
      setEmail('');
      setPassword('');
      // Redireciona para a página de usuários após o sucesso
      setTimeout(() => navigate('/usuarios'), 2000);
    } catch (err: any) {
      if (err instanceof TypeError && err.message === 'Failed to fetch') {
        setError('Não foi possível conectar ao servidor. Por favor, certifique-se de que o backend está rodando.');
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center">
      <div className="max-w-md w-full bg-brand-card p-8 rounded-lg shadow-lg">
        <h2 className="text-center text-3xl font-extrabold text-white">Crie sua Conta</h2>
        <p className="mt-2 text-center text-sm text-gray-400">
          Junte-se à nossa comunidade de gamers.
        </p>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <Input
            id="name"
            label="Nome"
            type="text"
            name="name"
            autoComplete="name"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Seu nome completo"
          />
          <Input
            id="email"
            label="Endereço de e-mail"
            type="email"
            name="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="exemplo@email.com"
          />
          <Input
            id="password"
            label="Senha"
            type="password"
            name="password"
            autoComplete="new-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="********"
          />
          <div>
            <Button type="submit" className="w-full" isLoading={loading}>
              Cadastrar
            </Button>
          </div>
        </form>

        {error && (
            <div className="mt-4 text-center p-3 bg-red-900/50 text-red-300 rounded-md">
                {error}
            </div>
        )}

        {success && (
            <div className="mt-4 text-center p-3 bg-green-900/50 text-green-300 rounded-md">
                {success}
            </div>
        )}
      </div>
    </div>
  );
};

export default CadastroPage;