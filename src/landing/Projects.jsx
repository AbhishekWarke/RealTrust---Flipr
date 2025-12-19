const Projects = () => {
  return (
    <>
      <section className="projects">
        <h2>Our Projects</h2>

        <div className="project-grid">
          <div className="project-card">
            <div className="img-placeholder" />
            <h4>Project One</h4>
            <p>Modern architecture project with premium design.</p>
            <button>Read More</button>
          </div>

          <div className="project-card">
            <div className="img-placeholder" />
            <h4>Project Two</h4>
            <p>High-end commercial project built with excellence.</p>
            <button>Read More</button>
          </div>

          <div className="project-card">
            <div className="img-placeholder" />
            <h4>Project Three</h4>
            <p>Luxury residential project with smart planning.</p>
            <button>Read More</button>
          </div>
        </div>
      </section>

      <style>{`
        .projects {
          padding: 80px 60px;
          background: #ffffff;
          text-align: center;
        }

        .projects h2 {
          margin-bottom: 40px;
        }

        .project-grid {
          display: flex;
          gap: 30px;
          justify-content: center;
        }

        .project-card {
          background: #f9f9f9;
          padding: 20px;
          border-radius: 10px;
          width: 280px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.08);
        }

        .img-placeholder {
          height: 150px;
          background: #ddd;
          border-radius: 8px;
          margin-bottom: 15px;
        }

        .project-card button {
          margin-top: 10px;
          padding: 8px 14px;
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

export default Projects;
