import React from "react";

const experienceData = [
  {
    role: "Software Intern",
    company: "ABC Technologies",
    duration: "Jan 2025 – May 2025",
    description: "Worked on React and Node.js to build internal tools for automation and improved UI performance by 25%."
  },
  {
    role: "AI Project - Mental Health Assistant",
    company: "Personal Project",
    duration: "Jun 2025 – Ongoing",
    description: "Developed a full-stack mental health assistant using Next.js, Express, and OpenAI APIs."
  },
  {
    role: "SDAC SCP 6.0 Certification",
    company: "Shiksha Digital Academy",
    duration: "Apr 2025",
    description: "Completed Software Certifications Program with focus on web development, Git, and deployment."
  }
];

function Experience  () {
  return (
    <div className="p-6 bg-white shadow-lg rounded-xl">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Experience</h2>
      {experienceData.map((item, index) => (
        <div key={index} className="mb-5 border-b pb-4">
          <h3 className="text-xl font-semibold">{item.role}</h3>
          <p className="text-gray-600 italic">{item.company} | {item.duration}</p>
          <p className="text-gray-700 mt-2">{item.description}</p>
        </div>
      ))}
    </div>
  );
};

export default Experience;
