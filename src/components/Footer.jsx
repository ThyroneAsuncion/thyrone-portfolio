import { personalInfo } from "../data/personalInfo";

function Footer() {
  return (
    <footer className="border-t border-line/60 px-6 py-8">
      <p className="mx-auto max-w-6xl font-mono text-xs text-mist">
        &copy; {new Date().getFullYear()} {personalInfo.name}. Built with React
        and Tailwind CSS.
      </p>
    </footer>
  );
}

export default Footer;
