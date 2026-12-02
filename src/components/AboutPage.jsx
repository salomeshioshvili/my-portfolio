import React from 'react';
import './AboutPage.css';
import aboutImage from '../assets/about-application.jpg';

const AboutPage = () => {
  return (
    <section id="about" className="about-page">
      <div className="about-container">
        <div className="about-content">
          <div className="about-text">
            <h2 className="about-title">
              A little of this,
              <span className="highlight-text"> a little of that</span>
            </h2>
            <div className="about-description">
              <p>
                I'm <strong>Salome</strong>, a computer science student who
                enjoys building interactive, well thought out digital
                experiences. I work across frontend and backend, combining clean
                UI with solid logic to turn ideas into real products.
              </p>

              <p>
                My experience includes modern frontend technologies like{' '}
                <strong>React</strong>, <strong>Next.js</strong>,{' '}
                <strong>HTML</strong>, <strong>CSS</strong>, and{' '}
                <strong>JavaScript</strong>, along with backend development
                using <strong>Python</strong>, <strong>Flask</strong>, RESTful
                APIs, and lower level programming in <strong>C</strong>,{' '}
                <strong>C#</strong>, and <strong>Java</strong>. I also enjoy
                experimenting with game
                development and interactive systems, which shapes how I think
                about user experience.
              </p>

              <p>
                When I'm not coding, I like exploring new ideas, learning new
                tools, and working on small experiments. I value{' '}
                <strong>balance</strong>, <strong>curiosity</strong>, and steady
                growth, improving a little every day by building things and
                learning from them.
              </p>
            </div>

            <a
              href={import.meta.env.BASE_URL + 'Salome_Shioshvili_CV.pdf'}
              className="work-experience-link"
              target="_blank"
              rel="noopener noreferrer"
            >
              Resume
              <span className="arrow">→</span>
            </a>
          </div>

          <div className="about-visual">
            <div className="logo-container">
              <div className="logo-3d">
                <img
                  src={aboutImage}
                  alt="Creative desk setup with notes and sketches"
                  className="application-img"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="skills-banner">
          <div className="banner-text">
            ✦ PROBLEM SOLVING ✦ ADAPTABLE ✦ DETAIL ORIENTED ✦ CURIOUS ✦
            COLLABORATIVE ✦ SELF DRIVEN ✦ QUICK LEARNER ✦ COMMUNICATIVE ✦
            CREATIVE ✦ PROBLEM SOLVING ✦ ADAPTABLE ✦ DETAIL ORIENTED ✦ CURIOUS
            ✦ COLLABORATIVE ✦ SELF DRIVEN ✦ QUICK LEARNER ✦ COMMUNICATIVE ✦
            CREATIVE
          </div>
        </div>

        <div className="skills-banner skills-banner-shadow"></div>
      </div>
    </section>
  );
};

export default AboutPage;
