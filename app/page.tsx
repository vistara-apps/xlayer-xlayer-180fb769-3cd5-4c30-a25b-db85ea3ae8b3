import Header from '@/components/Header';
import Hero from '@/components/Hero';
import VoiceNoteFeed from '@/components/VoiceNoteFeed';
import CreateVoiceNote from '@/components/CreateVoiceNote';

export default function Home() {
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main className="max-w-7xl mx-auto px-6 py-8">
        <Hero />
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <VoiceNoteFeed />
          </div>
          <div className="lg:col-span-1">
            <CreateVoiceNote />
          </div>
        </div>
      </main>
    </div>
  );
}
