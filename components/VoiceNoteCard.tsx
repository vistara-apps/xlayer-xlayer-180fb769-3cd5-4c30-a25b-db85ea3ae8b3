'use client';

import { PlayIcon, HashtagIcon, ClockIcon } from '@heroicons/react/24/solid';
import { HeartIcon, ShareIcon } from '@heroicons/react/24/outline';

interface VoiceNote {
  id: number;
  creator: string;
  timestamp: number;
  ipfsHash: string;
  transcription: string;
  summary: string;
  tags: string[];
}

export default function VoiceNoteCard({ note }: { note: VoiceNote }) {
  const timeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return `${seconds}s ago`;
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 hover:border-gray-700 transition-all duration-150">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
            <span className="text-white font-semibold text-sm">
              {note.creator.slice(2, 4).toUpperCase()}
            </span>
          </div>
          <div>
            <p className="text-white font-semibold text-sm">{note.creator}</p>
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ClockIcon className="h-3 w-3" />
              <span>{timeAgo(note.timestamp)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="mb-4">
        <h3 className="text-white font-semibold mb-2">{note.summary}</h3>
        <p className="text-gray-300 text-sm leading-relaxed">{note.transcription}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {note.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-gray-800 text-blue-500 px-3 py-1 rounded-lg text-xs font-medium flex items-center gap-1 border border-gray-700"
          >
            <HashtagIcon className="h-3 w-3" />
            {tag}
          </span>
        ))}
      </div>

      <div className="flex items-center gap-4 pt-4 border-t border-gray-800">
        <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-150 shadow-md">
          <PlayIcon className="h-4 w-4" />
          <span>Play</span>
        </button>
        
        <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-150 border border-gray-700">
          <HeartIcon className="h-4 w-4" />
          <span>Like</span>
        </button>
        
        <button className="bg-gray-800 hover:bg-gray-700 text-gray-300 px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-all duration-150 border border-gray-700">
          <ShareIcon className="h-4 w-4" />
          <span>Share</span>
        </button>
      </div>
    </div>
  );
}
