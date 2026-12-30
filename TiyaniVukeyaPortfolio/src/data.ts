// All editable content lives here, so you can update the site without touching layout code.
// Fill in the empty strings. An empty link shows as "to be added" instead of breaking.
export const profile = {
  email: 'your.email@example.com', // placeholder
  linkedin: '', // e.g. https://www.linkedin.com/in/your-name
  github: '',   // e.g. https://github.com/your-name
  cv: '',       // put cv.pdf in a "public" folder, then set this to './cv.pdf'
};

// A TypeScript type: the compiler warns you if a project is missing a field.
export type Project = {
  title: string; summary: string; details: string[]; tags: string[];
  preview: 'finance' | 'learning' | 'chat' | 'plant';
};

export const projects: Project[] = [
  { title: 'FinTrack', preview: 'finance', summary: 'A personal finance management platform.',
    details: ['Transaction tracking', 'Savings goals', 'Budgeting'], tags: ['React', 'Node.js', 'Express', 'PostgreSQL'] },
  { title: 'Sfunda Sonke', preview: 'learning', summary: 'An educational learning management platform.',
    details: ['Student dashboards', 'Learning resources', 'Assignments', 'Academic progress'], tags: ['Java', 'Spring Boot', 'PostgreSQL', 'React'] },
  { title: 'AI Chatbot', preview: 'chat', summary: 'An AI-powered conversational application.',
    details: ['Natural language processing', 'Intelligent interaction'], tags: ['AI', 'NLP'] },
  { title: 'Plant Care', preview: 'plant', summary: 'A mobile application for looking after your plants.',
    details: ['Plant care management on Android'], tags: ['Kotlin', 'Android Studio'] },
];

export const skills: Record<string, string[]> = {
  Programming: ['Java', 'Kotlin', 'Python', 'JavaScript'],
  Frontend: ['React', 'HTML', 'CSS'],
  Backend: ['Spring Boot', 'Node.js', 'Express'],
  Database: ['PostgreSQL', 'SQL'],
  Tools: ['Git', 'GitHub', 'Android Studio', 'VS Code'],
};
