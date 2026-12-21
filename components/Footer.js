export default function Footer() {
  return (
    <footer>
      <strong className="brand-mark footer-brand">B&amp;U</strong>
      <span>Baklave i urmašice</span>
      <span>© {new Date().getFullYear()} Sva prava zadržana.</span>
      <span className="footer-credit">
        Izrada sajta · <a href="https://resume.tdispaces.com/">tdispaces.com</a>
      </span>
    </footer>
  );
}
