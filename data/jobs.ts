import { Job } from '../types';

export const mockJobs: Job[] = [
  {
    id: 1,
    recruiterId: 2,
    title: 'Frontend Developer',
    company: 'InnovateTech',
    location: 'San Francisco, CA',
    type: 'Full-time',
    postedDate: '2 days ago',
    description: `We are seeking a talented Frontend Developer to join our dynamic team. You will be responsible for building the client-side of our web applications, ensuring a seamless user experience.

Key Responsibilities:
- Develop new user-facing features using React.js.
- Build reusable components and front-end libraries for future use.
- Translate designs and wireframes into high-quality code.
- Optimize components for maximum performance across a vast array of web-capable devices and browsers.

Qualifications:
- Strong proficiency in JavaScript, including DOM manipulation and the JavaScript object model.
- Thorough understanding of React.js and its core principles.
- Experience with popular React.js workflows (such as Flux or Redux).
- Familiarity with RESTful APIs.`,
    remote: 'Hybrid',
    deadlineDate: '2024-10-15',
  },
  {
    id: 2,
    recruiterId: 2,
    title: 'Backend Java Developer',
    company: 'DataSolutions Inc.',
    location: 'New York, NY',
    type: 'Full-time',
    postedDate: '5 days ago',
    description: `DataSolutions Inc. is looking for a Backend Java Developer to help build and maintain our server-side logic, define and maintain the central database, and ensure high performance and responsiveness to requests from the front-end.

Key Responsibilities:
- Design and develop high-volume, low-latency applications for mission-critical systems.
- Contribute in all phases of the development lifecycle.
- Write well-designed, testable, efficient code.
- Support continuous improvement by investigating alternatives and technologies.

Qualifications:
- Proven hands-on Software Development experience with Java.
- Experience with Spring Boot framework.
- Object-Oriented analysis and design using common design patterns.
- Profound insight of Java and JEE internals (Classloading, Memory Management, Transaction management etc).
- Experience with relational databases, SQL and ORM technologies (JPA2, Hibernate).`,
    remote: 'On-site',
    deadlineDate: '2024-10-20',
  },
  {
    id: 3,
    recruiterId: 2,
    title: 'UI/UX Design Intern',
    company: 'CreativeMinds',
    location: 'Austin, TX',
    type: 'Internship',
    postedDate: '1 week ago',
    description: `Join our design team as a UI/UX Design Intern and help create intuitive and engaging user experiences for our products. This is a great opportunity to learn and grow in a fast-paced environment.

Key Responsibilities:
- Assist in creating wireframes, storyboards, user flows, and site maps.
- Collaborate with product management and engineering to define and implement innovative solutions.
- Conduct user research and evaluate user feedback.
- Establish and promote design guidelines, best practices, and standards.

Qualifications:
- A portfolio of design projects.
- Familiarity with design and prototyping tools like Figma, Sketch, or Adobe XD.
- Basic understanding of HTML/CSS.
- Strong communication skills and ability to work in a team.`,
    remote: 'On-site',
    deadlineDate: '2024-09-30',
  },
  {
    id: 4,
    recruiterId: 2,
    title: 'Quality Assurance Tester',
    company: 'SecureSoft',
    location: 'Remote',
    type: 'Contract',
    postedDate: '10 days ago',
    description: `We are looking for a meticulous QA Tester to be responsible for the quality of software development and deployment. The QA tester will be involved in all stages of the software development lifecycle to identify and resolve system malfunctions to meet quality standards.

Key Responsibilities:
- Review and analyze system specifications.
- Collaborate with developers to develop effective strategies and test plans.
- Execute test cases (manual or automated) and analyze results.
- Report bugs and errors to development teams.

Qualifications:
- Proven experience as a Quality Assurance Tester or similar role.
- Experience in project management and QA methodology.
- Familiarity with Agile frameworks and regression testing.
- Ability to document and troubleshoot errors.`,
    remote: 'Remote',
    deadlineDate: '2024-10-05',
  },
  {
    id: 5,
    recruiterId: 2,
    title: 'Database Manager',
    company: 'CloudBase',
    location: 'Boston, MA',
    type: 'Full-time',
    postedDate: '12 days ago',
    description: `CloudBase is hiring a Database Manager to oversee the company's data and database systems. You will be responsible for ensuring the performance, integrity, and security of our databases.

Key Responsibilities:
- Design, implement, and maintain database systems.
- Establish and maintain database standards and procedures.
- Perform database backups and disaster recovery operations.
- Monitor database performance, implement changes and apply new patches and versions when required.

Qualifications:
- Proven working experience as a Database Administrator.
- Hands-on experience with database standards and end-user applications.
- Excellent knowledge of data backup, recovery, security, integrity and SQL.
- Experience with MySQL, PostgreSQL, or other major database systems.`,
    remote: 'Hybrid',
    deadlineDate: '2024-10-12',
  }
];