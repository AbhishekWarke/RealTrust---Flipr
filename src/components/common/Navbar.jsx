const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <div className="logo">RealTrust</div>

        <ul className="nav-links">
          <li>Home</li>
          <li>Projects</li>
          <li>Clients</li>
          <li>Contact</li>
        </ul>

        <button className="nav-btn">Get Quote</button>
      </nav>

      <style>{`
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 16px 60px;
          background: white;
          box-shadow: 0 2px 10px rgba(0,0,0,0.08);
          position: sticky;
          top: 0;
          z-index: 100;
        }

        .logo {
          font-size: 22px;
          font-weight: bold;
          color: #0a58ca;
        }

        .nav-links {
          list-style: none;
          display: flex;
          gap: 30px;
        }

        .nav-links li {
          cursor: pointer;
          font-weight: 500;
        }

        .nav-btn {
          padding: 10px 18px;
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

export default Navbar;
