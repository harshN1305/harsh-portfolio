import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My <span>education</span>
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BE in Computer Science</h4>
                <h5>Mahatma Gandhi Institute of Technical Education in Navsari</h5>
              </div>
              <h3>2014 - 2016</h3>
            </div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Full-Stack Developer Course</h4>
                <h5>Toptel multimedia Education</h5>
              </div>
            </div>
            <p>
              Gained comprehensive knowledge and hands-on experience in building modern web applications using HTML, CSS, JavaScript, React.js, Node.js, Express.js, and MongoDB.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
