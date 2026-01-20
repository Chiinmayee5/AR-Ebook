import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import "./Contact.jsx";

export default function Contact() {
  const members = [
    { name: "Member 1", email: "member1@gmail.com", phone: "+91 90000 00001" },
    { name: "Member 2", email: "member2@gmail.com", phone: "+91 90000 00002" },
    { name: "Member 3", email: "member3@gmail.com", phone: "+91 90000 00003" },
    { name: "Member 4", email: "member4@gmail.com", phone: "+91 90000 00004" },
    { name: "Member 5", email: "member5@gmail.com", phone: "+91 90000 00005" }
  ];

  return (
    <>
      <Navbar />

      <section className="contact-page">
        {/* Back Button */}
        <Link to="/" className="back-btn">← Back to Home</Link>

        <h1>Contact Us</h1>
        <p>Reach out to any of our project team members</p>

        <div className="contact-card">
          <table className="contact-table">
            <thead>
              <tr>
                <th>Sr. No</th>
                <th>Name</th>
                <th>Email</th>
                <th>Contact No</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{member.name}</td>
                  <td>{member.email}</td>
                  <td>{member.phone}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <Footer />
    </>
  );
}
