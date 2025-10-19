'use client';

import { useState, useRef } from 'react';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { MicrophoneIcon, StopIcon, ArrowUpTrayIcon } from '@heroicons/react/24/solid';
import { uploadToIPFS } from '@/lib/ipfs';
import { processAudioWithAI } from '@/lib/ai-processing';
import { VOICE_NOTE_REGISTRY_ADDRESS, VOICE_NOTE_REGISTRY_ABI } from '@/lib/contracts';

export default function CreateVoiceNote() {
  const { address, isConnected } = useAccount();
  const [isRecording, setIsRecording] = useState(false);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [recordingTime, setRecordingTime] = useState(0);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({ hash });

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      const chunks: BlobPart[] = [];

      mediaRecorder.ondataavailable = (e) => chunks.push(e.data);
      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: 'audio/webm' });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorderRef.current = mediaRecorder;
      mediaRecorder.start();
      setIsRecording(true);
      setRecordingTime(0);

      timerRef.current = setInterval(() => {
        setRecordingTime(prev => {
          if (prev >= 90) {
            stopRecording();
            return 90;
          }
          return prev + 1;
        });
      }, 1000);
    } catch (error) {
      console.error('Error starting recording:', error);
      alert('Failed to access microphone');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    }
  };

  const handleUpload = async () => {
    if (!audioBlob || !isConnected) return;

    setIsProcessing(true);
    try {
      // Upload to IPFS
      const ipfsHash = await uploadToIPFS(audioBlob);
      
      // Process with AI
      const aiResult = await processAudioWithAI(audioBlob);

      // Create voice note on-chain
      writeContract({
        address: VOICE_NOTE_REGISTRY_ADDRESS,
        abi: VOICE_NOTE_REGISTRY_ABI,
        functionName: 'createVoiceNote',
        args: [
          ipfsHash,
          aiResult.transcriptionHash,
          aiResult.summaryHash,
          aiResult.tagsHash,
        ],
      });
    } catch (error) {
      console.error('Upload error:', error);
      alert('Failed to upload voice note');
    } finally {
      setIsProcessing(false);
    }
  };

  const resetRecording = () => {
    setAudioBlob(null);
    setRecordingTime(0);
  };

  return (
    <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 sticky top-8">
      <h3 className="text-xl font-bold text-white mb-6">Create Voice Note</h3>

      {!isConnected ? (
        <div className="text-center py-8">
          <p className="text-gray-400 mb-4">Connect your wallet to create voice notes</p>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
            <div className="flex flex-col items-center gap-4">
              {!audioBlob ? (
                <>
                  <button
                    onClick={isRecording ? stopRecording : startRecording}
                    className={`w-20 h-20 rounded-full flex items-center justify-center transition-all duration-150 shadow-lg ${
                      isRecording
                        ? 'bg-red-500 hover:bg-red-600'
                        : 'bg-blue-500 hover:bg-blue-600'
                    }`}
                  >
                    {isRecording ? (
                      <StopIcon className="h-10 w-10 text-white" />
                    ) : (
                      <MicrophoneIcon className="h-10 w-10 text-white" />
                    )}
                  </button>
                  
                  <div className="text-center">
                    <p className="text-white font-semibold">
                      {isRecording ? 'Recording...' : 'Tap to Record'}
                    </p>
                    <p className="text-sm text-gray-400 mt-1">
                      {recordingTime}s / 90s max
                    </p>
                  </div>
                </>
              ) : (
                <>
                  <div className="w-full bg-gray-700 rounded-lg p-4">
                    <audio
                      src={URL.createObjectURL(audioBlob)}
                      controls
                      className="w-full"
                    />
                  </div>
                  
                  <div className="flex gap-3 w-full">
                    <button
                      onClick={resetRecording}
                      className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150"
                    >
                      Re-record
                    </button>
                    <button
                      onClick={handleUpload}
                      disabled={isProcessing || isPending || isConfirming}
                      className="flex-1 bg-blue-500 hover:bg-blue-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-150 flex items-center justify-center gap-2 shadow-lg"
                    >
                      {isProcessing || isPending || isConfirming ? (
                        <span>Processing...</span>
                      ) : (
                        <>
                          <ArrowUpTrayIcon className="h-4 w-4" />
                          <span>Upload</span>
                        </>
                      )}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>

          {isSuccess && (
            <div className="bg-green-500 bg-opacity-20 border border-green-500 rounded-lg p-4">
              <p className="text-green-500 text-sm font-medium">
                Voice note created successfully!
              </p>
            </div>
          )}

          <div className="bg-gray-800 rounded-lg p-4 border border-gray-700">
            <h4 className="text-white font-semibold mb-2 text-sm">How it works:</h4>
            <ul className="space-y-2 text-xs text-gray-400">
              <li>• Record 30-90 second voice notes</li>
              <li>• AI automatically transcribes & tags</li>
              <li>• Stored on IPFS, verified on X Layer</li>
              <li>• Low gas fees with OKB</li>
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
