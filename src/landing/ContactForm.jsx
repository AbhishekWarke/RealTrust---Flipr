const ContactForm = () => {
  return (
    <>
      <section className="contact">
        <h2>Contact Us</h2>

        <form className="contact-form">
          <input type="text" placeholder="Full Name" />
          <input type="email" placeholder="Email Address" />
          <input type="text" placeholder="Mobile Number" />
          <input type="text" placeholder="City" />
          <button type="submit">Submit</button>
        </form>
      </section>

      <style>{`
        .contact {
          padding: 80px 60px;
          background: #ffffff;
          text-align: center;
        }

        .contact-form {
          max-width: 500px;
          margin: auto;
          display: flex;
          flex-direction: column;
          gap: 15px;
        }

        .contact-form input {
          padding: 12px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }

        .contact-form button {
          padding: 12px;
          background: #ff7a00;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
      `}</style>
    </>
  );
};

export default ContactForm;
