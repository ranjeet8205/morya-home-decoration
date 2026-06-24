export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-blue-900 text-white py-20 px-6 text-center">
        <h1 className="text-5xl font-bold mb-4">
          Morya Home Decoration
        </h1>

        <p className="text-xl max-w-3xl mx-auto">
          PVC Ceiling Panels, Gypsum Boards, Bottom Channels,
          Patti Channels, L Channels & Interior Decoration Solutions
        </p>

        <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center">
          <a
            href="https://wa.me/919730955593"
            className="bg-green-500 px-6 py-3 rounded-lg font-semibold"
          >
            WhatsApp Now
          </a>

          <a
            href="tel:+919730955593"
            className="bg-white text-blue-900 px-6 py-3 rounded-lg font-semibold"
          >
            Call Now
          </a>
        </div>
      </section>

      {/* About */}
      <section className="py-16 px-6 max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-6">
          About Us
        </h2>

        <p className="text-lg">
          Morya Home Decoration provides high-quality PVC Panels,
          Gypsum Boards, Bottom Channels, Patti Channels and
          L Channels across Maharashtra. We offer reliable
          products, competitive pricing and customer-focused service.
        </p>
      </section>

      {/* Products */}
      <section className="bg-gray-100 py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold mb-10">
            Our Products
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-xl">PVC Ceiling Panels</h3>
              <p>8ft & 12ft Available</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-xl">Gypsum Boards</h3>
              <p>Premium Ceiling Solutions</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow">
              <h3 className="font-bold text-xl">Channels</h3>
              <p>Bottom, Patti & L Channels</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">
          Contact Us
        </h2>

        <p>9730955593 | 7385083893</p>
        <p>8055652593 | 8799818205</p>

        <p className="mt-4">
          Brahmanand Nagar, Kamatghar, Bhiwandi,
          Anjurphata Road, Opp. Dhanshri Medical - 421305
        </p>

        <p className="mt-2">
          Email: ranjeetmorya8205@gmail.com
        </p>
      </section>
    </main>
  );
}