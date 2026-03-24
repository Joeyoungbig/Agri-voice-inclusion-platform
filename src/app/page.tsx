"use client";

import { useEffect, useState } from "react";
import { useSpeech } from "@/hooks/useSpeech";
import { VoiceCard } from "@/components/ui/VoiceCard";
import { BookOpen, Sprout, TrendingUp, HandHelping, Presentation } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function FarmerHome() {
  const { isListening, startListening, stopListening, speak, transcript } = useSpeech();
  const [greeted, setGreeted] = useState(false);
  const router = useRouter();

  // Auto-greet on first load
  useEffect(() => {
    if (!greeted) {
      const handleFirstInteraction = () => {
        speak("Welcome to AgriVoice. What would you like to do today?");
        setGreeted(true);
        window.removeEventListener("click", handleFirstInteraction);
      };
      window.addEventListener("click", handleFirstInteraction);
      return () => window.removeEventListener("click", handleFirstInteraction);
    }
  }, [greeted, speak]);

  const handleVoiceToggle = () => {
    if (isListening) stopListening();
    else startListening();
  };

  // Route automatically based on voice commands
  useEffect(() => {
    if (transcript) {
      const text = transcript.toLowerCase();
      if (text.includes("learn") || text.includes("money") || text.includes("education")) {
        speak("Opening learning modules.");
        setTimeout(() => router.push("/learn"), 1500);
      } else if (text.includes("record") || text.includes("farm") || text.includes("activity")) {
        speak("Opening activity reporting tool.");
        setTimeout(() => router.push("/record"), 1500);
      } else if (text.includes("score") || text.includes("credit")) {
        speak("Loading your inclusion score.");
        setTimeout(() => router.push("/score"), 1500);
      } else if (text.includes("dashboard") || text.includes("lender") || text.includes("ngo")) {
        speak("Opening the NGO Dashboard.");
        setTimeout(() => router.push("/dashboard"), 1500);
      } else if (text.includes("question") || text.includes("ask") || text.includes("help") || text.includes("ai")) {
        speak("I am your AgriVoice Assistant. Did you know that planting cover crops can increase your sustainability score by 5 points?");
      } else {
        speak(`I heard you say: ${transcript}. Would you like me to find an expert regarding that?`);
      }
    }
  }, [transcript, speak, router]);

  return (
    <main className="min-h-screen flex flex-col items-center px-6 py-10 w-full max-w-5xl mx-auto relative overflow-hidden">
      
      {/* Premium Gradient Background Shapes */}
      <div className="absolute top-[-8rem] left-[-5rem] w-80 h-80 bg-gradient-to-br from-primary/20 to-green-300/10 rounded-full blur-3xl pointer-events-none -z-10" />
      <div className="absolute bottom-[-10rem] right-[-10rem] w-96 h-96 bg-gradient-to-tl from-accent/20 to-yellow-200/5 rounded-full blur-3xl pointer-events-none -z-10" />

      {/* Header */}
      <header className="mb-10 w-full pt-4 text-center">
        <h1 className="text-5xl font-extrabold text-gray-900 mb-3 tracking-tight">AgriVoice Hub</h1>
        <p className="text-xl text-gray-500 font-medium">Hello there, tap the mic to speak</p>
      </header>

      {/* Voice Assistant Core */}
      <section className="flex-1 flex flex-col items-center justify-center w-full relative z-10 mb-8 w-full">
        <VoiceCard 
          isListening={isListening} 
          onClick={handleVoiceToggle} 
          className="shadow-2xl hover:scale-105 transition-transform duration-300"
        />
        
        {/* Dynamic Transcript Toast */}
        <div className={`mt-10 transition-all duration-500 transform ${transcript ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-white/80 backdrop-blur-md p-6 rounded-3xl shadow-lg border border-gray-100 w-full text-center">
            <p className="text-2xl font-semibold text-gray-800 leading-snug">
              "{transcript || "..."}"
            </p>
          </div>
        </div>
      </section>

      {/* Clickable Action Grid */}
      <section className="grid grid-cols-2 gap-4 w-full mt-auto relative z-10">
        <ActionCard 
          href="/learn" 
          icon={<BookOpen className="w-8 h-8" />} 
          label="Learn" 
          gradient="bg-gradient-to-br from-info to-blue-500" 
        />
        <ActionCard 
          href="/record" 
          icon={<Sprout className="w-8 h-8" />} 
          label="Record" 
          gradient="bg-gradient-to-br from-primary to-green-600" 
        />
        <ActionCard 
          href="/score" 
          icon={<TrendingUp className="w-8 h-8" />} 
          label="My Score" 
          gradient="bg-gradient-to-br from-accent to-yellow-500" 
          textColor="text-yellow-950"
        />
        <ActionCard 
          href="/dashboard" 
          icon={<Presentation className="w-8 h-8" />} 
          label="Dashboard" 
          gradient="bg-gradient-to-br from-secondary to-brown-600" 
        />
      </section>
    </main>
  );
}

// Extracted ActionCard with native Next.js router Link and polished look
function ActionCard({ href, icon, label, gradient, textColor = "text-white" }: { href: string; icon: React.ReactNode; label: string; gradient: string; textColor?: string }) {
  return (
    <Link href={href}>
      <div 
        className={`flex flex-col items-center justify-center p-6 rounded-[2rem] shadow-md hover:shadow-xl active:scale-95 transition-all duration-300 cursor-pointer ${gradient} ${textColor} border border-white/20 hover:-translate-y-1`}
      >
        <div className="mb-3 opacity-90 drop-shadow-sm">
          {icon}
        </div>
        <span className="font-bold text-lg tracking-wide">{label}</span>
      </div>
    </Link>
  );
}
