"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Music, Image as ImageIcon, Type, Database } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

// Simulating Embedding Vector Space (2D projection)
const CONCEPTS = [
    { id: "dog-text", type: "text", label: "Text: 'Dog'", x: 70, y: 70, icon: <Type size={16} /> },
    { id: "dog-img", type: "image", label: "Image: Dog.jpg", x: 72, y: 75, icon: <ImageIcon size={16} /> },
    { id: "dog-audio", type: "audio", label: "Audio: Bark.mp3", x: 68, y: 72, icon: <Music size={16} /> },



    { id: "car-text", type: "text", label: "Text: 'Car'", x: 20, y: 30, icon: <Type size={16} /> },
    { id: "car-img", type: "image", label: "Image: Ferrari.png", x: 22, y: 28, icon: <ImageIcon size={16} /> },
];

export default function Act6_Multimodality({ onComplete }: { onComplete: () => void }) {
    const [activePoints, setActivePoints] = useState<string[]>([]);
    const [showDeepDive, setShowDeepDive] = useState(false);

    const showRelated = (baseId: string) => {
        // Find related group (e.g. "dog")
        const base = CONCEPTS.find(c => c.id === baseId);
        if (!base) return;

        const group = baseId.split('-')[0]; // "dog" or "car"
        const related = CONCEPTS.filter(c => c.id.startsWith(group));

        const newIds = related.map(c => c.id).filter(id => !activePoints.includes(id));
        if (newIds.length > 0) setActivePoints(prev => [...prev, ...newIds]);
    };

    const allActive = CONCEPTS.every(c => activePoints.includes(c.id));

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-2">
                <h2 className="text-3xl font-bold">Act 6: One Space to Rule Them All</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    The model doesn&apos;t &quot;see&quot; or &quot;hear&quot;. It converts everything into numbers.<br />
                    <strong>Click inputs to map them into the &quot;Embedding Space&quot;.</strong>
                </p>
            </div>

            <div className="flex flex-col md:flex-row gap-8 w-full items-center justify-center">

                {/* Embedding Space Viz */}
                <div className="w-full md:w-2/3 aspect-square max-h-[400px] bg-gray-50 dark:bg-black/20 rounded-xl border border-gray-200 dark:border-gray-700 relative overflow-hidden shadow-inner">

                    {/* Grid */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none text-gray-400"
                        style={{
                            backgroundImage: "linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)",
                            backgroundSize: "40px 40px"
                        }}
                    />

                    {/* Axis Labels */}
                    <div className="absolute bottom-2 left-4 text-[10px] text-gray-400 font-mono">Semantic Dimension X</div>
                    <div className="absolute left-2 bottom-12 -rotate-90 origin-left text-[10px] text-gray-400 font-mono">Semantic Dimension Y</div>

                    <AnimatePresence>
                        {activePoints.map(id => {
                            const point = CONCEPTS.find(p => p.id === id);
                            if (!point) return null;

                            return (
                                <motion.div
                                    key={id}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1, left: `${point.x}%`, top: `${point.y}%` }}
                                    className="absolute transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2 group cursor-default"
                                >
                                    <div className={clsx(
                                        "w-4 h-4 rounded-full border-2 shadow-lg",
                                        point.type === 'image' ? "bg-pink-500 border-pink-200" :
                                            point.type === 'audio' ? "bg-orange-500 border-orange-200" :
                                                "bg-blue-500 border-blue-200"
                                    )} />

                                    <div className="absolute top-6 bg-white dark:bg-gray-800 px-2 py-1 rounded text-[10px] whitespace-nowrap border shadow-sm opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                        {point.label}
                                    </div>
                                </motion.div>
                            )
                        })}
                    </AnimatePresence>

                    {/* Connection Lines for Groups */}
                    {['dog', 'car'].map(group => {
                        const points = CONCEPTS.filter(c => c.id.startsWith(group) && activePoints.includes(c.id));
                        if (points.length < 2) return null;

                        // Just draw a simple centroid circle to show clustering
                        const avgX = points.reduce((s, p) => s + p.x, 0) / points.length;
                        const avgY = points.reduce((s, p) => s + p.y, 0) / points.length;

                        return (
                            <motion.div
                                key={`cluster-${group}`}
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 0.2 }}
                                className="absolute rounded-full bg-indigo-500 blur-xl pointer-events-none"
                                style={{
                                    left: `${avgX}%`,
                                    top: `${avgY}%`,
                                    width: '20%',
                                    height: '20%',
                                    transform: 'translate(-50%, -50%)'
                                }}
                            />
                        )
                    })}

                </div>

                {/* Controls */}
                <div className="w-full md:w-1/3 flex flex-col gap-4">

                    <div className="space-y-3">
                        <button
                            onClick={() => showRelated('dog-text')}
                            className="w-full p-4 bg-white dark:bg-gray-800 border hover:border-indigo-400 rounded-lg shadow-sm flex items-center gap-3 transition-colors text-left"
                        >
                            <div className="bg-blue-100 p-2 rounded text-blue-600"><Type size={20} /></div>
                            <div>
                                <div className="font-bold text-sm">Upload &quot;Dog&quot;</div>
                                <div className="text-xs text-gray-500">Text Embedding</div>
                            </div>
                        </button>

                        <button
                            onClick={() => showRelated('dog-img')}
                            className="w-full p-4 bg-white dark:bg-gray-800 border hover:border-pink-400 rounded-lg shadow-sm flex items-center gap-3 transition-colors text-left"
                        >
                            <div className="bg-pink-100 p-2 rounded text-pink-600"><ImageIcon size={20} /></div>
                            <div>
                                <div className="font-bold text-sm">Upload Dog.jpg</div>
                                <div className="text-xs text-gray-500">Image Embedding</div>
                            </div>
                        </button>

                        <button
                            onClick={() => showRelated('car-text')}
                            className="w-full p-4 bg-white dark:bg-gray-800 border hover:border-indigo-400 rounded-lg shadow-sm flex items-center gap-3 transition-colors text-left"
                        >
                            <div className="bg-blue-100 p-2 rounded text-blue-600"><Type size={20} /></div>
                            <div>
                                <div className="font-bold text-sm">Upload &quot;Ferrari&quot;</div>
                                <div className="text-xs text-gray-500">Text Embedding</div>
                            </div>
                        </button>
                    </div>

                    <div className="p-4 bg-indigo-50 dark:bg-indigo-900/10 rounded-lg text-sm text-indigo-800 dark:text-indigo-300 italic text-center">
                        &quot;Notice how &apos;Dog&apos; text and &apos;Dog&apos; image land nearby? They share the same meaning.&quot;
                    </div>

                    {allActive && !showDeepDive && (
                        <motion.button
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            onClick={() => setShowDeepDive(true)}
                            className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-bold rounded-lg flex items-center justify-center gap-2 shadow-lg"
                        >
                            Deep Dive into Embeddings <Database size={16} />
                        </motion.button>
                    )}

                </div>

            </div>

            {/* Deep Dive Panel */}
            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={onComplete}
                title="Act 6: Embeddings & Vector Space"
                codeSnippet={{
                    language: "python",
                    label: "Vector Search",
                    code: `from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

model = SentenceTransformer('all-MiniLM-L6-v2')

# 1. Convert Text to Vectors (Embeddings)
sentences = ["I need a warm coat", "The sun is hot", "Purchase winter jacket"]
embeddings = model.encode(sentences)

# 2. Search Logic (Math, not Keywords)
# Compare "I need a warm coat" (Index 0) with "Purchase winter jacket" (Index 2)
similarity = cosine_similarity([embeddings[0]], [embeddings[2]])

print(similarity)
# Output: 0.85 (High Similarity)
# Even though they share ZERO words, the vectors are close.`
                }}
                realWorld={{
                    label: "Semantic Search",
                    description: "Keywords are dead. Embeddings let computers understand intent. If you search 'I'm cold', it finds 'Sweaters' even if the words don't match. This powers modern search (Google), recommendations (Netflix), and RAG.",
                    examples: ["Semantic Search", "Recommendation Engines", "Concept Clustering"]
                }}
                analogy={{
                    label: "The Library of Meaning",
                    description: "Imagine a library organized not by author, but by 'Vibe'. Happy books are on the roof. Sad books in the basement. Cooking books near the kitchen. Embeddings are the GPS coordinates of a concept in this 10,000-dimensional library."
                }}
                technical={{
                    label: "Word2Vec (2013)",
                    description: "The moment we learned to turn words into math. We found that 'King' - 'Man' + 'Woman' = 'Queen' in vector space. This proved that simple distance math could capture semantic relationships."
                }}
                research={{
                    label: "RAG (Retrieval Augmented Generation)",
                    description: "LLMs hallucinate. To fix this, we don't just ask the model. We convert your question to numbers (Embedding), search a database for matching documents (Retrieval), and paste those facts into the prompt (Generation). This is the standard enterprise architecture."
                }}
                landscape={{
                    label: "The Database Revolution",
                    description: "Traditional SQL databases couldn't do 'Distance Math' efficiently. This birthed the 'Vector Database' unicorn market (Pinecone, Weaviate, Milvus). Now, PostgreSQL (pgvector) and MongoDB are adding vector support to catch up."
                }}
                techStack={{
                    label: "Tech Specs",
                    description: "Cosine Similarity is the distance metric. HNSW (Hierarchical Navigable Small World) is the algorithm that makes searching billions of vectors instant."
                }}
            />
        </div>
    );
}


