import React from 'react';
import { Target, Briefcase, Clock, ChevronRight } from 'lucide-react';
import { Desafio } from '../types';

interface ChallengeCardProps {
  desafio: Desafio;
  onApply: (id: string) => void;
}

export const ChallengeCard: React.FC<ChallengeCardProps> = ({ desafio, onApply }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:border-indigo-100 transition-all">
      <div className="flex justify-between items-start mb-4">
        <div className="p-2 bg-indigo-50 rounded-lg">
          <Target className="w-5 h-5 text-indigo-600" />
        </div>
        <span className="text-emerald-600 font-bold text-lg">
          ${desafio.presupuesto.toLocaleString()}
        </span>
      </div>
      
      <h4 className="font-bold text-gray-900 mb-2 line-clamp-1">Desafío Técnico</h4>
      <p className="text-sm text-gray-500 mb-6 line-clamp-3">
        {desafio.planteamiento}
      </p>
      
      <div className="flex items-center justify-between pt-4 border-t border-gray-50">
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Clock className="w-3.5 h-3.5" />
          <span>Publicado el {new Date(desafio.createdAt).toLocaleDateString()}</span>
        </div>
        <button 
          onClick={() => onApply(desafio.id)}
          className="text-sm font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1 group"
        >
          Postular Proyecto <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};
