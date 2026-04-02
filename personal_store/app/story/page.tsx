'use client';

import { useCart } from '../CartContext';
import ThemeToggle from '../ThemeToggle';

export default function Page() {
  const { totalItems } = useCart();
  return (
    <>

{/* Top Navigation Bar */}
<nav className="sticky top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-[#1A1A2E]/80 backdrop-blur-md shadow-sm dark:shadow-none">
<div className="flex justify-between items-center px-8 py-4 max-w-screen-2xl mx-auto">
<div className="flex items-center gap-2 text-xl font-bold font-serif text-[#1c1c19] dark:text-[#F0E6D3]">
<span className="material-symbols-outlined text-[#7e5700] dark:text-[#D4A843]">menu_book</span>
                RAJENDRA
            </div>
<div className="hidden md:flex items-center gap-8">
<a className="font-serif text-[#1c1c19] dark:text-[#F0E6D3] uppercase tracking-widest text-sm text-[#1c1c19] dark:text-[#F0E6D3] hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/home">Home</a>
<a className="font-serif text-[#1c1c19] dark:text-[#F0E6D3] uppercase tracking-widest text-sm text-[#1c1c19] dark:text-[#F0E6D3] hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/books">Books</a>
<a className="font-serif text-[#1c1c19] dark:text-[#F0E6D3] uppercase tracking-widest text-sm text-[#7e5700] dark:text-[#D4A843] font-bold border-b-2 border-[#7e5700] dark:border-[#D4A843] pb-1" href="/story">About</a>
<a className="font-serif text-[#1c1c19] dark:text-[#F0E6D3] uppercase tracking-widest text-sm text-[#1c1c19] dark:text-[#F0E6D3] hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/story#contact">Contact</a>
</div>
<div className="flex items-center gap-4 text-[#7e5700] dark:text-[#D4A843]">
<a className="hover:opacity-80 transition-all duration-300 scale-95 active:scale-90" href="/books">
<span className="material-symbols-outlined">search</span>
</a>
<a className="relative hover:opacity-80 transition-all duration-300 scale-95 active:scale-90" href="/cart">
<span className="material-symbols-outlined">shopping_cart</span>
{totalItems > 0 && (
  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#7e5700] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
)}
</a>
<ThemeToggle />
</div>
</div>
</nav>
<main className="space-y-32 py-20 px-6 max-w-7xl mx-auto">
{/* About Section */}
<section className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center" id="about">
<div className="relative order-2 lg:order-1">
<div className="aspect-square w-full max-w-md mx-auto relative">
<div className="absolute inset-0 bg-primary/10 rounded-full -m-4 -z-10 blur-2xl"></div>
<div className="w-full h-full rounded-full border-[12px] border-surface-container-high overflow-hidden shadow-xl">
<img alt="Portrait of the store owner" className="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida/ADBb0uiT1pDiooUJdo2cA15iLZ-Ch1KCaNRK63088ukJtI0NGoZislnpc8uLANO4GIsrRx6uGt7qVG6Zu-tuONJwKD0jgHECnBZDKUHKQrZRxhBExrme2M4piHTWEsgi9DEEJqBIVkdeZVLVffqLqoCTT9IMe93QMAUuCLRWKfC9WD3FFnyNJyn8-V-dQUJa3FHPuvDz9832d9fmjatOKIAz3GzL8zckyhD9XGDfpE87qVQUwBqhX6BWCBVKIF8mz4NHCjL_AE42hhDDz58"/>
</div>
<div className="absolute -bottom-4 -right-4 bg-primary text-on-primary px-6 py-3 rounded-lg shadow-lg">
<p className="font-headline italic text-lg">Rajendra Burlagadda</p>
<p className="text-xs uppercase tracking-widest opacity-80">Founder &amp; Curator</p>
</div>
</div>
</div>
<div className="space-y-8 order-1 lg:order-2">
<div className="space-y-4">
<span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Our Story</span>
<h2 className="text-5xl font-headline text-on-surface leading-tight">Preserving the <span className="italic">Soul</span> of the Written Word.</h2>
<p className="text-lg text-on-surface-variant leading-relaxed font-light">
                        My bookshop was started by my grandfather and later continued by my father. Today, I am managing the bookstore. I have a lot of knowledge about customers and the types of books they like. I am familiar with many authors in both Telugu and English. I also know different types of book binding, such as spiral binding, friction binding, and even literature (sahityam).
                    </p>
<p className="text-lg text-on-surface-variant leading-relaxed font-light italic border-l-4 border-primary pl-4 mt-4">
                        Great Quote on Books 📚:<br/>&ldquo;A room without books is like a body without a soul.&rdquo;
                    </p>
</div>
</div>
</section>
{/* Stats Row */}
<section className="bg-surface-container-low py-16 rounded-xl border border-outline-variant/10 shadow-sm">
<div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-outline-variant/20">
<div className="text-center px-4 py-6">
<p className="text-4xl font-headline text-primary mb-2">500+</p>
<p className="text-xs uppercase tracking-widest text-on-surface-variant">Curated Titles</p>
</div>
<div className="text-center px-4 py-6">
<p className="text-4xl font-headline text-primary mb-2">10+</p>
<p className="text-xs uppercase tracking-widest text-on-surface-variant">Years of Heritage</p>
</div>
<div className="text-center px-4 py-6">
<p className="text-4xl font-headline text-primary mb-2">1000+</p>
<p className="text-xs uppercase tracking-widest text-on-surface-variant">Happy Readers</p>
</div>
</div>
</section>
{/* Contact Section */}
<section className="space-y-16" id="contact">
<div className="text-center max-w-2xl mx-auto space-y-4">
<span className="text-primary font-label text-xs uppercase tracking-[0.2em] font-bold">Contact</span>
<h2 className="text-4xl font-headline text-on-surface">Get In Touch</h2>
<p className="text-on-surface-variant font-light">We are always available for a literary consultation or to help you find a specific rare edition.</p>
</div>
<div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
{/* Contact Info Cards */}
<div className="lg:col-span-5 flex flex-col gap-4">
<div className="bg-surface-container h-full p-8 rounded-xl flex flex-col justify-between hover:shadow-md transition-shadow">
<div className="space-y-8">
<div className="flex items-start gap-4">
<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-primary">call</span>
</div>
<div>
<p className="text-xs uppercase tracking-widest text-on-surface-variant mb-1">Call Us</p>
<a className="text-xl font-headline hover:text-primary transition-colors" href="tel:6303380232">6303380232</a>
</div>
</div>
<div className="flex items-start gap-4">
<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-primary">mail</span>
</div>
<div className="overflow-hidden">
<p className="text-xs uppercase tracking-widest text-on-surface-variant mb-1">Email</p>
<a className="text-xl font-headline truncate hover:text-primary transition-colors" href="mailto:rajendraburlagadda02@gmail.com">rajendraburlagadda02@gmail.com</a>
</div>
</div>
<div className="flex items-start gap-4">
<div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
<span className="material-symbols-outlined text-primary">public</span>
</div>
<div>
<p className="text-xs uppercase tracking-widest text-on-surface-variant mb-1">Instagram</p>
<a className="text-xl font-headline text-primary hover:underline transition-all" href="https://instagram.com/rajendra_07v">@rajendra_07v</a>
</div>
</div>
</div>
{/* Map Embed Placeholder */}
<div className="mt-12 rounded-lg overflow-hidden h-48 relative border border-outline-variant/20">
<div className="absolute inset-0 bg-surface-container-highest flex items-center justify-center grayscale opacity-60">
<span className="material-symbols-outlined text-4xl text-on-surface-variant">map</span>
</div>
<img alt="Map location" className="w-full h-full object-cover mix-blend-multiply opacity-80" data-alt="stylized architectural map of a historic city district with gold highlights and parchment texture" data-location="Hyderabad" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJq2hgiMqmAT0EpqUSyJjtX42PJFm1M_DI2rhSwetHRlgDnnLodQ1iwOTFP50bkcdhR7gyV49by5K24s3QFmacYI3JqDztORhDMW6PZETPcs7msZvQI3KUvdf3dfoQzIt7jZ4clVlENYF9LXKunVsfET0ynfsfwZbxKR_XYx3veV3crwRRT4yn2j9VM1ZL_wN1BZ5ft1JNCRDq0KRwfL97_nLQDZxfIsV10FyJmZa5apKR9UPpSGq0bh6Ao8fdBUooLCvYl-oHnS8n"/>
<div className="absolute inset-0 flex items-center justify-center">
<div className="bg-primary text-on-primary text-[10px] uppercase font-bold tracking-[0.2em] px-4 py-2 rounded shadow-xl">Our Flagship Gallery</div>
</div>
</div>
</div>
</div>
{/* Contact Form */}
<div className="lg:col-span-7 bg-surface-container-high p-8 md:p-12 rounded-xl">
<form className="space-y-6" onSubmit={(e) => { e.preventDefault(); alert('Thank you for your message! We will get back to you soon.'); }}>
<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
<div className="space-y-2">
<label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Full Name</label>
<input className="w-full bg-surface border-none focus:ring-2 focus:ring-primary/20 rounded-lg py-4 px-4 text-on-surface placeholder-on-surface-variant/40" placeholder="Evelyn Thorne" type="text"/>
</div>
<div className="space-y-2">
<label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Email Address</label>
<input className="w-full bg-surface border-none focus:ring-2 focus:ring-primary/20 rounded-lg py-4 px-4 text-on-surface placeholder-on-surface-variant/40" placeholder="evelyn@manuscript.com" type="email"/>
</div>
</div>
<div className="space-y-2">
<label className="text-[10px] uppercase tracking-widest font-bold text-on-surface-variant">Your Message</label>
<textarea className="w-full bg-surface border-none focus:ring-2 focus:ring-primary/20 rounded-lg py-4 px-4 text-on-surface placeholder-on-surface-variant/40 resize-none" placeholder="How can we assist you in your literary journey?" rows={6}></textarea>
</div>
<button className="w-full bg-gradient-to-br from-primary to-primary-container text-on-primary py-5 rounded-lg font-bold tracking-widest uppercase text-xs shadow-lg hover:shadow-primary/20 transition-all flex items-center justify-center gap-2 group" type="submit">
                            Send Message
                            <span className="material-symbols-outlined text-sm transition-transform group-hover:translate-x-1">send</span>
</button>
</form>
</div>
</div>
</section>
</main>
{/* Footer */}
<footer className="bg-[#1c1c19] dark:bg-[#0f0f1a] w-full border-t border-[#d3c4b1]/15">
<div className="flex flex-col md:flex-row justify-between items-center px-12 py-16 gap-8 w-full max-w-screen-2xl mx-auto">
<div className="space-y-2 text-center md:text-left">
<div className="text-2xl font-serif text-[#F0E6D3] italic">RAJENDRA</div>
<p className="font-sans text-[#F0E6D3] text-sm tracking-tight opacity-70 max-w-xs">A curated collection of the world's most evocative literature and vintage editions.</p>
</div>
<div className="flex flex-wrap justify-center gap-8 md:gap-12">
<a className="font-sans text-[#F0E6D3] text-sm tracking-tight text-[#F0E6D3]/70 hover:text-[#F0E6D3] hover:text-[#D4A843] transition-colors" href="/story#contact">Terms of Service</a>
<a className="font-sans text-[#F0E6D3] text-sm tracking-tight text-[#F0E6D3]/70 hover:text-[#F0E6D3] hover:text-[#D4A843] transition-colors" href="/story#contact">Privacy Policy</a>
<a className="font-sans text-[#F0E6D3] text-sm tracking-tight text-[#F0E6D3]/70 hover:text-[#F0E6D3] hover:text-[#D4A843] transition-colors" href="/story#contact">Shipping</a>
<a className="font-sans text-[#F0E6D3] text-sm tracking-tight text-[#F0E6D3]/70 hover:text-[#F0E6D3] hover:text-[#D4A843] transition-colors" href="/story#contact">Returns</a>
</div>
<div className="text-center md:text-right space-y-4">
<div className="flex gap-4 justify-center md:justify-end text-[#D4A843]">
<span className="material-symbols-outlined opacity-80 hover:opacity-100 cursor-pointer">social_leaderboard</span>
<span className="material-symbols-outlined opacity-80 hover:opacity-100 cursor-pointer">potted_plant</span>
<span className="material-symbols-outlined opacity-80 hover:opacity-100 cursor-pointer">auto_stories</span>
</div>
<p className="font-sans text-[#F0E6D3] text-sm tracking-tight opacity-50">© 2025 RAJENDRA Books. All rights reserved.</p>
</div>
</div>
</footer>

    </>
  );
}
