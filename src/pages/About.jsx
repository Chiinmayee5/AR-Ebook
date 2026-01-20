import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";
import "./About.jsx";

export default function About() {
  return (
    <>
      <Navbar />

      <section className="about-hero">
        <h1>About Us</h1>
        <p>
          We are a passionate team dedicated to transforming learning experiences
          using Augmented Reality. Our project, the AR-enabled eBook, brings
          interactivity and immersive visuals to traditional eBooks, making
          education engaging and fun.
        </p>
      </section>

      <section className="about-team">
        <h2>Our Team</h2>
        <p>Meet the creative minds behind the AR eBook project</p>

        <div className="team-card">
          <table className="team-table">
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Name</th>
                <th>Role</th>
                <th>Email</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>Member 1</td>
                <td>Team Leader</td>
                <td>member1@gmail.com</td>
              </tr>
              <tr>
                <td>2</td>
                <td>Member 2</td>
                <td>Frontend Developer</td>
                <td>member2@gmail.com</td>
              </tr>
              <tr>
                <td>3</td>
                <td>Member 3</td>
                <td>Backend Developer</td>
                <td>member3@gmail.com</td>
              </tr>
              <tr>
                <td>4</td>
                <td>Member 4</td>
                <td>UI/UX Designer</td>
                <td>member4@gmail.com</td>
              </tr>
              <tr>
                <td>5</td>
                <td>Member 5</td>
                <td>Documentation</td>
                <td>member5@gmail.com</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </>
  );
}
