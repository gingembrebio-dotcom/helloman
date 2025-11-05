import { ShoppingBasket, Clock, MapPin, Sparkles } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";

interface HomePageProps {
  onPreOrderClick: () => void;
}

export function HomePage({ onPreOrderClick }: HomePageProps) {
  const weeklyProducts = [
    {
      id: 1,
      name: "Légumes frais du jour",
      image: "https://images.unsplash.com/photo-1594400315019-a03cc9acb85a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHZlZ2V0YWJsZXMlMjBtYXJrZXR8ZW58MXx8fHwxNzYyMjk4MTYyfDA&ixlib=rb-4.1.0&q=80&w=1080",
      isNew: true,
    },
    {
      id: 2,
      name: "Fruits de saison",
      image: "https://images.unsplash.com/photo-1715941872728-677e69a23c39?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGZydWl0cyUyMGNvbG9yZnVsfGVufDF8fHx8MTc2MjMyNzMwNXww&ixlib=rb-4.1.0&q=80&w=1080",
      isNew: true,
    },
    {
      id: 3,
      name: "Tomates bio",
      image: "https://images.unsplash.com/photo-1745791562822-7ac21012bbb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvcmdhbmljJTIwdG9tYXRvZXN8ZW58MXx8fHwxNzYyMzM5OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      isNew: false,
    },
    {
      id: 4,
      name: "Salades et herbes",
      image: "https://images.unsplash.com/photo-1622548066678-a25ead9d3849?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMGxldHR1Y2UlMjBncmVlbnN8ZW58MXx8fHwxNzYyMzM5OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      isNew: false,
    },
    {
      id: 5,
      name: "Panier de saison",
      image: "https://images.unsplash.com/photo-1593629718768-e8860d848a15?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzZWFzb25hbCUyMHByb2R1Y2UlMjBiYXNrZXR8ZW58MXx8fHwxNzYyMzM5OTEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      isNew: true,
    },
    {
      id: 6,
      name: "Notre stand au marché",
      image: "https://images.unsplash.com/photo-1665028621583-acd8952beb09?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXJtZXJzJTIwbWFya2V0JTIwc3RhbmR8ZW58MXx8fHwxNzYyMzM5OTA5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      isNew: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 via-emerald-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-green-600 via-green-700 to-emerald-800 text-white px-4 py-12 md:py-16">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-yellow-300 rounded-full blur-3xl" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="inline-block mb-4"
          >
            <span className="text-6xl drop-shadow-lg">🌱</span>
          </motion.div>
          <h1 className="mb-4 drop-shadow-lg">Marché Frais Local</h1>
          <p className="mb-8 opacity-90 max-w-2xl mx-auto drop-shadow">
            Découvrez nos produits frais et de saison, cueillis avec soin pour
            vous offrir le meilleur de la nature
          </p>
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Button
              onClick={onPreOrderClick}
              size="lg"
              className="bg-white text-green-700 hover:bg-green-50 shadow-2xl hover:shadow-green-300/50 transition-all duration-300"
            >
              <ShoppingBasket className="mr-2 h-5 w-5" />
              Pré-commander mes produits
            </Button>
          </motion.div>
        </motion.div>
      </div>

      {/* Info Cards */}
      <div className="max-w-4xl mx-auto px-4 -mt-8 mb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Card className="shadow-xl hover:shadow-2xl hover:shadow-green-300/60 transition-all duration-500 border-2 border-transparent hover:border-green-300 overflow-hidden group">
              <CardContent className="p-0 relative h-40">
                {/* Background Image with Parallax Effect */}
                <motion.div 
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1744748208682-f05eb59915f5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJrZXQlMjBzdGFsbCUyMGRpc3BsYXl8ZW58MXx8fHwxNzYyMzQwODc3fDA&ixlib=rb-4.1.0&q=80&w=1080')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Gradient Overlay - stronger for better text contrast */}
                <div className="absolute inset-0 bg-gradient-to-br from-green-600/85 via-green-700/80 to-emerald-800/85 group-hover:from-green-600/90 group-hover:via-green-700/85 group-hover:to-emerald-800/90 transition-all duration-500" />
                
                {/* Decorative blur circles */}
                <div className="absolute -top-10 -right-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-emerald-300/20 rounded-full blur-2xl" />
                
                {/* Content */}
                <div className="relative z-10 p-6 h-full flex items-start gap-4">
                  <motion.div 
                    className="bg-white/20 backdrop-blur-sm p-3 rounded-full shadow-2xl border-2 border-white/30"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Clock className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="mb-2 text-white drop-shadow-lg">Horaires</h3>
                    <p className="text-sm text-white/95 drop-shadow">
                      Mercredi et Samedi
                      <br />
                      7h00 - 13h00
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Card className="shadow-xl hover:shadow-2xl hover:shadow-orange-300/60 transition-all duration-500 border-2 border-transparent hover:border-orange-300 overflow-hidden group">
              <CardContent className="p-0 relative h-40">
                {/* Background Image with Parallax Effect */}
                <motion.div 
                  className="absolute inset-0"
                  style={{
                    backgroundImage: `url('https://images.unsplash.com/photo-1587454333260-0e5a9df45293?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwYXJpcyUyMG1hcmtldCUyMHBsYWNlfGVufDF8fHx8MTc2MjM0MDk1NHww&ixlib=rb-4.1.0&q=80&w=1080')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center'
                  }}
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                />
                
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-orange-600/85 via-orange-700/80 to-red-700/85 group-hover:from-orange-600/90 group-hover:via-orange-700/85 group-hover:to-red-700/90 transition-all duration-500" />
                
                {/* Decorative blur circles */}
                <div className="absolute -top-10 -left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl" />
                <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-yellow-300/20 rounded-full blur-2xl" />
                
                {/* Content */}
                <div className="relative z-10 p-6 h-full flex items-start gap-4">
                  <motion.div 
                    className="bg-white/20 backdrop-blur-sm p-3 rounded-full shadow-2xl border-2 border-white/30"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <MapPin className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="mb-2 text-white drop-shadow-lg">Où nous trouver</h3>
                    <p className="text-sm text-white/95 drop-shadow">
                      Place du Marché
                      <br />
                      75001 Paris
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Weekly Products Gallery */}
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <div className="text-center mb-8">
          <h2 className="mb-2">Arrivages de la Semaine</h2>
          <p className="text-gray-600">
            Produits frais disponibles cette semaine
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {weeklyProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -12 }}
              className="group"
            >
              <Card className="overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border-2 border-transparent hover:border-green-300 bg-white">
                <div className="relative aspect-square overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                    className="w-full h-full"
                  >
                    <ImageWithFallback
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.div>
                  {/* Overlay gradient on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  
                  {product.isNew && (
                    <motion.div
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ delay: index * 0.1 + 0.3, type: "spring" }}
                    >
                      <Badge className="absolute top-3 right-3 bg-gradient-to-r from-orange-500 to-red-500 shadow-lg flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        Nouveau
                      </Badge>
                    </motion.div>
                  )}
                </div>
                <CardContent className="p-4 bg-gradient-to-b from-white to-green-50/30">
                  <h3 className="text-center group-hover:text-green-700 transition-colors duration-300">{product.name}</h3>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Section */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 relative overflow-hidden bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 rounded-3xl p-8 text-center border-2 border-green-300 shadow-xl hover:shadow-2xl hover:shadow-green-300/50 transition-all duration-500"
        >
          {/* Decorative circles */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-green-300/30 rounded-full blur-2xl" />
          <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-emerald-300/30 rounded-full blur-2xl" />
          
          <div className="relative z-10">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="inline-block mb-4"
            >
              <ShoppingBasket className="h-12 w-12 text-green-600 mx-auto" />
            </motion.div>
            <h2 className="mb-4">Réservez vos produits !</h2>
            <p className="text-gray-700 mb-6 max-w-2xl mx-auto">
              Évitez l'attente et assurez-vous d'avoir vos produits préférés.
              Passez commande en ligne et récupérez-les directement sur notre
              stand.
            </p>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                onClick={onPreOrderClick}
                size="lg"
                className="bg-gradient-to-r from-green-600 to-emerald-700 hover:from-green-700 hover:to-emerald-800 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <ShoppingBasket className="mr-2 h-5 w-5" />
                Commander maintenant
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
