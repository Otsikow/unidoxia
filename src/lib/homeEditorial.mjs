export const agentSignupJourney = "/agents/onboarding?next=%2Fauth%2Fsignup%3Frole%3Dagent";

export const homePartnerships = [
  {
    audience: "For education agents",
    title: "Work with us as an agent.",
    text: "If you advise students on studying abroad, find out how to work with UniDoxia on course choices and applications.",
    label: "Become a recruitment partner",
    href: agentSignupJourney,
    image: "education-guidance",
    alt: "A tutor and adult learners discussing their work in a bright university library",
  },
  {
    audience: "For universities & colleges",
    title: "Recruit international students.",
    text: "Tell us about your courses, entry requirements and recruitment plans. We can discuss whether UniDoxia is a suitable recruitment partner for your institution.",
    label: "Partner with UniDoxia",
    href: "/partnership",
    image: "campus-life",
    alt: "Students walking beside a university building and flowering campus gardens",
  },
];

export const homeFooterGroups = [
  { title: "Explore", links: [
    { label: "Find a course", href: "/courses", icon: "search" },
    { label: "University directory", href: "/universities", icon: "university" },
    { label: "Study in the UK", href: "/destinations/united-kingdom", icon: "globe" },
    { label: "Scholarships", href: "/scholarships", icon: "graduation" },
    { label: "Student guides", href: "/blog", icon: "book" },
  ] },
  { title: "Student support", links: [
    { label: "Contact us", href: "/contact", icon: "mail" },
    { label: "Free consultation", href: "/free-consultation", icon: "calendar" },
    { label: "Help centre", href: "/help", icon: "help" },
    { label: "Visa information", href: "/visa-calculator", icon: "checklist" },
    { label: "Give feedback", href: "/feedback", icon: "message" },
  ] },
  { title: "UniDoxia", links: [
    { label: "About us", href: "/about", icon: "info" },
    { label: "For universities", href: "/partnership", icon: "partnership" },
    { label: "For education agents", href: agentSignupJourney, icon: "users" },
    { label: "Privacy policy", href: "/legal/privacy", icon: "shield" },
    { label: "Terms of service", href: "/legal/terms", icon: "document" },
  ] },
];

export const homeSocials = [
  { name: "Facebook", href: "https://www.facebook.com/profile.php?id=61584297605909", icon: "facebook" },
  { name: "Instagram", href: "https://www.instagram.com/unidoxia/", icon: "instagram" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/110137778/", icon: "linkedin" },
  { name: "X", href: "https://x.com/unidoxia", icon: "x" },
  { name: "TikTok", href: "https://www.tiktok.com/@unidoxia.com1", icon: "tiktok" },
  { name: "Reddit", href: "https://www.reddit.com/r/UniDoxia", icon: "reddit" },
  { name: "WhatsApp channel", href: "https://whatsapp.com/channel/0029Vawx2lA2kNFjQrxOc640", icon: "whatsapp" },
];

export const counsellorCredential = {
  path: "/about/eric-arthur",
  title: "Eric Arthur: UK Knowledge Training | UniDoxia",
  description: "Eric Arthur’s British Council UK knowledge agent and counsellor training, individual digital badge and training certificate.",
  descriptor: "I am a UK knowledge trained counsellor. I have successfully completed the British Council’s UK knowledge agent and counsellor training. This demonstrates my knowledge and awareness of the UK as a study destination and that I understand the UK’s national code of ethical practice for education agents.",
};

export const homeSocialIcons = {
  "x": {
    "path": "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z",
    "stroke": false
  },
  "tiktok": {
    "path": "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.3 0 .6.05.89.14v-3.5a6.34 6.34 0 0 0-5.79 10.68 6.34 6.34 0 0 0 10.89-4.42V8.68a8.24 8.24 0 0 0 4.82 1.55V6.8c-.24 0-.47-.04-.7-.11z",
    "stroke": false
  },
  "reddit": {
    "path": "M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.207-.491.968 0 1.754.786 1.754 1.754 0 .716-.435 1.333-1.01 1.614a3.111 3.111 0 0 1 .042.52c0 2.694-3.13 4.87-7.004 4.87-3.874 0-7.004-2.176-7.004-4.87 0-.183.015-.366.043-.534A1.748 1.748 0 0 1 4.028 12c0-.968.786-1.754 1.754-1.754.463 0 .898.196 1.207.49 1.207-.883 2.878-1.43 4.744-1.487l.885-4.182a.342.342 0 0 1 .14-.197.35.35 0 0 1 .238-.042l2.906.617a1.214 1.214 0 0 1 1.108-.701zM9.25 12C8.561 12 8 12.562 8 13.25c0 .687.561 1.248 1.25 1.248.687 0 1.248-.561 1.248-1.249 0-.688-.561-1.249-1.249-1.249zm5.5 0c-.687 0-1.248.561-1.248 1.25 0 .687.561 1.248 1.249 1.248.688 0 1.249-.561 1.249-1.249 0-.687-.562-1.249-1.25-1.249zm-5.466 3.99a.327.327 0 0 0-.231.094.33.33 0 0 0 0 .463c.842.842 2.484.913 2.961.913.477 0 2.105-.056 2.961-.913a.361.361 0 0 0 .029-.463.33.33 0 0 0-.464 0c-.547.533-1.684.73-2.512.73-.828 0-1.979-.196-2.512-.73a.326.326 0 0 0-.232-.095z",
    "stroke": false
  },
  "facebook": {
    "path": "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z",
    "stroke": true
  },
  "linkedin": {
    "path": "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M6 4a2 2 0 1 1-4 0 2 2 0 0 1 4 0z",
    "stroke": true
  },
  "instagram": {
    "path": "M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01",
    "stroke": true
  }
};
