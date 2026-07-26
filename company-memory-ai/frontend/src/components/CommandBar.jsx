import React from 'react';
import { Sparkles } from 'lucide-react';

export default function CommandBar() {
  const suggestedQuestions = [
    'How does the Auth Logic handle token rotation?',
    'Who is the expert on the Payment Service?',
    'Summarize the latest architecture decision.',
  ];

  return (
    <div className="w-full flex flex-col items-center py-10 px-4">
      {/* Title */}
      <h1 className="font-serif text-[36px] text-gray-900 font-semibold tracking-tight text-center">
        Good morning, Architect.
      </h1>
      <p className="text-gray-500 text-sm md:text-[15px] mt-2.5 text-center max-w-xl font-normal leading-relaxed">
        OmniMemory has indexed 4 new repositories and identified 2 knowledge risks today.
      </p>

      {/* Search Input Container */}
      <div className="w-full max-w-[640px] mt-8">
        <div className="relative bg-white border border-gray-200/90 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.02)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.04)] focus-within:shadow-[0_8px_30px_rgb(0,0,0,0.06)] focus-within:border-[#cbd5e1] flex items-center px-5 py-4.5 transition-all duration-300">
          {/* Sparkles Icon */}
          <Sparkles className="h-5.5 w-5.5 text-[#0265d2] shrink-0 stroke-[2]" />
          
          {/* Input field */}
          <input
            type="text"
            placeholder="Ask anything about your company..."
            className="w-full pl-3.5 pr-20 text-[15px] text-gray-700 bg-transparent placeholder-gray-400 focus:outline-none"
          />

          {/* Key shortcut caps */}
          <div className="absolute right-4 flex items-center space-x-1.5 pointer-events-none select-none">
            <kbd className="inline-flex items-center justify-center h-6 w-6 text-[10px] font-medium text-gray-400 bg-gray-50 border border-gray-200 rounded-md">
              ⌘
            </kbd>
            <kbd className="inline-flex items-center justify-center h-6 w-6 text-[10px] font-medium text-gray-400 bg-gray-50 border border-gray-200 rounded-md">
              K
            </kbd>
          </div>
        </div>
      </div>

      {/* Suggested Questions */}
      <div className="mt-7 w-full max-w-[800px]">
        <div className="text-[10px] font-bold text-gray-400 text-center tracking-widest uppercase mb-3.5">
          Suggested Questions
        </div>
        <div className="flex flex-wrap justify-center gap-3">
          {suggestedQuestions.map((question, index) => (
            <button
              key={index}
              className="px-5 py-2.5 bg-white border border-gray-200 rounded-full text-xs text-gray-700 font-medium hover:bg-gray-50 hover:border-gray-300 shadow-sm hover:shadow-md transition-all duration-200"
            >
              "{question}"
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
