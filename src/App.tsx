import { useState } from "react";
import { Home, BookOpen, MapPin, Menu, X } from "lucide-react";
import { Button } from "./components/ui/button";
import { HomePage } from "./components/HomePage";
import { AboutPage } from "./components/AboutPage";
import { ContactPage } from "./components/ContactPage";
import { PreOrderDialog } from "./components/PreOrderDialog";
import { NewsletterForm } from "./components/NewsletterForm";
import { Toaster } from "./components/ui/sonner";
import { motion, AnimatePresence } from "motion/react";

type Page = "home" | "about" | "contact";

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>("home");
  const [preOrderOpen, setPreOrderOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { id: "home" as Page, label: "Accueil", icon: Home },
    { id: "about" as Page, label: "Notre Histoire", icon: BookOpen },
    { id: "contact" as Page, label: "Contact", icon: MapPin },
  ];

  const handleNavigation = (page: Page) => {
    setCurrentPage(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="min-h-screen bg-white">
      <Toaster position="top-center" />
      
      {/* Header */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
        className="bg-white shadow-lg sticky top-0 z-50 border-b-2 border-green-100"
      >
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => handleNavigation("home")}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.div 
                className="bg-gradient-to-br from-green-600 to-green-700 text-white p-2 rounded-lg shadow-lg"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                <span className="text-xl">🌱</span>
              </motion.div>
              <div>
                <h2 className="text-green-700">Marché Frais Local</h2>
                <p className="text-xs text-gray-600">Produits frais & de saison</p>
              </div>
            </motion.div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </Button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex gap-2">
              {navigation.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.id}
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant={currentPage === item.id ? "default" : "ghost"}
                      onClick={() => handleNavigation(item.id)}
                      className={
                        currentPage === item.id
                          ? "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 shadow-md"
                          : "hover:bg-green-50"
                      }
                    >
                      <Icon className="h-4 w-4 mr-2" />
                      {item.label}
                    </Button>
                  </motion.div>
                );
              })}
            </nav>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {mobileMenuOpen && (
              <motion.nav 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
                className="md:hidden mt-4 pb-2 space-y-2 overflow-hidden"
              >
                {navigation.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Button
                        variant={currentPage === item.id ? "default" : "ghost"}
                        onClick={() => handleNavigation(item.id)}
                        className={`w-full justify-start ${
                          currentPage === item.id
                            ? "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800"
                            : "hover:bg-green-50"
                        }`}
                      >
                        <Icon className="h-4 w-4 mr-2" />
                        {item.label}
                      </Button>
                    </motion.div>
                  );
                })}
              </motion.nav>
            )}
          </AnimatePresence>
        </div>
      </motion.header>

      {/* Main Content */}
      <main>
        <AnimatePresence mode="wait">
          {currentPage === "home" && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <HomePage onPreOrderClick={() => setPreOrderOpen(true)} />
            </motion.div>
          )}
          {currentPage === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <AboutPage />
            </motion.div>
          )}
          {currentPage === "contact" && (
            <motion.div
              key="contact"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <ContactPage />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Newsletter Section - Show on all pages */}
      <div className="bg-gradient-to-b from-gray-50 to-gray-100 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <NewsletterForm />
        </div>
      </div>

      {/* Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-green-900 text-white py-8">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-0 left-1/4 w-64 h-64 bg-green-400 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-orange-400 rounded-full blur-3xl" />
        </div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto px-4 text-center relative z-10"
        >
          <motion.div 
            className="mb-4"
            whileHover={{ scale: 1.05 }}
          >
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="inline-block text-3xl mb-2"
            >
              🌱
            </motion.span>
            <h3 className="mb-2">Marché Frais Local</h3>
            <p className="text-gray-300 text-sm">
              Produits frais et de saison depuis 2010
            </p>
          </motion.div>
          <div className="text-sm text-gray-300 space-y-1">
            <p>Place du Marché, 75001 Paris</p>
            <p>Mercredi & Samedi : 7h00 - 13h00</p>
            <motion.p 
              className="mt-4 text-gray-400"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              © 2025 Marché Frais Local. Tous droits réservés.
            </motion.p>
          </div>
        </motion.div>
      </footer>

      {/* Pre-order Dialog */}
      <PreOrderDialog open={preOrderOpen} onOpenChange={setPreOrderOpen} />
    </div>
  );
}
