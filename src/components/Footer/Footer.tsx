import React from 'react';

export default function Footer() {
  return (
    <footer className="py-12 bg-slate-50 border-t border-slate-200">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <p className="text-xl font-bold text-slate-900 mb-2">
              Ramzani Chiyoka Bénédicte
            </p>
            <p className="text-slate-500 text-sm">
              Informatique Appliquée à la Gestion des Entreprises
            </p>
          </div>
          
          <div className="flex gap-6">
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">LinkedIn</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">GitHub</a>
            <a href="#" className="text-slate-400 hover:text-indigo-600 transition-colors">Twitter</a>
          </div>
          
          <div className="text-slate-400 text-sm">
            © {new Date().getFullYear()} Tous droits réservés.
          </div>
        </div>
      </div>
    </footer>
  );
}
