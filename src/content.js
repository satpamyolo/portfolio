// All page text and links live here so every design shows the same content.

export const PROFILE = {
  name: 'Yohanes Satria Pamungkas',
  first: 'Yohanes',
  role: 'Security engineer · DevOps & cloud',
  intro:
    "I build and run small production systems end to end: the app, the pipeline that ships it, and the security checks around both. Everything below is live in production.",
  open: 'Open to DevOps, cloud and DevSecOps roles',
  email: 'yohanesstrp@gmail.com',
};

export const LINKS = {
  email: 'mailto:yohanesstrp@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yohanes-satria-pamungkas',
  github: 'https://github.com/satpamyolo',
};

// WWWTS is a private product: link its website only, never its code or how it works.
export const PROJECTS = [
  {
    id: 'wwwts',
    title: 'WWWTS',
    tagline: 'An AI image studio for brand campaigns.',
    role: 'Sole engineer: product, infrastructure, operations',
    status: 'In production · private, invite-only team',
    stack: null,
    link: { label: 'wwwts.net', href: 'https://wwwts.net' },
    summary:
      'A creative team describes a scene in plain words and gets back a finished, on-brand campaign image in one of its house styles, ready for social or print, in minutes instead of a long brief-and-revise loop.',
    lead: "I designed and built it alone and run it in production. The parts I'm proudest of are the ones users never see:",
    points: [
      ['Accounts and roles.', 'Invite-only access, with separate permissions for admins, style editors and members.'],
      ['Usage that pays for itself.', 'Credit-based billing with monthly limits and top-ups, and every charge recorded in a ledger. Failed jobs are refunded automatically.'],
      ['Cost visibility.', 'An admin dashboard showing spend and usage per member, per day.'],
      ['Shipped safely.', 'Every change goes through automated linting, type checks and end-to-end browser tests before it reaches users. Error reports are scrubbed of personal data.'],
    ],
    images: [
      { src: '/work/wide-soft-serene.webp', alt: 'Friends sharing pastry in a rose-pink café, made with WWWTS' },
      { src: '/work/tall-night-mode.webp', alt: 'Woman at a street-food cart on a rainy night, made with WWWTS' },
      { src: '/work/tall-pop-comedy.webp', alt: 'Man leaping with a yellow suitcase in an airport, made with WWWTS' },
    ],
  },
  {
    id: 'liturgy',
    title: 'Liturgy Slides Bot',
    tagline: 'Sunday liturgy documents to presentation slides, through a Telegram chat.',
    role: 'Built and operated',
    status: 'In production',
    stack: 'AWS Lambda · ECR · Docker · Python · GitHub Actions',
    link: { label: 'satpamyolo/pptgen', href: 'https://github.com/satpamyolo/pptgen' },
    summary:
      "Send the week's Sunday liturgy Word document to a Telegram bot and get back a 16:9 PowerPoint deck with liturgical covers and balanced, readable type. No more retyping the readings into slides by hand.",
    flow: ['Telegram', 'Lambda URL', 'LibreOffice in container', 'python-pptx', 'Telegram'],
    points: [
      ['Zero idle cost.', 'A container-image Lambda behind a function URL: it costs nothing between Sundays.'],
      ['Reproducible images.', 'Built for linux/amd64, pushed to ECR and deployed by immutable digest, so what was tested is what runs.'],
      ['Hands-off releases.', 'A git push builds, tests, pushes and updates the function with no manual step.'],
    ],
  },
  {
    id: 'site',
    title: 'This site',
    tagline: 'A small site with a real delivery pipeline behind it.',
    role: 'Built and operated',
    status: 'In production',
    stack: 'React · Vite · Nginx · Docker · GHCR · EC2',
    link: { label: 'satpamyolo/portfolio', href: 'https://github.com/satpamyolo/portfolio' },
    summary:
      'Deliberately boring to run. The page is static, served by Nginx from a two-stage Docker image. A push to main is the only way anything reaches the server.',
    flow: ['git push', 'Gitleaks', 'npm audit', 'build', 'GHCR', 'Trivy', 'EC2'],
    points: [
      ['Secrets checked first.', 'Gitleaks scans the full history before anything is built.'],
      ['Images scanned.', 'Trivy reports critical and high CVEs on the published image.'],
      ['Deploy by pull.', 'The server pulls the new image and recreates only this container; other services on the host keep running.'],
    ],
  },
];

export const CERTS = [
  ['Certified AI Security Professional (CAISP)', 'Practical DevSecOps'],
  ['Certified DevSecOps Professional (CDP)', 'Practical DevSecOps'],
  ['CCNAv7: Introduction to Networks', 'Cisco Networking Academy'],
  ['Python 101 for Data Science', 'IBM'],
];

export const ext = { target: '_blank', rel: 'noreferrer' };
