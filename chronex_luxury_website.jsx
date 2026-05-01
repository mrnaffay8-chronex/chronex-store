import React, { useState, useEffect } from "react";

// HIGH-CONVERTING PRODUCT PAGE VERSION

export default function ChronexWebsite() {
  const [cart, setCart] = useState([]);
  const [products, setProducts] = useState([]);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    fetch("/api/products")
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setSelected(data[0]);
      });
  }, []);

  const addToCart = (p) => setCart([...cart, p]);
  const getTotal = () => cart.reduce((t, i) => t + i.price, 0);

  const handleStripeCheckout = async () => {
    const res = await fetch("/api/checkout", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart })
    });
    const data = await res.json();
    if (data.url) window.location.href = data.url;
  };

  const handleCOD = async () => {
    await fetch("/api/cod-order", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ cart })
    });
    alert("Order placed!");
    setCart([]);
  };

  const handleWhatsApp = () => {
    const msg = encodeURIComponent(`Order:\n${cart.map(i => `${i.name} - ${i.price}`).join("\n")}\nTotal: ${getTotal()}`);
    window.open(`https://wa.me/923XXXXXXXXX?text=${msg}`);
  };

  if (!selected) return null;

  return (
    <div className="bg-black text-white min-h-screen">

      {/* NAV */}
      <nav className="flex justify-between px-10 py-6 border-b border-gray-800">
        <h1 className="tracking-widest">CHRONEX</h1>
        <span>Cart: {cart.length}</span>
      </nav>

      {/* PRODUCT PAGE */}
      <section className="grid md:grid-cols-2 gap-10 px-10 py-16">
        {/* IMAGE */}
        <div>
          <img src={selected.image} className="w-full rounded-2xl" />
        </div>

        {/* INFO */}
        <div className="space-y-6">
          <h2 className="text-4xl font-light">{selected.name}</h2>
          <p className="text-gray-400">Luxury chronograph watch crafted for precision and style.</p>

          <div className="text-2xl">PKR {selected.price}</div>

          {/* TRUST BADGES */}
          <div className="text-sm text-gray-400 space-y-1">
            <p>✔ Free Delivery</p>
            <p>✔ 7-Day Return Guarantee</p>
            <p>✔ Pay via COD / Card / WhatsApp</p>
          </div>

          {/* CTA */}
          <div className="space-y-3">
            <button onClick={() => addToCart(selected)} className="w-full bg-white text-black py-3 rounded-xl">
              Add to Cart
            </button>

            <button onClick={handleCOD} className="w-full border py-3 rounded-xl">
              Cash on Delivery
            </button>

            <button onClick={handleWhatsApp} className="w-full bg-green-600 py-3 rounded-xl">
              Order via WhatsApp
            </button>
          </div>
        </div>
      </section>

      {/* REVIEWS */}
      <section className="px-10 py-16">
        <h3 className="text-2xl mb-6">Customer Reviews</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3].map(i => (
            <div key={i} className="border border-gray-800 p-4 rounded-xl">
              <p className="text-yellow-400">★★★★★</p>
              <p className="text-sm text-gray-300 mt-2">Amazing quality, looks premium!</p>
              <p className="text-xs text-gray-500 mt-2">Verified Buyer</p>
            </div>
          ))}
        </div>
      </section>

      {/* RELATED PRODUCTS */}
      <section className="px-10 py-16">
        <h3 className="text-2xl mb-6">You may also like</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {products.map(p => (
            <div key={p.id} onClick={() => setSelected(p)} className="cursor-pointer border border-gray-800 p-4 rounded-xl">
              <img src={p.image} className="h-40 w-full object-cover mb-3" />
              <h4>{p.name}</h4>
              <p className="text-gray-400">PKR {p.price}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CHECKOUT BAR */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 w-full bg-black border-t p-6 flex justify-between">
          <span>Total: PKR {getTotal()}</span>
          <button onClick={handleStripeCheckout} className="bg-white text-black px-6 py-2">
            Checkout
          </button>
        </div>
      )}

      <footer className="text-center text-gray-500 py-10">
        © {new Date().getFullYear()} CHRONEX
      </footer>
    </div>
  );
}
