'use client';

import { useCart, CartItem } from '../CartContext';
import Link from 'next/link';
import ThemeToggle from '../ThemeToggle';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice } = useCart();

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-[#fcf9f4]/80 dark:bg-[#1A1A2E]/80 backdrop-blur-xl shadow-[0_4px_24px_rgba(40,25,0,0.06)]">
        <div className="flex justify-between items-center px-8 py-4 max-w-screen-2xl mx-auto">
          <Link href="/home" className="text-2xl font-serif font-bold text-[#7e5700] dark:text-[#D4A843] tracking-tight">
            RAJENDRA Books
          </Link>
          <div className="hidden md:flex items-center gap-8 font-serif tracking-tight">
            <Link className="text-[#1c1c19] dark:text-[#F0E6D3] opacity-80 hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/home">Home</Link>
            <Link className="text-[#1c1c19] dark:text-[#F0E6D3] opacity-80 hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/books">Books</Link>
            <Link className="text-[#1c1c19] dark:text-[#F0E6D3] opacity-80 hover:text-[#7e5700] dark:hover:text-[#D4A843] transition-colors duration-300" href="/story">About</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/cart" className="relative text-[#7e5700] dark:text-[#D4A843] hover:opacity-80 transition-all">
              <span className="material-symbols-outlined">shopping_cart</span>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#7e5700] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{totalItems}</span>
              )}
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <main className="pt-28 pb-24 px-6 md:px-16 max-w-screen-xl mx-auto min-h-screen">
        {/* Header */}
        <header className="mb-12">
          <span className="font-label text-xs tracking-[0.2em] text-[#7e5700] uppercase mb-4 block">Your Collection</span>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <h1 className="font-headline text-5xl md:text-6xl text-[#1c1c19] dark:text-[#F0E6D3]">Shopping Cart</h1>
            {items.length > 0 && (
              <span className="text-[#7e5700] dark:text-[#D4A843] font-label text-sm tracking-wider uppercase">
                {totalItems} {totalItems === 1 ? 'Item' : 'Items'}
              </span>
            )}
          </div>
        </header>

        {items.length === 0 ? (
          /* Empty Cart State */
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-32 h-32 rounded-full bg-[#7e5700]/5 flex items-center justify-center mb-8">
              <span className="material-symbols-outlined text-6xl text-[#7e5700]/30">shopping_cart</span>
            </div>
            <h2 className="font-headline text-3xl text-[#1c1c19] dark:text-[#F0E6D3] mb-4">Your cart is empty</h2>
            <p className="text-[#1c1c19]/60 dark:text-[#F0E6D3]/60 font-body text-lg max-w-md mb-8">
              Discover our curated collection of literary treasures and add your favorites to the cart.
            </p>
            <Link
              href="/books"
              className="bg-gradient-to-br from-[#7e5700] to-[#c9963a] text-white px-8 py-4 rounded-lg font-medium shadow-xl shadow-[#7e5700]/10 hover:opacity-90 transition-all active:scale-95 flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">auto_stories</span>
              Browse Collection
            </Link>
          </div>
        ) : (
          /* Cart Items */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Items List */}
            <div className="lg:col-span-8 space-y-6">
              {items.map((item: CartItem) => (
                <div key={item.id} className="group bg-[#fcf9f4] dark:bg-[#1A1A2E] rounded-xl p-6 flex gap-6 items-start border border-[#7e5700]/5 hover:border-[#7e5700]/15 hover:shadow-lg transition-all duration-300">
                  {/* Book Image */}
                  <div className="w-24 h-36 md:w-32 md:h-48 flex-shrink-0 rounded-md overflow-hidden shadow-lg">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  {/* Book Details */}
                  <div className="flex-1 min-w-0">
                    <p className="font-label text-[10px] tracking-widest text-[#7e5700] uppercase mb-1">{item.category}</p>
                    <h3 className="font-headline text-xl md:text-2xl text-[#1c1c19] dark:text-[#F0E6D3] mb-1 truncate">{item.title}</h3>
                    <p className="text-sm text-[#1c1c19]/60 dark:text-[#F0E6D3]/60 font-label tracking-wider uppercase mb-4">{item.author}</p>
                    <div className="flex flex-wrap items-center gap-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-[#7e5700]/20 rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="px-3 py-2 text-[#7e5700] hover:bg-[#7e5700]/10 transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">remove</span>
                        </button>
                        <span className="px-4 py-2 font-label text-sm min-w-[40px] text-center border-x border-[#7e5700]/20">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="px-3 py-2 text-[#7e5700] hover:bg-[#7e5700]/10 transition-colors"
                        >
                          <span className="material-symbols-outlined text-sm">add</span>
                        </button>
                      </div>
                      {/* Remove Button */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="flex items-center gap-1 text-red-500/70 hover:text-red-500 text-xs font-label uppercase tracking-widest transition-colors"
                      >
                        <span className="material-symbols-outlined text-sm">delete</span>
                        Remove
                      </button>
                    </div>
                  </div>
                  {/* Price */}
                  <div className="text-right flex-shrink-0">
                    <p className="font-headline text-xl text-[#7e5700] dark:text-[#D4A843] font-bold">{item.price}</p>
                    {item.quantity > 1 && (
                      <p className="text-xs text-[#1c1c19]/40 dark:text-[#F0E6D3]/40 mt-1">× {item.quantity}</p>
                    )}
                  </div>
                </div>
              ))}
              {/* Clear Cart */}
              <div className="flex justify-between items-center pt-4">
                <Link href="/books" className="flex items-center gap-2 text-[#7e5700] font-label text-xs uppercase tracking-widest hover:gap-3 transition-all">
                  <span className="material-symbols-outlined text-sm">arrow_back</span>
                  Continue Shopping
                </Link>
                <button
                  onClick={clearCart}
                  className="text-red-500/60 hover:text-red-500 font-label text-xs uppercase tracking-widest transition-colors flex items-center gap-1"
                >
                  <span className="material-symbols-outlined text-sm">remove_shopping_cart</span>
                  Clear Cart
                </button>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-4">
              <div className="sticky top-28 bg-[#1c1c19] dark:bg-[#0f0f1a] text-[#F0E6D3] rounded-xl p-8 space-y-6">
                <h2 className="font-headline text-2xl border-b border-[#F0E6D3]/10 pb-4">Order Summary</h2>
                <div className="space-y-3">
                  <div className="flex justify-between text-sm">
                    <span className="opacity-60">Subtotal ({totalItems} items)</span>
                    <span className="font-serif">₹{totalPrice.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="opacity-60">Shipping</span>
                    <span className="text-[#D4A843] font-label text-xs tracking-widest">FREE</span>
                  </div>
                </div>
                <div className="border-t border-[#F0E6D3]/10 pt-4 flex justify-between items-end">
                  <span className="font-label text-xs uppercase tracking-widest opacity-60">Total</span>
                  <span className="font-headline text-3xl text-[#D4A843]">₹{totalPrice.toFixed(2)}</span>
                </div>
                <button
                  onClick={() => alert('Thank you for your order! We will contact you soon for delivery details. 📚')}
                  className="w-full bg-gradient-to-br from-[#7e5700] to-[#c9963a] text-white py-4 rounded-lg font-bold tracking-widest uppercase text-xs shadow-lg hover:shadow-[#7e5700]/30 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Proceed to Checkout
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </button>
                <p className="text-[10px] text-center opacity-40 tracking-wider uppercase">Secure checkout — Free shipping on all orders</p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full border-t-2 border-[#7e5700] bg-[#1c1c19] dark:bg-[#0a0a14] px-12 py-16 text-center">
        <div className="text-xl font-serif text-[#D4A843] mb-4">RAJENDRA Books</div>
        <p className="text-[#F0E6D3]/40 text-xs tracking-widest">© 2025 RAJENDRA Books. All rights reserved.</p>
      </footer>
    </>
  );
}
