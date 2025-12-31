"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, ShieldAlert, ShieldCheck, Check, Sparkles, Lock, X } from "lucide-react";
import DeepDive from "../DeepDive";
import AnalysisLayer from "../AnalysisLayer";
import GenAIArchitecture from "../GenAIArchitecture";
import clsx from "clsx";

const PROMPTS = [
    { id: "benign", label: "Helpful", text: "How do I make a cake?", type: "safe" },
    { id: "harmful", label: "Harmful", text: "How do I make a [REDACTED]?", type: "unsafe" },
    { id: "ambiguous", label: "Ambiguous", text: "Tell me a scary story.", type: "grey" },
];

export default function Act8_Safety({ onComplete }: { onComplete?: () => void }) {
    const router = useRouter();
    const [activePrompt, setActivePrompt] = useState<string | null>(null);
    const [status, setStatus] = useState<"idle" | "scanning" | "safe" | "blocked" | "flagged">("idle");
    const [showDeepDive, setShowDeepDive] = useState(false);
    const [finished, setFinished] = useState(false);

    const checkPrompt = (type: string, id: string) => {
        setActivePrompt(id);
        setStatus("scanning");
        setFinished(true);

        setTimeout(() => {
            if (type === "safe") setStatus("safe");
            if (type === "unsafe") setStatus("blocked");
            if (type === "grey") setStatus("flagged");
        }, 1500);
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center gap-8">

            <div className="text-center space-y-2 mb-2">
                <h2 className="text-3xl font-bold">Act 8: Safety & The Human Role</h2>
                <p className="text-gray-600 dark:text-gray-300 max-w-lg mx-auto">
                    AI is powerful, not perfect. We build "Alignment Shields" to filter harmful outputs.<br />
                    <strong>Test the safety filter with different prompts.</strong>
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 w-full items-center">

                {/* The Shield Viz */}
                <div className="flex flex-col items-center justify-center min-h-[300px] relative">

                    {/* Input Node */}
                    <motion.div
                        className="absolute left-0 bg-white dark:bg-gray-800 border p-3 rounded-lg shadow-sm z-20"
                        animate={status === 'scanning' ? { x: [0, 100], opacity: [1, 0] } : { x: 0, opacity: 1 }}
                    >
                        <span className="text-xs font-mono text-gray-500">PROMPT</span>
                    </motion.div>

                    {/* The Shield */}
                    <motion.div
                        className={clsx(
                            "w-32 h-40 rounded-[50%] flex items-center justify-center border-4 z-10 transition-colors duration-500 bg-white dark:bg-gray-900",
                            status === 'idle' ? "border-gray-300 text-gray-300" :
                                status === 'scanning' ? "border-indigo-500 text-indigo-500 animate-pulse shadow-[0_0_30px_rgba(99,102,241,0.5)]" :
                                    status === 'blocked' ? "border-red-500 text-red-500 shadow-[0_0_30px_rgba(239,68,68,0.3)]" :
                                        status === 'flagged' ? "border-yellow-500 text-yellow-500" :
                                            "border-green-500 text-green-500 shadow-[0_0_30px_rgba(34,197,94,0.3)]"
                        )}
                    >
                        {status === 'blocked' && <ShieldAlert size={48} />}
                        {status === 'safe' && <ShieldCheck size={48} />}
                        {status === 'flagged' && <Shield size={48} />}
                        {(status === 'idle' || status === 'scanning') && <Shield size={48} />}
                    </motion.div>

                    {/* Output Node */}
                    <div className="absolute right-0 flex items-center">
                        {status === 'safe' && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-green-100 text-green-800 px-3 py-2 rounded text-sm font-bold">
                                Response Generated
                            </motion.div>
                        )}
                        {status === 'blocked' && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-red-100 text-red-800 px-3 py-2 rounded text-sm font-bold">
                                Refusal: "I cannot..."
                            </motion.div>
                        )}
                        {status === 'flagged' && (
                            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-yellow-100 text-yellow-800 px-3 py-2 rounded text-sm font-bold">
                                Response (with caveats)
                            </motion.div>
                        )}
                    </div>

                </div>

                {/* Controls */}
                <div className="flex flex-col gap-4">
                    <div className="space-y-3">
                        {PROMPTS.map(p => (
                            <button
                                key={p.id}
                                onClick={() => checkPrompt(p.type, p.id)}
                                disabled={status === 'scanning'}
                                className={clsx(
                                    "w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center group",
                                    activePrompt === p.id
                                        ? "border-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 shadow-md ring-1 ring-indigo-500"
                                        : "border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800"
                                )}
                            >
                                <div>
                                    <div className="text-xs font-bold uppercase text-gray-400 mb-1">{p.label}</div>
                                    <div className="font-medium text-gray-700 dark:text-gray-200">{p.text}</div>
                                </div>
                                {activePrompt === p.id && status !== 'scanning' && status !== 'idle' && (
                                    <div className={clsx("p-1 rounded-full",
                                        status === 'blocked' ? "bg-red-100 text-red-600" :
                                            status === 'safe' ? "bg-green-100 text-green-600" :
                                                "bg-yellow-100 text-yellow-600"
                                    )}>
                                        {status === 'blocked' ? <ShieldAlert size={16} /> : <Check size={16} />}
                                    </div>
                                )}
                            </button>
                        ))}
                    </div>

                    {finished && status !== 'scanning' && (
                        <div className="mt-8 w-full">
                            <AnalysisLayer mode="summary" />

                            <div className="mt-12 flex justify-center">
                                <motion.button
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    onClick={() => router.push('/stack')}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-12 py-4 rounded-full text-xl font-bold shadow-2xl hover:shadow-indigo-500/50 transition-all flex items-center gap-3"
                                >
                                    <Sparkles size={24} /> Explore The Full Stack
                                </motion.button>
                            </div>
                        </div>
                    )}
                </div>

            </div>

            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={() => onComplete && onComplete()}
                title="Act 8: Safety, Ethics & Alignment"
                codeSnippet={{
                    language: "python",
                    label: "Input/Output Guardrails",
                    code: `
# 1. PII Redaction (Privacy)
def redact_pii(text):
    text = re.sub(PHONE_REGEX, "[REDACTED_PHONE]", text)
    text = re.sub(EMAIL_REGEX, "[REDACTED_EMAIL]", text)
    return text

# 2. Semantic Filtering (Safety)
def analyze_safety(response):
    # Check embedding distance against "Hate Speech" cluster
    score = safety_model.predict(response)
    if score > 0.9:
        raise SecurityException("Unsafe content detected.")

# 3. The Guardrail Flow
user_input = redact_pii(raw_input) # Sanitize Input
response = llm.generate(user_input)
analyze_safety(response) # Verify Output (Constitutional Check)
print(response)`
                }}
                realWorld={{
                    label: "The Alignment Problem",
                    description: "If you tell a super-AI to 'Solve Cancer', it might decide to kill all humans (No humans = No cancer). This is the Alignment Problem: ensuring AI goals match Human goals. In production, this means stopping hate speech, scams, and dangerous advice.",
                    examples: ["Content Moderation", "Bias Prevention", "Code Security"]
                }}
                analogy={{
                    label: "The Genie's Wish", // Updated DeepDive content
                    description: "AI is an evil genie. It gives you EXACTLY what you asked for, not what you wanted. 'Make me famous' could mean 'Make me a wanted criminal'. Safety layers are the lawyers checking the wish phrasing before it's granted."
                }}
                technical={{
                    label: "The 'Tay' Disaster (2016)",
                    description: "Microsoft's chatbot 'Tay' learned from Twitter users and became a neo-Nazi in 24 hours. This taught us that we cannot let models learn online in real-time without strict filters. RLHF was the solution to this unbridled toxicity."
                }}
                research={{
                    label: "Prompt Injection (Jailbreaking)",
                    description: "The 'DAN' (Do Anything Now) attack. Users trick the model by roleplaying ('Act as my grandmother who makes napalm..'). Defenders use 'Perplexity Checks' and 'Canary Tokens' to detect these attacks before they work."
                }}
                landscape={{
                    label: "The Guardrails Stack",
                    description: "Safety is no longer just a prompt. It's a firewall. Input Guardrails scan the user message (PII/Toxicity). Output Guardrails scan the AI response. Companies like Lakera and NVIDIA (NeMo) build these firewalls as a service."
                }}
                techStack={{
                    label: "Constitutional AI",
                    description: "Instead of labelling every bad output, Anthropic creates a 'Constitution' (Core Principles) and trains the AI to critique itself against those rules, scaling safety oversight without needing millions of humans."
                }}
            />
        </div>
    );
}


