// app/page.tsx

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-gray-50">
      {/* Navbar */}
      <header className="w-full bg-blue-600 py-4 px-6 flex items-center justify-between">
        <h1 className="text-xl font-bold text-white">NextSite</h1>
        <nav className="space-x-6">
          <a href="#" className="text-white hover:text-gray-200">Home</a>
          <a href="#" className="text-white hover:text-gray-200">Services</a>
          <a href="#" className="text-white hover:text-gray-200">Contact</a>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="flex-grow flex items-center justify-center p-10 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="w-full max-w-4xl text-center">
          <h2 className="text-4xl font-extrabold text-blue-700 mb-4">
            Build Modern Apps with Next.js 15
          </h2>
          <p className="text-lg text-gray-600 mb-6">
            Powered by Tailwind CSS 4, React, and TypeScript — without extra libraries.
          </p>

          <div className="flex justify-center mb-8">
            {/* Replace with your own image inside /public */}
            <img
              src="/landing.jpg"
              alt="Landing Hero"
              className="rounded-2xl shadow-xl max-w-full h-auto"
            />
          </div>

          <div className="space-x-4">
            <button className="px-6 py-3 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
              Get Started
            </button>
            <button className="px-6 py-3 rounded-lg border border-blue-600 text-blue-600 font-semibold hover:bg-blue-50 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-600 py-4 text-center text-white text-sm">
        © {new Date().getFullYear()} NextSite. Crafted with ❤️ using Next.js & Tailwind.
      </footer>
    </main>
  );
}