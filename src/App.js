 import "./App.css";

function App() {
  return (
    <div>

      {/* HEADER */}
      <header>
        <h1>VADLAMUDI SREENADH</h1>
        <p>Full Stack Developer</p>
      </header>

      {/* NAVIGATION */}
      <nav>
        <a href="#profile">Profile</a>
        <a href="#education">Education</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </nav>

      {/* PROFILE / SUMMARY */}
      <section id="profile">
        <h2>Professional Summary</h2>
        <p>
          Eager to apply my skills in programming, problem-solving, and software development to real-world challenges.  
          I’m driven by a love for learning new technologies and excited to contribute to meaningful projects that make  
          an impact while growing both personally and professionally.
        </p>

        <h3>Career Objective</h3>
        <p>
          To secure a challenging position in a dynamic organization where I can apply my technical skills, continue learning,
          and contribute to innovative projects that drive company success.
        </p>
      </section>

      {/* EDUCATION */}
      <section id="education">
        <h2>Education</h2>
        <p><b>B.Tech (Electrical and Electronics Engineering)</b></p>
        <p>Sri Venkateswara Institute of Science and Technology, Kadapa</p>
        <p>CGPA: 8.24 (2021 – 2024)</p>
      </section>

      {/* CORE SKILLS */}
      <section id="skills">
        <h2>Core Skills</h2>
        <div className="skills-box">
          <span>Java</span>
          <span>Python</span>
          <span>HTML & CSS</span>
          <span>JavaScript</span>
          <span>MySQL</span>
          <span>Spring Boot</span>
          <span>Teamwork & Collaboration</span>
          <span>Microsoft PowerPoint</span>
        </div>
      </section>

      {/* INTERNSHIPS */}
      <section id="internships">
        <h2>Internships</h2>

        <div className="card">
          <h3>Kodnest Technologies Pvt. Ltd – Bengaluru</h3>
          <p><i>Intern – Java Full Stack Developer (July 2024 – Dec 2024)</i></p>
          <ul>
            <li>Developed responsive web interfaces using HTML, CSS, and JavaScript.</li>
            <li>Built RESTful APIs using Java and Spring Boot.</li>
            <li>Designed database schemas and optimized MySQL queries.</li>
          </ul>
        </div>

        <div className="card">
          <h3>BIST Technology Pvt. Ltd – Hyderabad</h3>
          <p><i>Intern – Embedded Systems (Feb 2024 – Apr 2024)</i></p>
          <ul>
            <li>Developed systems using Arduino and PIC microcontrollers.</li>
            <li>Built and tested applications using sensors, actuators & communication protocols.</li>
          </ul>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects">
        <h2>Projects</h2>
        <div className="card">
          <h3>SalesSavvy – E-Commerce Platform</h3>
          <p>Built using Java, Spring Boot, React, MySQL (Product browsing, JWT auth, inventory management)</p>
        </div>
        <div className="card">
          <h3>Online Coding Editor</h3>
          <p>Web based compiler interface with real-time execution</p>
        </div>
        <div className="card">
          <h3>Hotel Booking System</h3>
          <p>Room search & booking application with user management</p>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <h2>Contact</h2>
        <p>📧 Email: vadlamudisreenadh@gmail.com</p>
        <p>📱 Phone: 6300946517</p>
        <p>🔗 LinkedIn | GitHub</p>
      </section>

    </div>
  );
}

export default App;
