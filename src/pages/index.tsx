import Head from "next/head";
import { useEffect, useState } from "react";

export default function ComingSoon() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });
  useEffect(() => {
    // Set launch date (30 days from now)
    const launchDate = new Date();
    launchDate.setDate(launchDate.getDate() + 30);

    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = launchDate.getTime() - now;

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor(
          (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
        ),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);
  return (
    <>
      <Head>
        <title>Coming Soon</title>
      </Head>

      <main className="relative flex justify-center items-center bg-gradient-to-br from-[#05030d] via-[#12092c] to-[#1a0b3d] px-6 min-h-screen overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(168,85,247,0.25),transparent_60%)]" />

        <div className="z-10 relative flex flex-col items-center w-full max-w-4xl text-center">
          {/* Title */}

          {/* Orb */}
          <div className="relative flex justify-center items-center mb-14">
            {/* Glow ring */}
            <div className="absolute bg-fuchsia-500/40 blur-3xl rounded-full w-52 h-52" />

            {/* Neon arc */}
            <div className="absolute shadow-neon border-[10px] border-fuchsia-400 border-b-transparent border-l-transparent rounded-full w-52 h-52 rotate-45" />

            {/* Faceted sphere */}
            <div className="bg-gradient-to-br from-purple-400 via-purple-600 to-indigo-900 shadow-2xl rounded-full w-36 h-36" />
          </div>
          <h1 className="mb-20 font-semibold text-white/80 text-sm md:text-7xl tracking-[0.35em]">
            COMING SOON
          </h1>
          <div className="gap-4 grid grid-cols-2 md:grid-cols-4 mb-12 animate-fade-in animation-delay-600">
            {Object.entries(timeLeft).map(([unit, value]) => (
              <div key={unit} className="group relative">
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-75 group-hover:opacity-100 blur-xl transition-opacity" />
                <div className="relative bg-black/50 backdrop-blur-sm p-6 border border-cyan-500/30 rounded-2xl text-center">
                  <div className="bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 font-bold text-transparent text-4xl md:text-5xl">
                    {String(value).padStart(2, "0")}
                  </div>
                  <div className="mt-2 text-gray-400 text-sm uppercase tracking-wider">
                    {unit}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Email input */}
          <div className="flex sm:flex-row flex-col gap-4 mt-10 w-full max-w-md">
            <input
              type="email"
              placeholder="Enter your Email"
              className="flex-1 bg-transparent px-4 py-3 border border-white/20 focus:border-fuchsia-400 rounded-lg outline-none text-white placeholder-white/50"
            />
            <button className="hover:bg-fuchsia-500 px-6 py-3 border border-fuchsia-400 rounded-lg font-semibold text-fuchsia-400 hover:text-white transition">
              SUBMIT EMAIL
            </button>
          </div>
        </div>
      </main>
    </>
  );
}
