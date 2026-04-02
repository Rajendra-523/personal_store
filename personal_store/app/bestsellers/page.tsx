'use client';

import { useCart } from '../CartContext';
import ThemeToggle from '../ThemeToggle';

export default function Page() {
  const { addToCart, totalItems } = useCart();
  return (
    <>

<nav className="fixed top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-[#1A1A2E]/80 backdrop-blur-md shadow-sm shadow-[#281900]/5">
<div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto w-full">
<div className="font-serif text-2xl font-bold italic text-[#1c1c19] dark:text-[#F0E6D3]">
        RAJENDRA Books
      </div>
<div className="hidden md:flex gap-8 items-center font-serif text-lg tracking-tight text-[#7e5700] dark:text-[#D4A843]">
<a className="text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/home">Home</a>
<a className="text-[#7e5700] dark:text-[#D4A843] font-semibold border-b-2 border-[#7e5700] dark:border-[#D4A843] pb-1" href="/books">Books</a>
<a className="text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/story">About</a>
</div>
<div className="flex items-center gap-6">
<a className="relative material-symbols-outlined text-[#7e5700] dark:text-[#D4A843] cursor-pointer hover:opacity-80 transition-all duration-300 scale-95 active:duration-150" href="/cart">shopping_cart{totalItems > 0 && (
  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#7e5700] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
)}</a>
<a className="material-symbols-outlined text-[#7e5700] dark:text-[#D4A843] cursor-pointer hover:opacity-80 transition-all duration-300 scale-95 active:duration-150" href="/story">person</a>
<ThemeToggle />
</div>
</div>
</nav>
<aside className="fixed left-0 top-0 h-screen hidden xl:flex flex-col p-6 z-40 bg-[#fcf9f4] dark:bg-[#1A1A2E] shadow-xl h-full w-72 border-r-0 pt-24">
<div className="mb-10">
<h2 className="font-serif text-xl text-[#1c1c19] dark:text-[#F0E6D3]">The Collection</h2>
<p className="font-serif text-xs uppercase tracking-widest opacity-60">Curated Editions</p>
</div>
<div className="flex flex-col gap-2">
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300 rounded-md" href="/fiction">
<span className="material-symbols-outlined">menu_book</span> Fiction
      </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300 rounded-md" href="/non-fiction">
<span className="material-symbols-outlined">history_edu</span> Non-Fiction
      </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300 rounded-md" href="/educational">
<span className="material-symbols-outlined">school</span> Educational
      </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#7e5700] dark:text-[#D4A843] bg-[#7e5700]/5 rounded-md ease-in-out duration-300" href="/bestsellers">
<span className="material-symbols-outlined">auto_stories</span> Bestsellers
      </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300 rounded-md" href="/books">
<span className="material-symbols-outlined">new_releases</span> New Arrivals
      </a>
</div>
</aside>
<main className="xl:ml-72 pt-28 px-6 md:px-12 lg:px-20 pb-20">
<header className="mb-20">
<div className="flex flex-col gap-4">
<span className="font-label text-xs uppercase tracking-[0.2em] text-primary font-medium">LITERARY EXCELLENCE</span>
<h1 className="font-headline text-5xl md:text-7xl font-bold tracking-tight text-on-surface">The Bestsellers</h1>
<p className="font-body text-xl text-on-surface-variant max-w-2xl leading-relaxed mt-4 italic">
          A definitive selection of the world's most sought-after narratives, curated for the discerning reader who values both substance and craftsmanship.
        </p>
</div>
</header>
<section className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
<div className="lg:col-span-8 group relative overflow-hidden bg-surface-container rounded-lg p-8 md:p-16 flex flex-col md:flex-row items-center gap-12 transition-all duration-500 hover:shadow-2xl hover:shadow-primary/5">
<div className="relative w-full md:w-1/2 aspect-[3/4] shadow-2xl rounded-sm overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-700">
<img alt="Verdant Legacy Book" className="w-full h-full object-cover" data-alt="Luxurious vintage hardback book with dark green cover and gold ornate patterns resting on a rustic wooden table in a dimly lit library" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY3Elq__6EB-Cj0MIQEY9krnbwZKoMkLgbWUz3YX-O8dB-FoKbllv6ewhKN8xGLGBxwZnWiae8KocN8TvlfdErtgFkQXYvdpi7dmtjb6FrpmxvklQFU4jiIlPlm8cqosXooGetAtcCzEau0Q90rD1jHAxp2SF28vVeXMRxhfzf-mmyKeYwTihikOroxSZIFzhk_gr_MVuUY0UICDdStIHRMDu02fU-CNu-3-LE0ymiIESzVxfds0pH0k2LwNoQY5uUbWqiP-g929lG"/>
<div className="absolute top-4 left-4 gold-foil-gradient text-on-primary text-[10px] font-bold tracking-[0.2em] px-3 py-1 rounded-sm uppercase">#1 Bestseller</div>
</div>
<div className="w-full md:w-1/2 flex flex-col gap-6">
<h3 className="font-headline text-4xl text-on-surface leading-tight">Verdant Legacy</h3>
<p className="font-label text-sm uppercase tracking-widest text-on-surface-variant">ELARA VANCE • HISTORICAL FICTION</p>
<p className="font-body text-on-surface-variant leading-relaxed">
            "A masterpiece of atmospheric storytelling that lingers long after the final page is turned." — The Literary Review
          </p>
<div className="flex items-center gap-4 mt-4">
<button className="gold-foil-gradient text-on-primary font-medium px-8 py-3 rounded-lg hover:opacity-90 transition-all" onClick={() => addToCart({ id: 'verdant-legacy', title: 'Verdant Legacy', author: 'Elara Vance', price: '$48.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBY3Elq__6EB-Cj0MIQEY9krnbwZKoMkLgbWUz3YX-O8dB-FoKbllv6ewhKN8xGLGBxwZnWiae8KocN8TvlfdErtgFkQXYvdpi7dmtjb6FrpmxvklQFU4jiIlPlm8cqosXooGetAtcCzEau0Q90rD1jHAxp2SF28vVeXMRxhfzf-mmyKeYwTihikOroxSZIFzhk_gr_MVuUY0UICDdStIHRMDu02fU-CNu-3-LE0ymiIESzVxfds0pH0k2LwNoQY5uUbWqiP-g929lG', category: 'Historical Fiction' })}>Purchase Edition</button>
<button className="text-primary font-medium border-b border-primary/20 hover:border-primary transition-all pb-1" onClick={() => alert('Excerpt: "The garden stretched beyond the horizon, each leaf a testament to centuries of careful nurture..."')}>Read Excerpt</button>
</div>
</div>
</div>
<div className="lg:col-span-4 flex flex-col gap-8">
<div className="bg-surface-container-high p-8 rounded-lg flex flex-col justify-between h-full hover:bg-surface-container-highest transition-colors cursor-pointer group" onClick={() => alert('The Silent Curator\nby Unknown Author\nPsychological Thriller — $42.00\n\nThe mystery of a gallery where the art remembers those who view it.')}>
<div className="flex flex-col gap-4">
<span className="font-label text-xs tracking-widest text-primary font-bold">MONTHLY HIGHLIGHT</span>
<h4 className="font-headline text-2xl text-on-surface">The Silent Curator</h4>
<p className="text-sm text-on-surface-variant line-clamp-3">The mystery of a gallery where the art remembers those who view it. A psychological thriller for the ages.</p>
</div>
<div className="mt-8 flex justify-between items-end">
<span className="font-headline italic text-2xl">$42.00</span>
<span className="material-symbols-outlined text-primary transform group-hover:translate-x-2 transition-transform">arrow_forward</span>
</div>
</div>
<div className="bg-on-background p-8 rounded-lg flex flex-col justify-between h-full text-surface cursor-pointer group" onClick={() => alert('Echoes of the Past\nLegacy Collection — $58.00\n\nAn archival journey through the lost letters of a 19th-century diplomat discovered in a hidden cellar.')}>
<div className="flex flex-col gap-4">
<span className="font-label text-xs tracking-widest text-tertiary-fixed font-bold">LEGACY COLLECTION</span>
<h4 className="font-headline text-2xl">Echoes of the Past</h4>
<p className="text-sm opacity-80 line-clamp-3">An archival journey through the lost letters of a 19th-century diplomat discovered in a hidden cellar.</p>
</div>
<div className="mt-8 flex justify-between items-end">
<span className="font-headline italic text-2xl text-primary-fixed">$58.00</span>
<span className="material-symbols-outlined text-primary-fixed transform group-hover:translate-x-2 transition-transform">arrow_forward</span>
</div>
</div>
</div>
</section>
<section className="mb-20">
<div className="flex justify-between items-end mb-12">
<h2 className="font-headline text-3xl text-on-surface">Trending Categories</h2>
<a className="font-label text-xs uppercase tracking-widest text-primary font-bold hover:opacity-80" href="/books">View All Genres</a>
</div>
<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
<a className="bg-surface-container-low p-10 rounded-lg text-center hover:bg-surface-container-high transition-all cursor-pointer block" href="/fiction">
<span className="material-symbols-outlined text-4xl mb-4 text-primary">ink_pen</span>
<p className="font-label text-xs tracking-widest uppercase">Poetry</p>
</a>
<a className="bg-surface-container-low p-10 rounded-lg text-center hover:bg-surface-container-high transition-all cursor-pointer block" href="/non-fiction">
<span className="material-symbols-outlined text-4xl mb-4 text-primary">landscape</span>
<p className="font-label text-xs tracking-widest uppercase">Travel</p>
</a>
<a className="bg-surface-container-low p-10 rounded-lg text-center hover:bg-surface-container-high transition-all cursor-pointer block" href="/non-fiction">
<span className="material-symbols-outlined text-4xl mb-4 text-primary">palette</span>
<p className="font-label text-xs tracking-widest uppercase">Fine Art</p>
</a>
<a className="bg-surface-container-low p-10 rounded-lg text-center hover:bg-surface-container-high transition-all cursor-pointer block" href="/non-fiction">
<span className="material-symbols-outlined text-4xl mb-4 text-primary">history</span>
<p className="font-label text-xs tracking-widest uppercase">Chronicles</p>
</a>
</div>
</section>
<section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
<div className="group cursor-pointer">
<div className="aspect-[2/3] bg-surface-container-highest rounded-sm overflow-hidden mb-6 relative">
<img alt="Book cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Minimalist book cover featuring a single gold feather floating against a textured ivory paper background, soft studio lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCUUx7OEPdvXay1UQ-zSGubD7qB6cwXCCC4fcasXGs5n-O5sIiPxeki28VbZj6lwA9Iza2qNQmgNd4JkLiizVB13cYEHSW5L9v-g4pz6lbAfkgIujLcMgXDb1Z1vkpwlmCi49q0BxSMb4UH17iKiOt0vWR3TNKi_InZOhLvH6mypfLViWhyhOwobBHJgL9G8QjiUgSak4nGM_vXoocF5Mr6ItGoqeQHEt3L5BdWhHaoz6mC0YlIfmLjdyOY0DUZ-_hpUmMtb4Xy3vXQ"/>
<div className="absolute bottom-4 left-4 bg-surface/90 glass-effect px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase">Top Rated</div>
</div>
<h3 className="font-headline text-xl mb-2 text-on-surface">The Alchemist's Shadow</h3>
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-4">Julian Thorne • Fantasy</p>
<div className="flex justify-between items-center">
<span className="font-headline text-lg">$34.90</span>
<button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors" onClick={() => addToCart({ id: 'alchemists-shadow', title: "The Alchemist's Shadow", author: 'Julian Thorne', price: '$34.90', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCUUx7OEPdvXay1UQ-zSGubD7qB6cwXCCC4fcasXGs5n-O5sIiPxeki28VbZj6lwA9Iza2qNQmgNd4JkLiizVB13cYEHSW5L9v-g4pz6lbAfkgIujLcMgXDb1Z1vkpwlmCi49q0BxSMb4UH17iKiOt0vWR3TNKi_InZOhLvH6mypfLViWhyhOwobBHJgL9G8QjiUgSak4nGM_vXoocF5Mr6ItGoqeQHEt3L5BdWhHaoz6mC0YlIfmLjdyOY0DUZ-_hpUmMtb4Xy3vXQ', category: 'Fantasy' })}>
<span className="material-symbols-outlined text-lg">add_shopping_cart</span>
</button>
</div>
</div>
<div className="group cursor-pointer">
<div className="aspect-[2/3] bg-surface-container-highest rounded-sm overflow-hidden mb-6 relative">
<img alt="Book cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="Moody black and white book cover showing a distant lonely lighthouse on a rocky cliff under a stormy dark sky" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZG28uuWPPZBVkeJVsGrecFX9-4zJF4zI-MU45NwhTPGLRw2tpjkefxXHC-gPdGhVCXWDo2vEeLYzVm87T_JfhmiohrlIZAz6PO2kwSSbr6FiQpSwCgRhrLRngJVCCe2mIHLXwuXZaK1ngAaEtajWqhe_iAH68hMBhhhDpolUi2ugcQnlbJXaOvOGKw84MME-6vdeg_mU266h8MqPGrrV2Xi37MYgzgw66JRoKltnARLk-YbJmnx0y1biaBYr-Cp3lb1qpS0lMiFXk"/>
<div className="absolute bottom-4 left-4 bg-surface/90 glass-effect px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase">Bestseller</div>
</div>
<h3 className="font-headline text-xl mb-2 text-on-surface">Ocean of Whispers</h3>
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-4">Sarah Brighton • Thriller</p>
<div className="flex justify-between items-center">
<span className="font-headline text-lg">$29.00</span>
<button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors" onClick={() => addToCart({ id: 'ocean-whispers', title: 'Ocean of Whispers', author: 'Sarah Brighton', price: '$29.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDZG28uuWPPZBVkeJVsGrecFX9-4zJF4zI-MU45NwhTPGLRw2tpjkefxXHC-gPdGhVCXWDo2vEeLYzVm87T_JfhmiohrlIZAz6PO2kwSSbr6FiQpSwCgRhrLRngJVCCe2mIHLXwuXZaK1ngAaEtajWqhe_iAH68hMBhhhDpolUi2ugcQnlbJXaOvOGKw84MME-6vdeg_mU266h8MqPGrrV2Xi37MYgzgw66JRoKltnARLk-YbJmnx0y1biaBYr-Cp3lb1qpS0lMiFXk', category: 'Thriller' })}>
<span className="material-symbols-outlined text-lg">add_shopping_cart</span>
</button>
</div>
</div>
<div className="group cursor-pointer">
<div className="aspect-[2/3] bg-surface-container-highest rounded-sm overflow-hidden mb-6 relative">
<img alt="Book cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="A vintage leather-bound book with cracked texture and embossed gold lettering titled 'Ancient Wisdom', warm sunbeams filtering onto the cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKbkEtom4ahSWuhF82WdkYymHLC2X_ghVjH_BFRjXfdZTtifK_O-YcPrv_pkQS6b0Y4mQCDnYqXBgaNTj9TNsIXLY3Fh0-hzl4MZk2L1LyLuEAlaZAmGuxTQcUoPWiQ41r0pMdLuBVFmz4HT7KzX2D9ujZKqOze2zRL7bLuPY7vor8DMtlg2FOH_SeW1EQS0R6Ss52iDDDLj-yrhkPERVmm2oI5WHm4hQbLuT_anzkPAwZ5Z1WbjSRjmI0YHedKSA3O0hy58s18zVm"/>
<div className="absolute bottom-4 left-4 bg-surface/90 glass-effect px-4 py-2 rounded-full text-[10px] font-bold tracking-widest uppercase">New Release</div>
</div>
<h3 className="font-headline text-xl mb-2 text-on-surface">The Gilded Atlas</h3>
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-4">Marcus Reed • Cartography</p>
<div className="flex justify-between items-center">
<span className="font-headline text-lg">$65.00</span>
<button className="w-10 h-10 rounded-full bg-surface-container-highest flex items-center justify-center hover:bg-primary hover:text-on-primary transition-colors" onClick={() => addToCart({ id: 'gilded-atlas', title: 'The Gilded Atlas', author: 'Marcus Reed', price: '$65.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKbkEtom4ahSWuhF82WdkYymHLC2X_ghVjH_BFRjXfdZTtifK_O-YcPrv_pkQS6b0Y4mQCDnYqXBgaNTj9TNsIXLY3Fh0-hzl4MZk2L1LyLuEAlaZAmGuxTQcUoPWiQ41r0pMdLuBVFmz4HT7KzX2D9ujZKqOze2zRL7bLuPY7vor8DMtlg2FOH_SeW1EQS0R6Ss52iDDDLj-yrhkPERVmm2oI5WHm4hQbLuT_anzkPAwZ5Z1WbjSRjmI0YHedKSA3O0hy58s18zVm', category: 'Cartography' })}>
<span className="material-symbols-outlined text-lg">add_shopping_cart</span>
</button>
</div>
</div>
</section>
</main>
<footer className="w-full mt-20 bg-[#1c1c19] dark:bg-[#0a0a14] py-12 px-8 flex flex-col items-center gap-4">
<div className="font-serif text-lg text-white">RAJENDRA Books</div>
<nav className="flex gap-8 mb-4">
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A]" href="/story#contact">Privacy Policy</a>
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A]" href="/story#contact">Terms of Service</a>
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A]" href="/story#contact">Shipping</a>
</nav>
<p className="font-sans text-xs uppercase tracking-widest text-white/50">© 2024 RAJENDRA Books. The Digital Curator.</p>
</footer>

    </>
  );
}
