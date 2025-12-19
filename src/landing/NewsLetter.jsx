const NewsLetter = () => {
  return (
    <>
      <section className="newsletter">
        <h2>Subscribe to our Newsletter</h2>
        <p>Get the latest updates and offers directly in your inbox.</p>

        <div className="newsletter-box">
          <input type="email" placeholder="Enter your email" />
          <button>Subscribe</button>
        </div>
      </section>

      <style>{`
        .newsletter {
          padding: 80px 60px;
          background: #f4f7fb;
          text-align: center;
        }

        .newsletter-box {
          margin-top: 20px;
          display: flex;
          justify-content: center;
          gap: 10px;
        }

        .newsletter-box input {
          padding: 12px;
          width: 260px;
          border-radius: 6px;
          border: 1px solid #ccc;
        }

        .newsletter-box button {
          padding: 12px 20px;
          background: #0a58ca;
          color: white;
          border: none;
          border-radius: 6px;
          cursor: pointer;
        }
      `}</style>
    </>
  );
};

export default NewsLetter;
