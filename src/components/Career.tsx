import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My path <span>&</span>
          <br /> focus
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Frontend stack</h4>
                <h5>Next.js · React · Tailwind</h5>
              </div>
              <h3>01</h3>
            </div>
            <p>
              I focus on component-driven interfaces, performance, and clean
              styling with Tailwind CSS so sites stay fast and easy to maintain.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Client delivery</h4>
                <h5>Business websites</h5>
              </div>
              <h3>02</h3>
            </div>
            <p>
              I have shipped responsive sites for clients such as Antwork
              Consultants and Rana Electrical—clear structure, mobile-friendly
              layouts, and a professional online presence.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Now</h4>
                <h5>Frontend developer</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              I am building more personal and client work with Framer Motion and
              strong UI/UX, always aiming for smooth interactions and polished
              visuals.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
