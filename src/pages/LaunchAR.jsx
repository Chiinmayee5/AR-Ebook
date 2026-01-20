import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./LaunchAR.jsx";

export default function LaunchAR() {
  return (
    <>
      <Navbar />

      <section className="launch-ar-hero">
        <h1>AR eBook Experience</h1>
        <p>
          Welcome! This is where your Augmented Reality content will launch.
          Scan your eBook pages or markers to interact with 3D models and videos.
        </p>

        <div className="ar-demo-box">
          <p>🎯 AR Content Goes Here</p>
        </div>
      </section>

      <Footer />
    </>
  );
}
