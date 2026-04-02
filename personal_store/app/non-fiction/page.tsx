'use client';

import { useCart } from '../CartContext';
import ThemeToggle from '../ThemeToggle';

export default function Page() {
  const { totalItems } = useCart();
  return (
    <>

{/* TopNavBar */}
<nav className="fixed top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-[#1A1A2E]/80 backdrop-blur-md shadow-sm shadow-[#281900]/5">
<div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto w-full">
<div className="font-serif text-2xl font-bold italic text-[#1c1c19] dark:text-[#F0E6D3]">RAJENDRA Books</div>
<div className="hidden md:flex gap-8 items-center">
<a className="font-serif text-lg tracking-tight text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/home">Home</a>
<a className="font-serif text-lg tracking-tight text-[#7e5700] dark:text-[#D4A843] font-semibold border-b-2 border-[#7e5700] dark:border-[#D4A843] pb-1" href="/books">Books</a>
<a className="font-serif text-lg tracking-tight text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/story">About</a>
</div>
<div className="flex items-center gap-6">
<div className="relative hidden sm:block">
<input className="bg-surface-container-high border-none rounded-lg px-4 py-2 text-sm w-48 focus:ring-1 focus:ring-primary outline-none transition-all" placeholder="Search editions..." type="text"/>
</div>
<div className="flex gap-4 text-[#7e5700] dark:text-[#D4A843]">
<a className="relative hover:opacity-80 transition-all duration-300 scale-95 active:duration-150" href="/cart">
<span className="material-symbols-outlined" data-icon="shopping_bag">shopping_cart</span>
{totalItems > 0 && (
  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#7e5700] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
)}
</a>
<a className="hover:opacity-80 transition-all duration-300 scale-95 active:duration-150" href="/story">
<span className="material-symbols-outlined" data-icon="person">person</span>
</a>
<ThemeToggle />
</div>
</div>
</div>
</nav>
{/* Main Content Layout */}
<div className="flex min-h-screen pt-20">
{/* SideNavBar (Desktop) */}
<aside className="hidden lg:flex fixed left-0 top-0 h-screen w-72 flex-col p-6 z-40 bg-[#fcf9f4] dark:bg-[#1A1A2E] shadow-xl shadow-[#281900]/10 border-r-0">
<div className="mb-12 mt-20">
<h2 className="font-serif text-xl text-[#1c1c19] dark:text-[#F0E6D3]">The Collection</h2>
<p className="font-serif text-xs uppercase tracking-[0.2em] opacity-60 mt-1">Curated Editions</p>
</div>
<nav className="flex flex-col gap-2">
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all duration-300 rounded-md" href="/fiction">
<span className="material-symbols-outlined" data-icon="menu_book">menu_book</span> Fiction
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#7e5700] dark:text-[#D4A843] bg-[#7e5700]/5 rounded-md transition-all duration-300" href="/non-fiction">
<span className="material-symbols-outlined" data-icon="history_edu">history_edu</span> Non-Fiction
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all duration-300 rounded-md" href="/educational">
<span className="material-symbols-outlined" data-icon="school">school</span> Educational
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all duration-300 rounded-md" href="/bestsellers">
<span className="material-symbols-outlined" data-icon="auto_stories">auto_stories</span> Bestsellers
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all duration-300 rounded-md" href="/books">
<span className="material-symbols-outlined" data-icon="new_releases">new_releases</span> New Arrivals
                </a>
</nav>
</aside>
{/* Main Canvas */}
<main className="flex-1 lg:ml-72 p-8 md:p-12">
{/* Hero Section / Editorial Header */}
<header className="max-w-6xl mx-auto mb-20 mt-10">
<div className="flex flex-col md:flex-row gap-12 items-end">
<div className="flex-1">
<span className="font-label text-xs uppercase tracking-[0.3em] text-primary mb-4 block">The Digital Curator</span>
<h1 className="font-serif text-5xl md:text-7xl text-on-surface leading-tight font-light italic">
                            The Weight <br/>of <span className="font-bold not-italic">Reality</span>
</h1>
<p className="mt-8 font-body text-lg text-on-surface-variant max-w-lg leading-relaxed">
                            A curated assembly of the world's most profound non-fiction. From the archives of history to the intimacy of the memoir, each edition is chosen for its enduring voice.
                        </p>
</div>
<div className="hidden md:block w-1/3 aspect-[3/4] bg-surface-container-high rounded-lg overflow-hidden editorial-shadow relative group">
<img alt="Premium book cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Close-up of a luxury leather-bound book with gold embossed typography resting on a dark walnut table in a sunlit library" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFtBgP0L3JSuT8FHEncGoPDGuGXz6gXBDt7FCwEnwiho5vAnLeFpLdffH4BtRSeo0KhUAUg-J_06zah0CYagisHp3kp1LIEMtyld1I3IJB9O3dxHfLkKB9SN3Rf7gY_AKS1i9KsDKkpHwCUlkMoGeRoKPyjvTaAFRH_xN-meZSSGBRncV6HZDeolqU8oDcRMTrlLSPfqsL9IVzwfHz47BG8Kdi-k73mr7OwZwO3x1miZaZ7nXuykNxAISuzgK-tONhxJIQKHx_f8b5"/>
<div className="absolute inset-0 bg-gradient-to-t from-on-background/40 to-transparent"></div>
</div>
</div>
</header>
{/* Featured Trio (Asymmetric Grid) */}
<section className="max-w-6xl mx-auto mb-32">
<div className="grid grid-cols-1 md:grid-cols-12 gap-12">
{/* Feature 1: The Arch of Time */}
<div className="md:col-span-7 flex flex-col md:flex-row gap-8 items-center bg-surface-container-low p-8 rounded-xl group">
<div className="w-full md:w-1/2 aspect-[2/3] rounded-md overflow-hidden editorial-shadow">
<img alt="Book cover" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Artistic book cover featuring a minimalist sun rising over an ancient stone archway in sepia tones" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDKcHrDeTw_ElEydUSnV7vgBYPJNd5k_mrZ4QxRaEpVwd2kwsxnP4fK_p9q8YFHyrXboxRUsvwytIiGOIJSp5k1nSFm0dEIPdqF5E6SH4Xoqb0477j_yoMBfXCiX7-scD5iXRAN5ISqQZd7Ue3EVaiFFZWJigcZZVtUdgs8i3q4CDjhgUQgbGHZX5CKeq_-V6gYIS2EmGQweyhqxQxfRLmCsh9Ykgi33khPhWnW_cnhH6Vtpi0cv6G39CoHHKF3ya4Oemw_8pacK0s_"/>
</div>
<div className="flex-1 space-y-4">
<span className="font-label text-[10px] uppercase tracking-widest text-primary">Historical Account</span>
<h3 className="font-serif text-3xl font-bold leading-tight">The Arch of Time</h3>
<p className="font-body text-sm text-on-surface-variant leading-relaxed">
                                An exhaustive exploration of architectural shifts across centuries, mapping the rise and fall of civilizations through their monuments.
                            </p>
<a className="text-primary font-medium text-sm flex items-center gap-2 group/btn" href="/non-fiction">
                                View Edition <span className="material-symbols-outlined text-sm group-hover/btn:translate-x-1 transition-transform" data-icon="arrow_forward">arrow_forward</span>
</a>
</div>
</div>
{/* Feature 2: Velvet Evenings */}
<div className="md:col-span-5 flex flex-col gap-6 mt-12">
<div className="aspect-[4/5] bg-surface-container-high rounded-xl overflow-hidden editorial-shadow group">
<img alt="Memoir cover" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" data-alt="Moody black and white portrait of an elderly writer's hands holding a pen over a parchment notebook" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAi_L0SwHtoU9VwPeIIIDFuC2udI_rhfsyF9DrzAyZllSqqa28rdvcImmHTZx_fAGMJ238j5JUNSRIF1bNE51YRImNuaTTRcIQj1AeOdW8xqKpxuJjiXbQrMO3asIAXcEMrhSd0h57o11S-6VIBsreBn1tV1SXbepKrnRrQ7OSFzJCjMILtoVEFTgIWuU2Kxj0YtmmgZDe6ZReKpE5-9cXnHYTYEONJH1GzBIAir6IksMkzhj9sb2KhQB74oaVwfzomgc2VZxOXRHER"/>
</div>
<div className="space-y-2">
<h3 className="font-serif text-2xl font-bold">Velvet Evenings</h3>
<p className="font-body text-xs uppercase tracking-widest text-on-surface-variant">Memoirs of a Curator</p>
</div>
</div>
</div>
</section>
{/* Bento Curated Selection */}
<section className="max-w-6xl mx-auto mb-32">
<div className="flex justify-between items-baseline mb-12">
<h2 className="font-serif text-3xl italic">The Curator’s Choice</h2>
<a className="font-label text-xs uppercase tracking-widest border-b border-primary/30 pb-1 hover:border-primary transition-colors" href="/non-fiction">See all Non-Fiction</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-4 gap-8">
{/* Card 1 */}
<div className="group cursor-pointer">
<div className="aspect-[2/3] mb-6 bg-surface-container overflow-hidden rounded-md transition-all duration-500 group-hover:-translate-y-2 editorial-shadow">
<img alt="Book cover" className="w-full h-full object-cover" data-alt="Clean minimalist book design with thin serif typography and a single dried flower pressed against the cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCagNSL_UyG5R8Vt7LBlFnd4GgNfZJQcSyY5aRBoGAqFdzSet4bSzyxQAshy7sHneByiYIGgYvIKp7J0lMBv_njSgZ6zOaN4Y2Mi9j6JsPZP8cLb3VKIxQV7XVyp12QSeewdHThhi_VMaVtdoYqxhD2XwbEAeMulr8Yqj-Lg5ECCzNdRKSOtKzBWEbXxT2bZ6eDfsfbbY1KBBpy5FsAtuPVbHNll8p16TTodLJQtzy5PSr7mABiona88Wc49MIH_48PfVm0Lv1cNRQK"/>
</div>
<h4 className="font-serif text-lg font-bold">Beyond the Horizon</h4>
<p className="text-xs text-on-surface-variant font-label mt-1 uppercase tracking-wider">Geopolitical Essay</p>
<p className="text-primary font-serif italic mt-2">$42.00</p>
</div>
{/* Card 2 */}
<div className="group cursor-pointer">
<div className="aspect-[2/3] mb-6 bg-surface-container overflow-hidden rounded-md transition-all duration-500 group-hover:-translate-y-2 editorial-shadow">
<img alt="Book cover" className="w-full h-full object-cover" data-alt="Vintage library book spine texture with gold foil details and aged paper edges" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCgvxzs3ZgBBEse2ynmYnoiyRFCSjCChsfTz6G-K91loJCbfvyD127ty3tg-I8pfPQ-ASb9U-U9MggXIDIy4H-uQ4iNotYnMASOaIHBjNdtXZ76a8gPaEuiPv5lyFBitXWD7qRstVyoALJxUNXG5-hONjr1hl_GzNNea03bUCFqUdrklAPmyYwr78d6gaHvShlRnDOMH--1oWnK2SQoEHw9e7qMdQ8hVr2eMeZqtddkPTha_BnkMYQHoT8Qr3bxGPkY9sjYtVcgDGvn"/>
</div>
<h4 className="font-serif text-lg font-bold">Silk &amp; Stone</h4>
<p className="text-xs text-on-surface-variant font-label mt-1 uppercase tracking-wider">Trade Histories</p>
<p className="text-primary font-serif italic mt-2">$38.00</p>
</div>
{/* Card 3 */}
<div className="group cursor-pointer">
<div className="aspect-[2/3] mb-6 bg-surface-container overflow-hidden rounded-md transition-all duration-500 group-hover:-translate-y-2 editorial-shadow">
<img alt="Book cover" className="w-full h-full object-cover" data-alt="Modern abstract cover art with soft brush strokes in cream, charcoal, and gold leaf" src="https://lh3.googleusercontent.com/aida-public/AB6AXuClW2lINfBbUpnBVQz-ABFJz9fRSUpZgC1idGsl6HdrjPOkVTP5y4ZpMxFDWDDhcCA5Ss1JpD0g-K-SbaRo5ogJL7wafIbTF5Q7uZRvJHqtmN2LEhAa4HQVcR8R9m8GEvYLacvx2dOE6GqT1n1_atMrxl5_d0xfrEKq7Pdypdz3BsHoczD2VQhn1k1Os1NhVV9QoE6_QSXgyCl_aG3zqQigCrGvbqN_G_f9-59ma-2uVi9XSQJ5rnZq0YCQRlUODyAbqYbRsuB3POR-"/>
</div>
<h4 className="font-serif text-lg font-bold">The Silent Pulse</h4>
<p className="text-xs text-on-surface-variant font-label mt-1 uppercase tracking-wider">Scientific Memoir</p>
<p className="text-primary font-serif italic mt-2">$54.00</p>
</div>
{/* Card 4 */}
<div className="group cursor-pointer">
<div className="aspect-[2/3] mb-6 bg-surface-container overflow-hidden rounded-md transition-all duration-500 group-hover:-translate-y-2 editorial-shadow">
<img alt="Book cover" className="w-full h-full object-cover" data-alt="Bold typographic book cover for a collection of essays on dark olive background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBn-310TTgPEDlU5HcSYx94Y8RhoyZPWgGznnyAZZbxGL1zsXxtdm8iTJWVl-90mkDJ-Z8sUOAGcIBYiNVsA4WLeGtoI2X2vdt9p8E3MwnyiGyBDESbIEESkd6PP5_GSRaLhu1-j2Q5vZsehypOX4poZl0D7ri5SeyXDBCtoSebS3lMM_CvgZC1lKVMZXbBMN7X6F92sHaw791k722j32B1zdp_qqgOV1PZbKPh9Wh-sEOw5-7_I0IW0yPP5whO_QP1xmpR2EowCahp"/>
</div>
<h4 className="font-serif text-lg font-bold">Infinite Dialogues</h4>
<p className="text-xs text-on-surface-variant font-label mt-1 uppercase tracking-wider">Philosophical Essays</p>
<p className="text-primary font-serif italic mt-2">$29.00</p>
</div>
</div>
</section>
{/* Newsletter / CTA Section */}
<section className="max-w-4xl mx-auto py-24 px-8 bg-surface-container rounded-2xl text-center relative overflow-hidden">
<div className="absolute top-0 left-0 w-32 h-32 bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
<h2 className="font-serif text-4xl mb-6">Letters from the Library</h2>
<p className="font-body text-on-surface-variant mb-10 max-w-lg mx-auto">
                    Bi-weekly curations of rare findings, upcoming editions, and literary reflections delivered to your study.
                </p>
<form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing! You will receive curated literary insights soon.'); }}>
<input className="flex-1 bg-surface-bright border-none focus:ring-1 focus:ring-primary py-3 px-6 font-body text-sm rounded-lg outline-none" placeholder="Your email address" type="email" required/>
<button className="bg-gradient-to-br from-[#7e5700] to-[#c9963a] text-white font-label text-xs uppercase tracking-widest px-8 py-3 rounded-lg hover:shadow-lg transition-all active:scale-95" type="submit">
                        Subscribe
                    </button>
</form>
</section>
</main>
</div>
{/* Footer */}
<footer className="w-full mt-20 bg-[#1c1c19] dark:bg-[#0a0a14] py-12 px-8 flex flex-col items-center gap-4">
<div className="font-serif text-lg text-white">RAJENDRA Books</div>
<div className="flex gap-8 my-4">
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A] transition-colors" href="/story#contact">Privacy Policy</a>
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A] transition-colors" href="/story#contact">Terms of Service</a>
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A] transition-colors" href="/story#contact">Shipping</a>
</div>
<p className="font-sans text-xs uppercase tracking-widest text-white/50">© 2024 RAJENDRA Books. The Digital Curator.</p>
</footer>

    </>
  );
}
