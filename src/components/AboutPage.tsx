import { Heart, Leaf, Users, Sparkles } from "lucide-react";
import { Card, CardContent } from "./ui/card";
import { motion } from "motion/react";

export function AboutPage() {
  const values = [
    {
      icon: Leaf,
      title: "Produits Locaux",
      description:
        "Nous travaillons exclusivement avec des producteurs locaux dans un rayon de 50km pour garantir fraîcheur et qualité.",
    },
    {
      icon: Heart,
      title: "Passion & Engagement",
      description:
        "Notre amour pour les produits frais et notre engagement envers une agriculture responsable guide chacune de nos actions.",
    },
    {
      icon: Users,
      title: "Communauté",
      description:
        "Créer du lien avec nos clients et soutenir les producteurs locaux est au cœur de notre mission quotidienne.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-orange-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-orange-500 via-orange-600 to-red-600 text-white px-4 py-12 md:py-16">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 right-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.div
            animate={{ rotate: [0, 5, -5, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="inline-block mb-4"
          >
            <Heart className="h-12 w-12 mx-auto drop-shadow-lg" fill="currentColor" />
          </motion.div>
          <h1 className="mb-4 drop-shadow-lg">Notre Histoire</h1>
          <p className="opacity-90 max-w-2xl mx-auto drop-shadow">
            Une passion familiale pour les produits frais et de saison
          </p>
        </motion.div>
      </div>

      {/* Story Section */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="prose prose-lg max-w-none">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            Comment tout a commencé
          </motion.h2>
          
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative bg-gradient-to-br from-orange-50 via-orange-100/50 to-yellow-50 rounded-3xl p-8 mb-8 shadow-xl hover:shadow-2xl hover:shadow-orange-200/50 transition-all duration-500 border-2 border-orange-200"
          >
            {/* Decorative quote icon */}
            <div className="absolute -top-4 -left-4 w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-full flex items-center justify-center shadow-lg">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            
            <p className="text-gray-700 mb-4">
              Tout a commencé il y a plus de 15 ans, lorsque Marie et Pierre
              ont décidé de quitter la ville pour retourner à leurs racines
              rurales. Passionnés par l'agriculture et convaincus de
              l'importance d'une alimentation saine et locale, ils ont ouvert
              leur premier stand sur le marché de la place centrale.
            </p>
            <p className="text-gray-700 mb-4">
              Au fil des années, ce qui était au départ une petite table s'est
              transformé en un stand incontournable du marché. Chaque semaine,
              nous sélectionnons avec soin les meilleurs produits de saison
              auprès de nos producteurs partenaires, tous situés à proximité.
            </p>
            <p className="text-gray-700">
              Aujourd'hui, notre stand est devenu bien plus qu'un simple lieu de
              vente : c'est un point de rencontre, un endroit où l'on partage
              nos conseils culinaires, nos recettes favorites et où l'on crée
              des liens avec notre communauté.
            </p>
          </motion.div>
        </div>

        {/* Values Section */}
        <div className="mt-16">
          <motion.h2 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mb-8"
          >
            Nos Valeurs
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15, duration: 0.5 }}
                  whileHover={{ y: -8, scale: 1.03 }}
                >
                  <Card className="border-2 border-orange-200 hover:border-orange-400 hover:shadow-2xl hover:shadow-orange-200/50 transition-all duration-500 h-full bg-gradient-to-br from-white to-orange-50/30">
                    <CardContent className="p-6 text-center">
                      <motion.div 
                        className="bg-gradient-to-br from-orange-400 to-orange-600 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg"
                        whileHover={{ rotate: 360, scale: 1.1 }}
                        transition={{ duration: 0.6 }}
                      >
                        <Icon className="h-8 w-8 text-white" />
                      </motion.div>
                      <h3 className="mb-3">{value.title}</h3>
                      <p className="text-gray-600 text-sm">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Commitment Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-16 relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 rounded-3xl p-8 border-2 border-green-300 shadow-xl hover:shadow-2xl hover:shadow-green-200/50 transition-all duration-500"
        >
          {/* Decorative elements */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-green-300/30 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-300/30 rounded-full blur-2xl" />
          
          <div className="relative z-10">
            <h2 className="text-center mb-6">Notre Engagement</h2>
            <div className="space-y-4 max-w-2xl mx-auto">
              {[
                "Produits 100% frais, récoltés le jour même ou la veille",
                "Partenariats exclusifs avec des producteurs locaux et responsables",
                "Respect des saisons et de l'environnement",
                "Prix justes pour les producteurs et les consommateurs",
                "Conseil personnalisé et recettes de saison"
              ].map((text, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ x: 10 }}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-white/50 transition-all duration-300"
                >
                  <motion.span 
                    className="text-green-600 text-xl flex-shrink-0"
                    whileHover={{ scale: 1.3, rotate: 360 }}
                    transition={{ duration: 0.4 }}
                  >
                    ✓
                  </motion.span>
                  <p className="text-gray-700">{text}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
