import { profile } from "../content/profile";
import "./Footer.css";

export function Footer() {
  return (
    <footer className="footer">
      <div className="footer__inner container">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with React and TypeScript</span>
      </div>
    </footer>
  );
}
