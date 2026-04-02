'use client';

import { useCart } from '../CartContext';
import ThemeToggle from '../ThemeToggle';

export default function Page() {
  const { addToCart, totalItems } = useCart();

  return (
    <>

{/* TopNavBar */}
<header className="fixed top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-[#1A1A2E]/80 backdrop-blur-md shadow-sm shadow-[#281900]/5">
<nav className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto w-full">
<div className="font-serif text-2xl font-bold italic text-[#1c1c19] dark:text-[#F0E6D3]">
                RAJENDRA Books
            </div>
<div className="hidden md:flex items-center gap-8 font-serif text-lg tracking-tight text-[#7e5700] dark:text-[#D4A843]">
<a className="text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/home">Home</a>
<a className="text-[#7e5700] dark:text-[#D4A843] font-semibold border-b-2 border-[#7e5700] dark:border-[#D4A843] pb-1" href="/books">Books</a>
<a className="text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/story">About</a>
</div>
<div className="flex items-center gap-6">
<div className="hidden lg:flex items-center bg-surface-container-high px-4 py-2 rounded-lg">
<span className="material-symbols-outlined text-on-surface-variant mr-2">search</span>
<input className="bg-transparent border-none focus:ring-0 text-sm w-48 placeholder:text-on-surface-variant" placeholder="Search curated titles..." type="text"/>
</div>
<div className="flex items-center gap-4 text-[#7e5700]">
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
</nav>
</header>
{/* Sidebar & Main Content Wrapper */}
<div className="flex min-h-screen pt-20">
{/* SideNavBar */}
<aside className="fixed left-0 top-0 h-screen hidden xl:flex flex-col p-6 z-40 bg-[#fcf9f4] dark:bg-[#1A1A2E] shadow-xl shadow-[#281900]/10 h-full w-72 border-r-0 pt-24">
<div className="mb-10">
<h2 className="font-serif text-xl text-[#1c1c19] dark:text-[#F0E6D3]">The Collection</h2>
<p className="font-serif text-xs uppercase tracking-widest text-[#7e5700]/60 mt-1">Curated Editions</p>
</div>
<nav className="flex flex-col gap-2 font-serif text-base uppercase tracking-widest">
<a className="flex items-center gap-4 p-3 text-[#7e5700] dark:text-[#D4A843] bg-[#7e5700]/5 rounded-md ease-in-out duration-300" href="/fiction">
<span className="material-symbols-outlined" data-icon="menu_book">menu_book</span>
<span>Fiction</span>
</a>
<a className="flex items-center gap-4 p-3 text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300" href="/non-fiction">
<span className="material-symbols-outlined" data-icon="history_edu">history_edu</span>
<span>Non-Fiction</span>
</a>
<a className="flex items-center gap-4 p-3 text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300" href="/educational">
<span className="material-symbols-outlined" data-icon="school">school</span>
<span>Educational</span>
</a>
<a className="flex items-center gap-4 p-3 text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300" href="/bestsellers">
<span className="material-symbols-outlined" data-icon="auto_stories">auto_stories</span>
<span>Bestsellers</span>
</a>
<a className="flex items-center gap-4 p-3 text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] ease-in-out duration-300" href="/books">
<span className="material-symbols-outlined" data-icon="new_releases">new_releases</span>
<span>New Arrivals</span>
</a>
</nav>
</aside>
{/* Main Content */}
<main className="flex-1 xl:ml-72 px-8 lg:px-16 py-12">
{/* Category Header */}
<header className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-8">
<div>
<span className="font-label text-xs uppercase tracking-[0.2em] text-outline mb-4 block">Literary Exploration</span>
<h1 className="font-headline text-5xl lg:text-6xl text-on-surface leading-tight serif-display italic">Fiction Collections</h1>
<p className="mt-6 text-on-surface-variant max-w-xl font-body leading-relaxed text-lg italic opacity-80">
                        "Stories are a form of transport, a journey into the hearts of others and the corridors of the unknown."
                    </p>
</div>
<div className="flex items-center gap-4 text-sm font-label uppercase tracking-widest">
<span className="text-on-surface-variant">Filter by:</span>
<button className="bg-surface-container-highest px-4 py-2 rounded-full hover:bg-surface-tint/10 transition-colors" onClick={() => alert('Era filter: Showing fiction from all eras — Classical, Victorian, Modern, and Contemporary.')}>Era</button>
<button className="bg-surface-tint text-on-primary px-4 py-2 rounded-full shadow-lg shadow-primary/20" onClick={() => alert('Genre filter active: Atmospheric Thriller, Modern Romance, Philosophical Fiction, Historical Mystery.')}>Genre</button>
</div>
</header>
{/* Editorial Bento Grid */}
<section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
{/* Book Card 1 */}
<article className="group bg-surface-container-low rounded-lg p-6 flex flex-col transition-all duration-500 hover:-translate-y-2">
<div className="aspect-[3/4] overflow-hidden rounded shadow-2xl shadow-on-primary-fixed/10 mb-8">
<img alt="Echoes of Silence" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBdGYC5udE7O2-XOazqDn3hudKlYLW1kozuPEQh9s6KXPdIIqCsTIWslW7Zqu-bWlFtgE6p3-Ms8J0OMdjAeDuZid3Bc-q7mKsKHohs3UNxEvhkL9oU9SyhuTAdVW3VJSKu4025NQvn22pUjiM81ptTCMtTTEJQiOrYdPsOgrl64wWHKrVuKYcWfFY6U2088dJBC7f6kRA1ehs3FwieDcaHZDuxjIrKt7iP-KIAVLCNkc64-wEN1ZdYAdOOmStWVmmYgADsAIGmMI4n"/>
</div>
<div className="flex-1">
<span className="font-label text-[10px] uppercase tracking-widest text-primary mb-2 block">Atmospheric Thriller</span>
<h3 className="font-headline text-2xl text-on-surface mb-2">Echoes of Silence</h3>
<p className="text-on-surface-variant text-sm font-body italic mb-4 line-clamp-2">A haunting exploration of a remote mountain village where secrets are buried as deep as the winter snow.</p>
<div className="flex items-center gap-1 text-primary-container mb-6">
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star_half</span>
<span className="text-xs text-on-surface-variant ml-2">(4.8)</span>
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-outline-variant/15">
<span className="text-xl font-headline text-primary font-bold">$28.00</span>
<button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-5 py-2.5 rounded-lg font-label text-sm font-semibold tracking-wide flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-md shadow-primary/10" onClick={() => addToCart({ id: 'echoes-silence', title: 'Echoes of Silence', author: 'Unknown', price: '$28.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdGYC5udE7O2-XOazqDn3hudKlYLW1kozuPEQh9s6KXPdIIqCsTIWslW7Zqu-bWlFtgE6p3-Ms8J0OMdjAeDuZid3Bc-q7mKsKHohs3UNxEvhkL9oU9SyhuTAdVW3VJSKu4025NQvn22pUjiM81ptTCMtTTEJQiOrYdPsOgrl64wWHKrVuKYcWfFY6U2088dJBC7f6kRA1ehs3FwieDcaHZDuxjIrKt7iP-KIAVLCNkc64-wEN1ZdYAdOOmStWVmmYgADsAIGmMI4n', category: 'Atmospheric Thriller' })}>
<span className="material-symbols-outlined text-sm">shopping_cart</span>
                            Add to Cart
                        </button>
</div>
</article>
{/* Book Card 2 */}
<article className="group bg-surface-container-low rounded-lg p-6 flex flex-col transition-all duration-500 hover:-translate-y-2 lg:mt-12">
<div className="aspect-[3/4] overflow-hidden rounded shadow-2xl shadow-on-primary-fixed/10 mb-8">
<img alt="Whispers in Rain" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyE2cj3EBpwqMkY8nwnNFvMYHzxXTELvSoGoJUIgwn_2Vq7wdUXJkZCsQU6FCjSatd7XMZAU54GivSYJHMl7JU-zaS3Cz6OLXp827ysJKuQaRY8mMAqLzdR_64_tK85YBiewasBmpz1M9xzdDw9pQut2CkSGxabM8Y1H-Gc11VnhBsogkWNWd69J_bItflo_hGbbmnuOrnPNeW9Rqmt6kVUycOFKXSkPI_Th_r8nLLD6XXBgXhX1s93o0vgtwOIRwpkA5IKaJ9f71-"/>
</div>
<div className="flex-1">
<span className="font-label text-[10px] uppercase tracking-widest text-primary mb-2 block">Modern Romance</span>
<h3 className="font-headline text-2xl text-on-surface mb-2">Whispers in Rain</h3>
<p className="text-on-surface-variant text-sm font-body italic mb-4 line-clamp-2">Two strangers meet under a shared umbrella in London, discovering that some connections are written in the clouds.</p>
<div className="flex items-center gap-1 text-primary-container mb-6">
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="text-xs text-on-surface-variant ml-2">(5.0)</span>
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-outline-variant/15">
<span className="text-xl font-headline text-primary font-bold">$32.00</span>
<button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-5 py-2.5 rounded-lg font-label text-sm font-semibold tracking-wide flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-md shadow-primary/10" onClick={() => addToCart({ id: 'whispers-rain', title: 'Whispers in Rain', author: 'Unknown', price: '$32.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDyE2cj3EBpwqMkY8nwnNFvMYHzxXTELvSoGoJUIgwn_2Vq7wdUXJkZCsQU6FCjSatd7XMZAU54GivSYJHMl7JU-zaS3Cz6OLXp827ysJKuQaRY8mMAqLzdR_64_tK85YBiewasBmpz1M9xzdDw9pQut2CkSGxabM8Y1H-Gc11VnhBsogkWNWd69J_bItflo_hGbbmnuOrnPNeW9Rqmt6kVUycOFKXSkPI_Th_r8nLLD6XXBgXhX1s93o0vgtwOIRwpkA5IKaJ9f71-', category: 'Modern Romance' })}>
<span className="material-symbols-outlined text-sm">shopping_cart</span>
                            Add to Cart
                        </button>
</div>
</article>
{/* Book Card 3 */}
<article className="group bg-surface-container-low rounded-lg p-6 flex flex-col transition-all duration-500 hover:-translate-y-2">
<div className="aspect-[3/4] overflow-hidden rounded shadow-2xl shadow-on-primary-fixed/10 mb-8">
<img alt="The Art of Silence" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxPoPw4jaoLfSNHCMgUHwiCUZnS-1AWN025CoqdHythx3Wbn-BihhIvy2bhIWExgTRmqzmAOBhEO_r7vmB1Ectx0vWLrDQRvUuSbP5LsYRUTB3XcOfH8K71MnO5B78BoezK5gFr9KVdNRfBmR06pnVIplrwDKhL2_Vp4aZ9r3Q0Qv59Ey1lArXlxfT1-y1O57-whgPxw4q2CuuQNPx-rCWPb3HNRwTJbAXSXiifWyvPAcEHoSM2mWWtEDipjHeNqk71NENUARgzf3W"/>
</div>
<div className="flex-1">
<span className="font-label text-[10px] uppercase tracking-widest text-primary mb-2 block">Philosophical Fiction</span>
<h3 className="font-headline text-2xl text-on-surface mb-2">The Art of Silence</h3>
<p className="text-on-surface-variant text-sm font-body italic mb-4 line-clamp-2">An intricate narrative about a pianist who loses his hearing and finds a new way to listen to the world.</p>
<div className="flex items-center gap-1 text-primary-container mb-6">
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm">star</span>
<span className="text-xs text-on-surface-variant ml-2">(4.2)</span>
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-outline-variant/15">
<span className="text-xl font-headline text-primary font-bold">$24.50</span>
<button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-5 py-2.5 rounded-lg font-label text-sm font-semibold tracking-wide flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-md shadow-primary/10" onClick={() => addToCart({ id: 'art-of-silence', title: 'The Art of Silence', author: 'Unknown', price: '$24.50', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxPoPw4jaoLfSNHCMgUHwiCUZnS-1AWN025CoqdHythx3Wbn-BihhIvy2bhIWExgTRmqzmAOBhEO_r7vmB1Ectx0vWLrDQRvUuSbP5LsYRUTB3XcOfH8K71MnO5B78BoezK5gFr9KVdNRfBmR06pnVIplrwDKhL2_Vp4aZ9r3Q0Qv59Ey1lArXlxfT1-y1O57-whgPxw4q2CuuQNPx-rCWPb3HNRwTJbAXSXiifWyvPAcEHoSM2mWWtEDipjHeNqk71NENUARgzf3W', category: 'Philosophical Fiction' })}>
<span className="material-symbols-outlined text-sm">shopping_cart</span>
                            Add to Cart
                        </button>
</div>
</article>
{/* Book Card 4 (Asymmetric Offset) */}
<article className="group bg-surface-container-low rounded-lg p-6 flex flex-col transition-all duration-500 hover:-translate-y-2 md:col-span-2 lg:col-span-1">
<div className="aspect-[3/4] overflow-hidden rounded shadow-2xl shadow-on-primary-fixed/10 mb-8">
<img alt="The Gilded Library" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDNWNcAzfiAE1gL6kGK2NEoqUGCAjcN9c4HqMMylrr1d9JBHvkL9cB4poi9sw2S7Vxa3_0zA6uTBOeB6T0aKe3jh_EhmPhJfMONwUNGcgvQns3bYbA4nXdn7qghAyYrjpEXxdsy9gq6rMSpWzLhQldcOPqct4RvDgRzQ18k9Fx-xCu2Sr_YlLKVdgFbYCdr7sekpYXb9kukZRzTDhCcY3oYJ3nhHeptWqu5HfCcSbJ-cpsT42QhQaZd2jOW68uG2IaN3Sn9Spv8a9Fo"/>
</div>
<div className="flex-1">
<span className="font-label text-[10px] uppercase tracking-widest text-primary mb-2 block">Historical Mystery</span>
<h3 className="font-headline text-2xl text-on-surface mb-2">The Gilded Library</h3>
<p className="text-on-surface-variant text-sm font-body italic mb-4 line-clamp-2">Explore the dark underbelly of 19th-century rare book dealing in this masterfully woven tale of greed.</p>
<div className="flex items-center gap-1 text-primary-container mb-6">
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="material-symbols-outlined text-sm" >star</span>
<span className="text-xs text-on-surface-variant ml-2">(4.9)</span>
</div>
</div>
<div className="flex items-center justify-between pt-4 border-t border-outline-variant/15">
<span className="text-xl font-headline text-primary font-bold">$45.00</span>
<button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-5 py-2.5 rounded-lg font-label text-sm font-semibold tracking-wide flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-md shadow-primary/10" onClick={() => addToCart({ id: 'gilded-library', title: 'The Gilded Library', author: 'Unknown', price: '$45.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDNWNcAzfiAE1gL6kGK2NEoqUGCAjcN9c4HqMMylrr1d9JBHvkL9cB4poi9sw2S7Vxa3_0zA6uTBOeB6T0aKe3jh_EhmPhJfMONwUNGcgvQns3bYbA4nXdn7qghAyYrjpEXxdsy9gq6rMSpWzLhQldcOPqct4RvDgRzQ18k9Fx-xCu2Sr_YlLKVdgFbYCdr7sekpYXb9kukZRzTDhCcY3oYJ3nhHeptWqu5HfCcSbJ-cpsT42QhQaZd2jOW68uG2IaN3Sn9Spv8a9Fo', category: 'Historical Mystery' })}>
<span className="material-symbols-outlined text-sm">shopping_cart</span>
                            Add to Cart
                        </button>
</div>
</article>
{/* Featured Recommendation (Large Layout) */}
<article className="md:col-span-2 lg:col-span-2 bg-on-background text-background rounded-lg p-8 flex flex-col md:flex-row gap-8 items-center overflow-hidden relative transition-all duration-500 hover:shadow-2xl">
<div className="absolute top-0 right-0 p-4 opacity-10">
<span className="material-symbols-outlined text-9xl">auto_stories</span>
</div>
<div className="w-full md:w-1/3 aspect-[3/4] flex-shrink-0 relative z-10">
<img alt="Midnight Chronicles" className="w-full h-full object-cover rounded shadow-xl" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA64w9Lwk9iB9zxL2Arhq4wUkASP46-iZ9ySiEu3GlHPQOE7yP9MjMNrOqjTVhRiGGqV8DHFOL-xm4Whqar9pW1OzsV62e3GHPegJi657sfJ_ye8ikbQDSs2uo7xSRFK51pW7PesAilc2aR-NLSYgn7hl4TM6AhUY1RnnUCV0rMXnbZ8GLg_Z1UrWV8xbNjdjexpglaOqeiUvqItG1X4Y-s8xiPIBZQFWe5MRwRl0WFIAl8yWOXsv18mwDrmIyJFA1G4rRiO-ccf7At"/>
</div>
<div className="flex-1 relative z-10 flex flex-col justify-center">
<span className="font-label text-[10px] uppercase tracking-[0.3em] text-primary-fixed-dim mb-4 block">Curator's Masterpiece</span>
<h2 className="font-headline text-4xl mb-4 italic serif-display">Midnight Chronicles</h2>
<p className="text-surface-variant/80 font-body leading-relaxed mb-6 italic">
                            "A sprawling epic that spans centuries, weaving the lives of three different protagonists into a single, breathtaking destiny."
                        </p>
<div className="flex items-center justify-between mt-auto">
<div className="flex flex-col">
<span className="text-2xl font-headline text-primary-fixed-dim font-bold">$58.00</span>
<span className="text-[10px] uppercase tracking-widest text-surface-variant/50">Limited Hardcover Edition</span>
</div>
<button className="bg-surface-tint text-on-primary px-8 py-3 rounded-lg font-label text-sm font-semibold tracking-widest hover:bg-primary-container transition-all" onClick={() => addToCart({ id: 'midnight-chronicles', title: 'Midnight Chronicles', author: 'Unknown', price: '$58.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA64w9Lwk9iB9zxL2Arhq4wUkASP46-iZ9ySiEu3GlHPQOE7yP9MjMNrOqjTVhRiGGqV8DHFOL-xm4Whqar9pW1OzsV62e3GHPegJi657sfJ_ye8ikbQDSs2uo7xSRFK51pW7PesAilc2aR-NLSYgn7hl4TM6AhUY1RnnUCV0rMXnbZ8GLg_Z1UrWV8xbNjdjexpglaOqeiUvqItG1X4Y-s8xiPIBZQFWe5MRwRl0WFIAl8yWOXsv18mwDrmIyJFA1G4rRiO-ccf7At', category: 'Fiction' })}>
                                COLLECT NOW
                            </button>
</div>
</div>
</article>
</section>
{/* Pagination */}
<div className="mt-24 flex items-center justify-center gap-8 font-label text-xs tracking-widest">
<button className="flex items-center gap-2 opacity-40 hover:opacity-100 transition-opacity uppercase" onClick={() => alert('You are on the first page.')}>
<span className="material-symbols-outlined text-sm">arrow_back</span>
                    Previous
                </button>
<div className="flex items-center gap-6">
<span className="text-primary font-bold border-b-2 border-primary pb-1 cursor-pointer">01</span>
<span className="opacity-40 cursor-pointer hover:opacity-100" onClick={() => alert('Page 2 — More fiction titles coming soon!')}>02</span>
<span className="opacity-40 cursor-pointer hover:opacity-100" onClick={() => alert('Page 3 — More fiction titles coming soon!')}>03</span>
<span className="opacity-40 cursor-pointer hover:opacity-100" onClick={() => alert('Page 4 — More fiction titles coming soon!')}>04</span>
</div>
<button className="flex items-center gap-2 hover:text-primary transition-colors uppercase" onClick={() => alert('Page 2 — More fiction titles coming soon!')}>
                    Next
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
</button>
</div>
</main>
</div>
{/* Footer */}
<footer className="w-full mt-20 bg-[#1c1c19] dark:bg-[#0a0a14] w-full py-12 px-8 flex flex-col items-center gap-4">
<div className="font-serif text-lg text-white mb-4">RAJENDRA Books</div>
<div className="flex flex-wrap justify-center gap-8 font-sans text-xs uppercase tracking-widest text-white/50">
<a className="hover:text-[#C9963A] transition-colors" href="/story#contact">Privacy Policy</a>
<a className="hover:text-[#C9963A] transition-colors" href="/story#contact">Terms of Service</a>
<a className="hover:text-[#C9963A] transition-colors" href="/story#contact">Shipping</a>
</div>
<div className="mt-8 text-white/30 text-[10px] tracking-widest uppercase">
            © 2024 RAJENDRA Books. The Digital Curator.
        </div>
<div className="flex gap-4 mt-4">
<span className="material-symbols-outlined text-white/20 hover:text-primary-container cursor-pointer transition-colors">social_leaderboard</span>
<span className="material-symbols-outlined text-white/20 hover:text-primary-container cursor-pointer transition-colors">brand_awareness</span>
<span className="material-symbols-outlined text-white/20 hover:text-primary-container cursor-pointer transition-colors">rss_feed</span>
</div>
</footer>

    </>
  );
}
