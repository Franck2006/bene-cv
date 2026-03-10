import React from 'react';
import { motion } from 'motion/react';
import { ExternalLink, Code, Database, Layout } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: "Système de Gestion de Stock",
      category: "Base de Données",
      description: "Conception d'une base de données Access pour le suivi automatisé des entrées et sorties de marchandises.",
      icon: <Database className="text-white" />,
      image: "https://picsum.photos/seed/inventory/600/400"
    },
    {
      title: "Automatisation Administrative",
      category: "Pack Office / VBA",
      description: "Création de modèles Excel avancés pour la génération automatique de rapports financiers mensuels.",
      icon: <Layout className="text-white" />,
      image: "https://picsum.photos/seed/office/600/400"
    },
    {
      title: "Analyse de Flux d'Information",
      category: "Gestion de Projet",
      description: "Étude complète de la circulation des documents au sein d'une structure locale avec recommandations de numérisation.",
      icon: <Code className="text-white" />,
      image: "https://picsum.photos/seed/analysis/600/400"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-3">Réalisations</h2>
            <h3 className="text-4xl font-bold text-slate-900 mb-6">Produits & Projets Réalisés</h3>
            <p className="text-lg text-slate-600">
              Un aperçu de mes travaux académiques et personnels mettant en pratique mes compétences en informatique de gestion.
            </p>
          </div>
          <button className="px-6 py-3 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-all">
            Voir tout
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-3xl mb-6 aspect-video">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex items-center gap-2 text-white font-medium">
                    <span>Détails du projet</span>
                    <ExternalLink size={16} />
                  </div>
                </div>
                <div className="absolute top-4 left-4 p-2 bg-indigo-600 rounded-xl shadow-lg">
                  {project.icon}
                </div>
              </div>
              
              <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-2 block">
                {project.category}
              </span>
              <h4 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                {project.title}
              </h4>
              <p className="text-slate-600 leading-relaxed">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
