import { profile } from "../data/content";

export default function Footer() {
  return (
    <footer className="footer shell">
      <p>
        © {new Date().getFullYear()} {profile.fullName}
      </p>
      <a href="#top">Back to top</a>
    </footer>
  );
}
