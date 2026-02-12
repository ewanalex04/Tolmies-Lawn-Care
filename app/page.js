export default function Home() {
  return (
    <main className="min-h-screen bg-green-50 text-gray-800">

      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6 bg-white shadow">
        <h1 className="text-2xl font-bold text-green-700">
          Tolmie’s Lawn Care
        </h1>
        <a
          href="tel:5734762584"
          className="bg-green-700 text-white px-6 py-2 rounded-xl hover:bg-green-800"
        >
          Call 573-476-2584
        </a>
      </header>

      {/* Hero */}
      <section className="text-center py-20 px-6 bg-green-600 text-white">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">
          Proudly Serving Columbia, Missouri Since 2023
        </h2>
        <p className="max-w-2xl mx-auto text-lg mb-8">
          Owner-operated lawncare, landscaping, and fertilizing services.
          Professional results with personal attention.
        </p>
        <a
          href="#contact"
          className="bg-white text-green-700 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100"
        >
          Request Free Estimate
        </a>
      </section>

      {/* Services */}
      <section className="py-20 px-8 max-w-6xl mx-auto">
        <h3 className="text-3xl font-bold text-center mb-12 text-green-700">
          Our Services
        </h3>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow">
            <h4 className="text-xl font-semibold mb-3">Weekly Lawn Care</h4>
            <p>
              Precision mowing, trimming, and edging to keep your lawn clean
              and sharp all season long.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h4 className="text-xl font-semibold mb-3">Landscaping</h4>
            <p>
              Mulching, planting, seasonal cleanups, and curb appeal
              improvements for your property.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow">
            <h4 className="text-xl font-semibold mb-3">Fertilizing</h4>
            <p>
              Scheduled fertilizer applications designed to promote thick,
              healthy grass.
            </p>
          </div>
        </div>
      </section>

      {/* Premium Package */}
      <section className="bg-white py-20 px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold mb-6 text-green-700">
            Exclusive Premium All-Around Service
          </h3>
          <p className="text-lg">
            Our complete property care package includes weekly mowing,
            scheduled fertilizer applications, and seasonal landscaping —
            everything your lawn needs to stay sharp year-round.
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact" className="bg-green-50 py-20 px-8">
        <div className="max-w-3xl mx-auto bg-white p-10 rounded-2xl shadow">
          <h3 className="text-3xl font-bold text-center mb-8 text-green-700">
            Request a Free Estimate
          </h3>

          <form className="grid gap-6">
            <input
              type="text"
              placeholder="Full Name"
              className="border p-4 rounded-xl"
            />
            <input
              type="tel"
              placeholder="Phone Number"
              className="border p-4 rounded-xl"
            />
            <input
              type="text"
              placeholder="Property Address"
              className="border p-4 rounded-xl"
            />
            <select className="border p-4 rounded-xl">
              <option>Select Service Type</option>
              <option>Weekly Lawn Care</option>
              <option>Landscaping</option>
              <option>Fertilizing</option>
              <option>Premium All-Around Service</option>
            </select>

            <button className="bg-green-700 text-white py-4 rounded-xl hover:bg-green-800">
              Submit Request
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-green-700 text-white text-center py-6">
        <p>© 2026 Tolmie’s Lawn Care</p>
        <p>573-476-2584 | Tolmielawncare@gmail.com</p>
      </footer>

    </main>
  );
}



