"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Award, TrendingUp, AlertCircle } from "lucide-react";
import { useSpeech } from "@/hooks/useSpeech";
import Link from "next/link";

interface ScoreData {
  score: number;
  breakdown: {
    education: number;
    sustainability: number;
    activity: number;
    financial: number;
    community: number;
  };
  category: string;
  recommendation: string;
}

export default function ScorePage() {
  const { speak } = useSpeech();
  const [data, setData] = useState<ScoreData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/score?farmerId=demo-user")
      .then((res) => res.json())
      .then((resData) => {
        setData(resData);
        setLoading(false);
        speak(`Your inclusion score is ${resData.score}. You are currently ${resData.category}. ${resData.recommendation}`);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [speak]);

  if (loading) {
    return <main className="min-h-screen bg-background flex justify-center items-center"><div className="animate-pulse w-16 h-16 bg-primary rounded-full" /></main>;
  }

  if (!data) return null;

  return (
    <main className="min-h-screen bg-transparent p-6 w-full max-w-4xl mx-auto flex flex-col items-center pt-8">
      <header className="mb-10 w-full text-center relative z-10">
        <h1 className="text-3xl font-extrabold text-foreground mb-2">My Score</h1>
        <p className="text-lg text-gray-500 font-medium">Financial Inclusion Profile</p>
      </header>

      {/* Circular Gauge */}
      <section className="relative w-64 h-64 mb-10 flex items-center justify-center">
        <svg className="absolute inset-0 w-full h-full transform -rotate-90">
          <circle 
            cx="128" cy="128" r="110" 
            stroke="currentColor" strokeWidth="16" fill="transparent" 
            className="text-gray-100" 
          />
          <motion.circle 
            cx="128" cy="128" r="110" 
            stroke="currentColor" strokeWidth="16" fill="transparent" 
            strokeDasharray={2 * Math.PI * 110}
            initial={{ strokeDashoffset: 2 * Math.PI * 110 }}
            animate={{ strokeDashoffset: 2 * Math.PI * 110 * (1 - data.score / 100) }}
            transition={{ duration: 2, ease: "easeOut" }}
            className={`${data.score > 60 ? 'text-primary' : 'text-accent'}`} 
            strokeLinecap="round"
          />
        </svg>
        <div className="flex flex-col items-center justify-center text-center">
          <span className="text-6xl font-black text-foreground drop-shadow-sm">{data.score}</span>
          <span className="text-sm font-bold text-gray-400 mt-1 uppercase tracking-widest">Out of 100</span>
        </div>
      </section>

      {/* Category Card */}
      <div className="bg-white w-full rounded-3xl p-6 shadow-sm border border-gray-100 mb-6 flex flex-col items-center text-center relative overflow-hidden">
        <div className="absolute -right-4 -top-4 opacity-10">
          <Award className="w-32 h-32" />
        </div>
        <span className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-1">Status</span>
        <h2 className={`text-2xl font-black ${data.score > 60 ? 'text-primary' : 'text-accent-foreground'}`}>
          {data.category}
        </h2>
        
        <div className="mt-4 bg-info/10 text-info p-4 rounded-2xl flex items-start text-left">
          <AlertCircle className="w-6 h-6 mr-3 shrink-0 mt-0.5" />
          <p className="font-medium text-sm leading-snug">{data.recommendation}</p>
        </div>
      </div>

      {/* Breakdown */}
      <div className="w-full bg-white rounded-3xl p-6 shadow-sm border border-gray-100 mb-8">
        <h3 className="font-bold text-gray-800 mb-4 text-lg">Score Breakdown</h3>
        <div className="space-y-4">
          <BreakdownRow label="Education" value={data.breakdown.education} max={20} color="bg-info" />
          <BreakdownRow label="Sustainability" value={data.breakdown.sustainability} max={30} color="bg-primary" />
          <BreakdownRow label="Consistency" value={data.breakdown.activity} max={20} color="bg-accent" />
          <BreakdownRow label="Financials" value={data.breakdown.financial} max={20} color="bg-green-500" />
          <BreakdownRow label="Community" value={data.breakdown.community} max={10} color="bg-secondary" />
        </div>
      </div>

      <div className="mt-auto pb-6 w-full flex flex-col gap-4 text-center">
        <Link href="/learn" className="bg-primary text-white text-xl font-bold py-4 px-8 rounded-full shadow-md flex justify-center items-center gap-2 active:scale-95 transition-all duration-300 w-[80%] mx-auto hover:bg-green-600 hover:shadow-lg">
          Continue Learning <TrendingUp className="w-6 h-6" />
        </Link>
        <Link href="/" className="bg-white text-gray-800 border-2 border-gray-100 text-lg font-bold py-3 px-8 rounded-full shadow-sm hover:shadow-md hover:bg-gray-50 flex justify-center items-center gap-2 active:scale-95 transition-all duration-300 w-[60%] mx-auto text-sm">
          <ArrowLeft className="w-5 h-5" /> Back to Hub
        </Link>
      </div>
    </main>
  );
}

function BreakdownRow({ label, value, max, color }: { label: string, value: number, max: number, color: string }) {
  const percentage = (value / max) * 100;
  return (
    <div>
      <div className="flex justify-between text-sm font-bold text-gray-600 mb-1.5">
        <span>{label}</span>
        <span>{value} / {max}</span>
      </div>
      <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
        <motion.div 
          className={`h-full ${color}`}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, delay: 0.5 }}
        />
      </div>
    </div>
  );
}
