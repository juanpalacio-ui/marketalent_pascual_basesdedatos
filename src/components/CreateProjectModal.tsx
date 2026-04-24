import React, { useState } from 'react';
import { X, Rocket, Sparkles, Loader2 } from 'lucide-react';
import { generateProjectNarrative } from '../services/geminiService';

interface CreateProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (project: any) => void;
}

export const CreateProjectModal: React.FC<CreateProjectModalProps> = ({ isOpen, onClose, onSave }) => {
  const [title, setTitle] = useState('');
  const [problem, setProblem] = useState('');
  const [logic, setLogic] = useState('');
  const [narrative, setNarrative] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  if (!isOpen) return null;

  const handleGenerate = async () => {
    if (!title || !problem || !logic) return;
    setIsGenerating(true);
    const result = await generateProjectNarrative(title, problem, logic);
    if (result) setNarrative(result);
    setIsGenerating(false);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-indigo-50/50">
          <div className="flex items-center gap-2">
            <Rocket className="w-5 h-5 text-indigo-600" />
            <h2 className="text-xl font-bold text-gray-900">Publicar Activo Intelectual</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-white rounded-full transition-colors">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="p-8 overflow-y-auto space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Título del Activo</label>
            <input 
              type="text" 
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Sistema de Optimización Logística"
              className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Problema de Negocio</label>
              <textarea 
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                placeholder="¿Qué problema resuelve?"
                className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-32 resize-none"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-bold text-gray-700 uppercase tracking-wider">Lógica Aplicada</label>
              <textarea 
                value={logic}
                onChange={(e) => setLogic(e.target.value)}
                placeholder="¿Cómo lo resuelve técnicamente?"
                className="w-full p-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-32 resize-none"
              />
            </div>
          </div>

          <div className="bg-indigo-50 p-6 rounded-2xl border border-indigo-100 space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-indigo-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4" /> Tesis del Proyecto (IA)
              </h3>
              <button 
                onClick={handleGenerate}
                disabled={isGenerating || !title || !problem || !logic}
                className="text-xs font-bold bg-indigo-600 text-white px-3 py-1.5 rounded-lg hover:bg-indigo-700 disabled:opacity-50 flex items-center gap-2"
              >
                {isGenerating ? <Loader2 className="w-3 h-3 animate-spin" /> : <Sparkles className="w-3 h-3" />}
                Generar con Gemini
              </button>
            </div>
            <textarea 
              value={narrative}
              onChange={(e) => setNarrative(e.target.value)}
              placeholder="La narrativa generada aparecerá aquí..."
              className="w-full p-4 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all h-48 resize-none bg-white/50 text-sm leading-relaxed"
            />
          </div>
        </div>

        <div className="p-6 border-t border-gray-100 bg-gray-50 flex justify-end gap-3">
          <button onClick={onClose} className="px-6 py-2 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors">
            Cancelar
          </button>
          <button 
            onClick={() => onSave({ title, tesis: narrative })}
            disabled={!title || !narrative}
            className="px-8 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          >
            Publicar Activo
          </button>
        </div>
      </div>
    </div>
  );
};
