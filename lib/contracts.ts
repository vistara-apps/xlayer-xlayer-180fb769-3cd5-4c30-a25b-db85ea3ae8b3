export const VOICE_NOTE_REGISTRY_ADDRESS = '0x0000000000000000000000000000000000000000'; // Deploy and update

export const VOICE_NOTE_REGISTRY_ABI = [
  {
    inputs: [
      { name: 'ipfsHash', type: 'string' },
      { name: 'transcriptionHash', type: 'string' },
      { name: 'summaryHash', type: 'string' },
      { name: 'tagsHash', type: 'string' },
    ],
    name: 'createVoiceNote',
    outputs: [{ name: 'voiceNoteId', type: 'uint256' }],
    stateMutability: 'nonpayable',
    type: 'function',
  },
  {
    inputs: [{ name: 'voiceNoteId', type: 'uint256' }],
    name: 'getVoiceNote',
    outputs: [
      { name: 'creator', type: 'address' },
      { name: 'ipfsHash', type: 'string' },
      { name: 'timestamp', type: 'uint256' },
      { name: 'transcriptionHash', type: 'string' },
      { name: 'summaryHash', type: 'string' },
      { name: 'tagsHash', type: 'string' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getVoiceNoteCount',
    outputs: [{ name: '', type: 'uint256' }],
    stateMutability: 'view',
    type: 'function',
  },
  {
    anonymous: false,
    inputs: [
      { indexed: true, name: 'voiceNoteId', type: 'uint256' },
      { indexed: true, name: 'creator', type: 'address' },
      { indexed: false, name: 'ipfsHash', type: 'string' },
      { indexed: false, name: 'timestamp', type: 'uint256' },
    ],
    name: 'VoiceNoteCreated',
    type: 'event',
  },
] as const;

export const VOICE_NOTE_NFT_ABI = [
  {
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'voiceNoteId', type: 'uint256' },
      { name: 'metadataURI', type: 'string' },
    ],
    name: 'mintVoiceNoteNFT',
    outputs: [{ name: 'tokenId', type: 'uint256' }],
    stateMutability: 'payable',
    type: 'function',
  },
] as const;
