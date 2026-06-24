"use client";

import { useState } from "react";

export default function Home() {
  const [length, setLength] = useState("");
const [width, setWidth] = useState("");
const [name, setName] = useState("");
const [mobile, setMobile] = useState("");
const [city, setCity] = useState("");
const [product, setProduct] = useState("");
const [message, setMessage] = useState("");

const area = Number(length || 0) * Number(width || 0);
const submitEnquiry = async () => {
  try {
    const response = await fetch(
      "http://localhost:5000/enquiry",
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
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-24 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">
          PVC & Gypsum Ceiling Solutions
        </h1>

        <p className="text-xl max-w-3xl mx-auto">
          Premium PVC Panels, Gypsum Boards, Bottom Channels,
          Patti Channels and L Channels available across Maharashtra.
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/919730955593"
            className="bg-green-500 px-6 py-3 rounded-lg font-semibold"
          >
            WhatsApp Enquiry
          </a>

          <a
            href="tel:+919730955593"
            className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold"
          >
            Call Now
          </a>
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

            <div className="bg-gray-100 p-6 rounded-xl shadow">
              <h3 className="text-2xl font-bold mb-2">
                PVC Ceiling Panels
              </h3>
              <p>8ft & 12ft Available</p>
              <p className="mt-2">₹70 - ₹150 Approx.</p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl shadow">
              <h3 className="text-2xl font-bold mb-2">
                Gypsum Boards
              </h3>
              <p>Premium Ceiling Solutions</p>
              <p className="mt-2">₹70 - ₹150 Approx.</p>
            </div>

            <div className="bg-gray-100 p-6 rounded-xl shadow">
              <h3 className="text-2xl font-bold mb-2">
                Channels
              </h3>
              <p>Bottom, Patti & L Channels</p>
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

    <div className="grid md:grid-cols-3 gap-6">

      <div className="bg-white h-64 rounded-xl shadow flex items-center justify-center">
        PVC Panel Photo
      </div>

      <div className="bg-white h-64 rounded-xl shadow flex items-center justify-center">
        Gypsum Ceiling Photo
      </div>

      <div className="bg-white h-64 rounded-xl shadow flex items-center justify-center">
        Shop / Project Photo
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

        <p>📞 9730955593</p>
        <p>📞 7385083893</p>
        <p>📞 8055652593</p>
        <p>📞 8799818205</p>

        <p className="mt-6">
          Brahmanand Nagar, Kamatghar, Bhiwandi,
          Anjurphata Road, Opp. Dhanshri Medical - 421305
        </p>

        <p className="mt-2">
          ✉️ ranjeetmorya8205@gmail.com
        </p>
      </section>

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

    </main>
  );
}