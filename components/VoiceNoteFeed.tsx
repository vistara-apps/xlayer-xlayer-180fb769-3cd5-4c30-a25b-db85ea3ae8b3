'use client';

import { useState } from 'react';
import VoiceNoteCard from './VoiceNoteCard';
import { MagnifyingGlassIcon } from '@heroicons/react/24/outline';

// Mock data - in production, fetch from blockchain
const mockVoiceNotes = [
  {
    id: 1,
    creator: '0x1234...5678',
    timestamp: Date.now() - 3600000,
    ipfsHash: 'QmExample1',
    transcription: 'Discussing the future of decentralized social media and how X Layer enables new possibilities.',
    summary: 'Future of decentralized social media on X Layer',
    tags: ['blockchain', 'social', 'xlayer'],
  },
  {
    id: 2,
    creator: '0x8765...4321',
    timestamp: Date.now() - 7200000,
    ipfsHash: 'QmExample2',
    transcription: 'Exploring AI-powered voice notes and their impact on content creation.',
    summary: 'AI voice notes revolutionizing content',
    tags: ['ai', 'content', 'innovation'],
  },
  {
    id: 3,
    creator: '0xabcd...efgh',
    timestamp: Date.now() - 10800000,
    ipfsHash: 'QmExample3',
    transcription: 'Tutorial on how to mint voice note NFTs on X Layer with minimal gas fees.',
    summary: 'Minting voice NFTs on X Layer',
    tags: ['nft', 'tutorial', 'xlayer'],
  },
];

export default function VoiceNoteFeed() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredNotes = mockVoiceNotes.filter(note =>
    note.transcription.toLowerCase().includes(searchQuery.toLowerCase()) ||
    note.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800">
        <h2 className="text-2xl font-bold text-white mb-4">Voice Feed</h2>
        
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search voice notes by content or tags..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      <div className="space-y-4">
        {filteredNotes.length > 0 ? (
          filteredNotes.map(note => (
            <VoiceNoteCard key={note.id} note={note} />
          ))
        ) : (
          <div className="bg-gray-900 rounded-2xl p-12 border border-gray-800 text-center">
            <p className="text-gray-400">No voice notes found</p>
          </div>
        )}
      </div>
    </div>
  );
}
