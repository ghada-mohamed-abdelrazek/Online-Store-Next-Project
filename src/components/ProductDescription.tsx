"use client";

import { useState } from "react";

export default function ProductDescription({ text }: { text: string }) {
    const [expanded, setExpanded] = useState(false);

    return (
        <div>
            <p className="text-gray-600">
                {expanded ? text : text.slice(0, 30) + "..."}
            </p>

            <button
                onClick={() => setExpanded(!expanded)}
                className="text-[#D00000] text-sm mt-1"
            >
                {expanded ? "See Less" : "See More"}
            </button>
        </div>
    );
}
