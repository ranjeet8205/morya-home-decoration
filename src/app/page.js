"use client";

import { useState } from "react";

export default function Home() {
  const [length, setLength] = useState("");
const [width, setWidth] = useState("");
const [selectedImage, setSelectedImage] = useState(null);
const [currentIndex, setCurrentIndex] = useState(0);
const [name, setName] = useState("");
const [mobile, setMobile] = useState("");
const [city, setCity] = useState("");
const [product, setProduct] = useState("");
const [message, setMessage] = useState("");

const area = Number(length || 0) * Number(width || 0);
const submitEnquiry = async () => {
  try {
    const response = await fetch(
      "https://morya-home-decoration-backend.onrender.com/enquiry",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          mobile,
          city,
          product,
          message,
        }),
      }
    );

    const data = await response.json();

    alert(data.message);
    if (data.success) {
  setName("");
  setMobile("");
  setCity("");
  setProduct("");
  setMessage("");
}

  } catch (error) {
    alert("Backend connection failed");
    console.error(error);
  }
};

const pvcMin = area * 70;
const pvcMax = area * 150;
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <nav className="bg-blue-950 text-white px-6 py-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">
          Morya Home Decoration
        </h1>

        <div className="hidden md:flex gap-6">
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section
  className="relative h-[90vh] flex items-center justify-center text-center bg-cover bg-center"
  style={{
  backgroundImage: "url('/images/hero.jpeg')",
}}
>
  <div className="absolute inset-0 bg-black/55"></div>

  <div className="relative z-10 max-w-4xl px-6">
    <h1 className="text-5xl md:text-7xl font-extrabold mb-6 text-yellow-300 drop-shadow-[0_3px_8px_rgba(0,0,0,0.9)]">
      Morya Home Decoration
    </h1>

    <p className="text-xl md:text-2xl mb-8 text-yellow-100 drop-shadow-lg">
      Premium PVC Ceiling • Gypsum Boards • Ceiling Channels
    </p>

    <p className="text-lg mb-10 text-white drop-shadow-lg">
      Maharashtra Delivery Available | Best Quality | Wholesale Price
    </p>

    <div className="flex flex-col md:flex-row justify-center gap-4">
      <a
        href="https://wa.me/919730955593?text=Hello%20Morya%20Home%20Decoration,%20I%20want%20to%20know%20about%20PVC%20Ceiling."
        className="bg-green-500 hover:bg-green-600 px-8 py-4 rounded-xl font-bold text-lg transition"
      >
        WhatsApp Now
      </a>

      <a
        href="tel:+919730955593"
        className="bg-white text-blue-900 hover:bg-gray-200 px-8 py-4 rounded-xl font-bold text-lg transition"
      >
        Call Now
      </a>
    </div>
  </div>
</section>
      {/* Delivery Banner */}
      <section className="bg-yellow-400 py-3 text-center font-semibold">
        Maharashtra Delivery Available | Transport Charges Extra
      </section>

      {/* About */}
      <section id="about" className="max-w-6xl mx-auto py-16 px-6">
        <h2 className="text-4xl font-bold mb-6">
          About Morya Home Decoration
        </h2>

        <p className="text-lg text-gray-700">
          We provide high-quality PVC Ceiling Panels, Gypsum Boards,
          Bottom Channels, Patti Channels and L Channels for homes,
          offices and commercial projects across Maharashtra.
        </p>
      </section>

      {/* Products */}
      <section id="products" className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10 text-center">
            Our Products
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold mb-2">
                PVC Ceiling Panels
              </h3>
              <p className="mt-2">₹170 - ₹700 Approx.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold mb-2">
                Gypsum Boards
              </h3>
              <p>Premium Ceiling Solutions</p>
              <p className="mt-2">₹270 - ₹550 Approx.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition">
              <h3 className="text-2xl font-bold mb-2">
                Channels
              </h3>
              <p>8ft & 12ft Available</p>
              <p>Bottom, Patti & L Channels</p>
              <p className="mt-2">₹70 - ₹150 Approx.</p>
            </div>

          </div>
        </div>
      </section>
      {/* Customer Reviews */}
<section className="py-16 px-6 bg-gray-100">
  <div className="max-w-6xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-10">
      What Our Customers Say
    </h2>

    <div className="grid md:grid-cols-3 gap-6">

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="text-yellow-500 text-2xl mb-3">
          ⭐⭐⭐⭐⭐
        </div>
        <p className="text-gray-700">
          Excellent PVC ceiling work. Quality is very good and installation was completed on time.
        </p>
        <h3 className="mt-4 font-bold text-lg">
          Rakesh Patil
        </h3>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="text-yellow-500 text-2xl mb-3">
          ⭐⭐⭐⭐⭐
        </div>
        <p className="text-gray-700">
          Professional team with affordable prices. Highly recommended.
        </p>
        <h3 className="mt-4 font-bold text-lg">
          Amit Sharma
        </h3>
      </div>

      <div className="bg-white p-6 rounded-2xl shadow-lg">
        <div className="text-yellow-500 text-2xl mb-3">
          ⭐⭐⭐⭐⭐
        </div>
        <p className="text-gray-700">
          Beautiful ceiling designs and excellent finishing. Very satisfied.
        </p>
        <h3 className="mt-4 font-bold text-lg">
          Imran Shaikh
        </h3>
      </div>

    </div>

  </div>
</section>

      {/* Gallery */}
<section className="py-16 px-6 bg-gray-100">
  <div className="max-w-6xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-10">
      Product Gallery
    </h2>

    <div className="mb-12">
  <h3 className="text-3xl font-bold text-center mb-8">
    PVC Ceiling Designs
  </h3>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {Array.from({ length: 8 }, (_, i) => (
      <img
        key={i}
        src={`/images/pvc(${i + 1}).jpeg`}
        alt={`PVC ${i + 1}`}
        onClick={() => {
  setSelectedImage(`/images/pvc(${i + 1}).jpeg`);
  setCurrentIndex(i);
}}
       className="w-full h-64 object-cover rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer"
      />
    ))}
  </div>
  <div className="text-center mt-8">
  <a
  href="/gallery/pvc"
  className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition"
>
  View All PVC Designs
</a>
</div>
</div>

<div>
  <h3 className="text-3xl font-bold text-center mb-8">
    Gypsum Ceiling Designs
  </h3>

  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
    {Array.from({ length: 4 }, (_, i) => (
      <img
        key={i}
        src={`/images/gypsum(${i + 1}).jpeg`}
        alt={`Gypsum ${i + 1}`}
        onClick={() => setSelectedImage(`/images/gypsum(${i + 1}).jpeg`)}
        className="w-full h-64 object-cover rounded-2xl shadow-lg hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer"
      />
    ))}
  </div>
  <div className="text-center mt-8">
  <a
  href="/gallery/gypsum"
  className="inline-block bg-blue-900 text-white px-8 py-3 rounded-lg hover:bg-blue-800 transition"
>
  View All Gypsum Designs
</a>
</div>
</div>
  </div>
</section>

{/* Quote Calculator */}
<section className="py-16 px-6 bg-white">
  <div className="max-w-4xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-8">
      Quote Calculator
    </h2>

    <div className="grid md:grid-cols-2 gap-4">

      <input
        type="number"
        placeholder="Length (ft)"
        value={length}
        onChange={(e) => setLength(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <input
        type="number"
        placeholder="Width (ft)"
        value={width}
        onChange={(e) => setWidth(e.target.value)}
        className="border p-3 rounded-lg"
      />

    </div>

    <div className="mt-8 bg-gray-100 p-6 rounded-xl">
      <p className="text-lg">
        Area: <strong>{area}</strong> sq ft
      </p>

      <p className="mt-3">
        PVC Estimate: ₹{pvcMin.toLocaleString()} - ₹{pvcMax.toLocaleString()}
      </p>

      <p className="mt-3 text-sm text-gray-600">
        Final quotation ke liye WhatsApp par contact karein.
      </p>
    </div>

  </div>
</section>

{/* Enquiry Form */}
<section className="py-16 px-6 bg-gray-100">
  <div className="max-w-3xl mx-auto">

    <h2 className="text-4xl font-bold text-center mb-8">
      Send Enquiry
    </h2>

    <div className="grid gap-4">

      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <input
        type="text"
        placeholder="Mobile Number"
        value={mobile}
        onChange={(e) => setMobile(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <input
        type="text"
        placeholder="City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <input
        type="text"
        placeholder="Product Required"
        value={product}
        onChange={(e) => setProduct(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <textarea
        placeholder="Message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        className="border p-3 rounded-lg"
      />

      <button
  onClick={submitEnquiry}
  className="bg-blue-900 text-white py-3 rounded-lg font-bold"
>
  Submit Enquiry
</button>

    </div>

  </div>
</section>

      {/* Contact */}
      <section
        id="contact"
        className="bg-blue-950 text-white py-16 px-6 text-center"
      >
        <h2 className="text-4xl font-bold mb-6">
          Contact Us
        </h2>

        <a
  href="https://wa.me/919730955593"
  target="_blank"
  className="block"
>
  📞 9730955593
</a>

<a
  href="https://wa.me/917385083893"
  target="_blank"
  className="block"
>
  📞 7385083893
</a>

<a
  href="https://wa.me/918055652593"
  target="_blank"
  className="block"
>
  📞 8055652593
</a>

<a
  href="https://wa.me/918799818205"
  target="_blank"
  className="block"
>
  📞 8799818205
</a>

        <p className="mt-6">
          Brahmanand Nagar, Kamatghar, Bhiwandi,
          Anjurphata Road, Opp. Dhanshri Medical - 421305
        </p>

        <p className="mt-2">
          ✉️ ranjeetmorya8205@gmail.com
        </p>
      </section>
      <div className="mt-10 rounded-xl overflow-hidden shadow-xl">
  <iframe
    src="https://www.google.com/maps?q=Brahmanand+Nagar,+Kamatghar,+Bhiwandi,+421305&output=embed"
    width="100%"
    height="400"
    style={{ border: 0 }}
    allowFullScreen
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

      {/* Footer */}
<footer className="bg-gray-900 text-white py-8 px-6">
  <div className="max-w-6xl mx-auto text-center">

    <h3 className="text-2xl font-bold">
      Morya Home Decoration
    </h3>

    <p className="mt-2 text-gray-300">
      PVC • Gypsum • Channels
    </p>

    <p className="mt-4 text-sm text-gray-400">
      Brahmanand Nagar, Kamatghar, Bhiwandi,
      Anjurphata Road, Opp. Dhanshri Medical - 421305
    </p>

    <p className="mt-2 text-sm text-gray-400">
      Maharashtra Delivery Available
    </p>

    <p className="mt-4 text-gray-500 text-sm">
      © 2026 Morya Home Decoration. All Rights Reserved.
    </p>

  </div>
</footer>

      {/* Floating WhatsApp Button */}
<a
  href="https://wa.me/919730955593"
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-6 right-6 bg-green-500 text-white px-5 py-3 rounded-full shadow-lg font-bold hover:scale-105 transition"
>
  WhatsApp
</a>
{selectedImage && (
  <div
    className="fixed inset-0 bg-black/90 flex items-center justify-center z-50"
    onClick={() => setSelectedImage(null)}
  >
    <img
      src={selectedImage}
      alt="Preview"
      className="max-w-[90%] max-h-[90%] rounded-xl shadow-2xl"
      onClick={(e) => e.stopPropagation()}
    />
    <button
  onClick={(e) => {
    e.stopPropagation();
    if (currentIndex > 0) {
      const newIndex = currentIndex - 1;
      setCurrentIndex(newIndex);
      setSelectedImage(`/images/pvc(${newIndex + 1}).jpeg`);
    }
  }}
 className="absolute left-10 top-1/2 -translate-y-1/2 text-white text-6xl font-bold cursor-pointer hover:text-yellow-300"
>
  ❮
</button>

<button
  onClick={(e) => {
    e.stopPropagation();
    if (currentIndex < 44) {
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      setSelectedImage(`/images/pvc(${newIndex + 1}).jpeg`);
    }
  }}
  className="absolute right-10 top-1/2 -translate-y-1/2 text-white text-6xl font-bold cursor-pointer hover:text-yellow-300"
>
  ❯
</button>

    <button
      onClick={() => setSelectedImage(null)}
      className="absolute top-5 right-8 text-white text-5xl font-bold hover:text-red-500"
    >
      ×
    </button>
  </div>
)}

    </main>
  );
}