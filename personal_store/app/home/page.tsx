'use client';

import { useCart } from '../CartContext';
import ThemeToggle from '../ThemeToggle';

export default function Page() {
  const { addToCart, totalItems } = useCart();

  return (
    <>

{/* TopAppBar Shell */}
<nav className="fixed top-0 w-full z-50 bg-stone-50/80 dark:bg-slate-900/80 backdrop-blur-xl no-border shadow-sm shadow-stone-200/20 dark:shadow-none">
<div className="flex justify-between items-center px-8 py-4 max-w-full mx-auto">
<div className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 flex items-center gap-2" >
                RAJENDRA
            </div>
<div className="hidden md:flex items-center gap-12">
<a className="font-serif tracking-tight text-lg text-amber-700 dark:text-amber-500 border-b-2 border-amber-700 dark:border-amber-500 pb-1 ease-in-out duration-300" href="/home" >Home</a>
<a className="font-serif tracking-tight text-lg text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-500 transition-colors ease-in-out duration-300" href="/books" >Books</a>
<a className="font-serif tracking-tight text-lg text-stone-600 dark:text-stone-400 hover:text-amber-700 dark:hover:text-amber-500 transition-colors ease-in-out duration-300" href="/story" >About</a>
</div>
<div className="flex items-center gap-6">
<a className="hover:opacity-80 transition-all duration-300 ease-in-out scale-[0.99] active:scale-95 text-stone-600" href="/books" >
<span className="material-symbols-outlined" >search</span>
</a>
<a className="relative hover:opacity-80 transition-all duration-300 ease-in-out scale-[0.99] active:scale-95 text-stone-600" href="/cart" >
<span className="material-symbols-outlined" >shopping_cart</span>
{totalItems > 0 && (
  <span className="absolute -top-2 -right-2 w-5 h-5 bg-amber-700 text-white text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
)}
</a>
<ThemeToggle />
</div>
</div>
</nav>
<main>
{/* Hero Section */}
<section className="relative min-h-screen flex flex-col md:flex-row items-center pt-20 px-8 md:px-16 overflow-hidden">
<div className="w-full md:w-1/2 flex flex-col items-start gap-8 z-10 py-12 md:py-0">
<span className="font-label text-xs tracking-[0.2em] text-primary font-semibold uppercase" >Est. 2015 — Curated Editions</span>
<h1 className="font-headline text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-on-surface" >
                    There is no friend as loyal as a book.
                </h1>
<p className="font-body text-xl text-on-surface-variant max-w-md leading-relaxed" >
                    Curated books for every curious mind. Discover a heritage of storytelling and premium craft.
                </p>
<div className="flex flex-wrap gap-4 mt-4">
<a className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-8 py-4 rounded-lg font-medium shadow-xl shadow-primary/10 hover:opacity-90 transition-all active:scale-95 inline-block" href="/books" >
                        Explore Books
                    </a>
<a className="border border-outline-variant/30 text-on-surface px-8 py-4 rounded-lg font-medium hover:bg-surface-container transition-all active:scale-95 inline-block" href="/story" >
                        Our Story
                    </a>
</div>
</div>
<div className="w-full md:w-1/2 relative h-[500px] md:h-screen flex items-center justify-center">
<div className="absolute inset-0 bg-surface-container-low -z-10 translate-x-12 translate-y-12"></div>
<img alt="Linen-bound premium books" className="w-full h-[80%] object-cover shadow-2xl rounded-sm" data-alt="A stack of minimalist premium linen-bound books with gold foil lettering resting on a textured cream surface with soft afternoon sunlight" src="https://lh3.googleusercontent.com/aida-public/AB6AXuADQsQwpn-eUBMRkqSVqURmlC_BZTGqfBd2JbJSpR3nsOR0Er9qiDXsG-oXcB-WaHkyY7AiXtlMOYniNeDoYI8BC9RdYizr6N0upki17Ta-7MydZ3OH0QjMxqU20tAyxkHVHKhx5Gx3VVvtcOq0UFZ2o9pNBaowW7uKqi3haXcn7vVzRjxJLjgQJPcr0OdgMXTdJK4IbEWg7P9dwrl_1mgd9SvzSq954fWfCFenSabPtcuRlZvwyul5XtnEDkx5tt7gusXyPrA9NVUP"  />
</div>
</section>
{/* Stats Row */}
<section className="bg-surface-container-low py-16 px-8 border-y border-outline-variant/10">
<div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
<div className="text-center md:border-r border-outline-variant/20 last:border-0">
<p className="font-headline text-4xl text-primary mb-2" >500+</p>
<p className="font-label text-xs tracking-widest text-on-surface-variant uppercase" >Curated Titles</p>
</div>
<div className="text-center md:border-r border-outline-variant/20 last:border-0">
<p className="font-headline text-4xl text-primary mb-2" >10+ Years</p>
<p className="font-label text-xs tracking-widest text-on-surface-variant uppercase" >of Heritage</p>
</div>
<div className="text-center">
<p className="font-headline text-4xl text-primary mb-2" >1000+</p>
<p className="font-label text-xs tracking-widest text-on-surface-variant uppercase" >Happy Readers</p>
</div>
</div>
</section>
{/* Collection Section */}
<section className="py-24 px-8 max-w-7xl mx-auto">
<div className="flex justify-between items-end mb-16">
<div>
<span className="font-label text-xs tracking-[0.2em] text-primary uppercase mb-3 block" >Volume III</span>
<h2 className="font-headline text-4xl text-on-surface" >Current Collection</h2>
</div>
<a className="text-primary font-medium flex items-center gap-2 hover:gap-4 transition-all" href="/books" >
                    View Archive <span className="material-symbols-outlined" >arrow_forward</span>
</a>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
{/* Card 1 */}
<div className="group book-card">
<div className="relative bg-surface-container h-[400px] mb-6 overflow-hidden rounded-sm transition-transform duration-500 group-hover:-translate-y-2">
<img alt="ONE INDIAN GIRL" className="w-full h-full object-cover" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCjDIc8zggZK5mDVDReJY5ETqLfCXaUyjsFw&s"  />
<div className="cart-overlay absolute inset-0 bg-on-surface/40 flex items-center justify-center opacity-0 transition-all duration-300 translate-y-4">
<button className="bg-surface text-on-surface px-6 py-3 rounded-full flex items-center gap-2 font-medium shadow-lg" onClick={() => addToCart({ id: 'one-indian-girl', title: 'ONE INDIAN GIRL', author: 'Amara Vance', price: '₹100', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSCjDIc8zggZK5mDVDReJY5ETqLfCXaUyjsFw&s', category: 'Fiction' })} >
<span className="material-symbols-outlined text-sm" >shopping_bag</span> Add to Cart
                            </button>
</div>
</div>
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1" >Amara Vance</p>
<h3 className="font-headline text-lg text-on-surface mb-2" >ONE INDAIN GIRL</h3>
<p className="text-primary font-medium" >₹100</p>
</div>
{/* Card 2 */}
<div className="group book-card">
<div className="relative bg-surface-container h-[400px] mb-6 overflow-hidden rounded-sm transition-transform duration-500 group-hover:-translate-y-2">
<img alt="The ALCHEMIST" className="w-full h-full object-cover" src="https://m.media-amazon.com/images/I/617lxveUjYL.jpg"  />
<div className="cart-overlay absolute inset-0 bg-on-surface/40 flex items-center justify-center opacity-0 transition-all duration-300 translate-y-4">
<button className="bg-surface text-on-surface px-6 py-3 rounded-full flex items-center gap-2 font-medium shadow-lg" onClick={() => addToCart({ id: 'the-alchemist', title: 'The ALCHEMIST', author: 'Clement Thorne', price: '₹100', image: 'https://m.media-amazon.com/images/I/617lxveUjYL.jpg', category: 'Fiction' })} >
<span className="material-symbols-outlined text-sm" >shopping_bag</span> Add to Cart
                            </button>
</div>
</div>
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1" >Clement Thorne</p>
<h3 className="font-headline text-lg text-on-surface mb-2" >The ALCHEMIST</h3>
<p className="text-primary font-medium" >₹100</p>
</div>
{/* Card 3 */}
<div className="group book-card">
<div className="relative bg-surface-container h-[400px] mb-6 overflow-hidden rounded-sm transition-transform duration-500 group-hover:-translate-y-2">
<img alt="RICH DAD POOR DAD" className="w-full h-full object-cover" src="https://m.media-amazon.com/images/I/71HJj3XmheL._AC_UF1000,1000_QL80_.jpg"  />
<div className="cart-overlay absolute inset-0 bg-on-surface/40 flex items-center justify-center opacity-0 transition-all duration-300 translate-y-4">
<button className="bg-surface text-on-surface px-6 py-3 rounded-full flex items-center gap-2 font-medium shadow-lg" onClick={() => addToCart({ id: 'rich-dad-poor-dad', title: 'RICH DAD POOR DAD', author: 'Liora Sage', price: '₹100', image: 'https://m.media-amazon.com/images/I/71HJj3XmheL._AC_UF1000,1000_QL80_.jpg', category: 'Non-Fiction' })} >
<span className="material-symbols-outlined text-sm" >shopping_bag</span> Add to Cart
                            </button>
</div>
</div>
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1" >Liora Sage</p>
<h3 className="font-headline text-lg text-on-surface mb-2" >RICH DAD POOR DAD</h3>
<p className="text-primary font-medium" >₹100</p>
</div>
{/* Card 4 */}
<div className="group book-card">
<div className="relative bg-surface-container h-[400px] mb-6 overflow-hidden rounded-sm transition-transform duration-500 group-hover:-translate-y-2">
<img alt="YOU CAN WIN" className="w-full h-full object-cover" src="https://res.cloudinary.com/bloomsbury-atlas/image/upload/w_568,c_scale,dpr_1.5/jackets/9789382951711.jpg"  />
<div className="cart-overlay absolute inset-0 bg-on-surface/40 flex items-center justify-center opacity-0 transition-all duration-300 translate-y-4">
<button className="bg-surface text-on-surface px-6 py-3 rounded-full flex items-center gap-2 font-medium shadow-lg" onClick={() => addToCart({ id: 'you-can-win', title: 'YOU CAN WIN', author: 'Julian Reed', price: '₹100', image: 'https://res.cloudinary.com/bloomsbury-atlas/image/upload/w_568,c_scale,dpr_1.5/jackets/9789382951711.jpg', category: 'Non-Fiction' })} >
<span className="material-symbols-outlined text-sm" >shopping_bag</span> Add to Cart
                            </button>
</div>
</div>
<p className="font-label text-[10px] tracking-widest text-on-surface-variant uppercase mb-1" >Julian Reed</p>
<h3 className="font-headline text-lg text-on-surface mb-2" >YOU CAN WIN</h3>
<p className="text-primary font-medium" >₹100</p>
</div>
</div>
</section>
{/* Newsletter & Studio Section */}
<section className="grid grid-cols-1 lg:grid-cols-2 mt-20">
{/* Newsletter */}
<div className="bg-surface-container p-12 md:p-24 flex flex-col justify-center items-start">
<h2 className="font-headline text-4xl text-on-surface mb-6" >Receive Curated Recommendations</h2>
<p className="font-body text-on-surface-variant mb-10 max-w-sm" >Join our inner circle for early access to rare editions and literary insights from our curators.</p>
<form className="w-full max-w-md flex flex-col sm:flex-row gap-4" onSubmit={(e) => { e.preventDefault(); alert('Thank you for subscribing! You will receive curated recommendations soon.'); }}>
<input className="flex-1 bg-surface-container-high border-none focus:ring-2 focus:ring-primary/20 rounded-lg py-3 px-6 text-on-surface placeholder-on-surface-variant/40" placeholder="Your email address" type="email" required />
<button className="bg-gradient-to-br from-primary to-primary-container text-on-primary px-6 py-3 rounded-lg font-medium hover:opacity-90 transition-all active:scale-95" type="submit">Subscribe</button>
</form>
</div>
{/* Studio */}
<div className="relative min-h-[500px] group overflow-hidden">
<img alt="London Studio" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" data-alt="Luxurious dark academia library with floor to ceiling bookshelves, leather armchairs, and warm glowing lamps" src="https://media.istockphoto.com/id/1389125849/photo/bookstore-full-of-books-makes-for-better-everyday-life.jpg?s=612x612&w=0&k=20&c=DrRI2N21momwNxbkLZhl1SLVqgO5ypLCuepUPadq8LI="  />
<div className="absolute inset-0 bg-stone-900/40 flex flex-col justify-end p-12 md:p-24 backdrop-blur-[2px]">
<span className="font-label text-xs tracking-widest text-amber-500 uppercase mb-4" >Location</span>
<h2 className="font-headline text-4xl text-stone-100 mb-6" >Visit Our Studio</h2>
<p className="text-stone-300 font-body max-w-sm mb-8" >Experience our collection in person at our flagship studio.</p>
<a className="text-stone-100 font-medium flex items-center gap-2 hover:underline" href="/story#contact" >
                        Get Directions <span className="material-symbols-outlined" >location_on</span>
</a>
</div>
</div>
</section>
</main>
{/* Footer Shell */}
<footer className="w-full mt-20 bg-stone-900 dark:bg-black tonal-shift flat no-shadows">
<div className="flex flex-col md:flex-row justify-between items-start p-12 w-full">
<div className="mb-12 md:mb-0">
<div className="text-xl font-serif font-bold text-stone-100 mb-6" >RAJENDRA</div>
<p className="font-serif text-sm tracking-wide text-stone-400 max-w-xs leading-relaxed" >
                    Purveyors of fine literature and curated editions. Serving the global literary community since 2015.
                </p>
</div>
<div className="flex flex-col md:flex-row gap-16">
<div className="flex flex-col gap-4">
<span className="font-label text-xs tracking-[0.2em] text-amber-500 uppercase" >Navigation</span>
<a className="font-serif text-sm tracking-wide text-amber-500 font-bold opacity-90 hover:opacity-100" href="/home" >Home</a>
<a className="font-serif text-sm tracking-wide text-stone-400 hover:text-stone-100 transition-colors opacity-90 hover:opacity-100" href="/books" >Books</a>
<a className="font-serif text-sm tracking-wide text-stone-400 hover:text-stone-100 transition-colors opacity-90 hover:opacity-100" href="/story" >About</a>
</div>
<div className="flex flex-col gap-4">
<span className="font-label text-xs tracking-[0.2em] text-amber-500 uppercase" >Follow</span>
<a className="font-serif text-sm tracking-wide text-stone-400 hover:text-stone-100 transition-colors opacity-90 hover:opacity-100" href="https://instagram.com/rajendra_07v" target="_blank" rel="noopener noreferrer" >Instagram</a>
<a className="font-serif text-sm tracking-wide text-stone-400 hover:text-stone-100 transition-colors opacity-90 hover:opacity-100" href="/story" >Journal</a>
<a className="font-serif text-sm tracking-wide text-stone-400 hover:text-stone-100 transition-colors opacity-90 hover:opacity-100" href="/story" >Press</a>
</div>
</div>
</div>
<div className="px-12 pb-12 pt-8 border-t border-stone-800 flex justify-between items-center">
<span className="font-serif text-sm tracking-wide text-stone-400" >2025 RAJENDRA Books. All rights reserved.</span>
<div className="flex gap-6">
<a href="/story" className="material-symbols-outlined text-stone-400 text-sm hover:text-amber-500 cursor-pointer transition-all" >public</a>
<a href="/story" className="material-symbols-outlined text-stone-400 text-sm hover:text-amber-500 cursor-pointer transition-all" >policy</a>
</div>
</div>
</footer>

    </>
  );
}
