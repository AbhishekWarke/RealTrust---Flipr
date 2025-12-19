const Hero = () => {
  return (
    <>
      <section className="hero">
        <div className="hero-left">
          <h1>Consultation,<br />Design & Marketing</h1>
          <p>
            We help you build trust, grow your brand and convert ideas into
            reality with our expert solutions.
          </p>
        </div>

        {/* <div className="hero-card">
          <h3>Get a Free Consultation</h3>
          <input placeholder="Full Name" />
          <input placeholder="Email Address" />
          <input placeholder="Mobile Number" />
          <input placeholder="City" />
          <button>Get Quick Quote</button>
        </div> */}
      </section>

      <style>{`
        .hero {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 80px 60px;
          background: #f4f7fb;
        }

        .hero-left {
          max-width: 50%;
        }

        .hero-left h1 {
          font-size: 48px;
          margin-bottom: 20px;
        }

        .hero-left p {
          font-size: 18px;
          color: #555;
        }

        .hero-card {
          background: #2e3a8c;
          padding: 30px;
          border-radius: 10px;
          width: 320px;
          color: white;
        }

        .hero-card h3 {
          margin-bottom: 20px;
        }

        .hero-card input {
          width: 100%;
          padding: 10px;
          margin-bottom: 12px;
          border-radius: 5px;
          border: none;
        }

        .hero-card button {
          width: 100%;
          padding: 12px;
          background: #ff7a00;
          color: white;
          border: none;
          border-radius: 5px;
          cursor: pointer;
        }
      `}</style>
    </>
  );
};

export default Hero;
