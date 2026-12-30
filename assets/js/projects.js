/* ------------------------------------------------------------------
   Project library — edit this file to add, remove or reorder work.

   Each project:
     slug     unique id, also the folder name in assets/projects/<slug>/
     title    project name shown on cards and the project page
     client   who it was for
     year     year delivered
     scope    list of disciplines (shown on card hover + project page)
     summary  one short paragraph for the project page
     credits  "Label: Name" lines shown beside the summary
     cover     card image (4:5 portrait works best)
     coverWide optional landscape card image, used when the grid makes the card wide
     blocks   the visual story, top to bottom:
                { t: "full",  src: "01.jpg" }                  one wide image
                { t: "pair",  src: ["02.jpg", "03.jpg"] }      two side by side
                { t: "trio",  src: ["05.jpg", "06.jpg", "07.jpg"] }
                { t: "text",  cols: ["short note", "short note"] }
                { t: "video", src: "film.mp4", poster: "01.jpg" }
   Image paths in blocks are relative to assets/projects/<slug>/
------------------------------------------------------------------- */

window.SITE = {
  name: "Graphic Project Library",
  // Statement shown between the showreel and the work grid
  statement: "Big brand moments, small everyday materials, every piece gets elevated the same way.",
  email: "designhub-leads@cloudkitchens.com ",
  // Landing-page showreel: replace this file with your own film (MP4, H.264, muted, ideally under 10 MB).
  reelVideo: "assets/reel/showreel-web.mp4",   // compressed web version (original kept as showreel.mp4)
  reelPoster: "assets/reel/showreel-poster.jpg",   // still frame shown while the film loads
};

const story = (notes) => [
  { t: "full", src: "01.jpg" },
  { t: "text", cols: notes },
  { t: "pair", src: ["02.jpg", "03.jpg"] },
  { t: "full", src: "04.jpg" },
  { t: "trio", src: ["05.jpg", "06.jpg", "07.jpg"] },
  { t: "full", src: "08.gif" }
];

window.PROJECTS = [
  {
    slug: "foodclub",
    title: "Food Club",
    client: "Cloudkitchens®",
    year: 2026,
    scope: ["Brand Identity", "Facility Branding", "Signage", "Digital Collaterals"],
    summary: "A brand system for a food platform that brings curated local restaurants under one roof, built to scale across 10+ planned European cities and piloted in Paris and Lisbon.",
    credits: ["Creative lead: Aldo", "Designer: Amanda"],
    cover: "cover.jpg",
    coverWide: "cover.jpg",
      blocks: [
      { t: "full",  src: "01.jpg" },
      { t: "text",  cols: ["Our team developed the brand strategy and visual identity to unify the experience across Europe, bringing together multiple locally named concepts under one cohesive brand system.", "The identity was designed to feel vibrant, inviting, and memorable, creating a brand that naturally becomes part of people's everyday routines."] },
      { t: "pair",  src: ["02.jpg", "03.jpg"] },
      { t: "full", src: "04.jpg" },
      { t: "trio",  src: ["05.jpg", "06.jpg", "07.jpg"] },
      { t: "video",  src: "08.mp4" }
    ]
  },
  {
    slug: "morning-batch",
    title: "Mattas Innovair",
    client: "Mattas",
    year: 2024,
    scope: ["Brand Identity", "Website", "Physical & Digital Collaterals"],
    summary: "Reimagining the modern kitchen—blending space-saving, zero-emissions tech with a sleek, approachable brand identity.",
    credits: ["Creative lead: Aldo", "Designer: Amanda"],
    cover: "socmed.png",
    coverWide: "web mockup.png",
    blocks: [
      { t: "video", src: "Mattas Innovair-Web.mp4"},
      { t: "text", cols: [
        "Reflecting the brand's dynamic spirit to exude confidence, enthusiasm, and a touch of visionary flair with authority, yet approachability.",
        "This clean, tech-forward aesthetic is applied consistently across our digital interfaces and physical touchpoints to reinforce a cutting-edge yet highly reliable brand presence which allows a holistic visual identity."
      ] },
      { t: "video", src: "Mattas Innovair-Identity System.mp4" },
      { t: "full", src: "Billboard_Mockup.png" },
      { t: "video", src: "Mattas Innovair-Socmed.mp4"},
      { t: "pair",  src: ["hood in the kitchen.jpg", "socmed.png"] },
      { t: "full", src: "Prints.png" }
   ]
  },
  {
    slug: "hungerhub",
    title: "Hunger Hub",
    client: "Cloudkitchens®",
    year: 2023,
    scope: ["Brand Identity", "Facility Branding", "Signage"],
    summary: "An identity system for a multi-brand restaurant chain in the Middle East, made to feel just as welcoming in the restaurant as at home, wherever hunger strikes.",
    credits: ["Creative lead & Designer: Aldo"],
    cover: "cover.jpg",
    coverWide: "cover.jpg",
      blocks: [
      { t: "video",  src: "01.mp4" },
      { t: "text",  cols: ["We designed the identity to work in both English and Arabic. Local regulations in the Middle East require the local language to appear on the brand, so both scripts were built into one system without weakening its look and feel.", "The identity was designed to feel vibrant, inviting and playful: a brand that becomes part of people's everyday routines and stands apart from the corporate, everyday surroundings Hunger Hub's locations sit in."] },      
      { t: "trio",  src: ["06.jpg", "05.jpg", "07.jpg"] },      
      { t: "video",  src: "04.mp4" },
      { t: "pair",  src: ["02.jpg", "03.jpg"] },
      { t: "video",  src: "08.mp4" }
    ]
  },
  {
    slug: "prokitchens",
    title: "ProKitchens",
    client: "ProKitchens",
    year: 2026,
    scope: ["Brand Identity", "Website", "Physical & Digital Collaterals"],
    summary: "A European commercial kitchen platform designed for food businesses of all sizes, providing the infrastructure and operational environment needed to grow.",
    credits: ["Creative lead: Aldo", "Designer: Jasmine, Amanda"],
    cover: "cover.jpg",
    coverWide: "01.jpg",
    blocks: [
      { t: "video", src: "institutional.mp4", poster: "poster-institutional.jpg" },
      { t: "text",  cols: [
        "The team built the brand's 360° ecosystem—from strategy and visual identity to environmental branding and facility guidelines—creating a cohesive system that presents ProKitchens as a modern, enterprise-grade brand with a strong physical presence.",
        "Built for both scalability and clear navigation, the deck strategy uses narrative flow to make complex data instantly clear. Through highly structured layouts and a crisp color palette, the template highlights their expansive portfolio and operational efficiency."
      ] },
      { t: "full",  src: "01.jpg" },
      { t: "pair",  src: ["02.jpg", "03.jpg"] },
      { t: "full",  src: "04.jpg" },
      { t: "pair",  src: ["05.jpg", "06.jpg"] },
      { t: "trio",  src: ["07.jpg", "08.jpg", "09.jpg"] },
      { t: "video", src: "social-template.mp4", poster: "poster-social.jpg" },
      { t: "full",  src: "overview.jpg" },
      { t: "full",  src: "deck.jpg" },
      { t: "pair",  src: ["print.jpg", "booth.jpg"] },
      { t: "video", src: "taglines.mp4", poster: "poster-taglines.jpg" }
    ]
  },
  {
    slug: "koji-house",
    title: "ProFood Properties",
    client: "ProFood Solutions",
    year: 2023,
    scope: ["Brand identity", "Website", "Social Media"],
    summary: "Backed by the ATOMs corporation, ProFood Properties develops modern food production and refrigerated storage facilities across 500 locations worldwide. The brand's clean and dependable look reflects its global reach and hands-on expertise.",
    credits: ["Creative lead: Aldo", "Designer: Amanda"],
    cover: "socmed-mockup.png",
    coverWide: "website-mockup.jpeg",
    blocks: [
    { t: "full",  src: "brand-mockup.jpeg" }, 
    { t: "text",  cols: [
        "The design language is professional and  in favor of structural stability, reliability, and chain expertise.",
        "This resulted in a distraction-free digital experience."
    ] },
    { t: "pair",  src: ["deck-mockup.jpeg", "website-mockup.jpeg"] },
    { t: "video",  src: "Socmed 3.mp4" }
    ]
  },
];

window.projectAsset = (p, file) => `assets/projects/${p.slug}/${file}`;
