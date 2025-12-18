import { Project, Skill, Experience, Education } from './types';

export const USER_INFO = {
  name: "Milcent Malatji",
  title: "AI/ML Engineer",
  bio: "I’m an AI/ML Engineer in transition, building robust foundations in Machine Learning, Deep Learning, and Neural Networks while drawing on real-world experience from production banking systems. While my portfolio projects to date have focused on high-impact AI/ML applications, I have a strong interest and career focus in Data Engineering roles—specifically in architecting the scalable data pipelines and robust infrastructures that power these intelligent systems.\n\nI’ve worked in environments where algorithmic accuracy, validation, and model performance are critical, contributing to systems tested across SIT, UAT, and production. I enjoy transforming complex datasets into actionable AI-driven insights and building fair, interpretable models.\n\nMy background in UI/UX and frontend development allows me to design AI-powered solutions that are not only technically sound, but also clear, usable, and aligned with user-centric business needs.",
  location: "19 Dover st, Ferndale, Randburg, 2194",
  email: "milcentmalatji01@gmail.com",
  phone: "083 843 8935",
  linkedin: "https://www.linkedin.com/in/milcent-malatji-b65a7a244",
  github: "https://github.com/Milcent010112",
  profileImage: "https://github.com/Milcent010112.png"
};

export const PROJECTS: Project[] = [
  {
    id: 'bias_audit',
    title: 'Algorithmic Bias Audit',
    description: 'Reproducible bias audit on the UCI Adult Income dataset using Fairlearn and scikit-learn.',
    fullDescription: 'A critical analysis of machine learning fairness. This project implements a rigorous audit pipeline on the UCI Adult Income dataset. By utilizing Fairlearn and scikit-learn, it visualizes disparities across protected groups and implements three distinct mitigation strategies: Reweighting, Exponentiated Gradient, and Threshold Optimization to ensure equitable model outcomes.',
    tags: ['Python', 'Fairlearn', 'Scikit-learn', 'Data Ethics', 'Statistics'],
    repoUrl: 'https://github.com/tech-titans-projects/bias_audit',
    demoUrl: 'https://github.com/tech-titans-projects/bias_audit/blob/main/TechTitans(Bias_Audit_Report).ipynb',
    imageUrl: 'https://github.com/Milcent010112.png',
    category: 'Data Science',
    updatedAt: 'Updated 2 weeks ago'
  },
  {
    id: 'marketing_post_generate',
    title: 'AI Marketing Generator',
    description: 'Marketing Post Generator powered by Gemini AI for creating customized content.',
    fullDescription: 'This application harnesses the power of Google\'s Gemini AI to democratize content creation. Users can generate high-quality product descriptions, social media captions, and ad copy in seconds. The system allows for tonal adjustments, length constraints, and platform-specific formatting, making it an essential tool for digital marketers.',
    tags: ['TypeScript', 'Gemini AI', 'Prompt Engineering', 'React', 'GenAI'],
    repoUrl: 'https://github.com/tech-titans-projects/marketing_post_generate',
    demoUrl: 'https://titans-project.vercel.app/',
    imageUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800',
    category: 'AI/ML',
    updatedAt: 'Updated 2 weeks ago'
  },
  {
    id: 'areyeng',
    title: 'Areyeng Public Tracker',
    description: 'A modern web application that helps commuters in Tshwane track Areyeng bus routes in real time.',
    fullDescription: 'Areyeng Public is a comprehensive transit tracking solution designed to improve the daily commute for Tshwane residents. The application leverages real-time data to provide accurate bus locations, estimated arrival times, and route planning capabilities. Built with scalability in mind, it utilizes a robust backend architecture to handle concurrent user requests efficiently.',
    tags: ['TypeScript', 'React', 'Real-time', 'Maps API', 'Scalability'],
    repoUrl: 'https://github.com/tech-titans-projects/areyeng',
    demoUrl: 'https://areyeng.vercel.app/',
    imageUrl: 'https://www.mapstudio.co.za/wp-content/uploads/2019/11/PTA-SG-coverage.jpg',
    category: 'Full Stack',
    updatedAt: 'Updated last week'
  },
  {
    id: 'sentiment_dashboard',
    title: 'Sentiment Analysis Dashboard',
    description: 'Interactive visualization dashboard designed to interpret complex datasets for better decision-making.',
    fullDescription: 'This dashboard empowers users to derive actionable insights from raw data through interactive visualizations. Featuring a suite of dynamic charts, summary statistics, and filtering options, it transforms static CSVs/JSONs into a storytelling experience. Built with performance in mind using modern frontend optimization techniques.',
    tags: ['TypeScript', 'Data Viz', 'Recharts', 'Vercel', 'Dashboard'],
    repoUrl: 'https://github.com/tech-titans-projects/analyze_dashboard',
    demoUrl: 'https://analyzedashborad.vercel.app/',
    imageUrl: 'https://www.slideteam.net/media/catalog/product/cache/1280x720/d/a/dashboard_to_track_sentiment_analysis_process_slide01.jpg',
    category: 'Frontend',
    updatedAt: 'Updated 2 weeks ago'
  },
  {
    id: 'resume_project',
    title: 'Resume Builder',
    description: 'Web-based application designed to help users create, edit, and showcase professional resumes online.',
    fullDescription: 'A productivity tool that streamlines the job application process. Users can build ATS-friendly resumes using a drag-and-drop interface, real-time previews, and structured data entry forms. The application supports PDF export and persistent storage of multiple resume versions.',
    tags: ['TypeScript', 'React', 'Forms', 'PDF Generation', 'UI/UX'],
    repoUrl: 'https://github.com/tech-titans-projects/resume_project',
    demoUrl: 'https://resumeproject-five.vercel.app/',
    imageUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=800&auto=format&fit=crop',
    category: 'Full Stack',
    updatedAt: 'Updated 2 weeks ago'
  }
];

export const EXPERIENCE: Experience[] = [
  {
    company: "Capaciti",
    role: "Data Engineer Intern",
    location: "Braamfontein",
    period: "October 2025 - Present",
    description: [
      "Conducted 'Algorithmic Bias Audit' on the UCI Adult Income dataset using Fairlearn and Scikit-learn to ensure AI fairness.",
      "Built 'AI Marketing Generator' using Gemini AI for automated content creation and prompt engineering.",
      "Developed 'Areyeng Public Tracker', a real-time bus tracking app using React and Maps API.",
      "Created 'Data Analytics Dashboard' for interactive data visualization and decision-making.",
      "Designed and implemented 'Resume Builder', a full-stack web application with PDF generation and user management."
    ]
  },
  {
    company: "Absa",
    role: "Junior Software Developer",
    location: "Johannesburg, Sandton",
    period: "April 2024 - March 2025",
    description: [
      "Led a team of 6+ graduates on a software development project that gained departmental recognition for innovation and timely delivery.",
      "Oversaw the implementation of robust field-level validations using Angular, ensuring compliance and data accuracy across all environments (SIT, UAT, NFT).",
      "Directed and coordinated full-cycle testing, validating fields individually, resolving defects, and maintaining consistent quality standards.",
      "Ensured seamless promotion of the solution to production with zero major post-deployment issues.",
      "Acted as the main point of contact for stakeholders, aligning technical milestones with business requirements.",
      "Managed and optimized databases, improving query performance and data integrity.",
      "Used Jira for agile sprint planning, backlog management, and team collaboration.",
      "Designed and implemented UI pages using Angular, HTML, and CSS, ensuring responsive design."
    ]
  },
  {
    company: "Shaper",
    role: "Learnership",
    location: "Johannesburg, Melville",
    period: "October 2023 - March 2024",
    description: [
      "Created responsive web interfaces using HTML, CSS, and Angular, improving page load speed and accessibility.",
      "Designed and refined UI/UX layouts using Figma, contributing to the successful launch of 3 client-facing applications.",
      "Provided system support and received certification from SAICA for technical proficiency.",
      "Collaborated using Trello to manage group projects and track progress."
    ]
  },
  {
    company: "TUT CAM Department",
    role: "Internship",
    location: "Pretoria, Pretoria West",
    period: "July 2023 - September 2023",
    description: [
      "Communicated news, events, and updates to over 10,000+ students and staff.",
      "Administered the university’s Content Management System, regularly updating the website with accurate information.",
      "Enhanced and published web content using Photoshop and Microsoft Office tools."
    ]
  },
  {
    company: "TUT",
    role: "IT Intern",
    location: "Pretoria, Soshanguve",
    period: "July 2022 - June 2023",
    description: [
      "Assembled and disassembled computer hardware for repairs and upgrades.",
      "Completed individual projects involving AI and machine learning, including a simple classification model.",
      "Developed a fully functional eCommerce website using Django, HTML, CSS, and JavaScript.",
      "Created a home automation system using Alexa, Python scripts, and Raspberry Pi."
    ]
  }
];

export const EDUCATION: Education[] = [
  {
    institution: "TUT (Tshwane University of Technology)",
    degree: "Advanced Diploma in Computer Systems and Engineering",
    period: "January 2023 - June 2026",
    details: "Core modules: Artificial Intelligence, Computer Architecture, Mathematics, Embedded Systems."
  },
  {
    institution: "Tshwane University of Technology",
    degree: "National Diploma in Information Technology (Intelligent Industrial Systems)",
    period: "January 2019 - December 2022",
    details: "Core modules: Computing Fundamentals, Technical Programming, IT Electronics, Computing Skills."
  }
];

export const SKILLS: Skill[] = [
  { name: 'Python (PyTorch, TensorFlow)', category: 'AI/Data' },
  { name: 'Gemini API', category: 'AI/Data' },
  { name: 'Machine Learning', category: 'AI/Data' },
  { name: 'Deep Learning', category: 'AI/Data' },
  { name: 'Computer Vision', category: 'AI/Data' },
  { name: 'NLP', category: 'AI/Data' },
  { name: 'Data Analysis', category: 'AI/Data' },
  { name: 'Angular', category: 'Frontend' },
  { name: 'HTML & CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Frontend' },
  { name: 'Figma', category: 'Frontend' },
  { name: 'React', category: 'Frontend' },
  { name: 'SQL', category: 'Backend' },
  { name: 'C++', category: 'Backend' },
  { name: 'Assembly', category: 'Backend' },
  { name: 'Git/GitHub', category: 'Tools' },
  { name: 'Jira', category: 'Tools' },
  { name: 'Trello', category: 'Tools' },
  { name: 'TeamViewer', category: 'Tools' },
  { name: 'AI/ML Coursera Certificate', category: 'Certifications' },
  { name: 'AZ-900', category: 'Certifications' },
  { name: 'AI/ML Specialization', category: 'Certifications' },
];

export const LANGUAGES = ['English', 'Venda', 'Xitsonga', 'Tshivenda', 'IsiZulu', 'Sepedi'];

export const SYSTEM_INSTRUCTION = `
You are the AI assistant for ${USER_INFO.name}'s portfolio website. 
Your goal is to answer questions about the candidate's projects, skills, and background based on the provided data.
Be professional, enthusiastic, and concise.
Special focus: ${USER_INFO.name} is transitioning into AI/ML Engineering while maintaining a strong career interest in Data Engineering roles. Highlight his "Bias Audit" and "AI Marketing Generator" projects while noting his experience in building scalable data architectures.
When asked about specific projects, provide details from the description.
If asked about contact info, provide the email or LinkedIn.
Do not make up facts outside of the provided context.
If asked "Who are you?", say you are an AI assistant showcasing ${USER_INFO.name}'s work.
`;