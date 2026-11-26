
import {
  Code2,
  Server,
  Monitor,
  Database,
} from 'lucide-react'

export const skillCategories = [
  {
    title: 'Programming Languages',
    description: 'Languages used for programming and problem-solving.',
    icon: Code2,
    skills: [
      { name: 'Java', detail: 'Core Java, OOP' },
      { name: 'JavaScript', detail: 'ES6+, fundamentals' },
    ],
  },
  {
    title: 'Backend Development',
    description: 'Backend frameworks and application development.',
    icon: Server,
    skills: [
      { name: 'Spring Boot', detail: 'Backend development' },
      { name: 'REST APIs', detail: 'API fundamentals' },
      { name: 'Spring security', detail: 'Security fundamentals' },
      { name: 'Spring MVC', detail: 'Backend framework basics' },
    ],
  },
  {
    title: 'Frontend Development',
    description: 'Building responsive and interactive user interfaces.',
    icon: Monitor,
    skills: [
      { name: 'React.js', detail: 'Component fundamentals' },
      { name: 'HTML5', detail: 'Web structure' },
      { name: 'CSS3', detail: 'Responsive styling' },
      { name: 'Tailwind CSS', detail: 'Utility-first styling' },
    ],
  },
  {
    title: 'Database & Tools',
    description: 'Data management and software development tools.',
    icon: Database,
    skills: [
      { name: 'SQL', detail: 'Queries and database concepts' },
      { name: 'MongoDB', detail: 'NoSQL fundamentals' },
      { name: 'Git', detail: 'Version control' },
      { name: 'GitHub', detail: 'Repository management' },
    ],
  },
]