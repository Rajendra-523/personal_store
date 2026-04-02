'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';


export default function Page() {
  const router = useRouter();
  const [showSplash, setShowSplash] = useState(false);

  useEffect(() => {
    const hasSeenSplash = sessionStorage.getItem('hasSeenSplash');
    if (hasSeenSplash) {
      // Already seen the loading screen this session — skip immediately
      router.replace('/home');
      return;
    }
    // First visit this session — show the splash animation
    setShowSplash(true);
    sessionStorage.setItem('hasSeenSplash', 'true');
    const timer = setTimeout(() => {
      router.replace('/home');
    }, 4500);
    return () => clearTimeout(timer);
  }, [router]);

  // Don't render splash content if we're skipping (already seen this session)
  if (!showSplash) {
    return null;
  }

  return (
    <>

{/* Full Screen Preloader Canvas */}
<main className="relative h-screen w-full flex flex-col items-center justify-center bg-surface select-none">
{/* Subtle Ambient Background Glow */}
<div className="absolute inset-0 pointer-events-none opacity-40">
<div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-container/10 rounded-full blur-[120px]"></div>
<div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-tertiary-fixed/10 rounded-full blur-[120px]"></div>
</div>
{/* Central Content Container */}
<div className="z-10 flex flex-col items-center max-w-md w-full px-6">
{/* Animated Book Icon */}
<div className="relative w-24 h-24 mb-12 flex items-center justify-center">
<svg className="w-full h-full fill-primary drop-shadow-sm" viewBox="0 0 100 80">
{/* Book Base */}
<path className="page-left fill-primary/20" d="M50 70 L10 60 V15 L50 25 V70 Z"></path>
<path className="page-right fill-primary/20" d="M50 70 L90 60 V15 L50 25 V70 Z"></path>
{/* Animated Spine & Cover Suggestions */}
<rect className="fill-primary" height="55" rx="2" width="4" x="48" y="20"></rect>
{/* Flipping Pages Effect (Simplified) */}
<path className="page-left text-primary" d="M50 25 C30 20 15 25 15 25 L15 65 C15 65 30 60 50 65" fill="none" stroke="currentColor" strokeWidth="1.5"></path>
<path className="page-right text-primary" d="M50 25 C70 20 85 25 85 25 L85 65 C85 65 70 60 50 65" fill="none" stroke="currentColor" strokeWidth="1.5"></path>
</svg>
</div>
{/* Brand Identity Cluster */}
<div className="text-center space-y-4">
<h1 className="font-headline text-5xl md:text-6xl tracking-[0.2em] font-bold text-on-surface flex justify-center overflow-hidden">
<span className="letter-fade gold-shimmer" >R</span>
<span className="letter-fade gold-shimmer" >A</span>
<span className="letter-fade gold-shimmer" >J</span>
<span className="letter-fade gold-shimmer" >E</span>
<span className="letter-fade gold-shimmer" >N</span>
<span className="letter-fade gold-shimmer" >D</span>
<span className="letter-fade gold-shimmer" >R</span>
<span className="letter-fade gold-shimmer" >A</span>
</h1>
<p className="font-body text-sm uppercase tracking-[0.4em] text-on-surface-variant opacity-0 animate-[fadeIn_1s_ease-out_1.5s_forwards]">
                    Your World of Books
                </p>
</div>
{/* Multilingual Welcome Block */}
<div className="mt-16 relative w-full h-[2rem] flex items-center justify-center">
<div className="relative w-full h-full text-center">
<span className="welcome-word font-headline text-[1.4rem] tracking-[0.15em] gold-shimmer font-bold">స్వాగతం</span>
<span className="welcome-word font-headline text-[1.4rem] tracking-[0.15em] gold-shimmer font-bold">स्वागत है</span>
<span className="welcome-word font-headline text-[1.4rem] tracking-[0.15em] gold-shimmer font-bold">Welcome</span>
<span className="welcome-word font-headline text-[1.4rem] tracking-[0.15em] gold-shimmer font-bold">ようこそ</span>
</div>
</div>
</div>
{/* Decorative Quote / Subtle Contextual Element */}
<div className="absolute bottom-24 max-w-lg text-center px-12 opacity-0 animate-[fadeIn_2s_ease-out_2s_forwards]">
<p className="italic font-headline text-on-surface/60 text-lg leading-relaxed">
                "A room without books is like a body without a soul."
            </p>
<p className="text-xs font-label text-primary/40 mt-4 tracking-widest uppercase">— Cicero</p>
</div>
{/* Elegant Progress System */}
<div className="absolute bottom-0 left-0 w-full">
<div className="h-[3px] w-full bg-outline-variant/10">
<div className="h-full bg-gradient-to-r from-primary to-primary-container progress-fill shadow-[0_0_15px_rgba(126,87,0,0.3)]"></div>
</div>
{/* Bottom Brand Mark */}
<div className="flex justify-between items-center px-8 py-6">
<div className="flex items-center gap-3">
<span className="material-symbols-outlined text-[14px] text-primary" >auto_stories</span>
<span className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40">Curating Literature Since 1992</span>
</div>
<div className="font-label text-[10px] tracking-[0.2em] uppercase text-on-surface/40">
                    Loading Collection...
                </div>
</div>
</div>
</main>
{/* Background Decorative Element (Tonal Layering) */}
<div className="fixed inset-0 z-[-1] bg-surface-container-low/30 mix-blend-multiply pointer-events-none"></div>
{/* Hidden Image Prompts for Aesthetic Reference */}
<div className="hidden">
<img data-alt="close-up of ancient leather-bound books on a dark mahogany shelf with soft golden sunlight filtering through a nearby window" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBIWwG3Ct5R4TO94VssliHwpf1Ynw0lgw2EMcniwsoqsKcG8QTdc4_1TW6yT8zFGe6pdw8WE2MhSCgvPcvJEx7-1SdqpaOT6rUx4Ub4mePxI28H5NuCdtq9NddVbb0Ccs8xQ6U1e_pRq2Z2HjcGrbOrElmvsO242xCZPOfj7nsewov1s52wm2atrNRfWJsd5Ys7F5MOFS2tTrC6gKPoEruUV4vtPfugiHzfW7OSINjKSjw1IIpRMWO5YkBaD4Hr70b1aStio94G02EX"/>
</div>

    </>
  );
}
