import {
  Brain,
  Cloud,
  Shield,
  Server,
  Network,
  Cpu,
  Lock,
  Code2,
  Smartphone,
  BarChart3,
  RefreshCw,
  Headphones,
  Boxes,
  Database,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  features: string[];
}

export const services: Service[] = [
  {
    id: 'enterprise-software',
    title: 'Enterprise Software',
    description: 'Custom enterprise-grade software tailored to your operational scale and complexity.',
    icon: Boxes,
    features: ['Custom ERP', 'Workflow Automation', 'API Integration', 'Scalable Architecture'],
  },
  {
    id: 'erp-solutions',
    title: 'ERP Solutions',
    description: 'Unified ERP systems that connect finance, HR, operations, and supply chain.',
    icon: Database,
    features: ['ERPNext', 'Odoo', 'Microsoft Dynamics', 'Custom Modules'],
  },
  {
    id: 'ai-solutions',
    title: 'AI Solutions',
    description: 'Intelligent systems powered by machine learning, NLP, and computer vision.',
    icon: Brain,
    features: ['Predictive Analytics', 'NLP Models', 'Computer Vision', 'AI Agents'],
  },
  {
    id: 'cloud-services',
    title: 'Cloud Services',
    description: 'Migrate, deploy, and scale on Azure, AWS, and hybrid cloud infrastructure.',
    icon: Cloud,
    features: ['Azure', 'AWS', 'Hybrid Cloud', 'Cloud Migration'],
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity',
    description: 'Defense-grade protection for endpoints, networks, data, and identities.',
    icon: Shield,
    features: ['Threat Detection', 'Pen Testing', 'SOC Services', 'Zero Trust'],
  },
  {
    id: 'it-infrastructure',
    title: 'IT Infrastructure',
    description: 'Design and deployment of resilient server, storage, and compute infrastructure.',
    icon: Server,
    features: ['Server Architecture', 'Storage Solutions', 'Virtualization', 'Disaster Recovery'],
  },
  {
    id: 'managed-it',
    title: 'Managed IT Services',
    description: 'End-to-end IT operations management with proactive monitoring and SLA-backed support.',
    icon: RefreshCw,
    features: ['24/7 Monitoring', 'Help Desk', 'Patch Management', 'SLA Backed'],
  },
  {
    id: 'networking',
    title: 'Networking',
    description: 'Enterprise network design, optimization, and secure connectivity solutions.',
    icon: Network,
    features: ['LAN/WAN', 'SD-WAN', 'Wireless', 'Network Security'],
  },
  {
    id: 'iot-solutions',
    title: 'IoT Solutions',
    description: 'Connected device ecosystems for smart cities, industry, and enterprise.',
    icon: Cpu,
    features: ['Smart Sensors', 'Edge Computing', 'IoT Platforms', 'Real-time Data'],
  },
  {
    id: 'access-control',
    title: 'Access Control',
    description: 'Biometric, RFID, and AI-powered physical security and access management.',
    icon: Lock,
    features: ['Biometric Systems', 'RFID Cards', 'Face Recognition', 'Visitor Management'],
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'High-performance, SEO-optimized web platforms built on modern frameworks.',
    icon: Code2,
    features: ['Next.js', 'React', 'Node.js', 'Headless CMS'],
  },
  {
    id: 'mobile-development',
    title: 'Mobile Development',
    description: 'Native and cross-platform mobile apps with premium UX and offline capability.',
    icon: Smartphone,
    features: ['iOS', 'Android', 'React Native', 'Flutter'],
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    description: 'Transform raw data into actionable insight with dashboards and BI tools.',
    icon: BarChart3,
    features: ['BI Dashboards', 'Data Pipelines', 'ETL', 'Real-time Analytics'],
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation',
    description: 'End-to-end strategy to modernize operations, culture, and customer experience.',
    icon: RefreshCw,
    features: ['Strategy Consulting', 'Process Reengineering', 'Change Management', 'Digital Roadmap'],
  },
  {
    id: 'technical-support',
    title: 'Technical Support',
    description: 'Multi-tier support engineered to keep your business continuously operational.',
    icon: Headphones,
    features: ['L1/L2/L3 Support', 'Remote Assistance', 'On-site Support', 'Knowledge Base'],
  },
];

export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  technologies: string[];
  results: { label: string; value: string }[];
}

export const projects: Project[] = [
  {
    id: 'smart-city-platform',
    title: 'Smart City Platform',
    category: 'IoT • AI',
    description: 'City-wide IoT platform unifying traffic, energy, and public safety data in real time.',
    image: 'https://images.pexels.com/photos/20700287/pexels-photo-20700287.jpeg?auto=compress&cs=tinysrgb&w=1200',
    technologies: ['IoT', 'Azure', 'TensorFlow', 'React'],
    results: [
      { label: 'Sensors Deployed', value: '12,000+' },
      { label: 'Latency Reduction', value: '78%' },
      { label: 'Uptime', value: '99.98%' },
    ],
  },
  {
    id: 'enterprise-erp-migration',
    title: 'Enterprise ERP Migration',
    category: 'Cloud • ERP',
    description: 'Full migration of a national logistics firm to a cloud-native ERP with zero downtime.',
    image: 'https://images.pexels.com/photos/3183197/pexels-photo-3183197.jpeg?auto=compress&cs=tinysrgb&w=1200',
    technologies: ['ERPNext', 'AWS', 'Docker', 'Kubernetes'],
    results: [
      { label: 'Processes Automated', value: '340' },
      { label: 'Cost Saved', value: '$2.4M' },
      { label: 'Go-Live Time', value: '14 wks' },
    ],
  },
  {
    id: 'cybersecurity-soc',
    title: 'National SOC Deployment',
    category: 'Cybersecurity',
    description: '24/7 Security Operations Center with AI-driven threat detection across 8 data centers.',
    image: 'https://images.pexels.com/photos/60504/security-protection-anti-virus-software-60504.jpeg?auto=compress&cs=tinysrgb&w=1200',
    technologies: ['SIEM', 'Zero Trust', 'AI', 'Linux'],
    results: [
      { label: 'Threats Blocked', value: '4.1M' },
      { label: 'MTTD', value: '< 3 min' },
      { label: 'Coverage', value: '24/7' },
    ],
  },
  {
    id: 'ai-customer-platform',
    title: 'AI Customer Platform',
    category: 'AI • Web',
    description: 'Conversational AI platform handling 1.2M monthly customer interactions in Arabic & English.',
    image: 'https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200',
    technologies: ['NLP', 'Python', 'Next.js', 'TensorFlow'],
    results: [
      { label: 'Monthly Chats', value: '1.2M' },
      { label: 'Resolution Rate', value: '92%' },
      { label: 'CSAT', value: '4.8/5' },
    ],
  },
  {
    id: 'banking-mobile-app',
    title: 'Digital Banking App',
    category: 'Mobile • Security',
    description: 'Neobank-grade mobile app with biometric auth, real-time fraud detection, and offline mode.',
    image: 'https://images.pexels.com/photos/4968391/pexels-photo-4968391.jpeg?auto=compress&cs=tinysrgb&w=1200',
    technologies: ['React Native', 'Biometrics', 'Node.js', 'AWS'],
    results: [
      { label: 'Active Users', value: '480K' },
      { label: 'App Store Rating', value: '4.9' },
      { label: 'Fraud Drop', value: '96%' },
    ],
  },
  {
    id: 'data-analytics-dashboard',
    title: 'Real-time Analytics Suite',
    category: 'Data • Cloud',
    description: 'Executive analytics suite streaming 2B events/day into interactive live dashboards.',
    image: 'https://images.pexels.com/photos/590022/pexels-photo-590022.jpeg?auto=compress&cs=tinysrgb&w=1200',
    technologies: ['Kafka', 'Python', 'Recharts', 'Azure'],
    results: [
      { label: 'Events / Day', value: '2B' },
      { label: 'Query Speed', value: '< 200ms' },
      { label: 'Dashboards', value: '180+' },
    ],
  },
];

export interface Tech {
  name: string;
  category: string;
}

export const technologies: Tech[] = [
  { name: 'React', category: 'Frontend' },
  { name: 'Next.js', category: 'Framework' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'Python', category: 'Backend' },
  { name: 'AI', category: 'Intelligence' },
  { name: 'Machine Learning', category: 'Intelligence' },
  { name: 'Docker', category: 'DevOps' },
  { name: 'Kubernetes', category: 'DevOps' },
  { name: 'Azure', category: 'Cloud' },
  { name: 'AWS', category: 'Cloud' },
  { name: 'Microsoft 365', category: 'Productivity' },
  { name: 'ERPNext', category: 'Enterprise' },
  { name: 'Three.js', category: '3D / WebGL' },
  { name: 'TensorFlow', category: 'Intelligence' },
  { name: 'Cybersecurity', category: 'Security' },
  { name: 'Networking', category: 'Infrastructure' },
  { name: 'Linux', category: 'OS' },
  { name: 'Windows Server', category: 'OS' },
  { name: 'Cloud Computing', category: 'Cloud' },
];

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
  rating: number;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Khalid Al-Rashid',
    role: 'CIO',
    company: 'National Logistics Group',
    content:
      'WaslTech delivered our cloud ERP migration two weeks ahead of schedule with zero downtime. Their engineering rigor is unmatched in the region.',
    avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
  },
  {
    id: '2',
    name: 'Sara Al-Otaibi',
    role: 'CTO',
    company: 'FinTech Arabia',
    content:
      'The AI customer platform they built handles over a million conversations a month in Arabic and English. Resolution rates jumped to 92% overnight.',
    avatar: 'https://images.pexels.com/photos/3766209/pexels-photo-3766209.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
  },
  {
    id: '3',
    name: 'Mohammed Al-Harbi',
    role: 'Director of Security',
    company: 'Ministry of Digital Infrastructure',
    content:
      'Their 24/7 SOC deployment reduced our mean-time-to-detect to under three minutes. WaslTech operates at a genuinely global standard.',
    avatar: 'https://images.pexels.com/photos/2182970/pexels-photo-2182970.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
  },
  {
    id: '4',
    name: 'Layla Al-Naim',
    role: 'Head of Innovation',
    company: 'Vision Holdings',
    content:
      'From IoT sensors to the executive dashboard, WaslTech built our entire smart-city stack. The platform has not gone down once in 18 months.',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
  },
  {
    id: '5',
    name: 'Abdullah Al-Qahtani',
    role: 'VP Engineering',
    company: 'Gulf Bank Digital',
    content:
      'The neobank app they shipped hit a 4.9 rating on the App Store and cut fraud by 96%. Their mobile team is genuinely world-class.',
    avatar: 'https://images.pexels.com/photos/3777943/pexels-photo-3777943.jpeg?auto=compress&cs=tinysrgb&w=200',
    rating: 5,
  },
];

export interface Milestone {
  year: string;
  title: string;
  description: string;
}

export const milestones: Milestone[] = [
  {
    year: '2015',
    title: 'Founded in Riyadh',
    description: 'WaslTech established with a vision to lead Saudi Arabia’s digital transformation journey.',
  },
  {
    year: '2017',
    title: 'First Enterprise ERP',
    description: 'Deployed our first national-scale ERP migration, setting the benchmark for zero-downtime rollouts.',
  },
  {
    year: '2019',
    title: 'AI Division Launched',
    description: 'Opened a dedicated AI lab focused on Arabic NLP, computer vision, and predictive analytics.',
  },
  {
    year: '2021',
    title: 'Cloud Center of Excellence',
    description: 'Certified across Azure, AWS, and hybrid cloud — becoming a trusted multi-cloud partner.',
  },
  {
    year: '2023',
    title: 'National SOC Live',
    description: 'Stood up a 24/7 Security Operations Center protecting critical national infrastructure.',
  },
  {
    year: '2026',
    title: 'Smart City Platform',
    description: 'Launched a unified IoT + AI platform powering cities, industry, and enterprise across the Kingdom.',
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const stats: Stat[] = [
  { value: 320, suffix: '+', label: 'Enterprise Clients' },
  { value: 99, suffix: '.98%', label: 'Uptime SLA' },
  { value: 4, suffix: 'M+', label: 'Threats Blocked' },
  { value: 11, suffix: '+', label: 'Years of Innovation' },
];

export interface ValueItem {
  title: string;
  description: string;
  icon: LucideIcon;
}

import { Rocket, Target, Eye, Heart } from 'lucide-react';

export const values: ValueItem[] = [
  {
    title: 'Mission',
    description: 'Empower Saudi enterprises to lead globally through technology engineered for scale.',
    icon: Target,
  },
  {
    title: 'Vision',
    description: 'A digitally sovereign Kingdom where every organization operates at world-class efficiency.',
    icon: Eye,
  },
  {
    title: 'Innovation',
    description: 'We invest 30% of revenue back into R&D — AI, IoT, and emerging tech research.',
    icon: Rocket,
  },
  {
    title: 'Trust',
    description: 'Security, transparency, and SLA-backed partnerships are non-negotiable.',
    icon: Heart,
  },
];
