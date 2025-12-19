const Client = () => {
  return (
    <>
      <section className="clients">
        <h2>Happy Clients</h2>

        <div className="client-grid">
          <div className="client-card">
            <p>
              “Amazing service and great support. Highly recommend RealTrust.”
            </p>
            <h4>John Doe</h4>
            <span>CEO</span>
          </div>

          <div className="client-card">
            <p>“Professional team and outstanding delivery on time.”</p>
            <h4>Sarah Smith</h4>
            <span>Marketing Head</span>
          </div>

          <div className="client-card">
            <p>
              “Their design and consulting really helped our business grow.”
            </p>
            <h4>Michael Brown</h4>
            <span>Founder</span>
          </div>
        </div>
      </section>

      <style>{`
        h2 {
  color: #1f2937;
  font-size: 32px;
  font-weight: 600;
}


        .clients {
          padding: 80px 60px;
          background: #f9f9f9;
          text-align: center;
        }

        .clients h2 {
          margin-bottom: 40px;
        }

        .client-grid {
          display: flex;
          gap: 30px;
          justify-content: center;
        }

        .client-card {
          background: white;
          padding: 25px;
          border-radius: 10px;
          width: 280px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        .client-card h4 {
          margin-top: 15px;
        }

        .client-card span {
          font-size: 14px;
          color: gray;
        }
      `}</style>
    </>
  );
};

export default Client;
