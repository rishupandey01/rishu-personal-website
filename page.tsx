
export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 text-white">

      {/* HOME */}
      <section className="min-h-screen flex flex-col items-center justify-center px-6 text-center">

        <div className="w-44 h-44 rounded-full overflow-hidden border-4 border-cyan-400 shadow-lg shadow-cyan-500/30">
          <img
            src="/rishu.jpg"
            alt="Rishu Pandey"
            className="w-full h-full object-cover"
          />
        </div>

        <h1 className="mt-8 text-4xl md:text-6xl font-bold text-cyan-400">
          RISHU PANDEY
        </h1>

        <p className="mt-4 text-xl text-gray-300">
          Welcome to my personal website
        </p>

        <a
          href="#about"
          className="mt-8 px-8 py-3 bg-cyan-500 text-black rounded-full font-bold"
        >
          About Me
        </a>

      </section>

      {/* ABOUT ME */}
      <section id="about" className="py-20 px-6 text-center bg-slate-900">

        <h2 className="text-3xl font-bold text-cyan-400">
          About Me
        </h2>

        <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-300 leading-8">
          नमस्कार! मेरा नाम Rishu Pandey है।
          मेरी वेबसाइट पर आपका स्वागत है।
        </p>

      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 text-center">

        <h2 className="text-3xl font-bold text-cyan-400">
          Contact Me
        </h2>

        <p className="mt-5 text-gray-300">
          आप मुझसे सोशल मीडिया पर जुड़ सकते हैं।
        </p>

        <div className="flex flex-wrap justify-center gap-4 mt-8">

          <a
            href="https://wa.me/918084800664"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-green-500 text-white rounded-full font-bold hover:bg-green-400"
          >
            WhatsApp
          </a>

          <a
            href="https://www.facebook.com/share/1DYYN8FfYh/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-blue-600 text-white rounded-full font-bold hover:bg-blue-500"
          >
            Facebook
          </a>

          <a
            href="https://www.instagram.com/rishab__ofc/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 bg-pink-600 text-white rounded-full font-bold hover:bg-pink-500"
          >
            Instagram
          </a>

        </div>

      </section>

      {/* FOOTER */}
      <footer className="py-6 text-center border-t border-slate-800">
        <p className="text-gray-400">
          © 2026 Rishu Pandey. All Rights Reserved.
        </p>
      </footer>

    </main>
  );
}
