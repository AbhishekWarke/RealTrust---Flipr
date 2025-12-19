import Navbar from "../components/common/Navbar.jsx";
import Footer from "../components/common/Footer.jsx";

import Hero from "../landing/Hero.jsx";
import Projects from "../landing/Projects.jsx";
import Client from "../landing/Client.jsx";
import ContactForm from "../landing/ContactForm.jsx";
import NewsLetter from "../landing/NewsLetter.jsx";

const Landing = () => {
  return (
    <>
      <Navbar />
      <Hero />
      <Projects />
      <Client />
      <ContactForm />
      <NewsLetter />
      <Footer />
    </>
  );
};

export default Landing;
