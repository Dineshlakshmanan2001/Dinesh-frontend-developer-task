import { useState, useEffect, useRef } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import NeoPOP from "./components/NeoPOP";
import Testimonials from "./components/Testimonials";
import Security from "./components/Security";
import Footer from "./components/Footer";
import Loader from "./components/Loader";

export default function App() {
  const [loaderHide, setLoaderHide] = useState(false);
  const cursorRef = useRef(null);
  const followerRef = useRef(null);

  // Loader
  useEffect(() => {
    const timer = setTimeout(() => setLoaderHide(true), 1800);
    return () => clearTimeout(timer);
  }, []);

  // Custom cursor
  useEffect(() => {
    const moveCursor = (e) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`;
        cursorRef.current.style.top = `${e.clientY}px`;
      }
      setTimeout(() => {
        if (followerRef.current) {
          followerRef.current.style.left = `${e.clientX}px`;
          followerRef.current.style.top = `${e.clientY}px`;
        }
      }, 80);
    };
    window.addEventListener("mousemove", moveCursor);
    return () => window.removeEventListener("mousemove", moveCursor);
  }, []);

  return (
    <>
      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <div
        ref={cursorRef}
        className="custom-cursor"
        style={{ transform: "translate(-50%, -50%)" }}
      />
      <div
        ref={followerRef}
        className="custom-cursor-follower"
        style={{ transform: "translate(-50%, -50%)" }}
      />

      {/* Loader */}
      <Loader hide={loaderHide} />

      {/* Main content */}
      <main>
        <Navbar />
        <Hero />
        <About />
        <Features />
        <NeoPOP />
        <Testimonials />
        <Security />
        <Footer />
      </main>
    </>
  );
}
