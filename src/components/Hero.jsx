function Hero() {
  return (
    <section style={{
      background: "linear-gradient(to right, #0f172a, #1e293b)",
      color: "white",
      minHeight: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      textAlign: "center",
      padding: "0 20px"
    }}>
      <h1 style={{ fontSize: "3rem", marginBottom: "10px" }}>
        Hi, I'm Abhay 👋
      </h1>

      <h2 style={{ fontWeight: "normal", color: "#94a3b8" }}>
        Aspiring Software & Web Developer
      </h2>

      <p style={{ marginTop: "20px", color: "#cbd5e1" }}>
        Java | Python | React | MySQL | DSA
      </p>
    </section>
  );
}

export default Hero;
