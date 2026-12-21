import React from "react";
import ThemeToggle from "./ThemeToggle";

const Footer = () => {
  return (
    <footer name="Footer" className="bg-canvas">
      <div className="mx-auto flex max-w-shell flex-col gap-6 px-6 py-8 sm:flex-row sm:items-center">
        <div>
          <p className="headline">Advait Gogte</p>
          <p className="caption mt-1 text-ink-3">
            Software Engineer · Washington, DC
          </p>
        </div>

        <div className="flex items-center gap-6 sm:ml-auto">
          <ThemeToggle />
          <p className="caption text-ink-3">© 2026</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
