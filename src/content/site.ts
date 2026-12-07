export type Status = "Planned" | "In exploration" | "Work in progress" | "Completed";
export type ProjectMedia = { src:string; alt:string; caption?:string; width:number; height:number };
export type Project = {
 slug:string; title:string; category:string; description:string; status:Status; year?:string; collection?:boolean;
 discipline?:"graphic"|"product"|"development";
 hero?:ProjectMedia; heroVideo?:string; gallery?:ProjectMedia[];
 overview?:string; brief?:string; problem?:string; research?:string; moodboard?:ProjectMedia[];
 exploration?:string; typography?:string; palette?:string[]; process?:string;
 finalDesigns?:string; prototypeUrl?:string; liveUrl?:string;
 implementation?:string; learnings?:string; credits?:string;
};
export const site = { name:"Sakshi Gupta", email:"", socials:[{label:"GitHub",url:"https://github.com/sakshi672"}] as {label:string;url:string}[], resumeUrl:"", palette:{paper:"#F7F6F2",ink:"#222222",lavender:"#DCDCF2",sage:"#DCE6D5",peach:"#F1D8CB"}, features:{intro:true,webgl:true} };
export const projects:Project[] = [
 {slug:"portfolio",title:"A mind in motion",category:"Creative development · This website",description:"An evolving digital space for experiments at the intersection of design and code.",status:"Work in progress",year:"2026",overview:"This portfolio is a living creative development study. Its first iteration explores editorial composition, procedural 3D and small interactions.",brief:"Create a space that feels like entering a curious mind, while keeping navigation clear and content honest.",process:"A restrained paper palette and oversized type create the editorial foundation. A procedural sculpture and interactive experiments add motion without relying on licensed assets.",implementation:"Next.js App Router, TypeScript, React Three Fiber, Drei, GSAP and CSS.",learnings:"Ongoing: reviewing the balance between motion, performance and accessibility.",credits:"Original procedural visuals and code. System fonts are used."},
 {slug:"wordmark-archive",title:"The Wordmark Archive",category:"Typography / Visual Identity",description:"Thirty typographic identity studies for fictional brands.",status:"Completed",year:"2026",collection:true,discipline:"graphic"},
 {slug:"poster-club",title:"The Poster Club",category:"Graphic Design / Art Direction / Experimental Design",description:"Thirty original posters across six visual series.",status:"Completed",year:"2026",collection:true,discipline:"graphic"},
 {slug:"maison-aura",title:"Maison Aura",category:"Branding and Art Direction",description:"An independent luxury fragrance brand concept exploring identity, packaging and visual storytelling.",status:"Planned"},
 {slug:"after-hours",title:"After Hours",category:"Graphic Design and Packaging",description:"A contemporary coffee brand concept with an expressive visual identity.",status:"Planned"},
 {slug:"elsewhere",title:"Elsewhere",category:"UI/UX and Product Design",description:"A digital travel planning experience focused on discovery and intuitive navigation.",status:"Planned"},
 {slug:"finora",title:"Finora",category:"Product Design",description:"A personal finance product concept exploring financial clarity and data visualisation.",status:"Planned"},
 {slug:"maison-aura-digital",title:"Maison Aura — Digital Experience",category:"Interactive 3D Website",description:"An experimental fragrance website combining cinematic storytelling and interactive product visualisation.",status:"Planned"},
 {slug:"the-human-derivative",title:"The Human Derivative",category:"Media Branding and Editorial Design",description:"An evolving independent media brand exploring psychology, entrepreneurship and human experiences.",status:"In exploration"}
];
export const disciplines=[{number:"01",title:"Graphic Design",eyebrow:"Form / feeling",description:"Visual identity, typography, branding, packaging, editorial design and art direction.",color:"peach"},{number:"02",title:"Product Design",eyebrow:"Systems / people",description:"Digital products, interfaces, design systems and interactive prototypes.",color:"sage"},{number:"03",title:"Creative Development",eyebrow:"Code / wonder",description:"Interactive websites, 3D experiences, animation and digital storytelling.",color:"lavender"}];
export const services=[{title:"Visual Identity",description:"Brand identities, typography and visual communication."},{title:"Digital Product Design",description:"Interfaces, landing pages and interactive prototypes."},{title:"Creative Web Experiences",description:"Animated websites and 3D product storytelling."},{title:"Creative Experiments",description:"Interactive storytelling and creative coding."}];
