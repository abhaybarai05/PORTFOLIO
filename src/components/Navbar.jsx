function Navbar() {
  return (
    <nav style={{
      position: "fixed",
      top: 0,
      width: "100%",
      background: "#0f172a",
      padding: "15px 40px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      color: "white",
      zIndex: 1000,
      boxShadow: "0 2px 10px rgba(0,0,0,0.5)"
    }}>
      <h2 style={{ margin: 0 }}>Abhay</h2>

      <div style={{ display: "flex", gap: "25px" }}>
        <a href="#about" style={linkStyle}>About</a>
        <a href="#projects" style={linkStyle}>Projects</a>
        <a href="#contact" style={linkStyle}>Contact</a>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500"
};

export default Navbar;
