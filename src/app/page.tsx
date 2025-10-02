import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LanguageSelectionPage() {
  const landingBg = PlaceHolderImages.find(p => p.id === 'landing-bg');

  return (
    <div className="relative min-h-screen w-full">
      {landingBg && (
         <Image
            src={landingBg.imageUrl}
            alt={landingBg.description}
            data-ai-hint={landingBg.imageHint}
            fill
            className="object-cover"
         />
      )}
      <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 text-center">
        <div className="mb-8 flex items-center gap-4">
          <svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-primary"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"></path></svg>
          <h1 className="text-6xl font-bold tracking-tighter text-primary-foreground drop-shadow-md">
            Quizetra
          </h1>
        </div>
        <p className="mb-12 max-w-2xl text-xl text-primary-foreground/90 drop-shadow">
          The Ultimate Quiz Arena. Choose your language to start your journey.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button asChild size="lg" className="px-12 py-8 text-lg">
            <Link href="/dashboard">Bahasa Indonesia</Link>
          </Button>
          <Button asChild size="lg" variant="secondary" className="px-12 py-8 text-lg">
            <Link href="/dashboard">English</Link>
          </Button>
        </div>
        <p className="mt-20 text-sm text-primary-foreground/70 drop-shadow">
          Arena Cerdas Berhadiah
        </p>
      </div>
    </div>
  );
}
