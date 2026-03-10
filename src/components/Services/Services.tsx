import React from 'react';
import { motion } from 'motion/react';
import { Database, FileText, BarChart3, Laptop, ShieldCheck, Users } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: <Database className="w-8 h-8 text-indigo-600" />,
      title: "Gestion de Données",
      description: "Conception, manipulation et optimisation de bases de données SQL et Access pour une gestion structurée de l'information."
    },
    {
      icon: <FileText className="w-8 h-8 text-indigo-600" />,
      title: "Secrétariat Avancé",
      description: "Gestion du courrier, dactylographie rapide, rédaction de procès-verbaux et rapports administratifs de haute qualité."
    },
    {
      icon: <BarChart3 className="w-8 h-8 text-indigo-600" />,
      title: "Comptabilité Informatisée",
      description: "Tenue de comptabilité générale assistée par ordinateur pour une précision et une transparence accrues."
    },
    {
      icon: <Laptop className="w-8 h-8 text-indigo-600" />,
      title: "Analyse de Systèmes",
      description: "Étude et modélisation des flux d'informations en entreprise pour identifier les points d'amélioration numérique."
    },
    {
      icon: <ShieldCheck className="w-8 h-8 text-indigo-600" />,
      title: "Discrétion & Rigueur",
      description: "Engagement total vers la confidentialité professionnelle et la précision dans chaque tâche administrative confiée."
    },
    {
      icon: <Users className="w-8 h-8 text-indigo-600" />,
      title: "Organisation d'Équipe",
      description: "Capacité à structurer les processus de travail et à faciliter la communication interne au sein des services."
    }
  ];

  return (
    <section id="services" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold text-indigo-600 uppercase tracking-widest mb-3">Mes Services</h2>
          <h3 className="text-4xl font-bold text-slate-900 mb-6">Des solutions sur mesure pour votre gestion</h3>
          <p className="text-lg text-slate-600">
            Mon approche combine les méthodes administratives classiques avec les outils numériques modernes pour garantir une productivité optimale.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="mb-6 p-3 bg-indigo-50 w-fit rounded-xl">
                {service.icon}
              </div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{service.title}</h4>
              <p className="text-slate-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
