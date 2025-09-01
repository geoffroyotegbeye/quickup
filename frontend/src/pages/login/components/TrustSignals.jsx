import React from 'react';
import Icon from '../../../components/AppIcon';

const TrustSignals = () => {
  const trustFeatures = [
    {
      icon: 'Shield',
      title: 'Sécurité Entreprise',
      description: 'Chiffrement bancaire et stockage cloud sécurisé'
    },
    {
      icon: 'Award',
      title: '99.9% Disponibilité',
      description: 'Plateforme fiable utilisée par les professionnels'
    },
    {
      icon: 'Headphones',
      title: 'Support 24/7',
      description: 'Aide experte quand vous en avez besoin'
    }
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'Créatrice de Contenu',
      rating: 5,
      text: 'QuickUp a transformé mon workflow. Ce qui prenait des heures ne prend plus que quelques minutes !'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Directeur Marketing',
      text: 'Les fonctionnalités IA sont incroyables. La productivité de notre équipe a augmenté de 300%.'
    }
  ];

  return (
    <div className="space-y-10">
      {/* Trust Features */}
      <div>
        <h3 className="text-xl font-display font-semibold text-foreground mb-6">
          Pourquoi Choisir QuickUp ?
        </h3>
        <div className="space-y-5">
          {trustFeatures?.map((feature, index) => (
            <div key={index} className="flex items-start space-x-4 group hover:transform hover:translate-x-1 transition-transform duration-200">
              <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:from-primary/30 group-hover:to-accent/30 transition-colors duration-200">
                <Icon name={feature?.icon} size={18} className="text-primary" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-foreground mb-1">{feature?.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed font-body">{feature?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Testimonials */}
      <div>
        <h3 className="text-xl font-display font-semibold text-foreground mb-6">
          Ce Que Disent Nos Utilisateurs
        </h3>
        <div className="space-y-5">
          {testimonials?.map((testimonial, index) => (
            <div key={index} className="bg-gradient-to-br from-muted/50 to-muted/30 rounded-xl p-5 hover:shadow-lg transition-shadow duration-300">
              <div className="flex items-center space-x-1 mb-3">
                {[...Array(5)]?.map((_, i) => (
                  <Icon 
                    key={i}
                    name="Star" 
                    size={14} 
                    className={`${
                      i < (testimonial?.rating || 5) ? 'text-yellow-400 fill-current' : 'text-gray-300'
                    }`}
                  />
                ))}
              </div>
              <p className="font-body text-foreground mb-3 leading-relaxed italic">"{testimonial?.text}"</p>
              <div className="text-sm text-muted-foreground font-body">
                <span className="font-display font-semibold">{testimonial?.name}</span>
                <span className="mx-2">•</span>
                <span>{testimonial?.role}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Enhanced Security Badge */}
      <div className="text-center pt-8 border-t border-border">
        <div className="inline-flex items-center justify-center space-x-3 bg-gradient-to-r from-primary/10 to-accent/10 px-4 py-3 rounded-full">
          <Icon name="Lock" size={16} className="text-primary" />
          <span className="text-xs text-muted-foreground font-body font-medium">
            SSL Sécurisé • RGPD Conforme • Certifié SOC 2
          </span>
        </div>
      </div>
    </div>
  );
};

export default TrustSignals;