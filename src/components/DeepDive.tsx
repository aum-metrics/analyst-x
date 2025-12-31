import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, BookOpen, Globe, Lightbulb, X, Code2, Layers } from "lucide-react";
import clsx from "clsx";

interface DeepDiveProps {
    isOpen: boolean;
    onClose: () => void;
    onNext: () => void;
    title: string;
    codeSnippet?: {
        language: string;
        code: string;
        label: string;
    };
    realWorld: {
        label: string;
        description: string;
        examples: string[];
    };
    analogy: {
        label: string;
        description: string;
    };
    technical: {
        label: string;
        description: string;
    };
    research: {
        label: string;
        description: string;
    };
    landscape: {
        label: string;
        description: string;
    };
    techStack: {
        label: string;
        description: string;
    };
}

export default function DeepDive({ isOpen, onClose, onNext, title, codeSnippet, realWorld, analogy, technical, research, landscape, techStack }: DeepDiveProps) {
    const [viewMode, setViewMode] = useState<'concept' | 'code'>('concept');

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 pointer-events-none">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-black/40 backdrop-blur-sm pointer-events-auto"
                    />

                    {/* Content Panel */}
                    <motion.div
                        initial={{ y: "100%" }}
                        animate={{ y: 0 }}
                        exit={{ y: "100%" }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="relative z-50 bg-white dark:bg-gray-900 w-full max-w-5xl max-h-full flex flex-col rounded-2xl shadow-2xl pointer-events-auto border border-gray-100 dark:border-gray-800"
                    >
                        {/* Header - Static */}
                        <div className="flex-none relative bg-white dark:bg-gray-900 p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between z-10">
                            <div>
                                <div className="text-xs font-bold text-indigo-500 uppercase tracking-wider mb-1">Deep Dive</div>
                                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h3>
                            </div>

                            <div className="flex items-center gap-4">
                                {/* View Toggle */}
                                {codeSnippet && (
                                    <div className="flex p-1 bg-gray-100 dark:bg-gray-800 rounded-lg">
                                        <button
                                            onClick={() => setViewMode('concept')}
                                            className={clsx(
                                                "px-3 py-1.5 rounded-md text-sm font-bold flex items-center gap-2 transition-all",
                                                viewMode === 'concept'
                                                    ? "bg-white dark:bg-gray-700 text-indigo-600 shadow-sm"
                                                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
                                            )}
                                        >
                                            <Layers size={14} /> Concepts
                                        </button>
                                        <button
                                            onClick={() => setViewMode('code')}
                                            className={clsx(
                                                "px-3 py-1.5 rounded-md text-sm font-bold flex items-center gap-2 transition-all",
                                                viewMode === 'code'
                                                    ? "bg-white dark:bg-gray-700 text-indigo-600 shadow-sm"
                                                    : "text-gray-500 hover:text-gray-700 dark:text-gray-400"
                                            )}
                                        >
                                            <Code2 size={14} /> Code
                                        </button>
                                    </div>
                                )}

                                <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors">
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        {/* Content Body - Scrollable */}
                        <div className="flex-grow overflow-y-auto custom-scrollbar p-6 space-y-8">

                            {viewMode === 'concept' ? (
                                <>
                                    {/* Row 1: The Core Concepts (3 Columns) */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                        {/* Real World */}
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400">
                                                <Globe size={18} />
                                                <h4 className="font-bold text-xs uppercase">In The Real World</h4>
                                            </div>
                                            <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-xl border border-blue-100 dark:border-blue-800 h-full">
                                                <p className="font-semibold text-lg text-blue-900 dark:text-blue-100 mb-2">{realWorld.label}</p>
                                                <p className="text-sm text-blue-800 dark:text-blue-200 leading-relaxed mb-4">{realWorld.description}</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {realWorld.examples.map((ex, i) => (
                                                        <span key={i} className="px-2 py-1 bg-white/50 dark:bg-black/20 rounded text-xs font-medium text-blue-700 dark:text-blue-300">
                                                            {ex}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>

                                        {/* Analogy */}
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 text-purple-600 dark:text-purple-400">
                                                <Lightbulb size={18} />
                                                <h4 className="font-bold text-xs uppercase">The Analogy</h4>
                                            </div>
                                            <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-xl border border-purple-100 dark:border-purple-800 h-full">
                                                <p className="font-semibold text-lg text-purple-900 dark:text-purple-100 mb-2">{analogy.label}</p>
                                                <p className="text-sm text-purple-800 dark:text-purple-200 leading-relaxed">
                                                    {analogy.description}
                                                </p>
                                            </div>
                                        </div>

                                        {/* Technical */}
                                        <div className="space-y-3">
                                            <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                                                <BookOpen size={18} />
                                                <h4 className="font-bold text-xs uppercase">How It Works</h4>
                                            </div>
                                            <div className="bg-gray-50 dark:bg-gray-800/50 p-4 rounded-xl border border-gray-100 dark:border-gray-700 h-full">
                                                <p className="font-semibold text-lg text-gray-900 dark:text-gray-100 mb-2">{technical.label}</p>
                                                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                                    {technical.description}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Row 2: Future & Context (3 Columns) */}
                                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6 border-t border-gray-100 dark:border-gray-800">
                                        {/* Research Frontier */}
                                        <div>
                                            <div className="flex items-center gap-2 text-indigo-600 dark:text-indigo-400 mb-3">
                                                <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-indigo-100 dark:bg-indigo-900/30 uppercase tracking-wide">Research Frontier</div>
                                            </div>
                                            <h5 className="font-bold text-gray-900 dark:text-white mb-1">{research.label}</h5>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{research.description}</p>
                                        </div>

                                        {/* Model Landscape */}
                                        <div>
                                            <div className="flex items-center gap-2 text-teal-600 dark:text-teal-400 mb-3">
                                                <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-100 dark:bg-teal-900/30 uppercase tracking-wide">Model Landscape</div>
                                            </div>
                                            <h5 className="font-bold text-gray-900 dark:text-white mb-1">{landscape.label}</h5>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{landscape.description}</p>
                                        </div>

                                        {/* Tech Stack */}
                                        <div>
                                            <div className="flex items-center gap-2 text-orange-600 dark:text-orange-400 mb-3">
                                                <div className="px-2 py-0.5 rounded text-[10px] font-bold bg-orange-100 dark:bg-orange-900/30 uppercase tracking-wide">Tech Stack</div>
                                            </div>
                                            <h5 className="font-bold text-gray-900 dark:text-white mb-1">{techStack.label}</h5>
                                            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">{techStack.description}</p>
                                        </div>
                                    </div>
                                </>
                            ) : (
                                // CODE VIEW
                                <motion.div
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="w-full h-full"
                                >
                                    <div className="bg-gray-900 rounded-xl overflow-hidden border border-gray-700 shadow-2xl">
                                        {/* Code Header */}
                                        <div className="flex items-center justify-between px-4 py-2 bg-gray-800 border-b border-gray-700">
                                            <div className="flex items-center gap-2">
                                                <div className="flex gap-1.5">
                                                    <div className="w-3 h-3 rounded-full bg-red-500" />
                                                    <div className="w-3 h-3 rounded-full bg-yellow-500" />
                                                    <div className="w-3 h-3 rounded-full bg-green-500" />
                                                </div>
                                                <span className="ml-3 text-xs font-mono text-gray-400">{codeSnippet?.label}</span>
                                            </div>
                                            <div className="text-xs font-bold text-gray-500 uppercase">{codeSnippet?.language}</div>
                                        </div>
                                        {/* Code Body */}
                                        <div className="p-6 overflow-x-auto">
                                            <pre className="text-sm font-mono leading-relaxed text-gray-300">
                                                <code>{codeSnippet?.code}</code>
                                            </pre>
                                        </div>
                                    </div>
                                    <p className="mt-4 text-center text-sm text-gray-500">
                                        * Simplified implementation for educational purposes.
                                    </p>
                                </motion.div>
                            )}

                        </div>

                        {/* Footer Action - Static at bottom */}
                        <div className="flex-none p-6 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-100 dark:border-gray-800 flex justify-end z-10">
                            <button
                                onClick={onNext}
                                className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg hover:shadow-indigo-500/30"
                            >
                                Continue Journey <ArrowRight size={20} />
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
