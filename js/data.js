/* ==========================================================================
   DYNAMOZ '26 — Data
   Edit the values below to update site content. No HTML editing required.
   ========================================================================== */

// Official Google Form for registration.
// A disclaimer is shown before the user is redirected here (see main.js).
const GOOGLE_FORM_URL = "https://docs.google.com/forms/d/e/1FAIpQLSdEJisolgn3eoGaDDeUeIOHAugTtO4K5MoA7ueWOdIHn2sRqg/viewform?usp=dialog";

// Key symposium dates
const SYMPOSIUM_DATE_DISPLAY = "Sep 21, 2026";
const REGISTRATION_DEADLINE_DISPLAY = "Sep 10, 2026";
const COUNTDOWN_TARGET = "September 21, 2026 09:00:00";

const staffData = {
  hod: "Dr. K. L. Neela",
  hodDesc: "Heading the CSE Department with a vision for technical excellence, innovation, and guiding young engineers.",
  coordinator: "Dr. R. Ramesh",
  coordDesc: "Coordinating all event operations, logistics, and student activities for DYNAMOZ '26.",
  desc: "A Technical Symposium organized by the Department of Computer Science & Engineering, University College of Engineering, Nagercoil."
};

const events = [
  { id: 1, title: "CODE RELAY", type: "technical", poster: "assets/coderelayfinal.jpg", description: "Collaborative coding battle. Pass the baton and debug under pressure.", maxTeam: 2 },
  { id: 2, title: "ARTIFY", type: "technical", poster: "assets/artify.jpg", description: "UI/UX & Graphic Designing event. Unleash your creative digital canvas.", maxTeam: 1 },
  { id: 3, title: "IDEATHON", type: "technical", poster: "assets/Ideathon.png", description: "Idea presentation battle. Pitch your innovative solutions to complex problems.", maxTeam: 2 },
  { id: 4, title: "TECH QUIZ", type: "technical", poster: "assets/techquiz.jpg", description: "Test your depth across core computing, tech trivia, and geek lore.", maxTeam: 2 },
  { id: 5, title: "MISSION IMPOSSIBLE", type: "non-technical", poster: "assets/mission.jpg", description: "High-adrenaline tactical non-technical obstacle quest.", maxTeam: 1 },
  { id: 6, title: "UNSCRIPT", type: "non-technical", poster: "assets/unscript.jpg", description: "Improvised speaking and impromptu creative expression.", maxTeam: 1 },
  { id: 7, title: "MATHALETICS", type: "non-technical", poster: "assets/Mathaletics.png", description: "Logical puzzles, mathematical sprints, and analytical agility tests.", maxTeam: 2 },
  { id: 8, title: "VISUAL VOICE", type: "non-technical", poster: "assets/Visualvoice.png", description: "Memes, visual connection puzzles, and cinematic cue guessing.", maxTeam: 2 }
];

// "About" section — short highlight chips shown under the intro copy.
// Icon names must match the Lucide icon set (https://lucide.dev/icons).
const aboutHighlights = [
  { icon: "cpu", title: "8 Flagship Events", desc: "A mix of technical and non-technical events across the day." },
  { icon: "award", title: "Certificates for All", desc: "Certificates issued to every participant, prizes for winners." },
  { icon: "users", title: "Open Participation", desc: "Open to CSE and other engineering department students." },
  { icon: "graduation-cap", title: "Expert Judges", desc: "Events reviewed by faculty and industry mentors." }
];

// "Guidelines" section — general participant instructions.
const guidelines = [
  "Carry a valid college ID card and your registration confirmation on the day of the event.",
  "Report to the registration desk at least 30 minutes before your event's scheduled time.",
  "Team size limits shown on each event card must be strictly followed.",
  "Spot registrations, if available, will be subject to seat availability on the event day.",
  "Certificates will be issued only to participants marked present at their event.",
  "The organizing committee's decisions on all events will be final."
];

// Contact section — replace with real details when ready.
const contactInfo = {
  address: "Department of CSE, University College of Engineering, Nagercoil, Konam, Nagercoil - 629004, Tamil Nadu, India",
  mapUrl: "https://maps.google.com/?q=University+College+of+Engineering+Nagercoil",
  email: "dynamoz26.cse@ucenagercoil.ac.in",
  phone: "+91 98765 43210",
  coordinators: [
    { name: "Dr. R. Ramesh", role: "Staff Coordinator", phone: "+91 98765 43210" },
    { name: "Sri Jainthu K", role: "Student Coordinator", phone: "+91 93613 66897" },
    { name: "Lino A", role: "Student Coordinator", phone: "+91 89039 27933" }
  ],
  socials: [
    { icon: "instagram", label: "Instagram", url: "#" },
    { icon: "send", label: "WhatsApp Group", url: "#" },
    { icon: "globe", label: "College Website", url: "#" }
  ]
};
