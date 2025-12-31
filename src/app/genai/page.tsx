"use client";

import LearningFlow from "@/components/LearningFlow";
import { GenAISyllabus } from "@/data/courses/genai";

export default function GenAIPage() {
    return (
        <div className="w-full flex justify-center">
            <LearningFlow courseTitle="Inside GenAI" syllabus={GenAISyllabus} />
        </div>
    );
}
