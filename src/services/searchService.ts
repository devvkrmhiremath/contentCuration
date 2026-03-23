import { TrainingItem } from '../types';

const MOCK_TRAININGS: TrainingItem[] = [
  { id: '1', title: 'Leadership Fundamentals', description: 'Core principles of effective leadership including communication, delegation, and strategic thinking.', duration: '2h 30m', category: 'Leadership', provider: 'Cornerstone Learning', level: 'Beginner', format: 'E-Learning' },
  { id: '2', title: 'Advanced Project Management', description: 'Deep dive into agile methodologies, risk management, and stakeholder alignment for complex projects.', duration: '4h 15m', category: 'Project Management', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Video' },
  { id: '3', title: 'Data Analytics with Python', description: 'Hands-on training covering pandas, numpy, and data visualization techniques for business insights.', duration: '6h 00m', category: 'Technical', provider: 'DataCamp', level: 'Intermediate', format: 'E-Learning' },
  { id: '4', title: 'Effective Communication Skills', description: 'Improve verbal and written communication for professional settings, presentations, and remote teams.', duration: '1h 45m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video' },
  { id: '5', title: 'Cybersecurity Essentials', description: 'Understanding threat landscapes, security protocols, and best practices for organizational security.', duration: '3h 00m', category: 'IT Security', provider: 'CyberArk Academy', level: 'Intermediate', format: 'E-Learning' },
  { id: '6', title: 'Diversity & Inclusion Workshop', description: 'Interactive workshop on building inclusive teams and understanding unconscious bias in the workplace.', duration: '2h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Workshop' },
  { id: '7', title: 'Cloud Architecture on Azure', description: 'Design and deploy scalable cloud solutions using Azure services, networking, and identity management.', duration: '8h 00m', category: 'Technical', provider: 'Microsoft Learn', level: 'Advanced', format: 'Instructor-Led' },
  { id: '8', title: 'Financial Planning for Managers', description: 'Budgeting, forecasting, and financial reporting skills for department-level management decisions.', duration: '3h 30m', category: 'Finance', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'E-Learning' },
  { id: '9', title: 'Conflict Resolution Strategies', description: 'Techniques for mediating disputes, managing difficult conversations, and building consensus in teams.', duration: '1h 30m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video' },
  { id: '10', title: 'Machine Learning Fundamentals', description: 'Introduction to supervised and unsupervised learning, neural networks, and model evaluation techniques.', duration: '5h 00m', category: 'Technical', provider: 'Coursera', level: 'Intermediate', format: 'E-Learning' },
  { id: '11', title: 'Agile Scrum Master Certification Prep', description: 'Comprehensive preparation for the Professional Scrum Master (PSM I) certification exam.', duration: '10h 00m', category: 'Project Management', provider: 'Scrum.org', level: 'Intermediate', format: 'E-Learning' },
  { id: '12', title: 'Public Speaking Masterclass', description: 'Overcome stage fright, structure compelling narratives, and deliver impactful presentations.', duration: '2h 15m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'Video' },
  { id: '13', title: 'Power BI Data Visualization', description: 'Create interactive dashboards and reports using Power BI for data-driven decision making.', duration: '4h 00m', category: 'Technical', provider: 'Microsoft Learn', level: 'Beginner', format: 'E-Learning' },
  { id: '14', title: 'Change Management Excellence', description: 'Frameworks for leading organizational change, including ADKAR and Kotter\'s 8-step model.', duration: '3h 00m', category: 'Leadership', provider: 'Prosci', level: 'Advanced', format: 'Instructor-Led' },
  { id: '15', title: 'GDPR Compliance Training', description: 'Essential data protection regulations, individual rights, and organizational obligations under GDPR.', duration: '1h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Document' },
  { id: '16', title: 'React & TypeScript Development', description: 'Modern front-end development with React hooks, TypeScript patterns, and component architecture.', duration: '7h 00m', category: 'Technical', provider: 'Pluralsight', level: 'Advanced', format: 'E-Learning' },
  { id: '17', title: 'Negotiation Skills for Business', description: 'Win-win negotiation techniques, BATNA analysis, and strategic concession planning.', duration: '2h 00m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'Video' },
  { id: '18', title: 'SQL Database Administration', description: 'Advanced SQL queries, performance tuning, indexing strategies, and database maintenance best practices.', duration: '5h 30m', category: 'Technical', provider: 'Cornerstone Learning', level: 'Advanced', format: 'E-Learning' },
  { id: '19', title: 'Emotional Intelligence at Work', description: 'Develop self-awareness, empathy, and social skills to improve workplace relationships and performance.', duration: '1h 45m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video' },
  { id: '20', title: 'DevOps Pipeline Automation', description: 'CI/CD pipelines, infrastructure as code, containerization with Docker, and Kubernetes orchestration.', duration: '6h 00m', category: 'Technical', provider: 'Cornerstone Learning', level: 'Advanced', format: 'E-Learning' },
  { id: '21', title: 'Customer Experience Design', description: 'Journey mapping, persona creation, and service design principles for exceptional customer experiences.', duration: '3h 15m', category: 'Business', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'Workshop' },
  { id: '22', title: 'Workplace Safety Fundamentals', description: 'OSHA compliance, hazard identification, emergency procedures, and safety culture development.', duration: '2h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'E-Learning' },
  { id: '23', title: 'Strategic Thinking Workshop', description: 'Develop strategic mindset through scenario planning, competitive analysis, and long-term vision creation.', duration: '4h 00m', category: 'Leadership', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Instructor-Led' },
  { id: '24', title: 'API Design & REST Best Practices', description: 'Designing scalable RESTful APIs, versioning strategies, authentication, and documentation standards.', duration: '3h 30m', category: 'Technical', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'E-Learning' },
  { id: '25', title: 'Time Management Techniques', description: 'Prioritization frameworks, productivity tools, and strategies for managing competing deadlines.', duration: '1h 15m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video' },
  { id: '26', title: 'Business Intelligence Strategy', description: 'Aligning BI initiatives with business goals, selecting tools, and building data-driven cultures.', duration: '3h 00m', category: 'Business', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Document' },
  { id: '27', title: 'Kubernetes for Production', description: 'Production-grade Kubernetes clusters, monitoring, logging, and scaling strategies for enterprise workloads.', duration: '8h 00m', category: 'Technical', provider: 'Linux Foundation', level: 'Advanced', format: 'Instructor-Led' },
  { id: '28', title: 'Unconscious Bias Training', description: 'Recognize and mitigate cognitive biases in hiring, performance reviews, and daily interactions.', duration: '1h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'E-Learning' },
  { id: '29', title: 'Design Thinking Workshop', description: 'Human-centered innovation process: empathize, define, ideate, prototype, and test solutions.', duration: '4h 30m', category: 'Business', provider: 'IDEO U', level: 'Intermediate', format: 'Workshop' },
  { id: '30', title: 'Executive Coaching Fundamentals', description: 'Coaching models, asking powerful questions, and creating accountability for leadership development.', duration: '5h 00m', category: 'Leadership', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Instructor-Led' },
];

function filterByQuery(items: TrainingItem[], query: string): TrainingItem[] {
  // Split query by spaces or commas into individual terms
  const terms = query.toLowerCase().split(/[\\s,]+/).filter(t => t.trim().length > 0);
  
  if (terms.length === 0) return [];

  return items.filter((item) => {
    // Return true if ANY term matches (simulating a vector similarity search)
    return terms.some(q => 
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.provider.toLowerCase().includes(q) ||
      item.level.toLowerCase().includes(q) ||
      item.format.toLowerCase().includes(q)
    );
  });
}

/**
 * Mock RAG search service.
 * Replace the body of this function with a real API call to your RAG backend.
 *
 * Example real implementation:
 * ```
 * const res = await fetch('/api/search', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({ query }),
 * });
 * return res.json();
 * ```
 */
export async function searchTrainings(query: string): Promise<TrainingItem[]> {
  // Simulate network delay (300-800ms)
  await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));

  if (!query.trim()) return [];

  return filterByQuery(MOCK_TRAININGS, query);
}
