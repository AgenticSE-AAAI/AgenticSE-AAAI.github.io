// Public workshop details transcribed from the accepted proposal and CFP.
// aaai_proposal is a read-only local reference, never a build dependency.
export const topics = [
  { title: 'Specification, Verification, and Enforcement', description: 'Capturing intended agent behavior as specifications, invariant generation and enforcement, program analysis, and verification of agent-generated code.' },
  { title: 'Agents for Scientific Software', description: 'Applying agents to build, test, and maintain research software and scientific computing infrastructure.' },
  { title: 'Software Safety and Integrity', description: 'Supply chain security, prevention of hallucinated dependencies, and risk assessment in agent-generated code.' },
  { title: 'Developer-Agent Collaboration and Interaction', description: 'Interface and interaction design for agentic development tools, cognitive load, trust calibration, and AI-augmented developer workflows.' },
  { title: 'Architectures for Agentic Software Systems', description: 'Composition strategies, tool use, planning, memory management, and multi-agent coordination patterns.' },
  { title: 'Empirical Studies', description: 'Analysis of agent behavior from real-world deployments, including studies leveraging the <a href="https://huggingface.co/datasets/hao-li/AIDev" target="_blank" rel="noopener noreferrer">AIDev</a> dataset.' },
  { title: 'Benchmarking and Evaluation', description: 'Evaluating agents on repository-level and long-horizon tasks, including fault localization and regression testing.' },
  { title: 'Production Operations', description: 'Monitoring, debugging, and maintaining agentic AI systems (MLOps, LLMOps, AgentOps) in production environments.' },
]

export const dates = [
  { event: 'Paper submission deadline', date: 'November 20, 2026', day: '20', monthYear: 'November 2026', note: '11:59 PM · Anywhere on Earth', past: true },
  { event: 'Author notification', date: 'December 2, 2026', day: '02', monthYear: 'December 2026', note: 'Acceptance decisions announced', past: true },
  { event: 'Workshop day', date: 'Tuesday, February 23, 2027', day: '23', monthYear: 'February 2027', note: 'Tuesday · Full-day workshop', featured: true },
]

export const organizers = [
  { name: 'Hao Li', website: 'https://leo-lihao.github.io', photo: '/images/haoli.jpg', affiliations: ["Queen’s University"], email: 'hao.li@queensu.ca', role: 'Workshop Chair · Main Contact' },
  { name: 'Tse-Hsun (Peter) Chen', website: 'https://petertsehsun.github.io/', photo: '/images/peter_chen.jpg', affiliations: ['Mila, Quebec AI Institute', 'Concordia University'], email: 'peterc@encs.concordia.ca' },
  { name: 'Shraddha Barke', website: 'https://www.microsoft.com/en-us/research/people/sbarke/', photo: '/images/shraddha_barke.png', affiliations: ['Microsoft Research'], email: 'sbarke@microsoft.com' },
  { name: 'Vani Mandava', website: 'https://escience.washington.edu/member/vani-mandava/', photo: '/images/vani_mandava.png', affiliations: ['University of Washington'], email: 'vani1@uw.edu' },
  { name: 'Ahmed E. Hassan', website: 'https://research.cs.queensu.ca/home/ahmed/home/', photo: '/images/ahmedhassan.jpg', affiliations: ["Queen’s University"], email: 'ahmed@cs.queensu.ca' },
]

export const programCommittee = [
  {
    name: 'Linqiang (Jackson) Guo',
    website: 'https://pockyitachi.github.io/linqiang-guo/',
    role: 'Web Chair',
    affiliations: ['Mila, Quebec AI Institute', 'Concordia University'],
  },
]

// Tentative schedule from the accepted AAAI proposal.
export const programSchedule = [
  {
    "time": "08:20 - 08:30 am",
    "title": "Opening Remarks"
  },
  {
    "time": "08:30 - 09:00 am",
    "title": "Invited Talk 1"
  },
  {
    "time": "09:00 - 09:30 am",
    "title": "Invited Talk 2"
  },
  {
    "time": "09:30 - 10:30 am",
    "title": "Lightning Talks 1 (accepted papers)"
  },
  {
    "time": "10:30 - 11:00 am",
    "title": "Poster Session 1 (accepted papers)"
  },
  {
    "time": "11:00 - 11:30 am",
    "title": "Coffee Break (posters stay up)"
  },
  {
    "time": "11:30 - 12:00 pm",
    "title": "Invited Talk 3"
  },
  {
    "time": "12:00 - 12:30 pm",
    "title": "Fishbowl Panel 1"
  },
  {
    "time": "12:30 - 02:00 pm",
    "title": "Lunch Break"
  },
  {
    "time": "02:00 - 02:30 pm",
    "title": "Invited Talk 4"
  },
  {
    "time": "02:30 - 03:00 pm",
    "title": "Invited Talk 5"
  },
  {
    "time": "03:00 - 04:00 pm",
    "title": "Lightning Talks 2 (accepted papers)"
  },
  {
    "time": "04:00 - 04:30 pm",
    "title": "Poster Session 2 (accepted papers)"
  },
  {
    "time": "04:30 - 05:00 pm",
    "title": "Coffee Break (posters stay up)"
  },
  {
    "time": "05:00 - 05:30 pm",
    "title": "Invited Talk 6"
  },
  {
    "time": "05:30 - 05:55 pm",
    "title": "Fishbowl Panel 2"
  },
  {
    "time": "05:55 - 06:00 pm",
    "title": "Closing Remarks"
  }
]
