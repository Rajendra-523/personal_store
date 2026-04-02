'use client';

import { useCart } from '../CartContext';

export default function Page() {
  const { addToCart, totalItems } = useCart();

  return (
    <>

{/* Top Navigation Bar */}
<nav className="fixed top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-[#1A1A2E]/80 backdrop-blur-xl shadow-[0_4px_24px_rgba(40,25,0,0.06)]">
<div className="flex justify-between items-center px-8 py-6 max-w-full">
<div className="text-2xl font-serif font-bold text-[#7e5700] dark:text-[#D4A843] tracking-tight">
                RAJENDRA Books
            </div>
<div className="hidden md:flex items-center space-x-10 font-serif tracking-tight">
<a className="text-[#1c1c19] dark:text-[#F0E6D3] opacity-80 hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/home">Home</a>
<a className="text-[#7e5700] dark:text-[#D4A843] border-b-2 border-[#7e5700] dark:border-[#D4A843] pb-1" href="/books">Books</a>
<a className="text-[#1c1c19] dark:text-[#F0E6D3] opacity-80 hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/story">About</a>
<a className="text-[#1c1c19] dark:text-[#F0E6D3] opacity-80 hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/story#contact">Contact</a>
</div>
<div className="flex items-center space-x-6">
<button className="material-symbols-outlined text-[#7e5700] dark:text-[#D4A843] scale-95 duration-200 ease-in-out hover:opacity-70" onClick={() => { const el = document.querySelector('header'); if (el) el.scrollIntoView({ behavior: 'smooth' }); }}>search</button>
<a className="relative material-symbols-outlined text-[#7e5700] dark:text-[#D4A843] scale-95 duration-200 ease-in-out hover:opacity-70" href="/cart">shopping_cart{totalItems > 0 && (
  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#7e5700] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
)}</a>
<button className="material-symbols-outlined text-[#7e5700] dark:text-[#D4A843] scale-95 duration-200 ease-in-out hover:opacity-70" onClick={() => document.documentElement.classList.toggle('dark')}>contrast</button>
</div>
</div>
</nav>
<main className="pt-32 pb-24 px-8 max-w-screen-2xl mx-auto">
{/* Header Section */}
<header className="text-center mb-20">
<span className="font-label text-xs tracking-[0.2em] text-primary uppercase mb-4 block">Our Curated Archive</span>
<h1 className="font-headline text-5xl md:text-7xl text-on-surface mb-2 animated-underline inline-block cursor-default">
                The Collection
            </h1>
</header>
{/* Category Filters */}
<div className="flex flex-wrap justify-center gap-4 mb-16 px-4">
<a className="px-6 py-2 rounded-full bg-primary text-on-primary font-label text-xs tracking-widest uppercase transition-all duration-300 shadow-sm" href="/books">All</a>
<a className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-all duration-300" href="/fiction">Fiction</a>
<a className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-all duration-300" href="/non-fiction">Non-Fiction</a>
<a className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-all duration-300" href="/educational">Educational</a>
<a className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-all duration-300" href="/bestsellers">Bestsellers</a>
<a className="px-6 py-2 rounded-full bg-surface-container-highest text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-all duration-300" href="/books">New Arrivals</a>
</div>
{/* Books Grid */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-10">
{/* Book Card 1 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC66OyQsC8Rr_z1vfVIGE-9hhqWa1aPKf4dElyIjGbAcESq1h8aNGnRAxpY0FOzsuTpEyYrCi1mCTdbSApgU_hUoJp9FLOBVqQgBbl5aAZL3qKg256kEqI2HN8NleEj6n8Pq620lr-fkjq7zOmmXUtK5cDeg1W_5HziaEDZFL3GJqhM6jIpt6m9gwLVzHrU4dvprHCj6hyuIx9Eq0ipkkaG8YrsstBpc0jQJHzksAGR5ifIT3NvdixFs66PFgdTOMRo7Tnsh1VPv-kS"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('Echoes of the Silent Valley\nby Marcus Devereaux\nModern Fiction — $34.00\n\nA haunting novel set in the mist-covered valleys of southern Italy.')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'echoes-silent-valley', title: 'Echoes of the Silent Valley', author: 'Marcus Devereaux', price: '$34.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC66OyQsC8Rr_z1vfVIGE-9hhqWa1aPKf4dElyIjGbAcESq1h8aNGnRAxpY0FOzsuTpEyYrCi1mCTdbSApgU_hUoJp9FLOBVqQgBbl5aAZL3qKg256kEqI2HN8NleEj6n8Pq620lr-fkjq7zOmmXUtK5cDeg1W_5HziaEDZFL3GJqhM6jIpt6m9gwLVzHrU4dvprHCj6hyuIx9Eq0ipkkaG8YrsstBpc0jQJHzksAGR5ifIT3NvdixFs66PFgdTOMRo7Tnsh1VPv-kS', category: 'Modern Fiction' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Modern Fiction</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.9</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">Echoes of the Silent Valley</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">MARCUS DEVEREAUX</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$34.00</span>
</div>
</div>
</div>
{/* Book Card 2 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjzgAFw8T7Qn6MqeWGjtKEpwQ02cJWGjv-ILjFHHq4-aBD-bSvA0RPipswteHc4c7brHDRUrPe1zqapq4HlVHvlMUwP2ZqHmp_lIYbFunnvS8_mMsNPMSm5rv46frYYvDzwsEgIZXmRn23iyn0CSr49gpdHX-pUnM4E2VPPZ_P8OPM5PVW3XNyz8DmH0ftPqve0bL-9IUfMPQD7N59-e1eK6VBj8c6mWbfZohBBZ1fwOLdAiwdMHGRM2u1jcQfhAILEkMcw1nIG3nf"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('The Curator\'s Journal\nby Elara Vance\nBiography — $48.00\n\nA memoir of rare book collecting and the stories behind the shelves.')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'curators-journal', title: "The Curator's Journal", author: 'Elara Vance', price: '$48.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDjzgAFw8T7Qn6MqeWGjtKEpwQ02cJWGjv-ILjFHHq4-aBD-bSvA0RPipswteHc4c7brHDRUrPe1zqapq4HlVHvlMUwP2ZqHmp_lIYbFunnvS8_mMsNPMSm5rv46frYYvDzwsEgIZXmRn23iyn0CSr49gpdHX-pUnM4E2VPPZ_P8OPM5PVW3XNyz8DmH0ftPqve0bL-9IUfMPQD7N59-e1eK6VBj8c6mWbfZohBBZ1fwOLdAiwdMHGRM2u1jcQfhAILEkMcw1nIG3nf', category: 'Biography' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Biography</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">5.0</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">The Curator's Journal</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">ELARA VANCE</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$48.00</span>
</div>
</div>
</div>
{/* Book Card 3 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCOlcYvXS6dlPJaUgNH8BU_WDgPIt-ypgLxkQzbQq_u8iHMYDWOwdIdhdKauDrlUAbjE_nE6tgtxFNGmpDL5_9dcINjjkiqjepnB3OOqvZxioWANz463hQR50Ry_KcIPVQNWdVNJGq_g_XfSEyV5xvzFt3-tBXiiUDugV7O-vbWgoHSwr7FNIn_HiyIEcozmveLwfJ1Cdq4elKvy1MTnwMgZ8nnxB6NXw2-We3l2faPhvfvHCMgf7jo4DMNbw9ecEChA5FeUqYnJfBW"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('Stillness in Chaos\nby Jonathan Reed\nPhilosophy — $29.00\n\nA meditative inquiry into finding peace amid modern turmoil.')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'stillness-chaos', title: 'Stillness in Chaos', author: 'Jonathan Reed', price: '$29.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCOlcYvXS6dlPJaUgNH8BU_WDgPIt-ypgLxkQzbQq_u8iHMYDWOwdIdhdKauDrlUAbjE_nE6tgtxFNGmpDL5_9dcINjjkiqjepnB3OOqvZxioWANz463hQR50Ry_KcIPVQNWdVNJGq_g_XfSEyV5xvzFt3-tBXiiUDugV7O-vbWgoHSwr7FNIn_HiyIEcozmveLwfJ1Cdq4elKvy1MTnwMgZ8nnxB6NXw2-We3l2faPhvfvHCMgf7jo4DMNbw9ecEChA5FeUqYnJfBW', category: 'Philosophy' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Philosophy</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.7</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">Stillness in Chaos</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">JONATHAN REED</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$29.00</span>
</div>
</div>
</div>
{/* Book Card 4 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA3PtuKmxXol8RFOU88yLYxEumda6L1UTcUetjbL7QUXIAYTftecemH2hVZZgcmmU5InBz8dPgxEo3yHLIwT5gTl2Cq-D-R3gRLW-mkCosl7EF4_d7SxRb_Z2YQljUq95KAu_mL5hinsThgI_Ad_daZXlbObxjLWUkwCY-Y3OMyYqKgBjgJh72cNqOsUhpEmzunE2SpcivqMs2CNM-JxUdPXeAYLHlNc9Ntf9HvaOaV76Klxp_ItoKjAmoCGTKCOEOaGp1WkuMwaK6Q"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('Whispers of the Wind\nby Sarah Lancaster\nPoetry — $22.50\n\nA stunning collection of verse inspired by the natural world.')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'whispers-wind', title: 'Whispers of the Wind', author: 'Sarah Lancaster', price: '$22.50', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA3PtuKmxXol8RFOU88yLYxEumda6L1UTcUetjbL7QUXIAYTftecemH2hVZZgcmmU5InBz8dPgxEo3yHLIwT5gTl2Cq-D-R3gRLW-mkCosl7EF4_d7SxRb_Z2YQljUq95KAu_mL5hinsThgI_Ad_daZXlbObxjLWUkwCY-Y3OMyYqKgBjgJh72cNqOsUhpEmzunE2SpcivqMs2CNM-JxUdPXeAYLHlNc9Ntf9HvaOaV76Klxp_ItoKjAmoCGTKCOEOaGp1WkuMwaK6Q', category: 'Poetry' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Poetry</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.8</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">Whispers of the Wind</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">SARAH LANCASTER</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$22.50</span>
</div>
</div>
</div>
{/* Book Card 5 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVH1zeStICurpnOQftUnPLy8Ar7p7YKdinzUIQs4dyXqewU-Oilp6dbNt2EChGnE2Vigkdw62T0dDTLiBJEDaHRzagKjBuG90tTiQ5MRLut8tKfVRTDBWt6gamoblDoH8QE6DnaKz7gfp4v6Cl1a_nhki0_Os883hNpT63Q0Qicbsx5B-F2HB0eyRG1T844EQePjU3A6ib4oUGfLhofZFh8rkRq79id7kgxCf2UTbqlo_-2-xpMRgAMF1yBfjuvKdZ48IB61NCN1Cs"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('The Antiquarian\'s Legacy\nby Henry Blackwood\nClassics — $55.00\n\nA beautifully restored edition of timeless literary masterworks.')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'antiquarians-legacy', title: "The Antiquarian's Legacy", author: 'Henry Blackwood', price: '$55.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCVH1zeStICurpnOQftUnPLy8Ar7p7YKdinzUIQs4dyXqewU-Oilp6dbNt2EChGnE2Vigkdw62T0dDTLiBJEDaHRzagKjBuG90tTiQ5MRLut8tKfVRTDBWt6gamoblDoH8QE6DnaKz7gfp4v6Cl1a_nhki0_Os883hNpT63Q0Qicbsx5B-F2HB0eyRG1T844EQePjU3A6ib4oUGfLhofZFh8rkRq79id7kgxCf2UTbqlo_-2-xpMRgAMF1yBfjuvKdZ48IB61NCN1Cs', category: 'Classics' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Classics</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.9</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">The Antiquarian's Legacy</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">HENRY BLACKWOOD</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$55.00</span>
</div>
</div>
</div>
{/* Book Card 6 (Bestseller) */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<div className="absolute top-4 left-0 bg-primary text-on-primary px-3 py-1 font-label text-[10px] tracking-widest uppercase z-10">Bestseller</div>
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBGY_Bt-Jd-xz15dnJYZrN1FVdTl6bEg67dtM3qvHbV6e7Cbb8bUtVfL8RN_rr_AuwO2LCQdLcSMLOoWEAWmUpzI4zWEfKsCocoS5cf4EJwhmagaXMMRofp5Av4N8CRDOTCXBtMJbZuXKCWcWydFWz8_FtyKuDCiX97ZERv7C8daqrjwrFz7A30Ly6L2xxqywF3XO_hWOB3Gb02_eFy8GmMRCCKvfjwlUrs9hGK7P0Va9ZvlVtgUjG5LoGSSBMNkrItclvdYFhh-PJC"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('Design for the Soul\nby Julia Martins\nNon-Fiction — $42.00')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'design-soul', title: 'Design for the Soul', author: 'Julia Martins', price: '$42.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBGY_Bt-Jd-xz15dnJYZrN1FVdTl6bEg67dtM3qvHbV6e7Cbb8bUtVfL8RN_rr_AuwO2LCQdLcSMLOoWEAWmUpzI4zWEfKsCocoS5cf4EJwhmagaXMMRofp5Av4N8CRDOTCXBtMJbZuXKCWcWydFWz8_FtyKuDCiX97ZERv7C8daqrjwrFz7A30Ly6L2xxqywF3XO_hWOB3Gb02_eFy8GmMRCCKvfjwlUrs9hGK7P0Va9ZvlVtgUjG5LoGSSBMNkrItclvdYFhh-PJC', category: 'Non-Fiction' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Non-Fiction</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">5.0</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">Design for the Soul</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">JULIA MARTINS</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$42.00</span>
</div>
</div>
</div>
{/* Book Card 7 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqqlssxwySsNRXmvXcpaYiy-IlCMMdkPFAJLHDFvm8ubDYZO-d05n5mTu09lydOB4hLH_Wxx4FjkbzCVYffmfsoIV6DZVfmAENdTAwNExkYCJkk_EnUI92EeoTYqvQpoysSuWqrr-aFxuZjas2jzLqlTJN6z9oDhekr23NyxhXaR_TgxzdJZq6VqXroEA0sTvR7IT6iW529Xdlvsfrfz6YkMQzImWhRTnMFygVKoWpyBOgelU2JaXZxRXptvkDyvmrq6Dpx6THm6X6"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('The Architecture of Thought\nby Prof. Simon Weiss\nEducational — $62.00')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'architecture-thought', title: 'The Architecture of Thought', author: 'Prof. Simon Weiss', price: '$62.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAqqlssxwySsNRXmvXcpaYiy-IlCMMdkPFAJLHDFvm8ubDYZO-d05n5mTu09lydOB4hLH_Wxx4FjkbzCVYffmfsoIV6DZVfmAENdTAwNExkYCJkk_EnUI92EeoTYqvQpoysSuWqrr-aFxuZjas2jzLqlTJN6z9oDhekr23NyxhXaR_TgxzdJZq6VqXroEA0sTvR7IT6iW529Xdlvsfrfz6YkMQzImWhRTnMFygVKoWpyBOgelU2JaXZxRXptvkDyvmrq6Dpx6THm6X6', category: 'Educational' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Educational</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.6</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">The Architecture of Thought</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">PROF. SIMON WEISS</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$62.00</span>
</div>
</div>
</div>
{/* Book Card 8 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXKS9AD1XOU4y_rhOEw5TdIRUbP22oFdGHrKQlfJuXtzKuU4QXlpsOSGDyDgJjm-jNub3hiEH6m5kZDP9RmJnVmngrPqW8Wa89-3RSXNbHUUKGmFmvnScGO1YRUqpcW9ccn8ShPX2MFmMOhw9osFzztLyOJ1tBWnEFw1ctD2ORNiw68wYoJ_LfCgqLQiH3z5SmoslV-gRQWZ-8hZu5sffUv4PPRSKK__TxMYPXUMIE7Oi_2C1dfdVnt7NUHdyxeKRPohnGQjqZCM00"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('Velvet Evenings\nby Claire Fontanne\nContemporary — $28.00')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'velvet-evenings', title: 'Velvet Evenings', author: 'Claire Fontanne', price: '$28.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXKS9AD1XOU4y_rhOEw5TdIRUbP22oFdGHrKQlfJuXtzKuU4QXlpsOSGDyDgJjm-jNub3hiEH6m5kZDP9RmJnVmngrPqW8Wa89-3RSXNbHUUKGmFmvnScGO1YRUqpcW9ccn8ShPX2MFmMOhw9osFzztLyOJ1tBWnEFw1ctD2ORNiw68wYoJ_LfCgqLQiH3z5SmoslV-gRQWZ-8hZu5sffUv4PPRSKK__TxMYPXUMIE7Oi_2C1dfdVnt7NUHdyxeKRPohnGQjqZCM00', category: 'Contemporary' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Contemporary</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.5</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">Velvet Evenings</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">CLAIRE FONTANNE</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$28.00</span>
</div>
</div>
</div>
{/* Book Card 9 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDPnvuiVRTfYcDyrHbNDSAcIssIsUMGPHAWuwNxy7DL7kDVC2cxYf3EN3cmCPhG8tv6_8GL3yeo26Qnj9hrKQXhlo18PSCbXuz_kX3MvMkhyD1T9JxgAAO7zISWjZc5d_Dt5afOrbKZq47cD53XkAxU0vGfvMTX9_rb0kYPuQJ5w1BTThnrv_4bOXkYFXYMPY-P32-YRujesCvpiztkLecSqZrBE1S_HJaWi5rKzY7GMN1b_LYqzcSTdnV7DfQSJUCRnzgpcJvOZDug"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('The Morning Tide\nby Oliver T. Sykes\nFiction — $31.00')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'morning-tide', title: 'The Morning Tide', author: 'Oliver T. Sykes', price: '$31.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPnvuiVRTfYcDyrHbNDSAcIssIsUMGPHAWuwNxy7DL7kDVC2cxYf3EN3cmCPhG8tv6_8GL3yeo26Qnj9hrKQXhlo18PSCbXuz_kX3MvMkhyD1T9JxgAAO7zISWjZc5d_Dt5afOrbKZq47cD53XkAxU0vGfvMTX9_rb0kYPuQJ5w1BTThnrv_4bOXkYFXYMPY-P32-YRujesCvpiztkLecSqZrBE1S_HJaWi5rKzY7GMN1b_LYqzcSTdnV7DfQSJUCRnzgpcJvOZDug', category: 'Fiction' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">Fiction</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.9</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">The Morning Tide</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">OLIVER T. SYKES</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$31.00</span>
</div>
</div>
</div>
{/* Book Card 10 */}
<div className="group book-card-hover">
<div className="relative aspect-[2/3] mb-6 overflow-hidden bg-surface-container-low shadow-[0_12px_40px_rgba(40,25,0,0.08)] rounded-lg">
<img alt="Book Cover" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCvXvMeuBLNvYF90s2plBjVmA8NR45-flwfJbVgE1Cq0tVWK-N7qiefzzNDIHhRPYab7fRsseh-dUUl_9onbSjJ0Bv4ZgjV827-zazAddqJfD-WcWkQO6Hjk0V5yOtavkVR1BC44O5SDxlq1_bwMf6UcHe-5Sdm9SMA-t4FBmX2cqjn9IGiGfGDxqK_CswW-gaKAR16stjlPGACY7VyE7Helye8u5QA7nTUG9JaEqDGopCt8kGNOPblcIOqfaVsoDBjsJOl9YgYoDmw"/>
<div className="overlay absolute inset-0 bg-on-surface/40 backdrop-blur-sm transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
<button className="w-40 py-2 bg-primary text-on-primary font-label text-xs tracking-widest uppercase hover:bg-primary-container transition-colors" onClick={() => alert('Imperial Shadows\nby Dr. Alicia Kane\nHistory — $39.00')}>Quick View</button>
<button className="w-40 py-2 bg-surface text-on-surface font-label text-xs tracking-widest uppercase hover:bg-surface-container-high transition-colors" onClick={() => addToCart({ id: 'imperial-shadows', title: 'Imperial Shadows', author: 'Dr. Alicia Kane', price: '$39.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvXvMeuBLNvYF90s2plBjVmA8NR45-flwfJbVgE1Cq0tVWK-N7qiefzzNDIHhRPYab7fRsseh-dUUl_9onbSjJ0Bv4ZgjV827-zazAddqJfD-WcWkQO6Hjk0V5yOtavkVR1BC44O5SDxlq1_bwMf6UcHe-5Sdm9SMA-t4FBmX2cqjn9IGiGfGDxqK_CswW-gaKAR16stjlPGACY7VyE7Helye8u5QA7nTUG9JaEqDGopCt8kGNOPblcIOqfaVsoDBjsJOl9YgYoDmw', category: 'History' })}>Add to Cart</button>
</div>
</div>
<div className="space-y-1">
<div className="flex justify-between items-start">
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1">History</p>
<div className="flex items-center">
<span className="material-symbols-outlined text-[14px] text-primary" >star</span>
<span className="text-[10px] font-label ml-1">4.8</span>
</div>
</div>
<h3 className="font-headline text-xl text-on-surface leading-tight mb-1">Imperial Shadows</h3>
<p className="text-[11px] font-label tracking-[0.15em] text-on-surface uppercase opacity-70">DR. ALICIA KANE</p>
<div className="pt-2 flex items-center justify-between">
<span className="text-primary font-serif font-bold text-lg">$39.00</span>
</div>
</div>
</div>
</div>
{/* Pagination */}
<div className="mt-24 flex items-center justify-center space-x-4">
<button className="material-symbols-outlined p-2 text-on-surface-variant hover:text-primary transition-colors" onClick={() => alert('You are on the first page.')}>chevron_left</button>
<span className="px-4 py-2 border-b-2 border-primary text-primary font-label text-sm cursor-pointer">01</span>
<span className="px-4 py-2 text-on-surface-variant hover:text-primary cursor-pointer transition-colors font-label text-sm" onClick={() => alert('Page 2 — More curated titles coming soon!')}>02</span>
<span className="px-4 py-2 text-on-surface-variant hover:text-primary cursor-pointer transition-colors font-label text-sm" onClick={() => alert('Page 3 — More curated titles coming soon!')}>03</span>
<button className="material-symbols-outlined p-2 text-on-surface-variant hover:text-primary transition-colors" onClick={() => alert('Page 2 — More curated titles coming soon!')}>chevron_right</button>
</div>
</main>
{/* Footer */}
<footer className="w-full border-t-2 border-[#7e5700] bg-[#1c1c19] dark:bg-[#0a0a14] px-12 py-16 text-center md:text-left grid grid-cols-1 md:grid-cols-3 gap-12">
<div className="space-y-6">
<div className="text-xl font-serif text-[#D4A843]">RAJENDRA Books</div>
<p className="text-[#F0E6D3]/60 text-xs tracking-widest leading-loose">
                © 2024 RAJENDRA Books. Curated Literature for the Discerning Reader.
            </p>
</div>
<div className="flex flex-col space-y-4">
<h4 className="text-[#D4A843] font-label text-[10px] tracking-[0.25em] uppercase mb-2">Navigation</h4>
<a className="text-[#F0E6D3]/60 text-xs tracking-widest uppercase hover:text-[#D4A843] underline transition-all" href="/story#contact">Privacy Policy</a>
<a className="text-[#F0E6D3]/60 text-xs tracking-widest uppercase hover:text-[#D4A843] underline transition-all" href="/story#contact">Shipping &amp; Returns</a>
<a className="text-[#F0E6D3]/60 text-xs tracking-widest uppercase hover:text-[#D4A843] underline transition-all" href="/story#contact">Wholesale</a>
<a className="text-[#F0E6D3]/60 text-xs tracking-widest uppercase hover:text-[#D4A843] underline transition-all" href="/story#contact">Store Locator</a>
</div>
<div className="space-y-6">
<h4 className="text-[#D4A843] font-label text-[10px] tracking-[0.25em] uppercase mb-2">The Newsletter</h4>
<p className="text-[#F0E6D3]/60 text-xs tracking-widest leading-loose mb-4">Subscribe to receive curated literary insights and rare book releases.</p>
<form className="flex border-b border-[#D4A843]/30 pb-2" onSubmit={(e) => { e.preventDefault(); const input = e.currentTarget.querySelector('input'); if (input && (input as HTMLInputElement).value) { alert('Thank you for subscribing with ' + (input as HTMLInputElement).value + '! You will receive curated literary insights soon.'); (input as HTMLInputElement).value = ''; } else { alert('Please enter your email address.'); } }}>
<input className="bg-transparent border-none focus:ring-0 text-[#F0E6D3] text-xs tracking-widest w-full placeholder:text-[#F0E6D3]/30 uppercase" placeholder="EMAIL ADDRESS" type="email" required/>
<button className="material-symbols-outlined text-[#D4A843] transition-transform hover:translate-x-1" type="submit">arrow_forward</button>
</form>
</div>
</footer>

    </>
  );
}
