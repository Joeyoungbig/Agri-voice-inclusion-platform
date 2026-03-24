"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { BookOpen, Play, Pause, Award, ArrowRight, FastForward } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";
import Link from "next/link";

const LESSON = {
  title: "Saving for the Harvest",
  topic: "Financial Management",
  points: 10,
  content: "Welcome to module 1. In this lesson, we will learn why saving a small portion of your money every week can help you buy better seeds next season. Imagine you save 500 Naira every week. In 10 weeks, you will have enough to buy premium fertilizer...",
  quiz: {
    question: "How long would it take to save 5000 Naira if you save 500 a week?",
    options: ["5 weeks", "10 weeks", "15 weeks"],
    correctAudio: "10 weeks",
    correctIndex: 1
  }
};

export default function LearnPage() {
  const { speak } = useSpeech();
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0); 
  const [quizState, setQuizState] = useState<"hidden" | "active" | "passed">("hidden");
  const [wrongGuesses, setWrongGuesses] = useState<number[]>([]);
  
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Cleanup interval on unmount
  useEffect(() => {
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const triggerQuiz = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setProgress(100);
    setQuizState("active");
    setTimeout(() => speak(LESSON.quiz.question), 500);
  };

  const togglePlay = () => {
    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
      if (intervalRef.current) clearInterval(intervalRef.current);
    } else {
      setIsPlaying(true);
      speak(LESSON.content);
      
      let p = progress;
      intervalRef.current = setInterval(() => {
        p += 5;
        setProgress(p);
        if (p >= 100) {
          triggerQuiz();
        }
      }, 500);
    }
  };

  const answerQuiz = (index: number) => {
    if (index === LESSON.quiz.correctIndex) {
      setQuizState("passed");
      speak("Correct! You have earned a new badge.");
    } else {
      if (!wrongGuesses.includes(index)) {
        setWrongGuesses([...wrongGuesses, index]);
      }
      speak("Not quite right. Try again.");
    }
  };

  return (
    <main className="min-h-screen bg-transparent p-6 w-full max-w-3xl mx-auto relative overflow-hidden flex flex-col">
      <header className="flex justify-between items-center mb-8 pt-4 z-10">
        <div className="flex flex-col">
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">{LESSON.topic}</span>
          <h1 className="text-3xl font-bold text-foreground tracking-tight leading-tight">{LESSON.title}</h1>
        </div>
        <div className="w-14 h-14 bg-accent text-accent-foreground rounded-full flex items-center justify-center font-black text-xl shadow-md border-4 border-white shrink-0">
          +{LESSON.points}
        </div>
      </header>

      {/* Audio Player Card */}
      <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-gray-100 flex flex-col items-center z-10 w-full mb-8 relative">
        <div className="absolute -top-6 bg-info p-4 rounded-full text-white shadow-lg">
          <BookOpen className="w-8 h-8" />
        </div>
        
        <div className="mt-6 mb-8 relative flex gap-4 items-center">
          <div className="relative">
            {isPlaying && (
              <motion.div
                className="absolute inset-0 bg-primary/20 rounded-full"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 1.8, opacity: 0 }}
                transition={{ repeat: Infinity, duration: 2 }}
              />
            )}
            <button 
              onClick={togglePlay}
              className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center shadow-lg active:scale-95 transition-transform relative z-10"
            >
              {isPlaying ? <Pause className="fill-current w-10 h-10" /> : <Play className="fill-current w-10 h-10 ml-2" />}
            </button>
          </div>
          
          {/* Skip Button so user isn't stuck waiting for the long audio */}
          {progress < 100 && (
            <button 
              onClick={triggerQuiz}
              className="w-14 h-14 bg-gray-100 text-gray-600 rounded-full flex items-center justify-center active:scale-95 transition-transform hover:bg-gray-200"
              title="Skip to Quiz"
            >
              <FastForward className="w-6 h-6" />
            </button>
          )}
        </div>

        <div className="w-full">
          <div className="flex justify-between text-sm font-medium text-gray-500 mb-2">
            <span>{progress >= 100 ? "Completed" : isPlaying ? "Playing..." : "Tap to Listen"}</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-primary"
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: "linear" }}
            />
          </div>
        </div>
      </div>

      {/* Quiz Section */}
      {quizState !== "hidden" && (
        <motion.div 
          className="flex-1 flex flex-col w-full z-10"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 flex-1 flex flex-col">
            {quizState === "active" ? (
              <>
                <h3 className="text-xl font-bold mb-6 text-center leading-snug">
                  {LESSON.quiz.question}
                </h3>
                <div className="space-y-3 mt-auto mb-4">
                  {LESSON.quiz.options.map((option, idx) => {
                    const isWrong = wrongGuesses.includes(idx);
                    return (
                      <button 
                        key={idx}
                        onClick={() => answerQuiz(idx)}
                        className={`w-full text-left font-bold text-lg p-5 rounded-2xl border transition-all active:scale-95 ${
                          isWrong 
                            ? "bg-red-50/50 border-red-200 text-red-400 cursor-not-allowed" 
                            : "bg-gray-50 border-gray-100 hover:bg-info/10 hover:text-info hover:border-info/30 text-gray-700"
                        }`}
                        disabled={isWrong}
                      >
                        {option}
                      </button>
                    )
                  })}
                </div>
              </>
            ) : (
              <div className="flex flex-col items-center justify-center flex-1 text-center py-4">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="w-24 h-24 bg-accent rounded-full flex items-center justify-center text-accent-foreground shadow-lg mb-6"
                >
                  <Award className="w-12 h-12" />
                </motion.div>
                <h2 className="text-3xl font-bold mb-3">Excellent!</h2>
                <p className="text-lg text-gray-600 font-medium px-4 mb-2">You earned the <strong className="text-primary">Saver Badge</strong> and 10 points!</p>
                
                <Link href="/score" className="mt-6 bg-primary text-white text-xl font-bold py-4 px-8 rounded-full shadow-md w-full flex items-center justify-center gap-2 active:scale-95 transition-transform hover:shadow-lg hover:bg-green-600">
                  Continue to Score <ArrowRight className="w-6 h-6" />
                </Link>
              </div>
            )}
          </div>
        </motion.div>
      )}
    </main>
  );
}
