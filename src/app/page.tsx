import Link from "next/link";
import { Brain, Database, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 flex flex-col items-center justify-center p-6">
      <div className="max-w-4xl w-full">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-4">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-gray-900 to-gray-500 dark:from-white dark:to-gray-400">
              Analyst-X
            </span>
          </h1>
          <p className="text-lg text-gray-500 max-w-2xl mx-auto">
            Interactive, diverse learning paths for the modern technical analyst.
            Choose your specialization.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* GenAI Card */}
          <Link href="/genai" className="group relative block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all hover:border-indigo-500/50">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Brain size={120} />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-6 group-hover:scale-110 transition-transform">
                <Brain size={24} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Inside GenAI</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6 h-12">
                Master the full generative AI stack, from Neural Networks to Agent Orchestration.
              </p>
              <div className="flex items-center text-indigo-600 dark:text-indigo-400 font-semibold group-hover:gap-2 transition-all">
                Start Course <ArrowRight size={16} className="ml-1" />
              </div>
            </div>
          </Link>

          {/* Data Science Card */}
          <Link href="/ds" className="group relative block bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-2xl p-8 hover:shadow-xl transition-all hover:border-emerald-500/50">
            <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity">
              <Database size={120} />
            </div>
            <div className="relative z-10">
              <div className="w-12 h-12 bg-emerald-100 dark:bg-emerald-900/30 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 mb-6 group-hover:scale-110 transition-transform">
                <Database size={24} />
              </div>
              <h2 className="text-2xl font-bold mb-2">Inside Data Science</h2>
              <p className="text-gray-500 dark:text-gray-400 mb-6 h-12">
                Build the foundation. From Python and Pandas to Statistical Modeling and Storytelling.
              </p>
              <div className="flex items-center text-emerald-600 dark:text-emerald-400 font-semibold group-hover:gap-2 transition-all">
                Start Course <ArrowRight size={16} className="ml-1" />
              </div>
            </div>
          </Link>
        </div>

        <footer className="mt-16 text-center text-sm text-gray-400">
          © 2025 Analyst-X Platform
        </footer>
      </div>
    </div>
  );
}
