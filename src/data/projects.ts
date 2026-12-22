import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'virtual-mandi',
    title: 'Virtual Mandi',
    tagline: 'ONDC-enabled agricultural marketplace',
    categories: ['Full stack', 'React / Flask'],
    description:
      'A digital agricultural marketplace designed to help farmers list produce and buyers compare prices in a clearer, more direct process. The platform brings product listings, order management and useful market and weather information into one application.',
    tech: ['React.js', 'Flask', 'MongoDB', 'Weather API', 'Agmarknet API'],
    details: [
      { label: 'Marketplace', items: ['Product listings', 'Price comparison', 'Order management'] },
      { label: 'Information', items: ['Live weather', 'Market price information', 'Order tracking'] },
    ],
    github: 'https://github.com/murali-dharan04/Virtual-Mandi',
  },
  {
    id: 'credverify',
    title: 'CredVerify',
    tagline: 'AI and blockchain academic verification',
    categories: ['AI', 'Blockchain'],
    description:
      'A certificate verification platform that addresses the difficulty of validating academic credentials and detecting forged or altered documents. CredVerify combines application-level verification with blockchain-backed credential integrity.',
    tech: ['Flask', 'React.js', 'SQLite', 'Ethereum', 'Solidity', 'Web3.py', 'SHA-256'],
    features: ['SHA-256 document hashing', 'Credential IDs', 'Tamper-resistant verification'],
    github: 'https://github.com/DeepikaMohansivakumar/CredVerify',
  },
  {
    id: 'tsl-detection',
    title: 'Tamil Sign Language Detection',
    tagline: 'AI / machine learning accessibility project',
    categories: ['AI / ML', 'Computer vision'],
    description:
      'An AI-based Tamil sign language recognition project focused on interpreting hand gestures and improving communication accessibility.',
    tech: ['Python', 'Machine Learning', 'Computer Vision'],
  },
]
