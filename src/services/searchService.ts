import { TrainingItem } from '../types';

const MOCK_TRAININGS: TrainingItem[] = [
  { id: '1', title: 'Leadership Fundamentals', description: 'Core principles of effective leadership including communication, delegation, and strategic thinking.', duration: '2h 30m', category: 'Leadership', provider: 'Cornerstone Learning', level: 'Beginner', format: 'E-Learning', language: 'English', subtitles: 'English, Spanish' },
  { id: '2', title: 'Advanced Project Management', description: 'Deep dive into agile methodologies, risk management, and stakeholder alignment for complex projects.', duration: '4h 15m', category: 'Project Management', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Video', language: 'English', subtitles: 'None' },
  { id: '3', title: 'Data Analytics with Python', description: 'Hands-on training covering pandas, numpy, and data visualization techniques for business insights.', duration: '6h 00m', category: 'Technical', provider: 'DataCamp', level: 'Intermediate', format: 'E-Learning', language: 'English', subtitles: 'English, French' },
  { id: '4', title: 'Effective Communication Skills', description: 'Improve verbal and written communication for professional settings, presentations, and remote teams.', duration: '1h 45m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video', language: 'Spanish', subtitles: 'English' },
  { id: '5', title: 'Cybersecurity Essentials', description: 'Understanding threat landscapes, security protocols, and best practices for organizational security.', duration: '3h 00m', category: 'IT Security', provider: 'CyberArk Academy', level: 'Intermediate', format: 'E-Learning', language: 'English', subtitles: 'English, German' },
  { id: '6', title: 'Diversity & Inclusion Workshop', description: 'Interactive workshop on building inclusive teams and understanding unconscious bias in the workplace.', duration: '2h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Workshop', language: 'English', subtitles: 'None' },
  { id: '7', title: 'Cloud Architecture on Azure', description: 'Design and deploy scalable cloud solutions using Azure services, networking, and identity management.', duration: '8h 00m', category: 'Technical', provider: 'Microsoft Learn', level: 'Advanced', format: 'Instructor-Led', language: 'English', subtitles: 'English, French, German' },
  { id: '8', title: 'Financial Planning for Managers', description: 'Budgeting, forecasting, and financial reporting skills for department-level management decisions.', duration: '3h 30m', category: 'Finance', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'E-Learning', language: 'French', subtitles: 'English' },
  { id: '9', title: 'Conflict Resolution Strategies', description: 'Techniques for mediating disputes, managing difficult conversations, and building consensus in teams.', duration: '1h 30m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video', language: 'English', subtitles: 'Spanish' },
  { id: '10', title: 'Machine Learning Fundamentals', description: 'Introduction to supervised and unsupervised learning, neural networks, and model evaluation techniques.', duration: '5h 00m', category: 'Technical', provider: 'Coursera', level: 'Intermediate', format: 'E-Learning', language: 'English', subtitles: 'English, Hindi' },
  { id: '11', title: 'Agile Scrum Master Certification Prep', description: 'Comprehensive preparation for the Professional Scrum Master (PSM I) certification exam.', duration: '10h 00m', category: 'Project Management', provider: 'Scrum.org', level: 'Intermediate', format: 'E-Learning', language: 'English', subtitles: 'None' },
  { id: '12', title: 'Public Speaking Masterclass', description: 'Overcome stage fright, structure compelling narratives, and deliver impactful presentations.', duration: '2h 15m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'Video', language: 'English', subtitles: 'English' },
  { id: '13', title: 'Power BI Data Visualization', description: 'Create interactive dashboards and reports using Power BI for data-driven decision making.', duration: '4h 00m', category: 'Technical', provider: 'Microsoft Learn', level: 'Beginner', format: 'E-Learning', language: 'English', subtitles: 'English, Spanish' },
  { id: '14', title: 'Change Management Excellence', description: 'Frameworks for leading organizational change, including ADKAR and Kotter\'s 8-step model.', duration: '3h 00m', category: 'Leadership', provider: 'Prosci', level: 'Advanced', format: 'Instructor-Led', language: 'English', subtitles: 'None' },
  { id: '15', title: 'GDPR Compliance Training', description: 'Essential data protection regulations, individual rights, and organizational obligations under GDPR.', duration: '1h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Document', language: 'English', subtitles: 'German, French' },
  { id: '16', title: 'React & TypeScript Development', description: 'Modern front-end development with React hooks, TypeScript patterns, and component architecture.', duration: '7h 00m', category: 'Technical', provider: 'Pluralsight', level: 'Advanced', format: 'E-Learning', language: 'English', subtitles: 'English' },
  { id: '17', title: 'Negotiation Skills for Business', description: 'Win-win negotiation techniques, BATNA analysis, and strategic concession planning.', duration: '2h 00m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'Video', language: 'Spanish', subtitles: 'English, Spanish' },
  { id: '18', title: 'SQL Database Administration', description: 'Advanced SQL queries, performance tuning, indexing strategies, and database maintenance best practices.', duration: '5h 30m', category: 'Technical', provider: 'Cornerstone Learning', level: 'Advanced', format: 'E-Learning', language: 'English', subtitles: 'None' },
  { id: '19', title: 'Emotional Intelligence at Work', description: 'Develop self-awareness, empathy, and social skills to improve workplace relationships and performance.', duration: '1h 45m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video', language: 'English', subtitles: 'English' },
  { id: '20', title: 'DevOps Pipeline Automation', description: 'CI/CD pipelines, infrastructure as code, containerization with Docker, and Kubernetes orchestration.', duration: '6h 00m', category: 'Technical', provider: 'Cornerstone Learning', level: 'Advanced', format: 'E-Learning', language: 'English', subtitles: 'None' },
  { id: '21', title: 'Customer Experience Design', description: 'Journey mapping, persona creation, and service design principles for exceptional customer experiences.', duration: '3h 15m', category: 'Business', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'Workshop', language: 'English', subtitles: 'English' },
  { id: '22', title: 'Workplace Safety Fundamentals', description: 'OSHA compliance, hazard identification, emergency procedures, and safety culture development.', duration: '2h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'E-Learning', language: 'English', subtitles: 'Spanish' },
  { id: '23', title: 'Strategic Thinking Workshop', description: 'Develop strategic mindset through scenario planning, competitive analysis, and long-term vision creation.', duration: '4h 00m', category: 'Leadership', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Instructor-Led', language: 'English', subtitles: 'None' },
  { id: '24', title: 'API Design & REST Best Practices', description: 'Designing scalable RESTful APIs, versioning strategies, authentication, and documentation standards.', duration: '3h 30m', category: 'Technical', provider: 'Cornerstone Learning', level: 'Intermediate', format: 'E-Learning', language: 'English', subtitles: 'English' },
  { id: '25', title: 'Time Management Techniques', description: 'Prioritization frameworks, productivity tools, and strategies for managing competing deadlines.', duration: '1h 15m', category: 'Soft Skills', provider: 'Cornerstone Learning', level: 'Beginner', format: 'Video', language: 'English', subtitles: 'French' },
  { id: '26', title: 'Business Intelligence Strategy', description: 'Aligning BI initiatives with business goals, selecting tools, and building data-driven cultures.', duration: '3h 00m', category: 'Business', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Document', language: 'English', subtitles: 'None' },
  { id: '27', title: 'Kubernetes for Production', description: 'Production-grade Kubernetes clusters, monitoring, logging, and scaling strategies for enterprise workloads.', duration: '8h 00m', category: 'Technical', provider: 'Linux Foundation', level: 'Advanced', format: 'Instructor-Led', language: 'English', subtitles: 'English, Spanish' },
  { id: '28', title: 'Unconscious Bias Training', description: 'Recognize and mitigate cognitive biases in hiring, performance reviews, and daily interactions.', duration: '1h 00m', category: 'HR & Compliance', provider: 'Cornerstone Learning', level: 'Beginner', format: 'E-Learning', language: 'Spanish', subtitles: 'English, German' },
  { id: '29', title: 'Design Thinking Workshop', description: 'Human-centered innovation process: empathize, define, ideate, prototype, and test solutions.', duration: '4h 30m', category: 'Business', provider: 'IDEO U', level: 'Intermediate', format: 'Workshop', language: 'English', subtitles: 'None' },
  { id: '30', title: 'Executive Coaching Fundamentals', description: 'Coaching models, asking powerful questions, and creating accountability for leadership development.', duration: '5h 00m', category: 'Leadership', provider: 'Cornerstone Learning', level: 'Advanced', format: 'Instructor-Led', language: 'English', subtitles: 'English' },
];

function filterByQuery(items: TrainingItem[], query: string): TrainingItem[] {
  const terms = query.toLowerCase().split(/[\s,]+/).filter(t => t.trim().length > 0);
  if (terms.length === 0) return [];
  return items.filter((item) =>
    terms.some(q =>
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      item.provider.toLowerCase().includes(q) ||
      item.level.toLowerCase().includes(q) ||
      item.format.toLowerCase().includes(q)
    )
  );
}

/**
 * Lightweight script/language detector for the query text.
 * In a real backend this would be a proper language-detection model.
 * Returns a display name that matches the `language` field in TrainingItem.
 */
function detectQueryLanguage(query: string): string {
  if (/[\u0600-\u06FF]/.test(query))    return 'Arabic';
  if (/[\u4E00-\u9FFF]/.test(query))    return 'Chinese';
  if (/[\u3040-\u30FF]/.test(query))    return 'Japanese';
  if (/[\u0900-\u097F]/.test(query))    return 'Hindi';
  if (/[ñáéíóúü]/i.test(query))         return 'Spanish';
  if (/[àâçèéêëîïôùûüÿ]/i.test(query)) return 'French';
  if (/[äöüß]/i.test(query))            return 'German';
  if (/[ãõção]/i.test(query))           return 'Portuguese';
  return 'English';
}

export interface SearchResponse {
  results: TrainingItem[];
  detectedLanguage: string;
}

/**
 * Mock RAG search service.
 * Replace the body with a real API call — the real backend should return
 * `{ results, detectedLanguage }` so the frontend can pre-set the language filter.
 *
 * Example real implementation:
 * ```
 * const res = await fetch('/api/search', {
 *   method: 'POST',
 *   headers: { 'Content-Type': 'application/json' },
 *   body: JSON.stringify({ query }),
 * });
 * return res.json() as SearchResponse;
 * ```
 */
export async function searchTrainings(query: string): Promise<SearchResponse> {
  await new Promise((resolve) => setTimeout(resolve, 300 + Math.random() * 500));
  if (!query.trim()) return { results: [], detectedLanguage: 'English' };
  return {
    results: filterByQuery(MOCK_TRAININGS, query),
    detectedLanguage: detectQueryLanguage(query),
  };
}
