// src/council/data/councilData.js
// Central data model for the AICoLegion Council page.
// All year-wise council data lives here — update this file to add real students.
// ─────────────────────────────────────────────────────────────────────────────

// ── Helper: member factory ──────────────────────────────────────────────────
const member = (name, role, team, image = '', social = {}, imageOpts = {}) => ({
  name,
  role,
  image,
  team,
  objectFit: imageOpts.objectFit,
  objectPosition: imageOpts.objectPosition,
  scale: imageOpts.scale,
  transformOrigin: imageOpts.transformOrigin,
  social: {
    linkedin:  social.linkedin  || null,
    github:    social.github    || null,
    instagram: social.instagram || null,
    twitter:   social.twitter   || null,
  },
});

const placeholder = (name, role, team) => member(name, role, team, '');

// ── Council structure for each year ──────────────────────────────────────────
// groupPhoto: path relative to /public/ (or empty string until provided)
// councilName: official name given by the council for that year

export const YEARS = ['2026-27', '2025-26', '2024-25', '2023-24'];

export const councilData = {

  // ═══════════════════════════════════════════════════════════════════════════
  '2026-27': {
    councilName: 'AICoLegion 2026-27',
    groupPhoto:  '/councilphotos/2026-27council.png',
    groupPhotoAlt: '2026-27 AICoLegion Council Group Photograph',
    se: [
      member(
        'Krishna Sahoo',
        'Jr. Tech Officer',
        'TECH TEAM',
        '/memberphotos/krishna.png',
        {
          instagram: 'https://www.instagram.com/krishnasahoo11156/?hl=en',
          github: 'https://github.com/krishnasahoo11156',
          linkedin: 'https://www.linkedin.com/in/krishna-sahoo-b3440537a/',
        },
        { scale: 1.28, objectPosition: 'center 0%', transformOrigin: 'center 15%' }
      ),
      member(
        'Malavya Mankar',
        'Jr. Tech Officer',
        'TECH TEAM',
        '/memberphotos/malavya.png',
        {
          instagram: 'https://www.instagram.com/malavya_1411?igsi=MXAwem1mdzhvYnJrOQ%3D%3D&utm_source=qr',
          github: 'https://github.com/malavya1411',
          linkedin: 'https://www.linkedin.com/in/malavya-mankar-002037382/',
        }
      ),
      member(
        'Nidhi Patil',
        'Jr. Tech Officer',
        'TECH TEAM',
        '/memberphotos/nidhi.png',
        {
          instagram: 'https://www.instagram.com/nidhi.patil_77',
          github: 'https://github.com/nidhipatil57',
          linkedin: 'https://www.linkedin.com/in/nidhi-patil-b726a4376/',
        }
      ),
      member(
        'Wahab Shaikh',
        'Jr. Tech Officer',
        'TECH TEAM',
        '/memberphotos/wahab.png',
        {
          instagram: 'https://www.instagram.com/wahab.s.shaikh/',
          github: 'https://github.com/000wahab000',
          linkedin: 'https://www.linkedin.com/in/wahabshafishaikh/',
        }
      ),
      member(
        'Rishabh Mishra',
        'Jr. Graphics Officer',
        'GRAPHICS TEAM',
        '/memberphotos/rishabh.png',
        {
          instagram: 'https://www.instagram.com/itz_mrishabhh/?hl=en',
          github: 'https://github.com/user-Rishabh',
          linkedin: 'https://www.linkedin.com/in/mrishabh27/',
        }
      ),
      member('Harshad Kukreja', 'Jr. Graphics Officer', 'GRAPHICS TEAM', '/memberphotos/harshad.png'),
      member('Anushree Mendhare', 'Jr. Graphics Officer', 'GRAPHICS TEAM', '/memberphotos/anushree.png'),
      member('Saachee Ludhani', 'Jr. Graphics Officer', 'GRAPHICS TEAM', '/memberphotos/sachee.png'),
      member(
        'Khushbu Poptani',
        'Jr. Graphics Officer',
        'GRAPHICS TEAM',
        '/memberphotos/khusbu.png',
        {
          instagram: 'https://www.instagram.com/_khushbuuuu04?igsi=MTdmcDE2b3R1Z2d5ZQ==',
          linkedin: 'https://www.linkedin.com/in/khushbu-poptani-b4147337a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        }
      ),
      member(
        'Tanmay Shelar',
        'Jr. Public Relations Officer',
        'PR TEAM',
        '/memberphotos/tanmay.png',
        {
          instagram: 'https://www.instagram.com/tanmay._who?igsi=MW42Z3Y2bWVjdWQ4ag==',
          github: 'https://github.com/shelartanmay75-cyber',
          linkedin: 'https://www.linkedin.com/in/tanmay-shelar-517424399?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        }
      ),
      member(
        'Sakshi Gupta',
        'Jr. Public Relations Officer',
        'PR TEAM',
        '/memberphotos/Sakshi.png',
        {
          instagram: 'https://www.instagram.com/sakshi__g_upta/',
          github: 'https://github.com/sakshi8778',
          linkedin: 'https://www.linkedin.com/in/shakshi-gupta-8516ba385',
        }
      ),
      member(
        'Kartik Khabrani',
        'Jr. Public Relations Officer',
        'PR TEAM',
        '/memberphotos/kartik.png',
        {
          linkedin: 'https://www.linkedin.com/in/kartik-khabrani-12547a382?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        }
      ),
      member('Yogesh Khatri', 'Jr. Public Relations Officer', 'PR TEAM', '/memberphotos/yogesh.png'),
      member(
        'Nishika Katariya',
        'Jr. Editor',
        'EDITOR',
        '/memberphotos/nishika.png',
        {
          instagram: 'https://www.instagram.com/_nishika.katariya?igsi=MWlrbTkyOWt6Nngzdw==',
          linkedin: 'https://www.linkedin.com/in/nishika-katariya-087282406?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        }
      ),
    ],
    te: [
      placeholder('Placeholder Member', 'Council President', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Vice President', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Tech Lead', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Asst. Tech Lead', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Creative Director', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'Senior Designer', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'Head of PR', 'PR TEAM'),
      placeholder('Placeholder Member', 'PR Executive', 'PR TEAM'),
      placeholder('Placeholder Member', 'Chief Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Associate Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Secretary', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Core Member', 'CORE TEAM'),
    ],
    be: [
      placeholder('Placeholder Member', 'Senior Advisor', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Lead Advisor', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Senior Dev', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Backend Dev', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Art Director', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'Visual Designer', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Head', 'PR TEAM'),
      placeholder('Placeholder Member', 'Senior Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Advisor', 'CORE TEAM'),
      placeholder('Placeholder Member', 'ML Engineer', 'TECH TEAM'),
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  '2025-26': {
    councilName: 'AICoLegion 2025-26',
    groupPhoto:  '/councilphotos/2025-26council.png',
    groupPhotoAlt: '2025-26 AICoLegion Council Group Photograph',
    se: [
      placeholder('Placeholder Member', 'Council Member', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Tech Member', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Graphics Member', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Member', 'PR TEAM'),
      placeholder('Placeholder Member', 'Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Coordinator', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Developer', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Graphic Artist', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Executive', 'PR TEAM'),
      placeholder('Placeholder Member', 'Content Writer', 'EDITOR'),
    ],
    te: [
      placeholder('Placeholder Member', 'President', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Secretary', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Tech Lead', 'TECH TEAM'),
      placeholder('Placeholder Member', 'UI/UX Designer', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Coordinator', 'PR TEAM'),
      placeholder('Placeholder Member', 'Lead Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Member', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Backend Dev', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Illustrator', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'Associate Editor', 'EDITOR'),
    ],
    be: [
      placeholder('Placeholder Member', 'Senior Advisor', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Senior Tech Lead', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Senior Designer', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'Senior PR', 'PR TEAM'),
      placeholder('Placeholder Member', 'Senior Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Advisor', 'CORE TEAM'),
      placeholder('Placeholder Member', 'ML Engineer', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Art Director', 'GRAPHICS TEAM'),
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  '2024-25': {
    councilName: 'AICoLegion 2024-25',
    groupPhoto:  '/councilphotos/2024-25council.png',
    groupPhotoAlt: '2024-25 AICoLegion Council Group Photograph',
    se: [
      placeholder('Placeholder Member', 'Council Member', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Tech Member', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Graphics Member', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Member', 'PR TEAM'),
      placeholder('Placeholder Member', 'Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Junior Core', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Junior Dev', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Junior Designer', 'GRAPHICS TEAM'),
    ],
    te: [
      placeholder('Placeholder Member', 'President', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Vice President', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Tech Lead', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Creative Head', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Head', 'PR TEAM'),
      placeholder('Placeholder Member', 'Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Member', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Developer', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Graphic Designer', 'GRAPHICS TEAM'),
    ],
    be: [
      placeholder('Placeholder Member', 'Senior Advisor', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Tech Advisor', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Design Advisor', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Advisor', 'PR TEAM'),
      placeholder('Placeholder Member', 'Editorial Advisor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Lead', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Senior Dev', 'TECH TEAM'),
    ],
  },

  // ═══════════════════════════════════════════════════════════════════════════
  '2023-24': {
    councilName: 'AICoLegion 2023-24',
    groupPhoto:  '/councilphotos/2023-24council.png',
    groupPhotoAlt: '2023-24 AICoLegion Council Group Photograph',
    se: [
      placeholder('Placeholder Member', 'Founding Member', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Tech Pioneer', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Design Pioneer', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Pioneer', 'PR TEAM'),
      placeholder('Placeholder Member', 'Editorial Pioneer', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Member', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Junior Dev', 'TECH TEAM'),
    ],
    te: [
      placeholder('Placeholder Member', 'Founding President', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Founding Secretary', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Lead Developer', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Creative Lead', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'PR Lead', 'PR TEAM'),
      placeholder('Placeholder Member', 'Chief Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Organizer', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Developer', 'TECH TEAM'),
    ],
    be: [
      placeholder('Placeholder Member', 'Founding Advisor', 'CORE TEAM'),
      placeholder('Placeholder Member', 'Senior Tech', 'TECH TEAM'),
      placeholder('Placeholder Member', 'Senior Designer', 'GRAPHICS TEAM'),
      placeholder('Placeholder Member', 'Senior PR', 'PR TEAM'),
      placeholder('Placeholder Member', 'Senior Editor', 'EDITOR'),
      placeholder('Placeholder Member', 'Core Mentor', 'CORE TEAM'),
    ],
  },
};

// ── Constants ────────────────────────────────────────────────────────────────
export const ACADEMIC_COUNCILS = [
  { key: 'se', label: 'SE Council' },
  { key: 'te', label: 'TE Council' },
  { key: 'be', label: 'BE Council' },
];

export const TEAM_FILTERS = [
  { key: 'ALL',           label: 'All' },
  { key: 'CORE TEAM',     label: 'Core Team' },
  { key: 'TECH TEAM',     label: 'Tech Team' },
  { key: 'GRAPHICS TEAM', label: 'Graphics Team' },
  { key: 'PR TEAM',       label: 'PR Team' },
  { key: 'EDITOR',        label: 'Editor' },
];
