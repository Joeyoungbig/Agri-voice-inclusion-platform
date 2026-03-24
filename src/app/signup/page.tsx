"use client";

import { useState } from "react";
import Link from "next/link";
import { Sprout, ArrowRight, Phone, Lock, User, UserCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SignupPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [role, setRole] = useState<"farmer" | "ngo">("farmer");

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Mock register delay
    setTimeout(() => {
      router.push("/");
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-transparent flex items-center justify-center p-6 w-full relative">
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-accent/10 rounded-full blur-[100px]" />
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl p-8 shadow-xl border border-gray-100 my-8">
        <div className="flex flex-col items-center mb-6">
          <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mb-4">
            <Sprout className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create Account</h1>
          <p className="text-gray-500 font-medium mt-2 text-center">Join AgriVoice to unlock your financial identity.</p>
        </div>

        {/* Role Selection */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button 
            type="button"
            onClick={() => setRole("farmer")}
            className={`py-3 px-4 rounded-xl font-bold border-2 transition-all flex justify-center items-center gap-2 ${role === "farmer" ? "border-primary bg-primary/10 text-primary" : "border-gray-100 bg-white text-gray-500 hover:border-gray-200"}`}
          >
            <UserCircle className="w-5 h-5" /> Farmer
          </button>
          <button 
             type="button"
            onClick={() => setRole("ngo")}
            className={`py-3 px-4 rounded-xl font-bold border-2 transition-all flex justify-center items-center gap-2 ${role === "ngo" ? "border-primary bg-primary/10 text-primary" : "border-gray-100 bg-white text-gray-500 hover:border-gray-200"}`}
          >
            <User className="w-5 h-5" /> NGO/Lender
          </button>
        </div>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 pl-1">
              {role === "farmer" ? "Full Name" : "Organization Name"}
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <User className="w-5 h-5" />
              </div>
              <input 
                type="text" 
                required
                placeholder={role === "farmer" ? "Enter your name" : "Enter organization name"}
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-medium text-gray-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 pl-1">Phone Number</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <Phone className="w-5 h-5" />
              </div>
              <input 
                type="tel" 
                required
                placeholder="+234 (0) 800 000 0000"
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-medium text-gray-900"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-1.5 pl-1">Create PIN</label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                <Lock className="w-5 h-5" />
              </div>
              <input 
                type="password" 
                required
                placeholder="4-digit PIN"
                maxLength={4}
                className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-primary outline-none transition-all font-medium tracking-[0.5em]"
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={isLoading}
            className="w-full bg-primary text-white font-bold text-xl py-4 rounded-xl shadow-md flex items-center justify-center gap-2 hover:bg-green-600 hover:shadow-lg active:scale-95 transition-all disabled:opacity-70 mt-2"
          >
            {isLoading ? "Creating Account..." : "Create Account"}
            {!isLoading && <ArrowRight className="w-6 h-6" />}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-500 font-medium">
            Already have an account?{" "}
            <Link href="/login" className="text-primary font-bold hover:underline">
              Log in securely
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
