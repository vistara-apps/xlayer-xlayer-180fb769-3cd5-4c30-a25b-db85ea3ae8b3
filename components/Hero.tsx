'use client';

import { MicrophoneIcon, SparklesIcon, CurrencyDollarIcon } from '@heroicons/react/24/outline';

export default function Hero() {
  return (
    <div className="bg-gray-900 rounded-2xl p-8 border border-gray-800">
      <div className="text-center max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-white mb-4">
          The Future of Social Audio
        </h2>
        <p className="text-lg text-gray-300 mb-8">
          Short-form voice notes powered by AI, secured on X Layer blockchain
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <MicrophoneIcon className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-white font-semibold mb-2">Record & Share</h3>
            <p className="text-sm text-gray-400">
              Create 30-90 second voice notes stored on decentralized storage
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="bg-green-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <SparklesIcon className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-white font-semibold mb-2">AI Enhanced</h3>
            <p className="text-sm text-gray-400">
              Automatic transcription, summarization, and tagging with AI
            </p>
          </div>

          <div className="bg-gray-800 p-6 rounded-xl border border-gray-700">
            <div className="bg-blue-500 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
              <CurrencyDollarIcon className="h-6 w-6 text-white" />
            </div>
            <h3 className="text-white font-semibold mb-2">Monetize</h3>
            <p className="text-sm text-gray-400">
              License content or mint NFTs with low gas fees on X Layer
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
