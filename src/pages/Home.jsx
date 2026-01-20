import Navbar from "../components/Navbar";
import Contact from "./Contact.jsx";
import Footer from "../components/Footer";
import "./Home.jsx";

export default function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>Design & Development of AR Enabled eBook</h1>
        <p>
          An innovative learning platform that integrates Augmented Reality
          into eBooks to create immersive and interactive educational
          experiences.
        </p>

        <button className="hero-btn">Explore Project</button>
      </section>
          

      <Footer />
    </>
  );
}
