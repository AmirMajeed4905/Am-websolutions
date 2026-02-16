"use client";
import { useState, useRef, useEffect } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

interface FAQItemProps {
  question: string;
  answer: string;
}

export default function FAQItem({ question, answer }: FAQItemProps) {
  const [open, setOpen] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState("0px");

  useEffect(() => {
    if (contentRef.current) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setHeight(open ? `${contentRef.current.scrollHeight}px` : "0px");
    }
  }, [open]);

  return (
    <div className="border-b py-4">
      <button
        onClick={() => setOpen(!open)}
        className={`w-full flex justify-between items-center focus:outline-none p-4 rounded-lg transition-colors 
                    ${open ? "bg-linear-to-r from-purple-200 to-pink-200" : "hover:bg-gray-100"}`}
      >
        <span className="font-semibold text-lg">{question}</span>
        <ChevronDownIcon
          className={`w-6 h-6 text-purple-600 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div
        ref={contentRef}
        style={{ maxHeight: height }}
        className="overflow-hidden transition-max-height duration-500 ease-in-out"
      >
        <p className="mt-2 text-gray-700 px-4">{answer}</p>
      </div>
    </div>
  );
}
