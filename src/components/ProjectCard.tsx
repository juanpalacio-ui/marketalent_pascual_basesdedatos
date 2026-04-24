import React from 'react';
import { Rocket, User, Calendar, ExternalLink, ShieldCheck } from 'lucide-react';
import { Proyecto } from '../types';

interface ProjectCardProps {
  proyecto: Proyecto;
  onViewDetails: (id: string) => void;
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ proyecto, onViewDetails }) => {
  const maturityColors = {
    'Concepto': 'bg-gray-100 text-gray-600',
    'MVP': 'bg-emerald-100 text-emerald-700',
    'Prototipo': 'bg-blue-100 text-blue-700',
    'Producción': 'bg-indigo-100 text-indigo-700'
  };

  return (
    <div 
      onClick={() => onViewDetails(proyecto.id)}
      className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all cursor-pointer group overflow-hidden flex flex-col"
    >
      <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 p-6 flex items-end relative">
        <div className="absolute top-4 right-4">
          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-1 rounded-full shadow-sm ${maturityColors[proyecto.indiceMadurez]}`}>
            {proyecto.indiceMadurez}
          </span>
        </div>
        <h3 className="text-white font-bold text-lg line-clamp-1">{proyecto.titulo}</h3>
      </div>
      
      <div className="p-6 flex-1 flex flex-col">
        <p className="text-sm text-gray-500 line-clamp-3 mb-6 flex-1">
          {proyecto.tesis}
        </p>
        
        <div className="space-y-3 pt-4 border-t border-gray-50">
          <div className="flex items-center justify-between text-xs text-gray-400">
            <div className="flex items-center gap-2">
              <User className="w-3.5 h-3.5" />
              <span>ID: {proyecto.idProponente.slice(0, 8)}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>{new Date(proyecto.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {[1, 2].map((_, i) => (
                <div key={i} className="w-6 h-6 rounded-full bg-indigo-100 border-2 border-white flex items-center justify-center">
                  <ShieldCheck className="w-3 h-3 text-indigo-600" />
                </div>
              ))}
            </div>
            <span className="text-[10px] text-gray-400 font-medium">2 Validaciones Profesionales</span>
          </div>
        </div>
      </div>
    </div>
  );
};
