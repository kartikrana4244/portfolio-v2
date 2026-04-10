import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import HoverLinks from "./HoverLinks";
import { gsap } from "gsap";
import "./styles/Navbar.css";

gsap.registerPlugin(ScrollTrigger);

interface PublicSmoother {
  scrollTop: (value?: number) => number;
  paused: (_value: boolean) => void;
  scrollTo: (target: string | null, smooth?: boolean) => void;
}

export let smoother: PublicSmoother = {
  scrollTop: (value = 0) => {
    window.scrollTo({ top: value, behavior: "auto" });
    return window.scrollY;
  },
  paused: () => {
    // Public fallback: no global scroll lock behavior required.
  },
  scrollTo: (target, smooth = true) => {
    if (!target) return;
    const section = document.querySelector(target);
    if (!section) return;
    section.scrollIntoView({ behavior: smooth ? "smooth" : "auto" });
  },
};

const Navbar = () => {
  useEffect(() => {
    const onResize = () => ScrollTrigger.refresh(true);
    const onClick = (e: Event) => {
      if (window.innerWidth > 1024) {
        e.preventDefault();
        const elem = e.currentTarget as HTMLAnchorElement;
        const section = elem.getAttribute("data-href");
        smoother.scrollTo(section, true);
      }
    };
    smoother.scrollTop(0);
    smoother.paused(true);

    const links = document.querySelectorAll(".header ul a");
    links.forEach((elem) => {
      elem.addEventListener("click", onClick);
    });
    window.addEventListener("resize", onResize);
    return () => {
      links.forEach((elem) => elem.removeEventListener("click", onClick));
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return (
    <>
      <div className="header">
        <a href="/#" className="navbar-title" data-cursor="disable">
          Kartik Rana
        </a>
        <a
          href="mailto:kartikrana.dev@gmail.com"
          className="navbar-connect"
          data-cursor="disable"
        >
          kartikrana.dev@gmail.com
        </a>
        <ul>
          <li>
            <a data-href="#about" href="#about">
              <HoverLinks text="ABOUT" />
            </a>
          </li>
          <li>
            <a data-href="#work" href="#work">
              <HoverLinks text="WORK" />
            </a>
          </li>
          <li>
            <a data-href="#contact" href="#contact">
              <HoverLinks text="CONTACT" />
            </a>
          </li>
        </ul>
      </div>

      <div className="landing-circle1"></div>
      <div className="landing-circle2"></div>
      <div className="nav-fade"></div>
    </>
  );
};

export default Navbar;
