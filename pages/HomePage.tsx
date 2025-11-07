import React, { useState, useEffect } from 'react';
import { Game } from '../types';
import { fetchGames } from '../services/api';
import GameCard from '../components/GameCard';
import Spinner from '../components/Spinner';

const HomePage: React.FC = () => {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const loadGames = async () => {
      try {
        setLoading(true);
        setError(null);
        const gamesData = await fetchGames();
        setGames(gamesData);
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
    loadGames();
  }, []);

  const featuredGame = games.find(g => g.featured);
  const popularGames = games.filter(g => !g.featured);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spinner />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center text-red-400 bg-red-900/50 p-4 rounded-lg">
        <h2 className="text-xl font-bold">Ocorreu um Erro</h2>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <section className="bg-brand-card p-8 rounded-lg text-center shadow-lg">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white">Bem-vindo ao Pixel Alerta</h1>
        <p className="mt-4 text-lg text-gray-300">Seu universo de jogos, notícias e novidades.</p>
      </section>

      {featuredGame && (
        <section>
          <h2 className="text-3xl font-bold mb-6 text-center text-white">Destaque da Semana</h2>
          <div className="bg-brand-card rounded-lg overflow-hidden shadow-lg grid md:grid-cols-2 items-center">
            <img className="w-full h-full object-cover" src={featuredGame.imageUrl} alt={featuredGame.title} />
            <div className="p-8">
              <h3 className="font-bold text-3xl mb-3 text-white">{featuredGame.title}</h3>
              <p className="text-gray-300 text-lg">{featuredGame.description}</p>
            </div>
          </div>
        </section>
      )}

      <section>
        <h2 className="text-3xl font-bold mb-6 text-center text-white">Jogos Mais Populares</h2>
        <div className="flex flex-wrap justify-center gap-8">
          {popularGames.map(game => (
            <GameCard key={game.id} game={game} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default HomePage;