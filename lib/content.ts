// Everything the site says lives here, so the board can update it each year without touching layout code.
// Source: hsbsecommunity.com (October 2026).

export const org = {
  name: "Harvard Society of Black Scientists and Engineers",
  short: "HSBSE",
  founded: 2005,
  email: "harvard.hsbse@gmail.com",
  instagram: "https://www.instagram.com/_hsbse/",
  linkedin: "https://www.linkedin.com/company/harvardsbse/",
  sponsorPacket: "https://drive.google.com/file/d/1C_s6EKDmoz6cRrrpE8NRuwfBlI4vUv5T/view?usp=sharing",
  alumniForm: "https://forms.gle/7Z7EhWbDq7RMuZcy7",
  mission:
    "We empower Black students in STEM by building a community where members can succeed academically, professionally, and mentally. Black students belong in STEM spaces, and they excel in them.",
  history:
    "Founded in 2005, HSBSE has spent two decades building belonging and unity among Black scientists and engineers at Harvard.",
};

export const pages = [
  { href: "/about/", label: "About" },
  { href: "/leadership/", label: "Leadership" },
  { href: "/gallery/", label: "Gallery" },
  { href: "/alumni/", label: "Alumni" },
  { href: "/sponsors/", label: "Sponsors" },
  { href: "/contact-us/", label: "Contact" },
];

// Each program is drawn as a periodic-table tile, a nod to the Hs B Se merch design.
export const programs = [
  {
    symbol: "Mn",
    number: 1,
    name: "Mentorship",
    body: "Upperclassmen pair with first-years for course planning, research leads, and honest advice.",
    image: "/img/gallery/IMG_6232.jpg",
  },
  {
    symbol: "Ns",
    number: 2,
    name: "NSBE",
    body: "Our NSBE senators connect members to regional conferences and the national network.",
    image: "/img/gallery/IMG_6236.jpg",
  },
  {
    symbol: "Pp",
    number: 3,
    name: "Pre-professional",
    body: "Resume reviews, recruiting prep, and site visits with partners across tech, finance, and research.",
    image: "/img/gallery/IMG_6224.jpg",
  },
  {
    symbol: "Sp",
    number: 4,
    name: "Sponsor events",
    body: "Coffee chats and info sessions where members meet engineers and recruiters face to face.",
    image: "/img/about/feature.jpg",
  },
  {
    symbol: "Mx",
    number: 5,
    name: "NSBE mixers",
    body: "Socials with NSBE chapters at other Boston-area schools.",
    image: "/img/gallery/IMG_6231.jpg",
  },
  {
    symbol: "Sb",
    number: 6,
    name: "Study breaks",
    body: "Food, music, and a room full of people who get it, usually right before midterms.",
    image: "/img/gallery/IMG_6223.jpg",
  },
];

export type Member = {
  name: string;
  year: string;
  role: string;
  field: string;
  photo: string;
};

export const board: Member[] = [
  { name: "Esam Abdelaziz", year: "'28", role: "President", field: "Computer Science & Math", photo: "/img/board/esam.jpg" },
  { name: "Wesley Ekes", year: "'28", role: "Vice President", field: "Computer Science & Economics", photo: "/img/board/wesley.jpg" },
  { name: "Yerosen Daba", year: "'28", role: "Secretary", field: "Biomedical Engineering", photo: "/img/board/yerosen.jpg" },
  { name: "Philipos Alebachew", year: "'29", role: "Treasurer", field: "Electrical Engineering & Philosophy", photo: "/img/board/philipos.jpg" },
  { name: "Anthony Bynum", year: "'28", role: "NSBE Senator", field: "Mechanical Engineering", photo: "/img/board/anthony.jpg" },
  { name: "Drake Hollins", year: "'28", role: "NSBE Senator", field: "Biomedical Engineering", photo: "/img/board/drake.jpg" },
  {
    name: "Fikayo Tosin-Oni",
    year: "'28",
    role: "Pre-Med Rep",
    field: "Chemical & Physical Biology and Computer Science",
    photo: "/img/board/fikayo.jpg",
  },
  { name: "Qalkidan Aklog", year: "'28", role: "Engineering Rep", field: "Environmental Science & Engineering", photo: "/img/board/qalkidan.jpg" },
  { name: "Reem Elsaim", year: "'28", role: "Mentorship Chair", field: "Integrative Biology", photo: "/img/board/reem.jpg" },
  { name: "Tiyana Mattox", year: "'28", role: "Social Chair", field: "Mechanical Engineering", photo: "/img/board/tiyana.jpg" },
];

export const openSeats = ["Senior Representatives", "Freshman Representatives"];

export const sponsors = [
  { name: "Jane Street", logo: "/img/sponsors/jane-street.png", url: "https://www.janestreet.com" },
  { name: "Hudson River Trading", logo: "/img/sponsors/hrt.png", url: "https://www.hudsonrivertrading.com" },
  { name: "Bloomberg", logo: "/img/sponsors/bloomberg.png", url: "https://www.bloomberg.com/company" },
  { name: "Vertex", logo: "/img/sponsors/vertex.png", url: "https://www.vrtx.com" },
  { name: "Capital One", logo: "/img/sponsors/capital-one.png", url: "https://www.capitalone.com" },
  { name: "UKG", logo: "/img/sponsors/ukg.png", url: "https://www.ukg.com" },
];

export const gallery = [
  { src: "/img/about/board-group.jpg", alt: "HSBSE members in formal wear at the end-of-year banquet", w: 1600, h: 1067 },
  { src: "/img/gallery/IMG_6224.jpg", alt: "Members on stage during a visit to Google", w: 1320, h: 1299 },
  { src: "/img/gallery/IMG_6231.jpg", alt: "Members in matching HSBSE sweatshirts in front of a mural", w: 1320, h: 901 },
  { src: "/img/about/home.jpg", alt: "Members at a conference in front of a partner sponsor wall", w: 1600, h: 2133 },
  { src: "/img/gallery/IMG_6233.jpg", alt: "Students touring a biology lab", w: 1320, h: 862 },
  { src: "/img/gallery/IMG_6223.jpg", alt: "Members gathered on couches at an offsite visit", w: 1320, h: 1302 },
  { src: "/img/about/feature.jpg", alt: "Group photo in front of the Google logo", w: 1200, h: 797 },
  { src: "/img/gallery/IMG_6232.jpg", alt: "Members at a study break in a dining hall", w: 1320, h: 817 },
  { src: "/img/gallery/IMG_6236.jpg", alt: "Members outside a Harvard building on a fall day", w: 1320, h: 929 },
  { src: "/img/about/history.jpg", alt: "Two members smiling at an HSBSE event", w: 1200, h: 800 },
  { src: "/img/about/mission.jpg", alt: "A speaker talking with students after a presentation", w: 1200, h: 800 },
];

// Anchor id for a board member, e.g. "Philipos Alebachew" -> "philipos-alebachew".
export const slug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");
