"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Camera, MapPin, CheckCircle2, Leaf, Image as ImageIcon, Send, ArrowLeft } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";
import Link from "next/link";

const PRACTICES = [
  { id: "tree_planting", name: "Planted Trees", icon: "🌳" },
  { id: "organic_fert", name: "Used Compost", icon: "🌱" },
  { id: "water_cons", name: "Saved Water", icon: "💧" },
  { id: "no_burn", name: "No Burning", icon: "🚫" },
];

export default function RecordActivityPage() {
  const { speak } = useSpeech();
  const [selectedPractice, setSelectedPractice] = useState<string | null>(null);
  const [hasPhoto, setHasPhoto] = useState(false);
  const [hasLocation, setHasLocation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    speak("What climate smart practice did you use today? Tap an icon to select.");
  }, []);

  const handleSelect = (id: string, name: string) => {
    setSelectedPractice(id);
    speak(`You selected: ${name}. Please take a photo as proof.`);
  };

  const handleTakePhoto = () => {
    // In a real app, this would open the native camera or a file picker
    setHasPhoto(true);
    speak("Photo added successfully. Tap the location button to add your farm's location.");
  };

  const handleGetLocation = () => {
    // Mock grabbing geolocation
    setHasLocation(true);
    speak("Location saved. You are ready to submit.");
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    speak("Sending your report. Please wait.");
    
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      speak("Report sent! You earned 5 sustainability points.");
    }, 2000);
  };

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 text-white text-center">
        <motion.div 
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="w-32 h-32 bg-white rounded-full flex items-center justify-center text-primary shadow-2xl mb-8"
        >
          <Leaf className="w-16 h-16" />
        </motion.div>
        <h1 className="text-4xl font-black mb-4">Great Job!</h1>
        <p className="text-xl font-medium mb-12">Action verified.<br/>+5 Sustainability Points.</p>
        <Link href="/score" className="bg-white text-primary border-2 text-2xl font-bold py-5 px-10 rounded-full shadow-lg active:scale-95 hover:bg-gray-50 transition-all duration-300 flex items-center gap-2">
          <ArrowLeft className="w-8 h-8" />
          Check Updated Score
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-transparent p-6 w-full max-w-4xl mx-auto flex flex-col pt-8">
      
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-foreground mb-2">Record Activity</h1>
        <p className="text-lg text-gray-500 font-medium">Earn points for smart farming</p>
      </header>

      {/* Practice Grid */}
      <section className="grid grid-cols-2 gap-4 mb-8">
        {PRACTICES.map((p) => {
          const isSelected = selectedPractice === p.id;
          return (
            <button
              key={p.id}
              onClick={() => handleSelect(p.id, p.name)}
              className={`p-6 rounded-3xl border-2 flex flex-col items-center text-center transition-all hover:-translate-y-1 active:scale-95 ${
                isSelected 
                  ? "border-primary bg-primary/10 shadow-md" 
                  : "border-gray-100 bg-white hover:border-primary/30 hover:shadow-lg"
              }`}
            >
              <span className="text-5xl mb-3">{p.icon}</span>
              <span className={`font-bold text-lg leading-tight ${isSelected ? "text-primary" : "text-gray-700"}`}>
                {p.name}
              </span>
            </button>
          );
        })}
      </section>

      {/* Proof Actions */}
      <section className="flex flex-col gap-4 mb-8">
        <button 
          onClick={handleTakePhoto}
          disabled={!selectedPractice}
          className={`relative overflow-hidden w-full p-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-colors ${
            !selectedPractice 
              ? "bg-gray-100 text-gray-400" 
              : hasPhoto 
                ? "bg-primary text-white" 
                : "bg-white border-2 border-primary text-primary shadow-sm"
          }`}
        >
          {hasPhoto ? <CheckCircle2 className="w-8 h-8" /> : <Camera className="w-8 h-8" />}
          {hasPhoto ? "Photo Attached" : "Take Photo"}
        </button>

        <button 
          onClick={handleGetLocation}
          disabled={!hasPhoto}
          className={`w-full p-5 rounded-2xl font-bold text-xl flex items-center justify-center gap-3 transition-colors ${
            !hasPhoto 
              ? "bg-gray-100 text-gray-400" 
              : hasLocation 
                ? "bg-info text-white" 
                : "bg-white border-2 border-info text-info shadow-sm"
          }`}
        >
          {hasLocation ? <CheckCircle2 className="w-8 h-8" /> : <MapPin className="w-8 h-8" />}
          {hasLocation ? "Location Saved" : "Tag Location"}
        </button>
      </section>

      {/* Submit */}
      <button 
        onClick={handleSubmit}
        disabled={!hasLocation || isSubmitting}
        className={`mt-auto w-full p-6 rounded-full font-black text-2xl flex items-center justify-center gap-3 shadow-xl transition-all ${
          !hasLocation ? "bg-gray-200 text-gray-400 opacity-50" : "bg-accent text-accent-foreground active:scale-95 hover:bg-yellow-400"
        }`}
      >
        {isSubmitting ? "Sending..." : "Submit Report"}
        {!isSubmitting && <Send className="w-8 h-8 ml-2" />}
      </button>

      {/* Back Button */}
      <div className="mt-6 pb-6 text-center">
        <Link href="/" className="text-gray-500 font-bold hover:text-primary transition-colors text-lg">
          Cancel
        </Link>
      </div>
    </main>
  );
}
