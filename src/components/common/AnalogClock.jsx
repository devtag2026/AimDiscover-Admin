"use client";
import { useEffect, useState } from "react";

// Individual Time Digit Component with Animation (kept the same)
function TimeDigit({ value }) {
  return (
    <div className="relative">
      <div className="text-5xl font-bold text-emerald-400 transition-all duration-300">
        {value}
      </div>
    </div>
  );
}

export default function DigitalClock() {
  const [time, setTime] = useState(new Date());
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // --- TIME CONVERSION FOR 12-HOUR FORMAT ---
  
  // 1. Determine AM/PM period
  const period = time.getHours() >= 12 ? "PM" : "AM";

  // 2. Convert hours (0-23) to 12-hour format (1-12)
  let displayHours = time.getHours() % 12;
  // If hour is 0 (midnight), set it to 12
  displayHours = displayHours === 0 ? 12 : displayHours; 

  // 3. Format hours, minutes for two-digit display (e.g., 9 becomes 09)
  const hours12 = displayHours.toString().padStart(2, "0");
  const minutes = time.getMinutes().toString().padStart(2, "0");
  const seconds = time.getSeconds().toString().padStart(2, "0"); // still calculated but not rendered

  // Digits for display
  const hoursDigit1 = hours12[0];
  const hoursDigit2 = hours12[1];

  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  if (!mounted) {
    return (
      <div className="flex flex-col items-center gap-4 p-8 bg-gradient-to-br from-gray-900 via-black to-gray-900 rounded-2xl shadow-2xl w-80 border border-gray-800">
        <div className="h-20"></div>
      </div>
    );
  }

  return (
    <div className="mt-1">
      {/* Animated Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/5 via-transparent to-emerald-500/5 animate-pulse-slow"></div>
      
      {/* Decorative Corner Accents */}
      <div className="absolute top-0 left-0 w-20 h-20 border-l-2 border-t-2 border-emerald-500/30 rounded-tl-2xl"></div>
      <div className="absolute bottom-0 right-0 w-20 h-20 border-r-2 border-b-2 border-emerald-500/30 rounded-br-2xl"></div>

      <div className="relative flex flex-row gap-8 z-10 w-full ">

        {/* Time Display (12-Hour) */}
        <div className="flex items-center gap-2 font-mono">
          <TimeDigit value={hoursDigit1} />
          <TimeDigit value={hoursDigit2} />
          <span className="text-emerald-400 text-xl font-bold animate-blink-slow">:</span>
          <TimeDigit value={minutes[0]} />
          <TimeDigit value={minutes[1]} />
        </div>

        {/* Timezone and AM/PM Indicator */}
        <div className="flex flex-col justify-center items-start pt-2"> 
          
          {/* AM/PM Indicator */}
          <p className="text-xl font-black text-emerald-400 tracking-widest leading-none mb-2">{period}</p>
          
          {/* Timezone with Icon */}
          <div className="flex items-center justify-center gap-2 ">
            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs text-gray-500 tracking-wide">{timezone.split('/').pop().replace('_', ' ')}</p>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes flip {
          0%, 100% {
            transform: rotateX(0deg);
          }
          50% {
            transform: rotateX(180deg);
          }
        }

        @keyframes glow {
          0%, 100% {
            text-shadow: 0 0 10px rgba(110, 231, 183, 0.5),
                         0 0 20px rgba(110, 231, 183, 0.3),
                         0 0 30px rgba(110, 231, 183, 0.1);
          }
          50% {
            text-shadow: 0 0 15px rgba(110, 231, 183, 0.8),
                         0 0 30px rgba(110, 231, 183, 0.5),
                         0 0 45px rgba(110, 231, 183, 0.2);
          }
        }

        @keyframes blink-slow {
          0%, 45%, 55%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.2; /* Made blink slightly more pronounced */
          }
        }

        @keyframes pulse-slow {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.6;
          }
        }

        .animate-glow {
          animation: glow 2s ease-in-out infinite;
        }

        .animate-blink-slow {
          animation: blink-slow 2s ease-in-out infinite;
        }

        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}