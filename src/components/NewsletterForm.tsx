import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { Mail, Send, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { motion } from "motion/react";

export function NewsletterForm() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      toast.error("Veuillez saisir une adresse e-mail valide.");
      return;
    }
    toast.success("Merci ! Vous êtes inscrit à notre newsletter 🎉");
    setEmail("");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      whileHover={{ y: -5 }}
    >
      <Card className="shadow-xl hover:shadow-2xl hover:shadow-orange-300/50 border-2 border-orange-300 bg-gradient-to-br from-orange-50 via-yellow-50 to-orange-100 transition-all duration-500 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-300/30 rounded-full blur-2xl" />
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-yellow-300/30 rounded-full blur-2xl" />
        
        <CardHeader className="relative z-10">
          <CardTitle className="flex items-center gap-3">
            <motion.div 
              className="bg-gradient-to-br from-orange-500 to-orange-600 p-2 rounded-full shadow-lg"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            >
              <Mail className="h-5 w-5 text-white" />
            </motion.div>
            <span className="flex items-center gap-2">
              Newsletter
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
              >
                <Sparkles className="h-4 w-4 text-orange-600" />
              </motion.span>
            </span>
          </CardTitle>
        </CardHeader>
        <CardContent className="relative z-10">
          <p className="text-gray-700 mb-4">
            Restez informé des arrivages de la semaine, des nouveautés et de nos
            conseils de saison !
          </p>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <motion.div 
              className="flex-1"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.2 }}
            >
              <Input
                type="email"
                placeholder="votre@email.fr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full transition-all duration-300 focus:ring-2 focus:ring-orange-400 shadow-md"
              />
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.1, rotate: 10 }}
              whileTap={{ scale: 0.9 }}
            >
              <Button type="submit" className="bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 shadow-lg hover:shadow-xl transition-all duration-300">
                <Send className="h-4 w-4" />
              </Button>
            </motion.div>
          </form>
          <p className="text-xs text-gray-600 mt-3">
            Nous respectons votre vie privée. Désinscription possible à tout
            moment.
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
