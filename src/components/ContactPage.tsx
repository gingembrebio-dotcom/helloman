import { MapPin, Clock, Phone, Mail, Send, MessageCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { useState } from "react";
import { toast } from "sonner@2.0.3";
import { motion } from "motion/react";

export function ContactPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message envoyé ! Nous vous répondrons bientôt.");
    setEmail("");
    setMessage("");
  };

  const phoneNumber = "+33612345678";
  const emailAddress = "contact@marchefraisslocal.fr";

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-sky-50 to-white">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white px-4 py-12 md:py-16">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 w-72 h-72 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-cyan-300 rounded-full blur-3xl" />
        </div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center relative z-10"
        >
          <motion.div
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
            className="inline-block mb-4"
          >
            <MessageCircle className="h-12 w-12 mx-auto drop-shadow-lg" />
          </motion.div>
          <h1 className="mb-4 drop-shadow-lg">Contact & Localisation</h1>
          <p className="opacity-90 max-w-2xl mx-auto drop-shadow">
            Venez nous rencontrer sur le marché ou contactez-nous
          </p>
        </motion.div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        {/* Contact Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Card className="shadow-xl hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 border-2 border-transparent hover:border-blue-300 bg-gradient-to-br from-white to-blue-50/30 h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <MapPin className="h-6 w-6 text-blue-600" />
                  </motion.div>
                  Adresse
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700 mb-2">
                  Place du Marché
                  <br />
                  75001 Paris, France
                </p>
                <p className="text-sm text-gray-600">
                  Stand n°12 - Au centre du marché
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Card className="shadow-xl hover:shadow-2xl hover:shadow-green-200/50 transition-all duration-500 border-2 border-transparent hover:border-green-300 bg-gradient-to-br from-white to-green-50/30 h-full">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <motion.div
                    whileHover={{ rotate: 360, scale: 1.2 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Clock className="h-6 w-6 text-green-600" />
                  </motion.div>
                  Horaires
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <p className="text-gray-700">
                    <span className="inline-block w-24">Mercredi:</span>
                    7h00 - 13h00
                  </p>
                  <p className="text-gray-700">
                    <span className="inline-block w-24">Samedi:</span>
                    7h00 - 13h00
                  </p>
                  <p className="text-sm text-gray-600 mt-3">
                    Fermé les jours fériés
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Contact Methods */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Card className="shadow-xl hover:shadow-2xl hover:shadow-green-300/50 border-2 border-green-300 bg-gradient-to-br from-green-50 via-emerald-50 to-green-100 transition-all duration-500 h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    className="bg-gradient-to-br from-green-500 to-green-700 p-3 rounded-full shadow-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Phone className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="mb-1">Téléphone</h3>
                    <p className="text-gray-700">{phoneNumber}</p>
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    asChild
                    className="w-full bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <a href={`tel:${phoneNumber}`}>
                      <Phone className="mr-2 h-4 w-4" />
                      Appeler maintenant
                    </a>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ y: -8, scale: 1.02 }}
          >
            <Card className="shadow-xl hover:shadow-2xl hover:shadow-blue-300/50 border-2 border-blue-300 bg-gradient-to-br from-blue-50 via-sky-50 to-blue-100 transition-all duration-500 h-full">
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <motion.div 
                    className="bg-gradient-to-br from-blue-500 to-blue-700 p-3 rounded-full shadow-lg"
                    whileHover={{ rotate: 360, scale: 1.1 }}
                    transition={{ duration: 0.6 }}
                  >
                    <Mail className="h-6 w-6 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="mb-1">Email</h3>
                    <p className="text-gray-700 text-sm break-all">
                      {emailAddress}
                    </p>
                  </div>
                </div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    asChild
                    variant="outline"
                    className="w-full border-2 border-blue-400 hover:bg-blue-100 transition-all duration-300 shadow-md hover:shadow-lg"
                  >
                    <a href={`mailto:${emailAddress}`}>
                      <Mail className="mr-2 h-4 w-4" />
                      Envoyer un email
                    </a>
                  </Button>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-xl hover:shadow-2xl hover:shadow-blue-200/50 transition-all duration-500 mb-12 border-2 border-transparent hover:border-blue-200 overflow-hidden">
            <CardHeader className="bg-gradient-to-r from-blue-50 to-sky-50">
              <CardTitle className="flex items-center gap-2">
                <MapPin className="h-5 w-5 text-blue-600" />
                Nous trouver sur le marché
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <div className="aspect-video w-full">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9916256937586!2d2.3412!3d48.8606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDjCsDUxJzM4LjIiTiAywrAyMCcyOC4zIkU!5e0!3m2!1sfr!2sfr!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation du marché"
                />
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Card className="shadow-xl hover:shadow-2xl hover:shadow-purple-200/50 transition-all duration-500 border-2 border-transparent hover:border-purple-200 bg-gradient-to-br from-white to-purple-50/20">
            <CardHeader className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-t-lg">
              <CardTitle className="flex items-center gap-2">
                <Send className="h-5 w-5 text-purple-600" />
                Envoyez-nous un message
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-4">
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <label htmlFor="email" className="block text-sm mb-2 text-gray-700">
                    Votre email
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="votre@email.fr"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="transition-all duration-300 focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                >
                  <label htmlFor="message" className="block text-sm mb-2 text-gray-700">
                    Votre message
                  </label>
                  <Textarea
                    id="message"
                    placeholder="Posez-nous vos questions..."
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="transition-all duration-300 focus:ring-2 focus:ring-purple-400"
                    required
                  />
                </motion.div>
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300">
                    <Send className="mr-2 h-4 w-4" />
                    Envoyer le message
                  </Button>
                </motion.div>
              </form>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}
