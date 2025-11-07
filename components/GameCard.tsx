import React from 'react';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
}

const GameCard: React.FC<GameCardProps> = ({ game }) => {
  return (
    <div className="bg-brand-card rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1 w-full max-w-xs flex-shrink-0">
      <img className="w-full aspect-[3/4] object-cover" src={game.imageUrl} alt={game.title} />
      <div className="p-6">
        <h3 className="font-bold text-xl mb-2 text-white">{game.title}</h3>
        <p className="text-gray-300 text-base">{game.description}</p>
      </div>
    </div>
  );
};

export default GameCard;