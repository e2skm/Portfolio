// Every image placed in src/assets/certificates/<folder>/ is picked up automatically
// at build time -- add a file, rebuild, and it appears on the site.
//
// To control the title of a certificate, add an entry to `titleOverrides` (key = file
// name without extension). To attach a link (e.g. a Credly/verification URL), add it
// to `links`. To change a section name or its order, edit `categories`.

const modules = import.meta.glob('../assets/certificates/**/*.{webp,png,jpg,jpeg}', {
  eager: true,
  query: '?url',
  import: 'default',
})

export const categories = [
  { id: 'aws-certified', label: 'AWS Certified', issuer: 'Amazon Web Services', featured: true },
  { id: 'google-coursera', label: 'Google & Coursera', issuer: 'Google via Coursera' },
  { id: 'praesignis', label: 'Praesignis', issuer: 'Praesignis' },
  { id: 'aws-simulearn', label: 'AWS SimuLearn', issuer: 'AWS Training & Certification' },
  { id: 'aws-educate', label: 'AWS Educate', issuer: 'AWS Educate' },
  { id: 'udemy', label: 'Udemy', issuer: 'Udemy' },
]

const titleOverrides = {
  'aws-certified-solutions-architect-associate': 'AWS Certified Solutions Architect – Associate',
  'aws-cloud-practitioner-certificate': 'AWS Certified Cloud Practitioner',
  'google-data-analytics-professional-certificate-v-3': 'Google Data Analytics Professional Certificate',
  'cloud-data-solutions-accelerator': 'Cloud Data Solutions Accelerator',
  'aws-educate-introduction-to-cloud-101': 'Introduction to Cloud 101',
  'aws-command-line-interface-aws-cli-getting-started': 'AWS Command Line Interface (AWS CLI): Getting Started',
  'lab-troubleshooting-iam-access-issues-assessment-version': 'Lab: Troubleshooting IAM Access Issues (Assessment Version)',
  'lab-monitoring-micro-service-architectures-with-aws-x-ray-and-amazon-cloudwatch': 'Lab: Monitoring Microservice Architectures with AWS X-Ray and Amazon CloudWatch',
  'lab-audit-aws-resources-with-aws-systems-manager-and-aws-config': 'Lab: Audit AWS Resources with AWS Systems Manager and AWS Config',
  'meeting-simulator-resilient-and-compliant-loan-processing-applications': 'Meeting Simulator: Resilient and Compliant Loan Processing Applications',
  'event-driven-architecture-with-amazon-api-gateway-amazon-eventbridge-and-aws-lambda': 'Event-Driven Architecture with Amazon API Gateway, Amazon EventBridge and AWS Lambda',
  'aws-solutions-architect-designing-a-compliant-secure-and-governed-architecture': 'AWS Solutions Architect: Designing a Compliant, Secure and Governed Architecture',
}

// Shown first within their section, in this order
const pinned = ['aws-certified-solutions-architect-associate', 'aws-cloud-practitioner-certificate']

const links = {
  'google-data-analytics-professional-certificate-v-3': {
    label: 'Badge PDF',
    href: 'documents/google-data-analytics-badge.pdf',
  },
}

const acronyms = { aws: 'AWS', ai: 'AI', cli: 'CLI', iam: 'IAM', api: 'API', ml: 'ML', cloudwatch: 'CloudWatch', cloudformation: 'CloudFormation', cloudfront: 'CloudFront', eventbridge: 'EventBridge', x: 'X', ray: 'Ray' }
const small = new Set(['a', 'an', 'and', 'the', 'of', 'to', 'in', 'for', 'with', 'on', 'or'])

function prettify(slug, categoryId) {
  let s = slug.replace(/-certificate$/, '')
  if (categoryId === 'aws-educate') s = s.replace(/^aws-educate-/, '')
  if (categoryId === 'aws-simulearn') s = s.replace(/^aws-simulearn-/, '')
  return s
    .split('-')
    .map((w, i) => {
      if (acronyms[w]) return acronyms[w]
      if (i > 0 && small.has(w)) return w
      return w.charAt(0).toUpperCase() + w.slice(1)
    })
    .join(' ')
    .replace('X Ray', 'X-Ray')
    .replace('Aws Cli', 'AWS CLI')
}

const order = new Map(categories.map((c, i) => [c.id, i]))

export const certificates = Object.entries(modules)
  .map(([path, src]) => {
    const [, categoryId, file] = path.match(/certificates\/([^/]+)\/([^/]+)\.[a-z]+$/)
    return {
      id: `${categoryId}/${file}`,
      categoryId,
      title: titleOverrides[file] || prettify(file, categoryId),
      file,
      src,
      link: links[file],
    }
  })
  .sort(
    (a, b) =>
      (order.get(a.categoryId) ?? 99) - (order.get(b.categoryId) ?? 99) ||
      (pinned.indexOf(a.file) + 1 || 99) - (pinned.indexOf(b.file) + 1 || 99) ||
      a.title.localeCompare(b.title)
  )
