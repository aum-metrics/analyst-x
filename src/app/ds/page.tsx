"use client";

import LearningFlow from "@/components/LearningFlow";
import { DataScienceSyllabus } from "@/data/courses/datascience";

export default function DataSciencePage() {
    return (
        <div className="w-full flex justify-center">
            <LearningFlow courseTitle="Inside Data Science" syllabus={DataScienceSyllabus} />
        </div>
    );
}
