import React from 'react';
import Icon from '../../../components/AppIcon';

const LoginBranding = () => {
  const features = [
    {
      icon: 'Zap',
      title: 'Édition IA Avancée',
      description: 'Génération automatique de montages, transitions et effets avec notre moteur IA'
    },
    {
      icon: 'Smartphone',
      title: 'Réseaux Sociaux',
      description: 'Export optimisé pour TikTok, Instagram, YouTube et toutes les plateformes'
    },
    {
      icon: 'Clock',
      title: 'Workflow 10x Plus Rapide',
      description: 'Transformez des heures de montage en quelques minutes avec l\'automatisation'
    },
    {
      icon: 'Users',
      title: 'Collaboration Équipe',
      description: 'Partagez vos projets et collaborez en temps réel avec votre équipe créative'
    }
  ];

  const stats = [
    { value: '50K+', label: 'Créateurs Actifs' },
    { value: '2M+', label: 'Vidéos Créées' },
    { value: '95%', label: 'Temps Économisé' },
    { value: '4.9★', label: 'Note Utilisateur' }
  ];

  return (
    <div className="h-full flex flex-col justify-center p-12 text-white">
      {/* Enhanced Logo and Title */}
      <div className="text-center mb-16">
        <div className="w-24 h-24 glass-effect rounded-3xl flex items-center justify-center mb-8 mx-auto group hover:scale-105 transition-transform duration-300">
          <Icon name="Video" size={48} color="white" className="group-hover:scale-110 transition-transform duration-300" />
        </div>
        <h1 className="text-6xl font-display font-bold mb-6 tracking-tight text-shadow-lg">
          QuickUp
        </h1>
        <p className="text-xl text-white/90 max-w-lg mx-auto leading-relaxed font-body">
          Plateforme d'édition vidéo professionnelle. Créez du contenu époustouflant avec des outils IA.
        </p>
      </div>
      
      {/* Enhanced Features Grid */}
      <div className="grid grid-cols-1 gap-8 mb-16">
        {features?.map((feature, index) => (
          <div key={index} className="flex items-start space-x-5 group hover:transform hover:translate-x-2 transition-all duration-300">
            <div className="w-14 h-14 glass-effect rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-white/30 transition-all duration-200">
              <Icon name={feature?.icon} size={24} color="white" />
            </div>
            <div>
              <h3 className="text-xl font-display font-semibold mb-3 text-shadow">{feature?.title}</h3>
              <p className="text-white/80 font-body leading-relaxed">{feature?.description}</p>
            </div>
          </div>
        ))}
      </div>
      
      {/* Enhanced Stats */}
      <div className="grid grid-cols-2 gap-8 pt-10 border-t border-white/20">
        {stats?.map((stat, index) => (
          <div key={index} className="text-center group hover:transform hover:scale-105 transition-transform duration-200">
            <div className="text-3xl font-display font-bold text-white mb-2 text-shadow-lg">{stat?.value}</div>
            <div className="text-sm text-white/70 font-body">{stat?.label}</div>
          </div>
        ))}
      </div>
      
      {/* Enhanced Bottom CTA */}
      <div className="mt-16 text-center">
        <div className="inline-flex items-center space-x-3 px-6 py-3 glass-effect rounded-full">
          <Icon name="Star" size={16} color="white" />
          <p className="text-white/90 font-body font-medium">
            Rejoignez des milliers de créateurs qui ont révolutionné leur workflow vidéo
          </p>
          <Icon name="Star" size={16} color="white" />
        </div>
      </div>
    </div>
  );
};

export default LoginBranding;