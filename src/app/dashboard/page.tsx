"use client";

import { motion } from "framer-motion";
import { Users, TrendingUp, Sprout, ShieldCheck, Search, Filter, Download, ArrowLeft } from "lucide-react";
import Link from "next/link";

// Mock Data
const METRICS = [
  { label: "Total Farmers", value: "1,245", icon: <Users />, color: "text-info" },
  { label: "Avg Inclusion Score", value: "68", icon: <TrendingUp />, color: "text-accent" },
  { label: "Verified Climate Actions", value: "4,592", icon: <Sprout />, color: "text-primary" },
  { label: "Eligible for Microloan", value: "850", icon: <ShieldCheck />, color: "text-secondary" },
];

const FARMERS = [
  { id: "F-101", name: "Ibrahim Musa", location: "Kano Region", score: 85, category: "Prime climate farmer", loanEligible: true },
  { id: "F-102", name: "Aisha Bello", location: "Kaduna Region", score: 65, category: "Loan ready", loanEligible: true },
  { id: "F-103", name: "David Osei", location: "Kumasi Region", score: 45, category: "Developing", loanEligible: false },
  { id: "F-104", name: "Martha Njoroge", location: "Rift Valley", score: 92, category: "Prime climate farmer", loanEligible: true },
  { id: "F-105", name: "Samuel Tilahun", location: "Amhara", score: 28, category: "New farmer", loanEligible: false },
];

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 flex font-sans">
      
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-gray-200 hidden md:flex flex-col">
        <div className="p-6 border-b border-gray-100">
          <h1 className="text-2xl font-black text-primary flex items-center gap-2">
            <Sprout /> AgriVoice Hub
          </h1>
          <p className="text-sm text-gray-500 font-medium">Lender & NGO Portal</p>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <Link href="/" className="flex items-center gap-3 p-3 rounded-xl font-bold text-gray-500 hover:bg-gray-50 mb-4 transition-all">
            <ArrowLeft className="w-5 h-5" /> Back to Hub
          </Link>
          <NavItem active label="Overview" icon={<TrendingUp className="w-5 h-5" />} />
          <NavItem label="Farmer Directory" icon={<Users className="w-5 h-5" />} />
          <NavItem label="Climate Analytics" icon={<Sprout className="w-5 h-5" />} />
          <NavItem label="Loan Risk Models" icon={<ShieldCheck className="w-5 h-5" />} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-800">Regional Overview</h2>
            <p className="text-gray-500">Real-time inclusion and sustainability metrics.</p>
          </div>
          <button className="bg-primary text-white p-3 rounded-lg flex items-center gap-2 font-bold shadow-sm hover:bg-green-700 transition">
            <Download className="w-5 h-5" /> Export Data
          </button>
        </header>

        {/* Metrics Cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {METRICS.map((m, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-white p-6 justify-between rounded-2xl shadow-sm border border-gray-100 flex items-center"
            >
              <div>
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">{m.label}</p>
                <p className="text-3xl font-black text-gray-800 mt-1">{m.value}</p>
              </div>
              <div className={`p-4 rounded-xl bg-gray-50 ${m.color}`}>
                {m.icon}
              </div>
            </motion.div>
          ))}
        </section>

        {/* Farmer Table */}
        <section className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50/50">
            <h3 className="text-xl font-bold text-gray-800">Recent Farmer Profiles</h3>
            <div className="flex gap-3">
              <div className="relative">
                <Search className="w-5 h-5 absolute left-3 top-2.5 text-gray-400" />
                <input type="text" placeholder="Search farmers..." className="pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 text-sm w-64" />
              </div>
              <button className="flex items-center gap-2 text-gray-600 bg-white border border-gray-200 px-4 py-2 rounded-lg font-medium hover:bg-gray-50">
                <Filter className="w-4 h-4" /> Filter
              </button>
            </div>
          </div>
          
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-xs uppercase tracking-widest text-gray-400 border-b border-gray-100">
                <th className="p-4 pl-6 font-bold">Farmer ID</th>
                <th className="p-4 font-bold">Name & Location</th>
                <th className="p-4 font-bold">Inclusion Score</th>
                <th className="p-4 font-bold">Category</th>
                <th className="p-4 font-bold">Loan Status</th>
              </tr>
            </thead>
            <tbody>
              {FARMERS.map((f, i) => (
                <tr key={f.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">
                  <td className="p-4 pl-6 font-mono text-sm text-gray-500">{f.id}</td>
                  <td className="p-4">
                    <p className="font-bold text-gray-800">{f.name}</p>
                    <p className="text-sm text-gray-500">{f.location}</p>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`inline-flex items-center justify-center w-10 h-10 rounded-full font-black text-sm ${
                      f.score >= 80 ? "bg-primary/10 text-primary" : 
                      f.score >= 60 ? "bg-accent/20 text-yellow-700" : "bg-gray-100 text-gray-600"
                    }`}>
                      {f.score}
                    </span>
                  </td>
                  <td className="p-4 font-medium text-gray-700">{f.category}</td>
                  <td className="p-4">
                    {f.loanEligible ? (
                      <span className="bg-green-100 text-green-800 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">Eligible</span>
                    ) : (
                      <span className="bg-gray-100 text-gray-500 text-xs px-3 py-1 rounded-full font-bold uppercase tracking-wider">Reviewing</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </main>
    </div>
  );
}

function NavItem({ label, icon, active = false }: { label: string, icon: React.ReactNode, active?: boolean }) {
  return (
    <Link href="#" className={`flex items-center gap-3 p-3 rounded-xl font-bold transition-all ${
      active ? "bg-primary/10 text-primary" : "text-gray-500 hover:bg-gray-50 hover:text-gray-800"
    }`}>
      {icon}
      {label}
    </Link>
  );
}
