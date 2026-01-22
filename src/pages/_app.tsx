import Head from "next/head";
import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { Toaster } from "react-hot-toast";
import { useEffect, useState } from "react";
import TopNav from "@/components/navigation/TopNav";
import Footer from "@/components/navigation/Footer";

export default function App({ Component, pageProps }: AppProps) {
  const [height, setHeight] = useState(0);

  useEffect(() => {
    setHeight(window.innerHeight);

    const handleResize = () => {
      setHeight(window.innerHeight);
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <main className="w-full text-xs md:text-sm">
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/logo/logo.svg" />
        <title>Zero4 Projects</title>
      </Head>
      <TopNav />
      <Component {...pageProps} />
      <Toaster />
      <Footer />
    </main>
  );
}
