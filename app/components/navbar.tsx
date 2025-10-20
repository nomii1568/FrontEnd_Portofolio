'use client'; 

export default function Navbar() {
  return (
    <header className="header">
      <a href="#home" className="logo">Naomi William Sugiantara</a>
      <nav className="navbar">
        <a href="#home" className="active">Home</a>
        <a href="#education">Education</a>
        <a href="#services">Services</a>
        <a href="#portofolio">Portofolio</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}