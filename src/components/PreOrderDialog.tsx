import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Textarea } from "./ui/textarea";
import { Calendar, ShoppingBasket } from "lucide-react";
import { toast } from "sonner@2.0.3";

interface PreOrderDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PreOrderDialog({ open, onOpenChange }: PreOrderDialogProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    pickupDate: "",
    products: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Pré-commande enregistrée ! Nous vous confirmons par email.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      pickupDate: "",
      products: "",
    });
    onOpenChange(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Get next Wednesday and Saturday dates
  const getNextMarketDates = () => {
    const dates = [];
    const today = new Date();
    
    for (let i = 0; i < 14; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      const day = date.getDay();
      
      // 3 = Wednesday, 6 = Saturday
      if (day === 3 || day === 6) {
        dates.push(date.toISOString().split("T")[0]);
      }
      
      if (dates.length >= 4) break;
    }
    
    return dates;
  };

  const nextDates = getNextMarketDates();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <ShoppingBasket className="h-5 w-5 text-green-600" />
            Pré-commander vos produits
          </DialogTitle>
          <DialogDescription>
            Réservez vos produits frais et récupérez-les sur notre stand au
            marché. Click & Collect facile !
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4 mt-4">
          <div>
            <Label htmlFor="name">Nom complet *</Label>
            <Input
              id="name"
              name="name"
              placeholder="Votre nom"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="votre@email.fr"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="phone">Téléphone *</Label>
            <Input
              id="phone"
              name="phone"
              type="tel"
              placeholder="06 12 34 56 78"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <Label htmlFor="pickupDate" className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Date de retrait *
            </Label>
            <select
              id="pickupDate"
              name="pickupDate"
              value={formData.pickupDate}
              onChange={(e) =>
                setFormData({ ...formData, pickupDate: e.target.value })
              }
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              required
            >
              <option value="">Sélectionnez une date</option>
              {nextDates.map((date) => {
                const dateObj = new Date(date);
                const dayName = dateObj.toLocaleDateString("fr-FR", {
                  weekday: "long",
                });
                const formattedDate = dateObj.toLocaleDateString("fr-FR", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                });
                return (
                  <option key={date} value={date}>
                    {dayName.charAt(0).toUpperCase() + dayName.slice(1)}{" "}
                    {formattedDate}
                  </option>
                );
              })}
            </select>
          </div>

          <div>
            <Label htmlFor="products">
              Produits souhaités *
            </Label>
            <Textarea
              id="products"
              name="products"
              placeholder="Exemple: 2kg de tomates, 1 salade, 500g de fraises..."
              rows={4}
              value={formData.products}
              onChange={handleChange}
              required
            />
            <p className="text-xs text-gray-500 mt-1">
              Décrivez les produits que vous souhaitez réserver
            </p>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
            <p className="text-sm text-gray-700">
              ℹ️ Nous confirmerons votre commande par email avec les
              disponibilités et le montant total. Le paiement se fera lors du
              retrait sur le stand.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="flex-1"
            >
              Annuler
            </Button>
            <Button type="submit" className="flex-1 bg-green-600 hover:bg-green-700">
              Confirmer la pré-commande
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
