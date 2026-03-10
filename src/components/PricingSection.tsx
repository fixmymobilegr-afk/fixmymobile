import { useState } from "react";
import { Phone, MessageCircle, Shield, CheckCircle, Clock, Award, Sparkles, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { 
  repairData, 
  repairDetails,
  WARRANTY_TEXT, 
  FREE_DIAGNOSIS_TEXT, 
  CONTACT_PHONE, 
  CONTACT_WHATSAPP,
  type DeviceModel 
} from "@/data/repairData";

const PricingSection = () => {
  const [activeTab, setActiveTab] = useState("apple");
  const [selectedRepair, setSelectedRepair] = useState<{
    type: 'screen' | 'battery' | 'chargingPort';
    model: string;
    price: string;
  } | null>(null);

  const handleCall = () => {
    window.location.href = `tel:${CONTACT_PHONE}`;
  };

  const handleWhatsApp = () => {
    window.open(`https://wa.me/${CONTACT_WHATSAPP}`, "_blank");
  };

  const getDisplayPrice = (price: string): { text: string; isContact: boolean } => {
    if (!price || price.trim() === "") {
      return { text: "Επικοινωνήστε μαζί μας", isContact: true };
    }
    return { text: price, isContact: false };
  };

  const handlePriceClick = (
    type: 'screen' | 'battery' | 'chargingPort',
    model: string,
    price: string
  ) => {
    if (!price || price.trim() === "") return;
    setSelectedRepair({ type, model, price });
  };

  const getRepairTypeKey = (type: 'screen' | 'battery' | 'chargingPort'): string => {
    const map = {
      screen: 'screen',
      battery: 'battery',
      chargingPort: 'chargingPort'
    };
    return map[type];
  };

  const renderModelCard = (model: DeviceModel) => {
    const screenPrice = getDisplayPrice(model.prices.screen);
    const batteryPrice = getDisplayPrice(model.prices.battery);
    const chargingPortPrice = getDisplayPrice(model.prices.chargingPort);

    return (
      <Card 
        key={model.name} 
        className="relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02] border-2 border-neutral-800 bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950"
      >
        {model.popular && (
          <div className="absolute top-0 right-0 bg-gradient-to-r from-amber-500 to-orange-600 text-white px-4 py-1 text-xs font-bold tracking-wider rounded-bl-lg">
            ΔΗΜΟΦΙΛΕΣ
          </div>
        )}
        
        <CardHeader className="pb-3">
          <CardTitle className="text-xl font-bold bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
            {model.name}
          </CardTitle>
          <CardDescription className="flex items-center gap-2 text-emerald-400 font-medium">
            <Shield className="w-4 h-4" />
            {WARRANTY_TEXT}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-3">
          <div className="bg-neutral-800/50 rounded-lg p-4 space-y-3 border border-neutral-700">
            <button
              onClick={() => handlePriceClick('screen', model.name, model.prices.screen)}
              disabled={screenPrice.isContact}
              className={`w-full flex justify-between items-center group transition-all ${
                !screenPrice.isContact ? 'hover:bg-neutral-700/50 rounded-lg p-2 -m-2 cursor-pointer' : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-blue-400" />
                <span className="text-sm font-medium text-neutral-300">Οθόνη</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${screenPrice.isContact ? 'text-amber-400' : 'text-white'}`}>
                  {screenPrice.text}
                </span>
                {!screenPrice.isContact && (
                  <ArrowRight className="w-4 h-4 text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </div>
            </button>

            <button
              onClick={() => handlePriceClick('battery', model.name, model.prices.battery)}
              disabled={batteryPrice.isContact}
              className={`w-full flex justify-between items-center group transition-all ${
                !batteryPrice.isContact ? 'hover:bg-neutral-700/50 rounded-lg p-2 -m-2 cursor-pointer' : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-green-400" />
                <span className="text-sm font-medium text-neutral-300">Μπαταρία</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${batteryPrice.isContact ? 'text-amber-400' : 'text-white'}`}>
                  {batteryPrice.text}
                </span>
                {!batteryPrice.isContact && (
                  <ArrowRight className="w-4 h-4 text-green-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </div>
            </button>

            <button
              onClick={() => handlePriceClick('chargingPort', model.name, model.prices.chargingPort)}
              disabled={chargingPortPrice.isContact}
              className={`w-full flex justify-between items-center group transition-all ${
                !chargingPortPrice.isContact ? 'hover:bg-neutral-700/50 rounded-lg p-2 -m-2 cursor-pointer' : ''
              }`}
            >
              <div className="flex items-center gap-2">
                <CheckCircle className="w-4 h-4 text-purple-400" />
                <span className="text-sm font-medium text-neutral-300">Θύρα Φόρτισης</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`text-sm font-bold ${chargingPortPrice.isContact ? 'text-amber-400' : 'text-white'}`}>
                  {chargingPortPrice.text}
                </span>
                {!chargingPortPrice.isContact && (
                  <ArrowRight className="w-4 h-4 text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                )}
              </div>
            </button>
          </div>

          <div className="bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-lg p-3 border border-blue-800/50">
            <p className="text-xs text-blue-200 text-center font-medium">
              ✨ {FREE_DIAGNOSIS_TEXT}
            </p>
          </div>
        </CardContent>

        <CardFooter className="flex gap-2 pt-4">
          <Button 
            onClick={handleCall}
            className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-semibold"
          >
            <Phone className="w-4 h-4 mr-2" />
            Κλήση
          </Button>
          <Button 
            onClick={handleWhatsApp}
            className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-semibold"
          >
            <MessageCircle className="w-4 h-4 mr-2" />
            WhatsApp
          </Button>
        </CardFooter>
      </Card>
    );
  };

  const renderRepairModal = () => {
    if (!selectedRepair) return null;

    const repairKey = getRepairTypeKey(selectedRepair.type);
    const detail = repairDetails[repairKey];

    return (
      <Dialog open={!!selectedRepair} onOpenChange={() => setSelectedRepair(null)}>
        <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 border-2 border-neutral-800">
          <DialogHeader>
            <DialogTitle className="text-3xl font-black bg-gradient-to-r from-white to-neutral-400 bg-clip-text text-transparent">
              {detail.title}
            </DialogTitle>
            <DialogDescription className="text-lg text-neutral-300">
              {selectedRepair.model} • {selectedRepair.price}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Key Features Grid */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-gradient-to-br from-blue-900/30 to-blue-800/20 rounded-xl p-4 border border-blue-700/50 text-center">
                <Clock className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                <p className="text-xs text-neutral-400 mb-1">Διάρκεια</p>
                <p className="text-sm font-bold text-white">{detail.duration}</p>
              </div>
              <div className="bg-gradient-to-br from-green-900/30 to-green-800/20 rounded-xl p-4 border border-green-700/50 text-center">
                <Shield className="w-8 h-8 text-green-400 mx-auto mb-2" />
                <p className="text-xs text-neutral-400 mb-1">Εγγύηση</p>
                <p className="text-sm font-bold text-white">{detail.warranty}</p>
              </div>
              <div className="bg-gradient-to-br from-purple-900/30 to-purple-800/20 rounded-xl p-4 border border-purple-700/50 text-center">
                <Award className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                <p className="text-xs text-neutral-400 mb-1">Ποιότητα</p>
                <p className="text-sm font-bold text-white">{detail.quality}</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-neutral-800/50 rounded-xl p-6 border border-neutral-700">
              <p className="text-neutral-300 leading-relaxed">{detail.description}</p>
            </div>

            {/* Repair Process */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-amber-400" />
                Διαδικασία Επισκευής
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {detail.process.map((step, index) => (
                  <div
                    key={index}
                    className="bg-gradient-to-br from-neutral-800/50 to-neutral-900/50 rounded-xl p-4 border border-neutral-700 hover:border-neutral-600 transition-all"
                  >
                    <div className="flex items-start gap-3">
                      <div className="text-3xl">{step.icon}</div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white mb-1">{step.step}</h4>
                        <p className="text-sm text-neutral-400">{step.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Features */}
            <div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-emerald-400" />
                Τι Περιλαμβάνεται
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {detail.features.map((feature, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-3 bg-neutral-800/30 rounded-lg p-3 border border-neutral-700/50"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-400 flex-shrink-0" />
                    <span className="text-sm text-neutral-300">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button 
                onClick={handleCall}
                size="lg"
                className="flex-1 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-lg"
              >
                <Phone className="w-5 h-5 mr-2" />
                Κλήση: {CONTACT_PHONE}
              </Button>
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                className="flex-1 bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold text-lg"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    );
  };

  return (
    <section id="phones-section" className="py-20 px-4 bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        <div className="text-center mb-12 space-y-4">
          <Badge className="bg-gradient-to-r from-amber-500 to-orange-600 text-white font-bold px-6 py-2 text-sm tracking-wider">
            ΤΙΜΟΚΑΤΑΛΟΓΟΣ
          </Badge>
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-white via-neutral-200 to-neutral-400 bg-clip-text text-transparent">
            Τιμές Επισκευών
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg">
            Διαφανείς τιμές για όλες τις επισκευές. Πατήστε σε μια τιμή για λεπτομέρειες.
          </p>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full max-w-md mx-auto grid-cols-3 mb-12 bg-neutral-800/50 p-1 rounded-xl border-2 border-neutral-700">
            {Object.entries(repairData).map(([key, brand]) => (
              <TabsTrigger 
                key={key}
                value={key}
                className="data-[state=active]:bg-gradient-to-r data-[state=active]:from-blue-600 data-[state=active]:to-purple-600 data-[state=active]:text-white text-neutral-400 font-bold text-sm md:text-base rounded-lg transition-all duration-300"
              >
                <span className="mr-2 text-lg">{brand.icon}</span>
                {brand.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {Object.entries(repairData).map(([key, brand]) => (
            <TabsContent key={key} value={key} className="mt-0">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {brand.models.map(renderModelCard)}
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Bottom CTA */}
        <div className="mt-16 text-center space-y-6">
          <div className="bg-gradient-to-r from-neutral-800/50 to-neutral-900/50 rounded-2xl p-8 border-2 border-neutral-700 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold text-white mb-4">
              Δεν βρήκατε το μοντέλο σας;
            </h3>
            <p className="text-neutral-300 mb-6">
              Επισκευάζουμε όλα τα smartphones! Επικοινωνήστε μαζί μας για προσφορά.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                onClick={handleCall}
                size="lg"
                className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white font-bold text-lg px-8"
              >
                <Phone className="w-5 h-5 mr-2" />
                Καλέστε τώρα: {CONTACT_PHONE}
              </Button>
              <Button 
                onClick={handleWhatsApp}
                size="lg"
                className="bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 text-white font-bold text-lg px-8"
              >
                <MessageCircle className="w-5 h-5 mr-2" />
                WhatsApp
              </Button>
            </div>
          </div>
        </div>
      </div>

      {renderRepairModal()}
    </section>
  );
};

export default PricingSection;
