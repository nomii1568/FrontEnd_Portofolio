import Image from "next/image";
import styles from "./page.module.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Education from "./components/education";
import Service from "./components/service";
import Portofolio from "./components/portofolio";
import Contact from "./components/contact";

export default function Home() {
  return (
    <>
      <Navbar />
      <section className="home" id="home">
        <div className="home-content">
          <h1>Hello! I'm <span>Naomi </span>(●ˇ∀ˇ●)</h1>
          <p>
            I like playing Pokémon, Love and Deepspace, and Roblox right now!
          </p>
          <div className="social-icons">
            <a href="#"><i className='bx bxl-facebook'></i></a>
            <a href="#"><i className='bx bxl-twitter'></i></a>
            <a href="#"><i className='bx bxl-instagram'></i></a>
            <a href="#"><i className='bx bxl-linkedin'></i></a>
            <a href="#"><i className='bx bxl-github'></i></a>
          </div>
          <div className="btn-group">
            <a href="#" className="btn">My CV</a>
            <a href="#" className="btn">Hire Me</a>
            <a href="#" className="btn">Contact Me</a>
          </div>
        </div>
        <div className="home-img">
          <img src="/images.png" alt="" />
        </div>
      </section>

      <Education />
      <Service />
      <Portofolio />
      <Contact />
      <Footer />
    </>
  );
}