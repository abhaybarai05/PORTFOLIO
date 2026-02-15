import useScrollAnimation from "../useScrollAnimation";

function About() {
  const ref = useScrollAnimation();

  return (
    <section
      ref={ref}
      className="hidden"
      id="about"
      style={{
        padding: "120px 10%",
        backgroundColor: "#111827",
        color: "white",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <h2 style={{ fontSize: "2.5rem", marginBottom: "30px" }}>
          About Me
        </h2>

        <p style={{ lineHeight: "1.8", fontSize: "1.1rem", maxWidth: "800px" }}>
          I'm a passionate developer focused on building scalable web applications.
          I love solving real-world problems using Java, Python, and React.
          Currently improving my DSA and backend skills to grow into a strong software engineer.
        </p>
      </div>
    </section>
  );
}

export default About;
