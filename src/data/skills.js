import { FaCode, FaLock, FaServer } from 'react-icons/fa'
import {
  SiBootstrap,
  SiCplusplus,
  SiCss,
  SiExpress,
  SiGit,
  SiGithub,
  SiHtml5,
  SiJavascript,
  SiMongodb,
  SiMysql,
  SiNodedotjs,
  SiNpm,
  SiPostman,
  SiPython,
  SiReact,
  SiRedux,
  SiTailwindcss,
} from 'react-icons/si'

// Four core stack cards shown in the featured row at the top of Skills.jsx.
export const coreStack = [
  { letter: 'M', name: 'MongoDB', role: 'NoSQL Database', color: '#4ade80' },
  { letter: 'E', name: 'Express.js', role: 'Backend Framework', color: '#94a3b8' },
  { letter: 'R', name: 'React.js', role: 'Frontend Library', color: '#38bdf8' },
  { letter: 'N', name: 'Node.js', role: 'JS Runtime', color: '#818cf8' },
]

// Supporting skill groups rendered as subtle-accented tile cards below the core stack row.
export const skillGroups = [
  {
    title: 'Languages',
    fullWidth: false,
    items: [
      { name: 'JavaScript (ES6+)', icon: SiJavascript, color: '#facc15' },
      { name: 'Python', icon: SiPython, color: '#60a5fa' },
      { name: 'C++', icon: SiCplusplus, color: '#818cf8' },
    ],
  },
  {
    title: 'Backend & APIs',
    fullWidth: false,
    items: [
      { name: 'Node.js', icon: SiNodedotjs, color: '#4ade80' },
      { name: 'Express.js', icon: SiExpress, color: '#e2e8f0' },
      { name: 'RESTful APIs', icon: FaServer, color: '#38bdf8' },
      { name: 'JWT Authentication', icon: FaLock, color: '#a5b4fc' },
    ],
  },
  {
    title: 'Databases',
    fullWidth: false,
    items: [
      { name: 'MongoDB', icon: SiMongodb, color: '#4ade80' },
      { name: 'MySQL', icon: SiMysql, color: '#38bdf8' },
    ],
  },
  {
    title: 'Frontend',
    fullWidth: true,
    items: [
      { name: 'React.js', icon: SiReact, color: '#38bdf8' },
      { name: 'Redux', icon: SiRedux, color: '#a78bfa' },
      { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#38bdf8' },
      { name: 'HTML5', icon: SiHtml5, color: '#fb923c' },
      { name: 'CSS3', icon: SiCss, color: '#60a5fa' },
      { name: 'Bootstrap', icon: SiBootstrap, color: '#818cf8' },
    ],
  },
  {
    title: 'Tools & DSA',
    fullWidth: true,
    items: [
      { name: 'Git', icon: SiGit, color: '#f87171' },
      { name: 'GitHub', icon: SiGithub, color: '#e2e8f0' },
      { name: 'Postman', icon: SiPostman, color: '#fb923c' },
      { name: 'npm', icon: SiNpm, color: '#f87171' },
      { name: 'Data Structures & Algorithms', icon: FaCode, color: '#38bdf8' },
    ],
  },
]
