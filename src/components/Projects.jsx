function Projects() {
  return (
    <section id="projects" style={{ padding: "100px 50px", backgroundColor: "#0f172a", color: "white" }}>
      <h2 style={{ fontSize: "2rem", marginBottom: "30px" }}>Projects</h2>

      <div style={{ display: "flex", gap: "30px", flexWrap: "wrap" }}>

        <div style={{
          backgroundColor: "#1e293b",
          padding: "20px",
          borderRadius: "10px",
          width: "250px"
        }}>
          <h3>AI College Marketplace</h3>
          <p>Platform for students to buy/sell college essentials.</p>
        </div>

        <div style={{
          backgroundColor: "#1e293b",
          padding: "20px",
          borderRadius: "10px",
          width: "250px"
        }}>
          <h3>AI Resume Matcher</h3>
          <p>Matches resumes with job descriptions using AI.</p>
        </div>

      </div>
    </section>
  );
}

export default Projects;
