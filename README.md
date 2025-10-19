# Voice Thread - X Layer dApp

The future of social audio: short-form voice notes powered by AI, secured on X Layer.

## Features

- 🎙️ **Decentralized Voice Notes**: Record 30-90 second voice notes stored on IPFS
- 🤖 **AI-Powered**: Automatic transcription, summarization, and tagging
- ⛓️ **X Layer Integration**: Low gas fees with OKB, fast finality
- 💰 **Monetization**: License content or mint NFTs
- 🔍 **Searchable**: AI-generated metadata enables content discovery
- 🔐 **Secure**: Immutable on-chain verification

## Tech Stack

- **Frontend**: Next.js 15, React 19, TypeScript
- **Blockchain**: X Layer (Chain ID: 196)
- **Wallet**: Wagmi v2, Viem
- **Storage**: IPFS/Arweave
- **Styling**: Tailwind CSS
- **AI**: Decentralized AI processing

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local` file:
```bash
cp .env.local.example .env.local
```

3. Add your environment variables:
- WalletConnect Project ID
- IPFS API credentials

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## X Layer Network

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Explorer**: https://www.okx.com/explorer/xlayer

## Smart Contracts

Deploy the following contracts to X Layer:

1. **VoiceNoteRegistry**: Stores voice note metadata
2. **VoiceNoteNFT**: ERC-721 for voice note NFTs
3. **LicensingManager**: Handles content licensing

Update contract addresses in `lib/contracts.ts` after deployment.

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Deploy to Vercel, Netlify, or your preferred hosting platform

3. Configure environment variables in production

## License

MIT
