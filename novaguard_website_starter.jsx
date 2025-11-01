// repo: novaguard-website-starter

/* README.md */

# NovaGuard — Website Starter

This is a ready-to-use single-page React + Vite starter for **NovaGuard** (product: DoorX). It's styled with Tailwind CSS and includes a simple shopping cart + mocked checkout that shows UPI / Netbanking / Card / Pay-on-delivery options. Replace the placeholder images in `public/images/` with your 3D renders (recommended: high-quality PNG/JPG web-optimized files).

## What you'll find here
- `package.json` & tooling (Vite)
- Tailwind CSS config
- Simple product landing + gallery, cart, checkout UI
- Mock payment flow (no payment provider integrated) — easy to swap in Stripe/Paytm/Instamojo.
- `public/images/` placeholders for your 3D renders.

## Quick local run
1. Install: `npm install`
2. Start dev server: `npm run dev`
3. Build: `npm run build`

## Deploy to Vercel
1. Connect your GitHub repo to Vercel (or push this folder and import it). Vite is supported automatically.
2. Set `NODE_ENV=production` (optional). Vercel will run `npm run build`.
3. Replace placeholder images and update `src/constants.js` for product details.

---

// package.json

{
  "name": "novaguard-website",
  "version": "1.0.0",
  "private": true,
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "18.x",
    "react-dom": "18.x"
  },
  "devDependencies": {
    "autoprefixer": "10.x",
    "postcss": "8.x",
    "tailwindcss": "3.x",
    "vite": "5.x"
  }
}

---

// tailwind.config.cjs

module.exports = {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [],
}

---

// postcss.config.cjs

module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}

---

// index.html

<!doctype html>
<html>
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>NovaGuard — DoorX</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>

---

// src/constants.js

export const PRODUCT = {
  id: 'doorx-v1',
  name: 'DoorX — Smart Door Security Bot',
  priceINR: 1000,
  short: 'Compact, mechanical string alarm. One-time purchase with optional accessories.',
  images: ['/images/doorx-1.jpg','/images/doorx-2.jpg','/images/doorx-3.jpg'] // replace with your 3D renders
}

---

// src/main.jsx

import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

createRoot(document.getElementById('root')).render(<App />)

---

// src/index.css

@tailwind base;
@tailwind components;
@tailwind utilities;

html, body, #root { height: 100%; }
body { font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial; }

---

// src/App.jsx

import React, { useState } from 'react'
import { PRODUCT } from './constants'

export default function App(){
  const [cartQty, setCartQty] = useState(0)
  const [selectedImage, setSelectedImage] = useState(0)
  const [showCheckout, setShowCheckout] = useState(false)
  const [paymentMethod, setPaymentMethod] = useState('upi')
  const [orderPlaced, setOrderPlaced] = useState(null)

  const addToCart = (n=1) => setCartQty(q => Math.max(0, q + n))
  const subtotal = PRODUCT.priceINR * cartQty

  function placeOrder(details){
    // This is a mocked order flow. Replace with your backend integration.
    const order = {
      id: 'ORD-' + Date.now(),
      product: PRODUCT.id,
      qty: cartQty,
      method: paymentMethod,
      total: subtotal
    }
    setOrderPlaced(order)
    setCartQty(0)
    setShowCheckout(false)
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <header className="max-w-6xl mx-auto p-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-slate-300 to-slate-400 flex items-center justify-center text-lg font-bold">NG</div>
          <div>
            <h1 className="text-xl font-semibold">NovaGuard</h1>
            <div className="text-xs text-gray-600">DoorX — Smart Door Security Bot</div>
          </div>
        </div>
        <nav className="flex items-center gap-4">
          <button className="px-3 py-2 rounded-md text-sm" onClick={() => window.scrollTo({top:document.body.scrollHeight, behavior:'smooth'})}>Contact</button>
          <button className="bg-slate-900 text-white px-4 py-2 rounded-md" onClick={() => setShowCheckout(true)}>Cart ({cartQty})</button>
        </nav>
      </header>

      <main className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 p-6">
        {/* Left: Gallery */}
        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <div className="rounded-xl overflow-hidden bg-gray-100">
            <img src={PRODUCT.images[selectedImage]} alt={PRODUCT.name} className="w-full h-96 object-contain bg-gray-50" />
          </div>
          <div className="mt-4 flex gap-3">
            {PRODUCT.images.map((src, i) => (
              <button key={src} onClick={() => setSelectedImage(i)} className={`w-20 h-20 rounded-md overflow-hidden border ${i===selectedImage? 'border-slate-700':'border-transparent'}`}>
                <img src={src} alt="thumb" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </section>

        {/* Right: Product info */}
        <section className="p-6 bg-white rounded-2xl shadow-sm">
          <h2 className="text-2xl font-bold">{PRODUCT.name}</h2>
          <p className="mt-2 text-gray-600">{PRODUCT.short}</p>

          <div className="mt-4 flex items-end justify-between">
            <div>
              <div className="text-3xl font-extrabold">₹{PRODUCT.priceINR.toLocaleString('en-IN')}</div>
              <div className="text-sm text-gray-500">One-time purchase</div>
            </div>
            <div className="flex items-center gap-2">
              <button className="px-4 py-2 border rounded-md" onClick={() => addToCart(-1)}>-</button>
              <div className="w-12 text-center">{cartQty}</div>
              <button className="px-4 py-2 bg-black text-white rounded-md" onClick={() => addToCart(1)}>Add</button>
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold">Accessories</h3>
            <div className="mt-2 grid grid-cols-2 gap-3">
              <label className="p-3 border rounded">
                <input type="checkbox" /> &nbsp; Alarm string (₹399)
              </label>
              <label className="p-3 border rounded">
                <input type="checkbox" /> &nbsp; Mount kit (₹699)
              </label>
            </div>
          </div>

          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 bg-slate-800 text-white rounded-md" onClick={() => setShowCheckout(true)} disabled={cartQty===0}>Buy Now</button>
            <button className="px-4 py-2 border rounded-md" onClick={() => {addToCart(1); setShowCheckout(true)}}>Add to cart & Checkout</button>
          </div>

          <div className="mt-6 text-sm text-gray-500">
            <p>Delivery: 3-6 business days. Pay via UPI / Netbanking / Card or choose Cash on Delivery.</p>
          </div>
        </section>

        {/* Full-width: Features and footer */}
        <section className="md:col-span-2 bg-white rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Why DoorX?</h3>
          <ul className="mt-3 grid grid-cols-1 md:grid-cols-3 gap-4">
            <li className="p-4 border rounded">Simple mechanical string alarm — no wiring.</li>
            <li className="p-4 border rounded">Durable metal body with premium finish (replace with your 3D render).</li>
            <li className="p-4 border rounded">One-time purchase — affordable and effective.</li>
          </ul>

          <div className="mt-6 flex flex-col md:flex-row items-center justify-between">
            <div>
              <h4 className="font-semibold">Contact</h4>
              <div className="text-sm text-gray-600">support@novaguard.com</div>
            </div>
            <div className="text-sm text-gray-500 mt-4 md:mt-0">© {new Date().getFullYear()} NovaGuard</div>
          </div>
        </section>
      </main>

      {/* Checkout modal */}
      {showCheckout && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 w-full max-w-xl">
            <h3 className="text-xl font-bold">Checkout</h3>
            {cartQty===0 ? (
              <div className="mt-4 text-gray-600">Your cart is empty.</div>
            ) : (
              <>
                <div className="mt-4">
                  <div className="flex justify-between"><span>Items:</span><span>{cartQty} x ₹{PRODUCT.priceINR}</span></div>
                  <div className="flex justify-between mt-2 font-semibold"><span>Subtotal</span><span>₹{subtotal}</span></div>
                </div>

                <div className="mt-4">
                  <h4 className="font-semibold">Payment method</h4>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    <button className={`p-3 rounded border ${paymentMethod==='upi'?'ring-2 ring-slate-400':''}`} onClick={() => setPaymentMethod('upi')}>UPI</button>
                    <button className={`p-3 rounded border ${paymentMethod==='netbank'?'ring-2 ring-slate-400':''}`} onClick={() => setPaymentMethod('netbank')}>Netbanking</button>
                    <button className={`p-3 rounded border ${paymentMethod==='card'?'ring-2 ring-slate-400':''}`} onClick={() => setPaymentMethod('card')}>Card</button>
                    <button className={`p-3 rounded border ${paymentMethod==='cod'?'ring-2 ring-slate-400':''}`} onClick={() => setPaymentMethod('cod')}>Pay on Delivery</button>
                  </div>

                  <div className="mt-4">
                    {paymentMethod==='upi' && (
                      <div>
                        <label className="block text-sm">Enter UPI ID</label>
                        <input className="mt-1 w-full border rounded p-2" placeholder="yourid@bank" />
                      </div>
                    )}
                    {paymentMethod==='netbank' && (
                      <div>
                        <label className="block text-sm">Choose bank</label>
                        <select className="mt-1 w-full border rounded p-2"><option>State Bank</option><option>HDFC</option><option>ICICI</option></select>
                      </div>
                    )}
                    {paymentMethod==='card' && (
                      <div>
                        <label className="block text-sm">Card number</label>
                        <input className="mt-1 w-full border rounded p-2" placeholder="XXXX-XXXX-XXXX-XXXX" />
                        <div className="flex gap-2 mt-2">
                          <input className="w-1/2 border rounded p-2" placeholder="MM/YY" />
                          <input className="w-1/2 border rounded p-2" placeholder="CVC" />
                        </div>
                      </div>
                    )}
                    {paymentMethod==='cod' && (
                      <div className="text-sm text-gray-600">Pay the delivery person in cash when you receive the product.</div>
                    )}
                  </div>

                  <div className="mt-4 flex gap-3 justify-end">
                    <button className="px-4 py-2 border rounded" onClick={() => setShowCheckout(false)}>Close</button>
                    <button className="px-4 py-2 bg-slate-900 text-white rounded" onClick={() => placeOrder()}>Place order (Mock)</button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Order confirmation */}
      {orderPlaced && (
        <div className="fixed right-6 bottom-6 bg-white p-4 rounded shadow">
          <div className="text-sm">Order Placed: <strong>{orderPlaced.id}</strong></div>
          <div className="text-sm">Total: ₹{orderPlaced.total}</div>
        </div>
      )}

    </div>
  )
}

---

// public/images/ (placeholders - replace these with your 3D renders)
// - doorx-1.jpg
// - doorx-2.jpg
// - doorx-3.jpg


/* Notes for you */
- Replace images in `public/images/` with high-quality 3D renders (PNG/JPG). Filenames in `src/constants.js` should match.
- If you want a real payment integration, I can add Stripe/Paytm/Instamojo + a tiny serverless function for order creation.
- To deploy to Vercel: push to GitHub and import the repo in Vercel; the Vite build will be detected automatically.


