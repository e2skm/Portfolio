// color / colorDark = brand colour of each icon (light / dark theme). Skills without
// a colour (Trello, Slack) keep the default blue.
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
      { name: 'SQL', icon: FaDatabase, color: '#00758F' },
      { name: 'Python', icon: FaPython, color: '#3776AB', colorDark: '#5A9FD4' },
      { name: 'R', icon: FaRProject, color: '#276DC3', colorDark: '#5B9BE6' },
      { name: 'Power BI', icon: FaChartBar, color: '#D9A800', colorDark: '#F2C811' },
      { name: 'Tableau', icon: FaChartLine, color: '#E97627' },
      { name: 'Excel', icon: FaFileExcel, color: '#217346', colorDark: '#33A867' },
      { name: 'Google Sheets', icon: SiGooglesheets, color: '#0F9D58' },
    ],
  },
  {
    title: 'Cloud',
    items: [
      { name: 'AWS', icon: FaAws, color: '#FF9900' },
      { name: 'Cloud architecture', icon: FaCloud, color: '#2B8DD6', colorDark: '#5BB0F0' },
      { name: 'Data lakes & analytics', icon: FaDatabase, color: '#3F8624', colorDark: '#6BBF4A' },
    ],
  },
  {
    title: 'Web & Software',
    items: [
      { name: 'React', icon: FaReact, color: '#1AA7CF', colorDark: '#61DAFB' },
      { name: 'JavaScript', icon: FaJs, color: '#D4B800', colorDark: '#F7DF1E' },
      { name: 'HTML5', icon: FaHtml5, color: '#E34F26' },
      { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', colorDark: '#3B9AE8' },
      { name: 'Java', icon: FaJava, color: '#E76F00' },
      { name: 'Git', icon: FaGitAlt, color: '#F05032' },
      { name: 'GitHub', icon: FaGithub, color: '#181717', colorDark: '#F0F6FC' },
    ],
  },
  {
    title: 'Business Analysis & Agile',
    items: [
      { name: 'Requirements elicitation', icon: FaComments, color: '#7C3AED', colorDark: '#A78BFA' },
      { name: 'User stories', icon: FaTasks, color: '#0D9488', colorDark: '#2DD4BF' },
      { name: 'Process modelling', icon: FaProjectDiagram, color: '#DB2777', colorDark: '#F472B6' },
      { name: 'Root-cause analysis', icon: FaSearch, color: '#DC2626', colorDark: '#F87171' },
      { name: 'Solution design', icon: FaDraftingCompass, color: '#D97706', colorDark: '#FBBF24' },
      { name: 'Scrum', icon: FaSyncAlt, color: '#009FDA' },
      { name: 'Trello', icon: FaTrello },
      { name: 'Slack', icon: FaSlack },
    ],
  },
]
