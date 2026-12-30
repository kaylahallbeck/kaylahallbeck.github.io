// Edit the text below to update your portfolio. See README.txt for instructions.
// Add your own approved project photos by placing files beside these website files
// and entering the filename inside the image field. Keep image: "" until then.
const PORTFOLIO = {
  portrait: "",
  email: "",
  linkedin: "",
  resume: "",
  skills: ["SolidWorks", "MATLAB", "AutoCAD", "LabVIEW", "Revit", "FEA", "Thermal-fluid analysis", "PID controls", "Embedded systems", "CNC machining", "3D printing", "Welding"],
  projects: [
    {
      title: "Hybrid Rocket Motor", category: "Propulsion", period: "Fall 2026", image: "", tone: "rust", mark: "THERMAL / FLUIDS",
      summary: "Design and experimental performance analysis of a hybrid rocket motor, comparing predicted and measured behavior.",
      tags: ["Propulsion", "Thermodynamics", "Data analysis"],
      overview: "A chemical rocket propulsion course project exploring the relationship between theoretical performance and experimental results.",
      contributions: ["Evaluated characteristic velocity and specific impulse.", "Compared experimental fuel regression with theoretical predictions.", "Analyzed thrust and chamber pressure data."],
      results: ["Theoretical radial regression: 0.147 in", "Experimental radial regression: 0.185 in"],
      report: ""
    },
    {
      title: "Robotic Payload Platform", category: "Robotics & Controls", period: "2026–2027 · In progress", image: "", tone: "blue", mark: "SYSTEMS / DESIGN",
      summary: "Senior design project focused on a remotely controlled robotic platform with integrated sensing, motion control, and safety.",
      tags: ["Systems integration", "Mechanical design", "Controls"],
      overview: "A collaborative senior design project integrating mechanical and electrical subsystems for mobile payload handling.",
      contributions: ["Worked on system requirements, design integration, and safety considerations.", "Supported mechanical and sensing architecture development."],
      results: ["Project in progress; final test results will be added after validation."], report: ""
    },
    {
      title: "Mechatronics Quadcopter", category: "Robotics & Controls", period: "Academic project", image: "", tone: "sage", mark: "CONTROL / EMBEDDED",
      summary: "A custom quadcopter project integrating embedded electronics, sensor feedback, and closed-loop control.",
      tags: ["C++", "PID", "Sensor integration"],
      overview: "A mechatronics project combining multiple engineering disciplines in a compact flight platform.",
      contributions: ["Worked with a Teensy microcontroller, IMU, ultrasonic sensing, and Bluetooth communication.", "Developed and integrated PID control concepts."],
      results: [], report: ""
    },
    {
      title: "Liquid Rocket Propulsion", category: "Propulsion", period: "Rocket club", image: "", tone: "blue", mark: "PROPULSION / DESIGN",
      summary: "Student rocketry experience exploring liquid rocket motor design and propulsion calculations.",
      tags: ["Fluid mechanics", "Rocket propulsion", "Engineering analysis"],
      overview: "Student rocketry work applying coursework to liquid propulsion concepts.",
      contributions: ["Applied thermodynamic and fluid-mechanical principles to rocket propulsion calculations."],
      results: [], report: ""
    },
    {
      title: "Hypersonic Flight Research Review", category: "Aerospace Research", period: "Academic project", image: "", tone: "rust", mark: "FLIGHT / RESEARCH",
      summary: "A literature review exploring high-speed propulsion and the NASA X-43A and USAF X-51A research programs.",
      tags: ["Compressible flow", "Hypersonics", "Technical research"],
      overview: "A technical review of hypersonic research platforms and airbreathing propulsion.",
      contributions: ["Reviewed high-speed flight and propulsion literature.", "Examined the X-43A and X-51A research programs."],
      results: [], report: ""
    },
    {
      title: "Structural FEA & Manufacturing", category: "Design & Manufacturing", period: "Academic projects", image: "", tone: "sage", mark: "STRUCTURES / FABRICATION",
      summary: "Coursework applying finite element analysis and hands-on machining to mechanical engineering design.",
      tags: ["FEA", "CAD", "Manufacturing"],
      overview: "A collection of mechanical design and fabrication coursework, including pressurized vessel analysis and machined projects.",
      contributions: ["Applied finite element analysis to engineering problems.", "Developed hands-on fabrication experience through machining projects."],
      results: [], report: ""
    }
  ],
  experience: [
    {title:"Mechanical Engineering Intern", organization:"MacDonald-Miller Facility Solutions", period:"Summer 2026 · Seattle, WA", description:"New construction HVAC project experience, including design documentation, coordination, and field visits."},
    {title:"Lead Learning Assistant", organization:"Colorado State University", period:"First Year Engineering Program", description:"Supported engineering students and developed mentoring and team leadership skills."},
    {title:"Vice President Operations & Vice President Finance and Housing", organization:"Pi Beta Phi", period:"Dec 2023 – Dec 2025", description:"Coordinated chapter operations and managed a substantial annual budget while supporting facility operations."}
  ]
};
