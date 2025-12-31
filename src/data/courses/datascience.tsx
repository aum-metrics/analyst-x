import Act0_Orientation from "@/components/acts/Act0_Orientation";
import Act1_DataAnalysis from "@/components/acts/ds/Act1_DataAnalysis";
import Act2_Statistics from "@/components/acts/ds/Act2_Statistics";
import Act3_Storytelling from "@/components/acts/ds/Act3_Storytelling";
import Act4_MachineLearning from "@/components/acts/ds/Act4_MachineLearning";
import { Act, Phase } from "@/types/course";
import { BarChart3, BrainCircuit, Database, FileSpreadsheet, Layout, Sigma, Terminal } from "lucide-react";
import React from "react";

export const DataSciencePhases: Phase[] = [
    {
        title: "Phase I: The Analyst's Toolkit",
        subtitle: "From Raw Data to Rigorous Insight (Acts 0-3)",
        description: "Mastering the fundamental tools of the trade: Python, Probability, and Presentation.",
        color: "bg-emerald-50 dark:bg-emerald-900/20",
        borderColor: "border-emerald-200 dark:border-emerald-800",
        icon: <Database size={24} className="text-emerald-600 dark:text-emerald-400" />,
        acts: [
            {
                id: 0,
                title: "Act 0: The Environment",
                component: (props: { onComplete: () => void }) => <Act0_Orientation onComplete={props.onComplete} />,
                time: "1.5 Hours",
                question: "How do we talk to data?",
                topics: ["Jupyter Notebooks & Python", "The Pandas DataFrame", "reproducible Research"],
                lab: "Setting up the Analyst Environment",
                math: "Boolean Logic & Sets",
                icon: <Terminal size={20} />
            },
            {
                id: 1,
                title: "Act 1: Data Analysis",
                component: (props: { onComplete: () => void }) => <Act1_DataAnalysis onComplete={props.onComplete} />,
                time: "2.5 Hours",
                question: "How do we find truth in the noise?",
                topics: ["Exploratory Data Analysis (EDA)", "Data Cleaning & Imputation", "Feature Engineering"],
                lab: "Wrangling the Titanic Dataset",
                math: "Vector Operations",
                icon: <FileSpreadsheet size={20} />
            },
            {
                id: 2,
                title: "Act 2: Statistics & Distributions",
                component: (props: { onComplete: () => void }) => <Act2_Statistics onComplete={props.onComplete} />,
                time: "3 Hours",
                question: "Is this result real or just luck?",
                topics: ["Probability Distributions", "Hypothesis Testing (p-values)", "Bayesian vs Frequentist"],
                lab: "A/B Testing Simulator",
                math: "Central Limit Theorem",
                icon: <Sigma size={20} />
            },
            {
                id: 3,
                title: "Act 3: Data Storytelling",
                component: (props: { onComplete: () => void }) => <Act3_Storytelling onComplete={props.onComplete} />,
                time: "2 Hours",
                question: "How do we persuade with numbers?",
                topics: ["Cognitive Load Theory", "Gestalt Principles of Visual Design", "The Narrative Arc"],
                lab: "Building a Streamlit Dashboard",
                math: "Data-Ink Ratio",
                icon: <BarChart3 size={20} />
            }
        ]
    },
    {
        title: "Phase II: Predictive Modeling",
        subtitle: "From Description to Prediction (Act 4)",
        description: "Moving beyond 'what happened' to 'what will happen'.",
        color: "bg-blue-50 dark:bg-blue-900/20",
        borderColor: "border-blue-200 dark:border-blue-800",
        icon: <BrainCircuit size={24} className="text-blue-600 dark:text-blue-400" />,
        acts: [
            {
                id: 4,
                title: "Act 4: Machine Learning",
                component: (props: { onComplete: () => void }) => <Act4_MachineLearning onComplete={props.onComplete} />,
                time: "2.5 Hours",
                question: "How do we predict the future from history?",
                topics: ["Supervised Learning", "Loss Functions", "Gradient Descent"],
                lab: "Predicting House Prices (Linear Regression)",
                math: "Derivatives & Chain Rule",
                icon: <Layout size={20} />
            }
        ]
    }
];

export const DataScienceSyllabus: Act[] = DataSciencePhases.flatMap(phase => phase.acts);
