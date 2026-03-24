"use client";

import { useState, useEffect, useCallback } from "react";
import { useLanguage } from "@/components/LanguageProvider";

interface UseSpeechReturn {
  isListening: boolean;
  transcript: string;
  startListening: () => void;
  stopListening: () => void;
  speak: (text: string) => void;
  isSpeaking: boolean;
  error: string | null;
}

export function useSpeech(): UseSpeechReturn {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const { language } = useLanguage();

  const [recognition, setRecognition] = useState<any>(null);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

      if (SpeechRecognition) {
        const sr = new SpeechRecognition();
        sr.continuous = false;
        sr.interimResults = false;
        
        // Listen using the user's preferred language context
        sr.lang = language; 

        sr.onstart = () => setIsListening(true);
        sr.onresult = (event: any) => {
          const text = event.results[event.resultIndex][0].transcript;
          setTranscript(text);
          setIsListening(false);
        };
        sr.onerror = (event: any) => {
          console.error("Speech error", event.error);
          setIsListening(false);
          setError(event.error);
        };
        sr.onend = () => setIsListening(false);
        setRecognition(sr);
      } else {
        setError("Speech recognition is not supported in this browser.");
      }
    }
  }, [language]);

  const startListening = useCallback(() => {
    setError(null);
    setTranscript("");
    if (recognition) {
      try {
        recognition.start();
      } catch (err) {
        console.error("Failed to start", err);
        setIsListening(false);
      }
    }
  }, [recognition]);

  const stopListening = useCallback(() => {
    if (recognition) recognition.stop();
  }, [recognition]);

  const speak = useCallback((text: string) => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      
      const voices = window.speechSynthesis.getVoices();
      
      // Algorithm to find the most natural, human-sounding voice available
      // 1. Check for Online/Premium Cloud voices like Google or Microsoft Natural
      // 2. Fallback to any local voice mapping the exact language (e.g., Nigerian English or Hausa)
      let bestVoice = voices.find(v => 
        v.lang === language && (v.name.includes("Natural") || v.name.includes("Premium") || v.name.includes("Google") || v.name.includes("Online"))
      );
      
      // If no premium voice for the specific dialect is found, try to find any premium English voice
      if (!bestVoice) {
         bestVoice = voices.find(v => 
           v.lang.startsWith("en") && (v.name.includes("Natural") || v.name.includes("Google"))
         );
      }
      
      // Ultimate fallback to anything matching the language
      if (!bestVoice) bestVoice = voices.find(v => v.lang.startsWith(language.split("-")[0]));
      
      if (bestVoice) {
        utterance.voice = bestVoice;
      }
      
      // Conventional standard speed is 1.0, slightly faster is 1.05
      utterance.rate = 1.05; 
      utterance.pitch = 1.0;

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);
      
      window.speechSynthesis.speak(utterance);
    } else {
      setError("Speech synthesis is not supported in this browser.");
    }
  }, [language]);

  return { isListening, transcript, startListening, stopListening, speak, isSpeaking, error };
}
