'use client';

import { useCart } from '../CartContext';
import ThemeToggle from '../ThemeToggle';

export default function Page() {
  const { addToCart, totalItems } = useCart();
  return (
    <>

{/* TopNavBar */}
<nav className="fixed top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-[#1A1A2E]/80 backdrop-blur-md shadow-sm shadow-[#281900]/5">
<div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto w-full">
<div className="font-serif text-2xl font-bold italic text-[#1c1c19] dark:text-[#F0E6D3]">RAJENDRA Books</div>
<div className="hidden md:flex items-center gap-8 font-serif text-lg tracking-tight">
<a className="text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/home">Home</a>
<a className="text-[#7e5700] dark:text-[#D4A843] font-semibold border-b-2 border-[#7e5700] dark:border-[#D4A843] pb-1" href="/books">Books</a>
<a className="text-[#1c1c19]/70 dark:text-[#F0E6D3]/70 hover:text-[#7e5700] transition-colors" href="/story">About</a>
</div>
<div className="flex items-center gap-6 text-[#7e5700] dark:text-[#D4A843]">
<a className="relative hover:opacity-80 transition-all duration-300 scale-95 active:duration-150" href="/cart">
<span className="material-symbols-outlined">shopping_cart</span>
{totalItems > 0 && (
  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#7e5700] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
)}
</a>
<a className="hover:opacity-80 transition-all duration-300 scale-95 active:duration-150" href="/story">
<span className="material-symbols-outlined">person</span>
</a>
<ThemeToggle />
</div>
</div>
</nav>
<div className="flex min-h-screen pt-20">
{/* SideNavBar */}
<aside className="hidden lg:flex fixed left-0 top-0 h-screen flex-col p-6 z-40 h-full w-72 bg-[#fcf9f4] dark:bg-[#1A1A2E] shadow-xl pt-24">
<div className="mb-10">
<h3 className="font-serif text-xl text-[#1c1c19] dark:text-[#F0E6D3]">The Collection</h3>
<p className="font-serif text-xs uppercase tracking-widest text-[#7e5700] dark:text-[#D4A843] mt-1">Curated Editions</p>
</div>
<nav className="flex flex-col gap-2">
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all ease-in-out duration-300 rounded-md" href="/fiction">
<span className="material-symbols-outlined">menu_book</span> Fiction
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all ease-in-out duration-300 rounded-md" href="/non-fiction">
<span className="material-symbols-outlined">history_edu</span> Non-Fiction
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#7e5700] dark:text-[#D4A843] bg-[#7e5700]/5 rounded-md transition-all ease-in-out duration-300" href="/educational">
<span className="material-symbols-outlined">school</span> Educational
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all ease-in-out duration-300 rounded-md" href="/bestsellers">
<span className="material-symbols-outlined">auto_stories</span> Bestsellers
                </a>
<a className="flex items-center gap-4 p-3 font-serif text-base uppercase tracking-widest text-[#1c1c19] dark:text-[#F0E6D3] opacity-60 hover:bg-[#7e5700]/10 hover:text-[#7e5700] transition-all ease-in-out duration-300 rounded-md" href="/books">
<span className="material-symbols-outlined">new_releases</span> New Arrivals
                </a>
</nav>
</aside>
{/* Main Content */}
<main className="flex-1 lg:ml-72 px-8 py-12 max-w-7xl mx-auto">
{/* Hero Section */}
<header className="mb-20">
<span className="font-label text-xs uppercase tracking-[0.2em] text-primary font-semibold mb-4 block">Academic &amp; Scientific Curations</span>
<h1 className="text-6xl md:text-7xl font-headline text-on-surface leading-tight mb-6">The Architecture <br/> of Thought</h1>
<p className="max-w-2xl text-on-surface-variant font-body text-lg leading-relaxed">
                    Exploring the intersection of geometry, cognitive science, and evolving philosophy. Our educational editions are crafted for the lifelong scholar.
                </p>
</header>
{/* Featured Asymmetric Section */}
<section className="grid grid-cols-1 md:grid-cols-12 gap-12 items-center mb-32">
<div className="md:col-span-7 bg-surface-container-low p-8 lg:p-16 rounded-lg relative overflow-hidden">
<img className="w-full h-[500px] object-cover rounded shadow-2xl transition-transform hover:scale-[1.02] duration-500" data-alt="A thick linen-bound book titled The Architecture of Thought resting on a dark walnut desk with soft window light casting long shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDy8jaxSzq5j2VTVLoqWy-8Iz-SujTYKHG-nXXaAzMNMf3tYwl9uizPzWeExeyTNtGPJi9tlWLR2WrwdPqOthh85wBmVyH4zmu50as1TmaOUsq4PRN3TLzQcmG4wptc1K27FM4LDdTYwzK7y6MG0Axa3ujSg-Bi1Mi1kMZ-vR7bNdYQEUpS-tKZz_Fx-wsb6xnA1zMG_qoPjUt4lfs-Zi6cLtvBb-Lp4D1qroG6FxKyyyBJJ22aSgpgesf-Kg1WuohHv-J3XaoFGcZs"/>
<div className="absolute top-12 left-12 bg-primary/90 text-on-primary px-4 py-2 text-xs font-label uppercase tracking-widest backdrop-blur">Featured Edition</div>
</div>
<div className="md:col-span-5 flex flex-col gap-8">
<div className="space-y-4">
<h2 className="text-4xl font-headline text-on-surface">The Architecture of Thought</h2>
<p className="text-on-surface-variant leading-relaxed">A definitive guide to spatial reasoning and the structural foundations of human logic. This linen-bound edition features hand-drawn diagrams and gilded edge detailing.</p>
</div>
<div className="flex flex-col gap-4 border-l-2 border-primary/20 pl-6">
<div className="text-sm">
<span className="font-bold text-primary italic">Author:</span> Dr. Elias Thorne
                        </div>
<div className="text-sm">
<span className="font-bold text-primary italic">Publication:</span> Spring 2024
                        </div>
</div>
<button className="w-fit bg-gradient-to-br from-[#7e5700] to-[#c9963a] text-on-primary px-8 py-4 rounded-lg font-semibold tracking-wide shadow-lg hover:shadow-primary/20 transition-all active:scale-95" onClick={() => addToCart({ id: 'architecture-thought-edu', title: 'The Architecture of Thought', author: 'Dr. Elias Thorne', price: '$85.00', image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDy8jaxSzq5j2VTVLoqWy-8Iz-SujTYKHG-nXXaAzMNMf3tYwl9uizPzWeExeyTNtGPJi9tlWLR2WrwdPqOthh85wBmVyH4zmu50as1TmaOUsq4PRN3TLzQcmG4wptc1K27FM4LDdTYwzK7y6MG0Axa3ujSg-Bi1Mi1kMZ-vR7bNdYQEUpS-tKZz_Fx-wsb6xnA1zMG_qoPjUt4lfs-Zi6cLtvBb-Lp4D1qroG6FxKyyyBJJ22aSgpgesf-Kg1WuohHv-J3XaoFGcZs', category: 'Educational' })}>
                        Purchase Edition — $85.00
                    </button>
</div>
</section>
{/* Grid of Educational Books */}
<section className="mb-24">
<div className="flex justify-between items-end mb-12 border-b border-outline-variant/15 pb-4">
<h3 className="text-2xl font-headline italic">Recent Publications</h3>
<div className="flex gap-4 font-label text-xs tracking-widest">
<button className="text-primary border-b border-primary" onClick={() => alert('Grid view is currently active.')}>GRID VIEW</button>
<button className="text-on-surface/40 hover:text-primary transition-colors" onClick={() => alert('List view coming soon! Stay tuned for this feature.')}>LIST VIEW</button>
</div>
</div>
<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
{/* Book Card 1 */}
<div className="group">
<div className="bg-surface-container aspect-[3/4] mb-6 overflow-hidden relative group-hover:shadow-2xl transition-all duration-500">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="A cream colored book cover with abstract gold circular patterns titled Evolving Thought standing against a minimalist stone background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBZfcqPywiCmBLoN47cIFLJj5gvi2tGIe0UCkgv88OuSeJSOeG2nMVMIXnnyGj9Idbz6nKFt_uVyBCPcTOCAm3oqhbLx9SCM8ATYhhu80dOokvWXnypQBusidHoHppIOvL1avkYxlei92hnctabul4L0nKM42XvrmSfmSnDmTksGVGFjBq4hQT982bjIi6HnEc-isgfjZdvmRrKgWIb8FPlfOXIjkgjxOAyZpHrQ4Q6Rmv86Oo6sboRf1kSn6Az9zJpf6B2BgzwRSxg"/>
<div className="absolute inset-0 bg-on-background/0 group-hover:bg-on-background/5 transition-colors duration-500"></div>
</div>
<div className="space-y-2">
<div className="flex justify-between items-start">
<h4 className="font-headline text-xl group-hover:text-primary transition-colors">Evolving Thought</h4>
<span className="font-body text-primary-container font-semibold">$62.00</span>
</div>
<p className="text-xs font-label uppercase tracking-tighter text-on-surface-variant">Philosophy &amp; Biology</p>
<p className="text-sm text-on-surface-variant line-clamp-2">A deep dive into the neural evolution of abstract reasoning across centuries.</p>
</div>
</div>
{/* Book Card 2 */}
<div className="group">
<div className="bg-surface-container aspect-[3/4] mb-6 overflow-hidden relative group-hover:shadow-2xl transition-all duration-500">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Dark navy blue book cover with gold foil geometric lines titled Geometric Solace placed on a textured parchment surface" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCQLh86P3qYLBBd4fWzAs4ygSBr5i16qEWdXcalf7CZI1GhVZ2VnSbVq9f5ka92eGMslfbrc8To-9e8SIgOeDJdCh_t5xPc47t9e2JUk--_OWWYgq80CHpZkdfNXIlBvpZ8-vnbS51GXV61z6xqlskDx1GhkGjX8EE4pVoflq6rPd2LXIGuU8HOG4VcgpOKFirGhlrm3WVA9PmhaNZgvzfGdCdGo9XyMTYyykQdsbn8JeGl2_AQIDhMvxx3AMuWkBTMcDjW8pvGZP_l"/>
<div className="absolute inset-0 bg-on-background/0 group-hover:bg-on-background/5 transition-colors duration-500"></div>
</div>
<div className="space-y-2">
<div className="flex justify-between items-start">
<h4 className="font-headline text-xl group-hover:text-primary transition-colors">Geometric Solace</h4>
<span className="font-body text-primary-container font-semibold">$54.00</span>
</div>
<p className="text-xs font-label uppercase tracking-tighter text-on-surface-variant">Mathematics &amp; Art</p>
<p className="text-sm text-on-surface-variant line-clamp-2">The therapeutic nature of Euclidean geometry and the harmony of visual proportions.</p>
</div>
</div>
{/* Book Card 3 */}
<div className="group">
<div className="bg-surface-container aspect-[3/4] mb-6 overflow-hidden relative group-hover:shadow-2xl transition-all duration-500">
<img className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Minimalist grey book cover with embossed text Silent Systems resting on a polished marble ledge with a single leaf shadow" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC4NMrEfzkABk1yQVyGSZzlfk45nmd-fjqKj0rAy0yldo-4cHtn2ipr3Bn0RrH5WPrPaQNT_xCs36U7xnKf80s6kr1tJxus82VAsqT0HcrpfUaLuzEYgJCVyz07CG3KKxIMmOjDMCV_LnjJbtZlHyfBcagxWlc4MadtQ576mGyjnWSKfThjKujkX77bAsFkEz7i34KbS0hPxw17576zphJVqX2h1bJ6CeOkYOh_xGO-OnojdiQtSh6nObS4VFqlpQklURaAUIk0xaw2"/>
<div className="absolute inset-0 bg-on-background/0 group-hover:bg-on-background/5 transition-colors duration-500"></div>
</div>
<div className="space-y-2">
<div className="flex justify-between items-start">
<h4 className="font-headline text-xl group-hover:text-primary transition-colors">Silent Systems</h4>
<span className="font-body text-primary-container font-semibold">$70.00</span>
</div>
<p className="text-xs font-label uppercase tracking-tighter text-on-surface-variant">Systems Theory</p>
<p className="text-sm text-on-surface-variant line-clamp-2">Understanding the invisible infrastructures that govern modern information flow.</p>
</div>
</div>
</div>
</section>
{/* Newsletter Bento Section */}
<section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
<div className="md:col-span-2 bg-inverse-surface p-12 flex flex-col justify-center gap-6 rounded-lg text-inverse-on-surface">
<h3 className="text-3xl font-headline">Join The Curator’s Circle</h3>
<p className="text-white/60 font-body">Bi-weekly insights into new educational acquisitions and archival rediscoveries.</p>
<div className="flex gap-4">
<input className="flex-1 bg-white/5 border-none text-white focus:ring-1 focus:ring-primary-container placeholder:text-white/20 px-6 py-4 rounded" placeholder="email@address.com" type="email" required/>
<button className="bg-primary text-on-primary px-8 py-4 font-label text-xs uppercase tracking-widest hover:bg-primary-container transition-colors" type="button" onClick={() => alert('Thank you for joining The Curator&apos;s Circle!')}>Subscribe</button>
</div>
</div>
<div className="bg-surface-container-high p-8 flex flex-col justify-between rounded-lg">
<span className="material-symbols-outlined text-4xl text-primary">auto_stories</span>
<div className="space-y-2">
<h4 className="font-headline text-xl">Lending Library</h4>
<p className="text-sm text-on-surface-variant">Exclusive digital access to our premium educational archive for members.</p>
</div>
<a className="text-primary font-label text-xs uppercase tracking-widest border-b border-primary w-fit mt-4" href="/educational">Learn More</a>
</div>
</section>
</main>
</div>
{/* Footer */}
<footer className="w-full mt-20 bg-[#1c1c19] dark:bg-[#0a0a14] w-full py-12 px-8 flex flex-col items-center gap-4">
<div className="font-serif text-lg text-white">RAJENDRA Books</div>
<div className="flex gap-8 my-4">
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A] transition-colors" href="/story#contact">Privacy Policy</a>
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A] transition-colors" href="/story#contact">Terms of Service</a>
<a className="font-sans text-xs uppercase tracking-widest text-white/50 hover:text-[#C9963A] transition-colors" href="/story#contact">Shipping</a>
</div>
<p className="font-sans text-xs uppercase tracking-widest text-white/50">© 2024 RAJENDRA Books. The Digital Curator.</p>
</footer>
{/* Bottom Navigation for Mobile */}
<nav className="md:hidden fixed bottom-0 left-0 w-full bg-[#fcf9f4]/95 backdrop-blur-md z-50 flex justify-around py-3 border-t border-outline-variant/10">
<a className="flex flex-col items-center gap-1 text-[#1c1c19]/70" href="/home">
<span className="material-symbols-outlined">home</span>
<span className="text-[10px] uppercase font-label">Home</span>
</a>
<a className="flex flex-col items-center gap-1 text-[#7e5700]" href="/books">
<span className="material-symbols-outlined" >menu_book</span>
<span className="text-[10px] uppercase font-label">Books</span>
</a>
<a className="flex flex-col items-center gap-1 text-[#1c1c19]/70" href="/books">
<span className="material-symbols-outlined">search</span>
<span className="text-[10px] uppercase font-label">Search</span>
</a>
<a className="flex flex-col items-center gap-1 text-[#1c1c19]/70" href="/story">
<span className="material-symbols-outlined">person</span>
<span className="text-[10px] uppercase font-label">Account</span>
</a>
</nav>

    </>
  );
}
