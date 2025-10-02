'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Icons } from '@/components/icons';
import { useAuth } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { useEffect } from 'react';

export default function LanguageSelectionPage() {
  const landingBg = PlaceHolderImages.find((p) => p.id === 'landing-bg');
  const auth = useAuth();

  useEffect(() => {
    initiateAnonymousSignIn(auth);
  }, [auth]);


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
      <div className="absolute inset-0 bg-background/90 backdrop-blur-sm" />
      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center p-4 text-center">
        <div className="mb-8 flex items-center gap-4">
          <Icons.logo className="size-20 text-primary drop-shadow-[0_0_10px_hsl(var(--primary))]" />
          <h1 className="text-7xl font-bold tracking-tighter text-primary-foreground drop-shadow-[0_0_10px_hsl(var(--primary))]">
            Quizetra
          </h1>
        </div>
        <p className="mb-12 max-w-2xl text-xl text-primary-foreground/90 drop-shadow">
          The Ultimate Quiz Arena. Choose your language to start your journey.
        </p>
        <div className="flex flex-col gap-4 sm:flex-row">
          <Button
            asChild
            size="lg"
            className="px-12 py-8 text-lg font-bold shadow-[0_0_15px_hsl(var(--primary))] transition-shadow hover:shadow-[0_0_25px_hsl(var(--primary))]"
          >
            <Link href="/dashboard">Bahasa Indonesia</Link>
          </Button>
          <Button
            asChild
            size="lg"
            variant="secondary"
            className="px-12 py-8 text-lg font-bold"
          >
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
