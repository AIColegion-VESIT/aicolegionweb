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
    faculty: [
      member(
        'Dr. Anjali Yeole',
        'Faculty Incharge',
        'FACULTY',
        '/facultyphotos/anjalimam.png',
        {
          linkedin: 'https://www.linkedin.com/in/dr-anjali-yeole-b03061162/',
        }
      ),
      member(
        'Sangeeta Oswal',
        'Faculty Incharge',
        'FACULTY',
        '/facultyphotos/sangeetamam.png',
        {
          linkedin: 'https://www.linkedin.com/in/sangeeta-oswal-3ab31558/',
        }
      ),
    ],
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
      member(
        'Nidhi Salian',
        'Secretary',
        'CORE TEAM',
        '/memberphotos/nidhi_s.png',
        {
          instagram: 'https://www.instagram.com/nidxo_xo/',
          github: 'https://github.com/Nidhis21',
          linkedin: 'http://www.linkedin.com/in/nidhi-salian-7b9807377',
        }
      ),
      member(
        'Shreya Dandekar',
        'Deputy Secretary',
        'CORE TEAM',
        '/memberphotos/shreya.png',
        {
          instagram: 'https://www.instagram.com/shreyadandekar_?igsh=MWFnNm5wbG9vOGZsMg==',
          github: 'https://github.com/shreyadandekar',
          linkedin: 'http://www.linkedin.com/in/shreya-dandekar-654654324',
        }
      ),
      member(
        'Unnati Rane',
        'Treasurer',
        'CORE TEAM',
        '/memberphotos/unnati.png',
        {
          instagram: 'https://www.instagram.com/unnatiiiii._?igsh=ZzMwMHd6cnBudzJp',
          github: 'https://github.com/UnnatiRane12',
          linkedin: 'https://www.linkedin.com/in/unnati-rane-1aaaa6276?utm_source=share_via&utm_content=profile&utm_medium=member_android',
        }
      ),
      member(
        'Puneet Dhongade',
        'Sr. Technical Officer',
        'TECH TEAM',
        '/memberphotos/puneet.png',
        {
          instagram: 'https://www.instagram.com/pd_8068/',
          github: 'https://github.com/Puneet-26',
          linkedin: 'http://www.linkedin.com/in/puneet-dhongade-6a9394370',
        }
      ),
      member(
        'Soumya Naik',
        'Sr. Technical Officer',
        'TECH TEAM',
        '/memberphotos/soumya.png',
        {
          instagram: 'https://www.instagram.com/ft.soumyanaik/?hl=en',
          linkedin: 'https://www.linkedin.com/in/soumya-naik-542140372/',
        }
      ),
      member(
        'Prisha Sharma',
        'Sr. Graphics Officer',
        'GRAPHICS TEAM',
        '/memberphotos/prisha.png',
        {
          instagram: 'https://www.instagram.com/prishaashawarmaa/',
          github: 'https://github.com/prishaksharma-lab',
          linkedin: 'https://www.linkedin.com/in/prisha-sharma-1683ab321/',
        }
      ),
      member(
        'Hiya Lohana',
        'Sr. Graphics Officer',
        'GRAPHICS TEAM',
        '/memberphotos/hiya.png',
        {
          instagram: 'https://www.instagram.com/hiya_lohana/',
          github: 'https://github.com/Hiya-lohana',
          linkedin: 'https://www.linkedin.com/in/hiya-lohana',
        }
      ),
      member(
        'Tooba Siddeeqah',
        'Sr. Public Relations Officer',
        'PR TEAM',
        '/memberphotos/tooba.png',
        {
          instagram: 'https://www.instagram.com/toobandbeyond/',
          linkedin: 'https://www.linkedin.com/in/tooba-siddeeqah-827484387/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BuVP2cQUfRp6kADHRbyUL0A%3D%3D',
        }
      ),
      member(
        'Shriya Narvekar',
        'Sr. Public Relations Officer',
        'PR TEAM',
        '/memberphotos/shriya.png',
        {
          instagram: 'https://www.instagram.com/shriya__narvekar/',
          linkedin: 'https://www.linkedin.com/in/shriyanarvekar/?lipi=urn%3Ali%3Apage%3Ad_flagship3_feed%3BuVP2cQUfRp6kADHRbyUL0A%3D%3D',
        }
      ),
      member(
        'Garima Kriplani',
        'Sr. Editor',
        'EDITOR',
        '/memberphotos/garima.png',
        {
          instagram: 'https://www.instagram.com/garima.kriplani?igsh=MXN6NmwwNGN5MG54',
        }
      ),
    ],
    be: [
      member(
        'Aarya Gharmalkar',
        'President',
        'CORE TEAM',
        '/memberphotos/aarya.png',
        {
          github: 'http://github.com/aaryagharmalkar',
          linkedin: 'https://www.linkedin.com/in/aarya-gharmalkar-007082307?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        }
      ),
      member(
        'Nishad Shirodkar',
        'Vice President',
        'CORE TEAM',
        '/memberphotos/nishad.png',
        {
          github: 'http://github.com/NishadShirodkar',
          linkedin: 'https://www.linkedin.com/in/nishad-shirodkar-2a8605356?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app',
        }
      ),
      member(
        'Sagar Jadhav',
        'Technical Head',
        'TECH TEAM',
        '/memberphotos/sagar.png',
        {
          github: 'https://github.com/SagarJadhav007',
          linkedin: 'https://www.linkedin.com/in/SagarJadhav001/',
        }
      ),
      member(
        'Yash Bade',
        'Public Relations Head',
        'PR TEAM',
        '/memberphotos/yash.png',
        {
          instagram: 'https://www.instagram.com/yash.b_05/',
          linkedin: 'https://www.linkedin.com/in/yashb05',
        }
      ),
      member(
        'Sarvesh Rakte',
        'Graphics Head',
        'GRAPHICS TEAM',
        '/memberphotos/sarvesh.png',
        {
          instagram: 'https://www.instagram.com/saru_7125/',
          github: 'https://github.com/Sarvesh7125',
          linkedin: 'https://www.linkedin.com/in/sarvesh-rakte/',
        }
      ),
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
  { key: 'faculty', label: 'Faculty Incharge' },
  { key: 'be',      label: 'BE Council' },
  { key: 'te',      label: 'TE Council' },
  { key: 'se',      label: 'SE Council' },
];

export const TEAM_FILTERS = [
  { key: 'ALL',           label: 'All' },
  { key: 'CORE TEAM',     label: 'Core Team' },
  { key: 'TECH TEAM',     label: 'Tech Team' },
  { key: 'GRAPHICS TEAM', label: 'Graphics Team' },
  { key: 'PR TEAM',       label: 'PR Team' },
  { key: 'EDITOR',        label: 'Editor' },
];
