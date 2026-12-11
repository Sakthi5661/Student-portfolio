
import React from "react";

function Education() {

  const education = [
    {
      qualification: "Bachelor of Engineering",
      stream: "Computer Science Engineering",
      institution: "Udaya School of Engineering",
      year: "2022 - 2026",
      score: "CGPA: To be updated"
    },
    {
      qualification: "12th Standard (HSC)",
      stream: "Computer Science with Mathematics",
      institution: "Government Higher Secondary School",
      year: "2021 - 2022",
      score: "Percentage: 56.67%"
    },
    {
      qualification: "10th Standard (SSLC)",
      stream: "Secondary Education",
      institution: "Government Higher Secondary School",
      year: "2019 - 2020",
      score: "Percentage: 55%"
    }
  ];

  return (
    <section id="education" className="section">
      <h2 className="section-title">My Education</h2>

      <div className="education-container">

        {education.map((item, index) => (
          <div className="education-card" key={index}>

            <h3>{item.qualification}</h3>
            <h4>{item.stream}</h4>

            <p>{item.institution}</p>
            <p>{item.year}</p>

            <strong>{item.score}</strong>

          </div>
        ))}

      </div>
    </section>
  );
}

export default Education;
