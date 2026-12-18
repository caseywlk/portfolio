// All the text on the site lives here, so you can update it without touching the layout.

export const profile = {
  name: 'Khumbo Chirwa',
  role: 'Backend & Full-Stack Developer',
  location: 'Blantyre, Malawi',
  timezone: 'CAT (UTC+2)',
  email: 'caseykhumbochirwa@gmail.com',
  github: 'https://github.com/caseywlk',
  linkedin: 'https://www.linkedin.com/in/khumbo-chirwa-346b013b2/',
  cv: './Khumbo_Chirwa_CV.pdf',
  photo: './images/khumbo.jpg',
  intro:
    'I build the parts of web apps people rely on but never see: APIs, databases, authentication and the business rules that hold it all together. My background in IT support means I also know what happens when systems break, and how to fix them.',
  available: 'Open to remote and on-site roles: full-time, part-time or contract.',
};

export const stats = [
  { value: '618', label: 'seats managed by my live library system' },
  { value: '5', label: 'integration test suites against a real MySQL database' },
  { value: '3', label: 'user roles (student, librarian, admin) with secure sign-in' },
];

export const projects = [
  {
    featured: true,
    title: 'MUBAS Smart Library Seat Management System',
    tagline: 'Book, check in and verify library seats, live across two floors.',
    status: 'Live prototype',
    live: 'http://mubas-seats.onrender.com/',
    stack: ['Node.js', 'Express', 'MySQL', 'JavaScript', 'TensorFlow.js', 'JWT', 'Render'],
    problem:
      'Students at MUBAS walk between floors looking for a free seat, and seats get "reserved" with a bag and left empty for hours.',
    built: [
      'Interactive floor plans of 618 individually bookable cubicles and computer stations.',
      'Booking now, later today or tomorrow in 15-minute slots, with overlap protection and automatic release of no-shows.',
      'QR-code check-in at the seat, plus a reception desk view for librarians.',
      'Camera seat verification: TensorFlow.js (COCO-SSD) detects people in the browser and sends only occupied/free results, never images.',
      'Demand-aware session limits: a nightly job ranks seat popularity and gives the most wanted seats shorter sessions.',
      'Student, librarian and admin roles with JWT auth, bcrypt passwords, login rate-limiting and an audit log.',
      'Reports with rule-based suggestions, in-app messaging and notifications.',
      'Integration tests that run the real API against throwaway MySQL databases.',
    ],
    screenshots: [
      { src: './images/slsms-floor-plan.jpg', caption: 'Interactive floor plan with “Find me a seat”' },
      { src: './images/slsms-admin.jpg', caption: 'Admin dashboard: live occupancy by floor' },
      { src: './images/slsms-cameras.jpg', caption: 'Camera seat verification' },
      { src: './images/slsms-student.jpg', caption: 'Student workspace' },
      { src: './images/slsms-sign-in.jpg', caption: 'Sign-in page' },
    ],
  },
  {
    title: 'African Edge Investors (Backend)',
    tagline: 'Complete backend for an investment platform (client project).',
    status: 'Client project, now offline',
    stack: ['Node.js', 'Express', 'MongoDB', 'REST API'],
    built: [
      'Built the whole backend: server logic and core business rules.',
      'Designed the MongoDB data model and data layer.',
      'REST APIs with user authentication and authorization.',
      'Tested and debugged backend and integration issues.',
    ],
  },
  {
    title: 'AI Remote Job Matcher',
    tagline: 'Finds remote jobs people in Africa can actually apply for, and scores how well they match a CV.',
    status: 'In planning',
    stack: ['Node.js', 'React', 'MySQL', 'AI'],
    built: [
      'Collects jobs from public job APIs and feeds.',
      'Flags location limits ("US only"), degree requirements and scam warning signs.',
      'Explains each match: skills you have, skills you are missing.',
    ],
  },
];

export const skills = [
  { group: 'Backend', items: ['Node.js', 'Express', 'PHP', 'Laravel', 'REST APIs', 'JWT auth', 'Python', 'Java'] },
  { group: 'Data', items: ['MySQL', 'MongoDB', 'Database design', 'SQL'] },
  { group: 'Frontend & Mobile', items: ['JavaScript', 'HTML', 'CSS', 'React', 'Flutter'] },
  { group: 'Infrastructure', items: ['Git & GitHub', 'Render', 'Server administration', 'Networking', 'Hardware & IT support'] },
];

export const experience = [
  {
    role: 'IT Support Intern',
    org: 'Raiply Malawi Ltd, Chikangawa',
    when: 'Jan 2026',
    text: 'Resolved hardware and software issues for staff, supported server administration and troubleshot network problems.',
  },
  {
    role: 'Computer Technician',
    org: 'Techno Systems, Blantyre',
    when: '2022 – 2023',
    text: 'Diagnosed and repaired hardware and software faults for clients, and explained the fixes in plain language.',
  },
  {
    role: 'Sales Manager (Part-time)',
    org: 'Chigo Investment, Blantyre',
    when: '2018 – 2022',
    text: 'Managed inventory and sales records and built long-term customer relationships.',
  },
];

export const education = [
  { title: 'BSc Management Information Systems', org: 'Malawi University of Business and Applied Sciences (MUBAS)', when: 'Expected 2027' },
  { title: 'Diploma in Professional Computing & Information Systems (Levels 4–6)', org: 'TEEM Development College; University of Malawi, Chancellor College', when: '2019 – 2023' },
];

export const languages = 'English (fluent) · Chichewa (native) · Tumbuka (basic)';
