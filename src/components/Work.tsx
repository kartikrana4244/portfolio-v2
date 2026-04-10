import "./styles/Work.css";
import WorkImage from "./WorkImage";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect } from "react";

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: "Antwork Consultants",
    category: "Client project",
    tools:
      "Next.js, Tailwind CSS — responsive business site, improved UX, professional online presence",
    image: "/images/placeholder.webp",
    alt: "Antwork Consultants website preview",
  },
  {
    title: "Rana Electrical",
    category: "Client project",
    tools:
      "Next.js, Tailwind CSS — clean, mobile-friendly business site and online presence",
    image: "/images/placeholder.webp",
    alt: "Rana Electrical website preview",
  },
  {
    title: "Creative Agency Website",
    category: "Personal project",
    tools:
      "Framer Motion — modern UI, smooth interactions, UI/UX focused",
    image: "/images/placeholder.webp",
    alt: "Creative agency concept preview",
  },
] as const;

const Work = () => {
  useEffect(() => {
    let translateX: number = 0;

    function setTranslateX() {
      const box = document.getElementsByClassName("work-box");
      const firstBox = box[0] as HTMLElement | undefined;
      const container = document.querySelector(".work-container") as
        | HTMLElement
        | null;
      if (!firstBox || !container || !firstBox.parentElement) return;
      const rectLeft = container.getBoundingClientRect().left;
      const rect = firstBox.getBoundingClientRect();
      const parentWidth = firstBox.parentElement.getBoundingClientRect().width;
      const padding: number =
        parseInt(window.getComputedStyle(firstBox).padding, 10) / 2;
      translateX = rect.width * box.length - (rectLeft + parentWidth) + padding;
    }

    setTranslateX();

    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: ".work-section",
        start: "top top",
        end: `+=${translateX}`,
        scrub: true,
        pin: true,
        id: "work",
      },
    });

    timeline.to(".work-flex", {
      x: -translateX,
      ease: "none",
    });

    return () => {
      timeline.kill();
      ScrollTrigger.getById("work")?.kill();
    };
  }, []);
  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div className="work-flex">
          {projects.map((project, index) => (
            <div className="work-box" key={project.title}>
              <div className="work-info">
                <div className="work-title">
                  <h3>{String(index + 1).padStart(2, "0")}</h3>

                  <div>
                    <h4>{project.title}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage image={project.image} alt={project.alt} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Work;
