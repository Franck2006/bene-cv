import React from 'react';
import { motion } from 'motion/react';
import { User, GraduationCap, Briefcase, Heart } from 'lucide-react';

export default function About() {
  const details = [
    {
      icon: <User className="text-indigo-600" />,
      label: "Profil",
      text: "Étudiante rigoureuse à l'ISIG Goma, combinant secrétariat et informatique."
    },
    {
      icon: <GraduationCap className="text-indigo-600" />,
      label: "Éducation",
      text: "L2 en Informatique Appliquée à la Gestion des Entreprises."
    },
    {
      icon: <Briefcase className="text-indigo-600" />,
      label: "Objectif",
      text: "Optimiser les systèmes d'information et la gestion administrative."
    },
    {
      icon: <Heart className="text-indigo-600" />,
      label: "Passions",
      text: "Transformation numérique, veille technologique et lecture."
    }
  ];

  return (
    <section id="about" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1"
          >
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-3">À propos de moi</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6 leading-tight">
              Une expertise hybride au service de l'efficacité organisationnelle.
            </h3>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
              Mon parcours à l'ISIG Goma m'a permis de développer une vision transversale de l'entreprise. Je ne me contente pas de gérer l'administratif ; je conçois des solutions informatiques pour le rendre plus fluide et performant.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {details.map((item, index) => (
                <div key={index} className="flex gap-4 p-4 rounded-xl border border-slate-100 hover:border-indigo-100 hover:bg-indigo-50/30 transition-all">
                  <div className="mt-1">{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">{item.label}</h4>
                    <p className="text-slate-600 text-sm">{item.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex-1 w-full"
          >
            <div className="bg-slate-50 rounded-3xl p-8 lg:p-10 border border-slate-100">
              <h4 className="text-2xl font-bold text-slate-900 mb-8">Compétences Clés</h4>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-10">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="text-slate-700 font-medium">Pack Office (Expert)</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="text-slate-700 font-medium">SQL & Access</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="text-slate-700 font-medium">Comptabilité Générale</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="text-slate-700 font-medium">Analyse de Systèmes</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="text-slate-700 font-medium">Gestion du Courrier</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-indigo-600 rounded-full" />
                  <span className="text-slate-700 font-medium">Dactylographie Rapide</span>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-200">
                <h5 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-6">Langues</h5>
                <div className="flex flex-wrap gap-4">
                  <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <span className="font-bold text-indigo-600 mr-2">Français</span>
                    <span className="text-slate-500 text-sm">Courant</span>
                  </div>
                  <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <span className="font-bold text-indigo-600 mr-2">Swahili</span>
                    <span className="text-slate-500 text-sm">Maternelle</span>
                  </div>
                  <div className="px-4 py-2 bg-white border border-slate-200 rounded-lg shadow-sm">
                    <span className="font-bold text-indigo-600 mr-2">Anglais</span>
                    <span className="text-slate-500 text-sm">Intermédiaire</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
