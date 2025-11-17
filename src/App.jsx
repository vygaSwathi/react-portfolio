import React from 'react';
import './App.css';

function App() {
  return (

    <div className="App">
      {/* Header Section */}
      <header className="header">
        <h1>Vyga</h1>
        <h4>Aspiring Full-Stack Developer</h4>
      </header>

      {/* About Me Section */}
      <section className="section about">
        <h2>About Me</h2>
        <p>
          Hello! I am Vyga, a second-year B Tech Computer Science Engineering student passionate about web development and technology. 
          I love building projects that combine creativity and functionality. 
          Currently, I am learning full-stack development and exploring new tools to enhance my skills.
        </p>
      </section>

      {/* Hobbies & Interests Section */}
      <section className="section hobbies">
        <h2>Hobbies & Interests</h2>
        <ul>
          <li><strong>Reading:</strong> Exploring tech blogs, novels, and articles to expand my knowledge.</li>
          <li><strong>Traveling:</strong> Discovering new cultures and enjoying nature's beauty.</li>
          <li><strong>Cooking:</strong> Experimenting with recipes and flavors brings me joy.</li>
        </ul>
      </section>

      {/* Skills Section */}
      <section className="section skills">
        <h2>Skills</h2>
        <ul>
          <li>JavaScript & React</li>
          <li>Problem Solving</li>
          <li>Communication & Teamwork</li>
        </ul>
      </section>

      {/* Footer Section */}
      <footer className="footer">
        <p>© 2025 Vyga. All rights reserved.</p>
      </footer>
    </div>

  );
}

export default App;