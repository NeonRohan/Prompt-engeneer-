
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        Personal AI Prompt Builder
      </h1>
      <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
        Turn your rough ideas into powerful, professional prompts. Let's help Rohan express his thoughts perfectly to any AI.
      </p>
    </header>
  );
};
