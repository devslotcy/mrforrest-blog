'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';

const worlds = [
  { name: 'ITZA', path: '/itza' },
  { name: 'MR AI', path: '/mr-ai' },
  { name: 'MH FORREST', path: '/' },
  { name: 'OFF-GRID ENTREPRENEUR', path: '/off-grid' },
  { name: 'ITZA MUSIC', path: '/itza-music' },
];

export default function WorldSelector() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleSelect(path: string) {
    setOpen(false);
    router.push(path);
  }

  return (
    <div ref={ref} className="relative w-full max-w-xs mx-auto">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-5 py-3 border-2 border-black bg-white text-black font-semibold rounded-lg hover:bg-neutral-50 transition-colors cursor-pointer"
      >
        <span className="text-neutral-500 font-normal">Enter a world...</span>
        <svg
          className={`w-5 h-5 transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {open && (
        <ul className="absolute z-50 mt-2 w-full bg-white border-2 border-black rounded-lg shadow-xl overflow-hidden">
          {worlds.map((world) => (
            <li key={world.path}>
              <button
                onClick={() => handleSelect(world.path)}
                className="w-full text-left px-5 py-3 font-semibold text-black hover:bg-black hover:text-white transition-colors cursor-pointer"
              >
                {world.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
