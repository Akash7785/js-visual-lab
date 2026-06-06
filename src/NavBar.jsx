import { Link } from "react-router-dom";
import { Code2 } from "lucide-react";

/**
 * Site navigation — shared across every page.
 * Self-contained: fonts, helper classes and the primary-button style are
 * injected via a scoped <style> tag so it renders correctly regardless of
 * which page's theme wraps it.
 */

const NAV_STYLES = `
@import url('https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500..800&family=JetBrains+Mono:wght@400;500;700&family=Outfit:wght@300;400;500;600&display=swap');

.site-nav { font-family: 'Outfit', sans-serif; -webkit-font-smoothing: antialiased; }
.site-nav .display { font-family: 'Bricolage Grotesque', sans-serif; letter-spacing: -0.02em; }
.site-nav .text-js { color: #f7df1e; }
.site-nav .btn-primary {
  background: #f7df1e;
  color: #0a0a0b;
  font-weight: 600;
  box-shadow: 0 0 0 1px rgba(247,223,30,.6), 0 14px 40px -14px rgba(247,223,30,.7);
  transition: transform .2s ease, box-shadow .2s ease;
}
.site-nav .btn-primary:hover {
  transform: translateY(-2px);
  box-shadow: 0 0 0 1px rgba(247,223,30,.9), 0 20px 50px -14px rgba(247,223,30,.85);
}
`;

export default function NavBar() {
  return (
    <header className="site-nav sticky top-0 z-50 border-b border-[#f6f6f1]/8 bg-[#0a0a0b]/70 backdrop-blur-md">
      <style>{NAV_STYLES}</style>
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#f7df1e] text-[#0a0a0b]">
            <Code2 size={20} strokeWidth={2.5} />
          </div>
          <span className="display text-lg font-bold text-[#f6f6f1]">
            JS Visual<span className="text-js"> Lab</span>
          </span>
        </Link>
        <div className="hidden items-center gap-8 text-sm text-[#97978d] md:flex">
          <Link to="/#features" className="transition-colors hover:text-[#f6f6f1]">Features</Link>
          <Link to="/#path" className="transition-colors hover:text-[#f6f6f1]">Curriculum</Link>
          <Link to="/#start" className="transition-colors hover:text-[#f6f6f1]">Get started</Link>
        </div>
        <Link to="/introduction" className="btn-primary rounded-lg px-4 py-2 text-sm">
          Launch the Lab
        </Link>
      </nav>
    </header>
  );
}
