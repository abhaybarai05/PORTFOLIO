function Footer() {
  return (
    <footer
      style={{
        padding: "40px 10%",
        backgroundColor: "#020617",
        color: "gray",
        textAlign: "center",
      }}
    >
      <p>© {new Date().getFullYear()} Abhay Barai. All rights reserved.</p>
    </footer>
  );
}

export default Footer;
