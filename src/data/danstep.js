import {
  Truck,
  Cpu,
  Wrench,
  ShieldCheck,
  QrCode,
  Layers
} from 'lucide-vue-next'

export const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'process', label: 'How It Works' },
  { id: 'impact', label: 'Circular Impact' },
  { id: 'contact', label: 'Schedule Pickup' }
]

export const services = [
  {
    id: 'collection',
    title: 'Scheduled E-Waste Collection',
    audience: 'all',
    tag: 'Logistics',
    icon: Truck,
    description:
      'Reliable, scheduled pickups across Nairobi County for corporate offices, schools, government institutions, businesses, and households with documented chain-of-custody records.'
  },
  {
    id: 'sorting',
    title: 'Sorting & Unit Assessment',
    audience: 'institutions',
    tag: 'Triage',
    icon: Layers,
    description:
      'Every collected item is weighed, catalogued, and technically evaluated to determine the highest-value pathway: refurbishment, component harvesting, or safe material recovery.'
  },
  {
    id: 'refurbishment',
    title: 'IT Refurbishment & Repair',
    audience: 'all',
    tag: 'Circular Tech',
    icon: Wrench,
    description:
      'Our technical workshop tests, repairs, and restores functional computers, laptops, and electronics—extending device lifespans and supplying affordable technology locally.'
  },
  {
    id: 'recovery',
    title: 'Safe Material Recovery',
    audience: 'institutions',
    tag: 'Resource Recovery',
    icon: Cpu,
    description:
      'Controlled separation and recovery of reusable components, precious metals, and recyclable plastics using safe, worker-protected equipment.'
  },
  {
    id: 'traceability',
    title: 'Digital Tracking & Compliance',
    audience: 'institutions',
    tag: 'Transparency',
    icon: QrCode,
    description:
      'End-to-end digital tracking from pickup to final processing. Institutional clients receive verifiable records and disposal certificates for internal audits.'
  },
  {
    id: 'safety',
    title: 'Hazardous Fraction Management',
    audience: 'institutions',
    tag: 'NEMA Aligned',
    icon: ShieldCheck,
    description:
      'Strict environmental and workplace safety protocols, ensuring batteries, CRTs, and non-recoverable hazardous fractions go strictly to licensed downstream handlers.'
  }
]

export const workflowSteps = [
  {
    step: '01',
    title: 'Request & Scheduled Pickup',
    detail:
      'Book a single drop-off or recurring institutional collection anywhere in Nairobi County with clear logistics and upfront documentation.'
  },
  {
    step: '02',
    title: 'Digital Intake & Weighing',
    detail:
      'Every batch and device is logged into our traceability system, weighed, and classified by equipment category and condition.'
  },
  {
    step: '03',
    title: 'Refurbish or Recover',
    detail:
      'Viable electronics enter our repair workshop for secondary use; end-of-life units undergo safe dismantling and material separation.'
  },
  {
    step: '04',
    title: 'Verified Transfer & Reporting',
    detail:
      'Hazardous fractions are handed over to licensed downstream partners, and institutional clients receive verifiable tracking reports.'
  }
]

export const impactMetrics = [
  { value: '200+', unit: 'Tonnes', label: 'E-Waste Recovery Capacity' },
  { value: '10,000+', unit: 'Units', label: 'Electronic Devices Assessed' },
  { value: '2,000+', unit: 'Devices', label: 'Refurbished for Local Reuse' },
  { value: '30+', unit: 'Partners', label: 'Institutional & Corporate Clients' },
  { value: '50+', unit: 'Youth', label: 'Trained in Technical Repair' }
]

export const acceptedItems = [
  'Laptops & Desktops',
  'Servers & Networking',
  'Printers & Scanners',
  'Mobile Phones & Tablets',
  'UPS & Power Units',
  'Household Electronics'
]
