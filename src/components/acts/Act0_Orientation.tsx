"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Check, X } from "lucide-react";
import DeepDive from "../DeepDive";
import clsx from "clsx";

const EMAILS = [
    { id: 1, subject: "Win a free iPhone now!", type: "spam", body: "Click here to claim your prize..." },
    { id: 2, subject: "Project Update: Q3 Goals", type: "ham", body: "Hi team, regarding the timeline..." },
    { id: 3, subject: "F*R*E*E Money inside!!!", type: "spam", body: "Do not miss this opportunity..." },
    { id: 4, subject: "Mom: Dinner tonight?", type: "ham", body: "Let me know if you can make it." },
    { id: 5, subject: "V1AGAA discount for you", type: "spam", body: "Best prices on the market." },
];

type Email = typeof EMAILS[0] & { blocked?: boolean };

export default function Act0_Orientation({ onComplete }: { onComplete: () => void }) {
    const [rules, setRules] = useState([
        { id: "free", label: 'Contains "Free"', enabled: false },
        { id: "caps", label: "All Caps Subject", enabled: false },
        { id: "exclaim", label: 'Contains "!!!"', enabled: false },
    ]);

    const [filteredEmails, setFilteredEmails] = useState<Email[]>(EMAILS);
    const [attempts, setAttempts] = useState(0);
    const [showDeepDive, setShowDeepDive] = useState(false);

    // Filter logic
    useEffect(() => {
        const nextFiltered = EMAILS.map((email) => {
            let blocked = false;
            const sub = email.subject.toLowerCase();

            if (rules.find(r => r.id === "free" && r.enabled) && sub.includes("free")) blocked = true;
            if (rules.find(r => r.id === "caps" && r.enabled) && email.subject === email.subject.toUpperCase()) blocked = true;
            if (rules.find(r => r.id === "exclaim" && r.enabled) && sub.includes("!!!")) blocked = true;

            return { ...email, blocked };
        });
        setFilteredEmails(nextFiltered);
    }, [rules]);

    // Trigger Deep Dive after attempts
    useEffect(() => {
        if (attempts > 2) {
            setShowDeepDive(true);
        }
    }, [attempts]);

    const toggleRule = (id: string) => {
        setRules(prev => prev.map(r => r.id === id ? { ...r, enabled: !r.enabled } : r));
        setAttempts(prev => prev + 1);
    };

    return (
        <div className="w-full max-w-2xl mx-auto flex flex-col gap-6">

            <div className="text-center space-y-4 mb-4">
                <h2 className="text-3xl font-bold">Act 0: The Problem with Rules</h2>
                <p className="text-gray-600 dark:text-gray-300">
                    Before AI, we tried to program intelligence manually.<br />
                    <strong>Try to block all Spam specific emails without blocking real ones (Ham).</strong>
                </p>
            </div>

            {/* Game Area */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Rules Console */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col gap-4">
                    <div className="flex items-center gap-2 mb-2">
                        <ShieldAlert className="text-indigo-500" size={20} />
                        <h3 className="font-semibold">Spam Filter Rules</h3>
                    </div>

                    <div className="space-y-3">
                        {rules.map(rule => (
                            <button
                                key={rule.id}
                                onClick={() => toggleRule(rule.id)}
                                className={clsx(
                                    "w-full flex items-center justify-between p-3 rounded-lg border transition-all text-sm font-medium",
                                    rule.enabled
                                        ? "bg-indigo-50 border-indigo-200 text-indigo-700 dark:bg-indigo-900/30 dark:border-indigo-500/50 dark:text-indigo-300"
                                        : "bg-gray-50 border-gray-200 text-gray-500 hover:bg-gray-100 dark:bg-gray-800/50 dark:border-gray-700 dark:text-gray-400"
                                )}
                            >
                                {rule.label}
                                <div className={clsx("w-4 h-4 rounded-full border flex items-center justify-center", rule.enabled ? "bg-indigo-500 border-indigo-500" : "border-gray-300")}>
                                    {rule.enabled && <Check size={10} className="text-white" />}
                                </div>
                            </button>
                        ))}
                    </div>

                    <div className="mt-auto pt-4 border-t border-gray-100 dark:border-gray-700 text-xs text-center text-gray-400">
                        Try enabling combinations to catch them all.
                    </div>
                </div>

                {/* Email Inbox */}
                <div className="bg-white dark:bg-gray-800 p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col gap-3">
                    <h3 className="font-semibold mb-2">Incoming Emails</h3>
                    <div className="space-y-2">
                        {filteredEmails.map((email) => {
                            // Check if simulation failed (Spam allowed OR Ham blocked)
                            const isSpam = email.type === 'spam';
                            const isBlocked = email.blocked;

                            // Status Colors
                            let statusColor = "border-l-4 border-gray-200"; // Neutral/Allowed
                            if (isBlocked) statusColor = "border-l-4 border-red-400 opacity-50 bg-red-50 dark:opacity-40";
                            else if (isSpam) statusColor = "border-l-4 border-yellow-400 bg-yellow-50 dark:border-yellow-600 dark:bg-yellow-900/20"; // Missed Spam!

                            return (
                                <motion.div
                                    layout
                                    key={email.id}
                                    className={clsx("p-3 rounded bg-white dark:bg-black/20 shadow-sm text-sm border border-gray-100 dark:border-gray-700", statusColor)}
                                >
                                    <div className="flex justify-between items-start">
                                        <span className={clsx("font-bold", email.type === 'spam' ? "text-yellow-600 dark:text-yellow-500" : "text-green-600 dark:text-green-400")}>
                                            {email.type.toUpperCase()}
                                        </span>
                                        {isBlocked && <span className="text-xs font-bold text-red-500">[BLOCKED]</span>}
                                    </div>
                                    <p className="font-medium text-gray-700 dark:text-gray-200 truncate">{email.subject}</p>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

            </div>

            {/* Deep Dive Panel */}
            <DeepDive
                isOpen={showDeepDive}
                onClose={() => setShowDeepDive(false)}
                onNext={onComplete}
                title="Act 0: The Era of Good Old-Fashioned AI (GOFAI)"
                codeSnippet={{
                    language: "python",
                    label: "Rules vs. Learning",
                    code: `# 1. The Old Way: Hardcoded Rules (Brittle)
def is_spam_rules(text):
    if "FREE" in text.upper(): return True
    if "!!!" in text: return True
    if text.count("$") > 1: return True
    return False

# 2. The New Way: Machine Learning (Flexible)
# The model "learns" which words matter from thousands of examples.
model = SpamClassifier()
model.train(X_train, y_train)

# If spammers change "FREE" to "Fr33", the visual pattern 
# is different, but the 'semantic' meaning is similar.
prediction = model.predict("Get Fr33 Money Now!") 
# Output: SPAM (99%)`
                }}
                realWorld={{
                    label: "The Regex Trap",
                    description: "For decades, software engineering meant writing explicit rules (If this, then that). This works for banking ledgers but fails for the real world. A spammer just changes 'Free' to 'Fr33' and your million-dollar rule engine breaks.",
                    examples: ["Tax Software (Rules work)", "Spam Filters (Rules fail)", "Self-Driving Cars (Impossible with if/else)"]
                }}
                analogy={{
                    label: "The Recipe vs. The Chef",
                    description: "Traditional coding is giving a computer a strict recipe. If you run out of salt, it crashes. AI is like teaching a chef to taste the food—it learns to adjust on the fly without needing a new rule for every distinct ingredient."
                }}
                technical={{
                    label: "Symbolic AI (1950s - 2010s)",
                    description: "We tried to map the world into symbols and logic trees. It failed because the world is messy. Capturing 'common sense' required an infinite number of rules (The Cyc Project). We hit a complexity ceiling."
                }}
                research={{
                    label: "The Complexity Wall",
                    description: "Traditional code complexity grows squarely with the number of scenarios. In ML, complexity is handled by the data, not the code lines. This shift (Software 2.0) allows us to solve problems that were previously 'undevelopable'."
                }}
                landscape={{
                    label: "Where Rules Still Win",
                    description: "Don't throw away your if-statements! For critical, deterministic systems like Nuclear Power Plant contols or Bank Transaction ledgers, we still prefer explicit rules. AI is for the 'fuzzy' stuff (Vision, Language, Art)."
                }}
                techStack={{
                    label: "The Old Guard",
                    description: "Regular Expressions (Regex), Expert Systems, Drools Engine. These are deterministic tools. They are precise but brittle."
                }}
            />

            {/* Spacer for sticky footer */}
            {attempts > 2 && <div className="h-32" />}

        </div>
    );
}
