import React from "react";
import { BrandLogo } from "../ui/BrandLogo";
import { BrandHome } from "../ui/StackedLogo";
import { PERSONAL } from "../../lib/constants";

export function Footer() {
  return (
    <footer className="paper-footer">
      <BrandHome />
      <div className="paper-footer-row">
        <nav aria-label="Footer links">
          <a href="/">Home</a>
          <a href="/#projects">Projects</a>
          <a href="/work">Case Studies</a>
          <a href="/terms-of-service">Terms of Service</a>
          <a href="/privacy-policy">Privacy Policy</a>
        </nav>
        <a className="paper-footer-chat" href={PERSONAL.whatsapp} aria-label="Direct Chat on WhatsApp">
          <BrandLogo brand="whatsapp" className="paper-footer-whatsapp" />
          <span>Direct Chat</span>
        </a>
      </div>
      <small>© All Rights Reserved</small>
    </footer>
  );
}
