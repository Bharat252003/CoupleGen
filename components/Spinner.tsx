
import React, { useState, useEffect } from 'react';

const messages = [
  "Preparing your photos...",
  "Introducing the happy couple...",
  "AI is working its magic...",
  "Crafting the perfect moment...",
  "Adding the final touches...",
];

export const Spinner: React.FC = () => {
    const [messageIndex, setMessageIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setMessageIndex((prevIndex) => (prevIndex + 1) % messages.length);
        }, 3000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 border-8 border-t-purple-500 border-gray-700 rounded-full animate-spin"></div>
            <p className="mt-6 text-xl font-semibold text-gray-300 transition-opacity duration-500">
                {messages[messageIndex]}
            </p>
            <p className="text-gray-500 mt-2">This may take a moment.</p>
        </div>
    );
};
