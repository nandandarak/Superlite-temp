import { Link } from "react-router-dom";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background-dark py-12 px-6 lg:px-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 border-t border-border-dark">
      <div className="flex flex-col gap-2">
        <h3 className="text-white font-bold tracking-tight font-display">SuperLite.ai</h3>
        <p className="text-text-dim text-sm font-light">© {currentYear} SuperLite.ai</p>
      </div>
      <div className="flex flex-wrap gap-8 text-sm font-mono text-text-dim">
        <a className="hover:text-primary-orange transition-colors" href="#" target="_blank" rel="noopener noreferrer">DOCS</a>
        <a className="hover:text-primary-orange transition-colors" href="#" target="_blank" rel="noopener noreferrer">GITHUB</a>
        <a className="hover:text-primary-orange transition-colors" href="#" target="_blank" rel="noopener noreferrer">TWITTER</a>
        <a className="hover:text-primary-orange transition-colors" href="#" target="_blank" rel="noopener noreferrer">STATUS</a>
        <Link to="/terms-of-service" className="hover:text-primary-orange transition-colors">LEGAL</Link>
        <Link to="/privacy" className="hover:text-primary-orange transition-colors">PRIVACY</Link>
      </div>
    </footer>
  );
};

export default Footer;
