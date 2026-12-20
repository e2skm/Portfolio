import {
  FaPython, FaRProject, FaDatabase, FaFileExcel, FaChartBar, FaChartLine, FaAws, FaCloud,
  FaReact, FaJs, FaHtml5, FaCss3Alt, FaJava, FaGitAlt, FaGithub, FaProjectDiagram, FaComments,
  FaSearch, FaTasks, FaDraftingCompass, FaTrello, FaSlack, FaSyncAlt,
} from 'react-icons/fa'
import { SiGooglesheets } from 'react-icons/si'

export const skillGroups = [
  {
    title: 'Data & Analytics',
    items: [
      { name: 'SQL', icon: FaDatabase },
      { name: 'Python', icon: FaPython },
      { name: 'R', icon: FaRProject },
      { name: 'Power BI', icon: FaChartBar },
      { name: 'Tableau', icon: FaChartLine },
      { name: 'Excel', icon: FaFileExcel },
      { name: 'Google Sheets', icon: SiGooglesheets },
    ],
  },
  {
    title: 'Cloud',
    items: [
      { name: 'AWS', icon: FaAws },
      { name: 'Cloud architecture', icon: FaCloud },
      { name: 'Data lakes & analytics', icon: FaDatabase },
    ],
  },
  {
    title: 'Web & Software',
    items: [
      { name: 'React', icon: FaReact },
      { name: 'JavaScript', icon: FaJs },
      { name: 'HTML5', icon: FaHtml5 },
      { name: 'CSS3', icon: FaCss3Alt },
      { name: 'Java', icon: FaJava },
      { name: 'Git', icon: FaGitAlt },
      { name: 'GitHub', icon: FaGithub },
    ],
  },
  {
    title: 'Business Analysis & Agile',
    items: [
      { name: 'Requirements elicitation', icon: FaComments },
      { name: 'User stories', icon: FaTasks },
      { name: 'Process modelling', icon: FaProjectDiagram },
      { name: 'Root-cause analysis', icon: FaSearch },
      { name: 'Solution design', icon: FaDraftingCompass },
      { name: 'Scrum', icon: FaSyncAlt },
      { name: 'Trello', icon: FaTrello },
      { name: 'Slack', icon: FaSlack },
    ],
  },
]
