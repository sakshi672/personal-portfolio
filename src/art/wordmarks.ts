export type Wordmark = {
  slug: string; name: string; industry: string; category: string[]; direction: string;
  brief: string; rationale: string; ink: string; paper: string; accent: string; treatment: number;
};

const rows: [string,string,string,string,string,string,string,string][] = [
 ["STILL","Wellness","Minimal|Sans Serif","Minimal lowercase, generous spacing","A quiet wellness ritual for slower mornings.","Wide tracking and a single horizon line make the name feel unhurried.","#303b35","#e9eee8"],
 ["ORYN","Technology","Geometric|Technology","Futuristic geometric construction","An imagined toolkit for connected systems.","Circular cuts and a linked terminal suggest an open technical system.","#1d343e","#d7e6e8"],
 ["VELOUR","Fashion","Serif|Luxury","Elegant high-contrast serif","A fictional atelier for tactile eveningwear.","A narrow serif silhouette and extended central ligature create softness with poise.","#3c2934","#efe5e8"],
 ["GOOD DAYS","Lifestyle","Expressive|Sans Serif","Playful rounded lettering","Everyday objects designed to lift a routine.","Offset baselines and soft punctuation give the words an optimistic rhythm.","#7a403b","#f7e3c8"],
 ["SUNDAY CLUB","Coffee","Retro|Expressive","Expressive retro typography","A fictional neighborhood coffee gathering.","Stacked lettering and a rising sun turn a phrase into a social badge.","#633d29","#f5d8b2"],
 ["REVERIE","Fragrance","Serif|Luxury","Delicate editorial serif","A scent concept inspired by half remembered places.","Fine serifs and open spacing let the name dissipate like fragrance.","#584b55","#eee8ea"],
 ["OFFBEAT","Music","Experimental|Expressive","Distorted experimental lettering","An independent label for music outside the expected tempo.","A shifted beat interrupts a rigid wordform at the point of emphasis.","#24242c","#e8e7ed"],
 ["AXIOM","AI infrastructure","Geometric|Technology","Precise modular geometry","An imagined infrastructure layer for intelligent tools.","Repeated angled cuts form a technical, repeatable visual rule.","#182d37","#d8e6e4"],
 ["COMMON GROUND","Community","Sans Serif|Minimal","Warm humanist typography","A place for people to build shared local ideas.","Two lines meet at a common baseline to make togetherness visible.","#34433a","#e5eddd"],
 ["NOIR","Luxury fashion","Serif|Luxury","Dramatic high-contrast lettering","A fictional fashion label with a nocturnal point of view.","Tall proportions and a stark split create theatrical restraint.","#25232b","#eae6e2"],
 ["BLOOM THEORY","Skincare","Minimal|Serif","Organic minimalist lettering","A botanical skincare concept centered on observation.","An expanding letter O becomes a subtle growth diagram.","#44614d","#e6eddf"],
 ["MORROW","Architecture","Geometric|Sans Serif","Structured modernist typography","A practice imagining spaces for tomorrow.","The repeated R forms an architectural bay within a measured grid.","#3d4746","#e4e7e2"],
 ["SOFT SPOKEN","Lifestyle","Expressive|Serif","Soft expressive lettering","An intimate line of objects and printed matter.","Lowercase type with generous curves gives quiet language a presence.","#68535c","#efe3e5"],
 ["ODD OBJECTS","Home decor","Experimental|Geometric","Quirky modular construction","A shop for unusual domestic objects.","Reversed circles and a displaced block celebrate irregularity.","#4e3f3e","#ebe4dc"],
 ["UNTITLED","Creative studio","Experimental|Sans Serif","Experimental brutalist typography","A fictional studio that begins without a fixed label.","Overscaled letters crop against a frame to resist a neat identity.","#252525","#e8e8e3"],
 ["HALF PAST","Watches","Minimal|Sans Serif","Swiss modernist design","A modern watch concept about attention to time.","A central dividing rule marks the precise halfway point.","#273b43","#e8ebea"],
 ["WILD HOURS","Travel","Sans Serif|Expressive","Bold condensed lettering","Unplanned trips for people who follow curiosity.","Compressed type creates urgency while an open gap suggests a route.","#534234","#eee5d5"],
 ["SOLE SOCIETY","Footwear","Expressive|Sans Serif","Athletic italic typography","A fictional movement focused footwear collective.","Forward slant and repeated sole lines give a sense of momentum.","#2b4648","#e0e9e5"],
 ["OPEN FIELD","Architecture","Geometric|Minimal","Spacious geometric construction","Architecture imagined around open public space.","A generous void between words becomes the central design element.","#455447","#e7ece3"],
 ["DAYDREAM","Lifestyle","Expressive|Serif","Fluid expressive letterforms","Everyday objects for imaginative pauses.","An elongated midline lets the word drift across the composition.","#745d73","#eee4ec"],
 ["NUMA","Fintech","Minimal|Technology","Contemporary minimalist sans-serif","A fictional finance tool designed for clarity.","An open U and measured spacing communicate a lighter financial language.","#273f4a","#e1eaeb"],
 ["OUT OF OFFICE","Travel","Retro|Expressive","Playful retro typography","A travel concept built around leaving the routine behind.","A stamped three line arrangement feels like a message sent from elsewhere.","#795342","#f1e1ce"],
 ["CHAPTER ONE","Publishing","Serif|Luxury","Literary editorial serif","A publishing imprint for new voices.","A small numeral and book like rule create a memorable first page.","#463b3c","#eee9e2"],
 ["HUMAN NATURE","Media","Serif|Minimal","Sophisticated editorial typography","A media concept examining behavior and culture.","Contrasting weights join the analytical and the personal.","#3f4141","#e8e9e4"],
 ["MONOLITH","Industrial design","Geometric|Sans Serif","Heavy architectural lettering","Objects shaped by material and mass.","A dense block of type is relieved by a precise vertical incision.","#2d3133","#dfe3e1"],
 ["ECHO","Audio technology","Technology|Experimental","Repetition-inspired typography","Audio tools that reveal the character of sound.","Repeated outlines trail the central name like an acoustic reflection.","#2e3c53","#e4e8f0"],
 ["PHASE","Electronics","Geometric|Technology","Signal-inspired modular lettering","A fictional maker of expressive electronics.","Interrupted strokes behave like a signal moving through modules.","#2f4050","#dce9ea"],
 ["FORMLESS","Art studio","Experimental|Expressive","Deconstructed experimental typography","An art practice interested in changing states.","A displaced duplicate questions where the letterform begins and ends.","#4e3f50","#e9e3ea"],
 ["IN BETWEEN","Design studio","Experimental|Minimal","Negative-space experimentation","A studio exploring the useful space between things.","A large central gap carries as much weight as the lettering itself.","#3a4441","#e7ece9"],
 ["SLOW MOTION","Film studio","Serif|Expressive","Stretched cinematic lettering","A fictional film studio drawn to duration and detail.","Extended horizontal proportions turn time into a typographic gesture.","#423e48","#e9e7eb"]
];

export const wordmarks: Wordmark[] = rows.map((r, treatment) => ({
  slug: r[0].toLowerCase().replace(/\s+/g, "-"), name: r[0], industry: r[1], category: r[2].split("|"), direction: r[3], brief: r[4], rationale: r[5], ink: r[6], paper: r[7], accent: ["#d2ac9d", "#aab5a4", "#bcb0cb", "#dbba89"][treatment % 4], treatment
}));

export const wordmarkFilters = ["All", "Serif", "Sans Serif", "Geometric", "Expressive", "Experimental", "Retro", "Minimal", "Luxury", "Technology"];

const esc = (s: string) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
type Mode = "primary" | "mono" | "inverted" | "colour" | "construction" | "compact";

export function wordmarkSvg(item: Wordmark, mode: Mode = "primary") {
  const ink = mode === "inverted" ? "#f7f6f2" : mode === "mono" || mode === "construction" ? "#222222" : item.ink;
  const paper = mode === "inverted" ? "#222222" : mode === "mono" || mode === "construction" ? "#ffffff" : mode === "colour" ? item.accent : item.paper;
  const name = esc(item.name);
  const serif = item.category.includes("Serif") ? "Georgia,Times New Roman,serif" : item.category.includes("Experimental") ? "Arial Black,Arial,sans-serif" : "Arial,Helvetica,sans-serif";
  const base = (size=145, y=244, spacing=0, weight=700, extra="") => `<text x="500" y="${y}" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="${size}" font-weight="${weight}" letter-spacing="${spacing}" ${extra}>${name}</text>`;
  const line = (x1:number,y1:number,x2:number,y2:number,w=3,color=ink) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="${color}" stroke-width="${w}"/>`;
  let art = "";
  switch(item.treatment) {
    case 0: art=base(126,230,27,300,"text-transform=\"lowercase\"")+line(270,268,730,268,2); break;
    case 1: art=base(185,260,-15,800)+`<circle cx="430" cy="211" r="82" fill="none" stroke="${paper}" stroke-width="13"/>`+line(652,143,701,283,16,paper); break;
    case 2: art=base(160,250,13,400)+line(482,122,566,320,2); break;
    case 3: art=base(145,245,-4,900)+`<circle cx="859" cy="143" r="20" fill="${item.accent}"/>`+line(280,290,790,290,12,item.accent); break;
    case 4: art=`<circle cx="500" cy="208" r="173" fill="none" stroke="${ink}" stroke-width="4"/>`+`<text x="500" y="198" text-anchor="middle" fill="${ink}" font-family="Georgia,serif" font-weight="900" font-size="126" letter-spacing="-5">SUNDAY</text><text x="500" y="287" text-anchor="middle" fill="${ink}" font-family="Arial,sans-serif" font-size="73" font-weight="900" letter-spacing="18">CLUB</text>`; break;
    case 5: art=base(148,248,20,400)+line(315,278,705,278,1); break;
    case 6: art=base(178,250,-10,900)+`<text x="515" y="254" text-anchor="middle" fill="${item.accent}" opacity=".8" font-family="Arial Black,Arial" font-weight="900" font-size="178" letter-spacing="-10">OFFBEAT</text>`; break;
    case 7: art=base(194,261,-18,900)+[300,405,510,615].map(x=>line(x,132,x+50,303,6,paper)).join(""); break;
    case 8: art=`<text x="500" y="196" text-anchor="middle" fill="${ink}" font-family="Arial,sans-serif" font-weight="700" font-size="122" letter-spacing="8">COMMON</text><text x="500" y="292" text-anchor="middle" fill="${ink}" font-family="Arial,sans-serif" font-weight="700" font-size="122" letter-spacing="8">GROUND</text>`+line(203,219,797,219,3); break;
    case 9: art=base(235,270,25,400)+line(495,100,495,328,3,paper); break;
    case 10: art=base(125,244,2,400)+`<circle cx="381" cy="207" r="33" fill="none" stroke="${item.accent}" stroke-width="4"/><circle cx="381" cy="207" r="53" fill="none" stroke="${item.accent}" stroke-width="2"/>`; break;
    case 11: art=base(165,247,-11,800)+[260,380,500,620,740].map(x=>line(x,118,x,310,1,item.accent)).join(""); break;
    case 12: art=`<text x="500" y="240" text-anchor="middle" fill="${ink}" font-family="Georgia,serif" font-style="italic" font-size="150" letter-spacing="-8">soft spoken</text>`+line(274,273,738,273,2); break;
    case 13: art=base(135,242,-4,900)+`<circle cx="344" cy="206" r="49" fill="${paper}"/><circle cx="344" cy="206" r="25" fill="${ink}"/><rect x="725" y="142" width="30" height="95" fill="${item.accent}" transform="rotate(17 725 142)"/>`; break;
    case 14: art=base(188,248,-18,900)+`<rect x="35" y="80" width="930" height="275" fill="none" stroke="${ink}" stroke-width="9"/>`; break;
    case 15: art=base(164,238,9,600)+line(500,104,500,325,3,item.accent)+`<circle cx="500" cy="104" r="8" fill="${ink}"/>`; break;
    case 16: art=`<g transform="translate(500 210) scale(.73 1) translate(-500 -210)">${base(185,252,-10,900)}</g>`+line(205,292,795,292,5); break;
    case 17: art=`<g transform="skewX(-13)">${base(145,247,-3,900)}</g>`+[255,275,295].map(y=>line(205,y,720,y,2,item.accent)).join(""); break;
    case 18: art=`<text x="260" y="235" fill="${ink}" font-family="Arial,sans-serif" font-size="142" letter-spacing="12">OPEN</text><text x="610" y="235" fill="${ink}" font-family="Arial,sans-serif" font-size="142" letter-spacing="12">FIELD</text>`+line(560,113,560,307,2); break;
    case 19: art=`<text x="500" y="245" text-anchor="middle" fill="${ink}" font-family="Georgia,serif" font-style="italic" font-size="175" letter-spacing="-13">Daydream</text>`+line(229,278,801,278,2,item.accent); break;
    case 20: art=base(245,270,19,300)+line(246,301,755,301,2); break;
    case 21: art=`<text x="500" y="148" text-anchor="middle" fill="${ink}" font-family="Arial Black,Arial" font-size="132" letter-spacing="9">OUT OF</text><text x="500" y="272" text-anchor="middle" fill="${ink}" font-family="Arial Black,Arial" font-size="132" letter-spacing="9">OFFICE</text>`+`<rect x="195" y="47" width="610" height="284" rx="18" fill="none" stroke="${ink}" stroke-width="5" transform="rotate(-4 500 190)"/>`; break;
    case 22: art=`<text x="500" y="237" text-anchor="middle" fill="${ink}" font-family="Georgia,serif" font-size="150" letter-spacing="-5">CHAPTER ONE</text><text x="500" y="319" text-anchor="middle" fill="${ink}" font-family="Georgia,serif" font-size="41" letter-spacing="12">VOL. 01</text>`+line(160,105,840,105,2); break;
    case 23: art=`<text x="500" y="194" text-anchor="middle" fill="${ink}" font-family="Georgia,serif" font-size="125" letter-spacing="6">HUMAN</text><text x="500" y="283" text-anchor="middle" fill="${ink}" font-family="Arial,sans-serif" font-weight="700" font-size="117" letter-spacing="20">NATURE</text>`; break;
    case 24: art=base(170,257,-16,900)+`<rect x="465" y="112" width="16" height="191" fill="${paper}"/>`; break;
    case 25: art=[0,1,2].map((n)=>`<text x="${500+n*8}" y="${235+n*13}" text-anchor="middle" fill="none" stroke="${n===2?ink:item.accent}" stroke-width="${n===2?4:2}" font-family="Arial,sans-serif" font-size="224" font-weight="900" letter-spacing="-14">ECHO</text>`).join(""); break;
    case 26: art=base(230,263,-13,800)+[290,390,490,590,690].map(x=>line(x,142,x+24,142,14,paper)).join(""); break;
    case 27: art=base(176,243,-15,900)+`<text x="513" y="272" text-anchor="middle" fill="${item.accent}" opacity=".75" font-family="Arial Black,Arial" font-size="176" letter-spacing="-15">FORMLESS</text>`; break;
    case 28: art=`<text x="500" y="180" text-anchor="middle" fill="${ink}" font-family="Arial,sans-serif" font-weight="900" font-size="116" letter-spacing="-5">IN</text><text x="500" y="286" text-anchor="middle" fill="${ink}" font-family="Arial,sans-serif" font-weight="900" font-size="116" letter-spacing="-5">BETWEEN</text>`+`<rect x="410" y="189" width="180" height="14" fill="${item.accent}"/>`; break;
    default: art=`<g transform="translate(500 220) scale(1.08 .75) translate(-500 -220)">${base(119,250,3,400)}</g>`+line(170,305,830,305,2);
  }
  if (mode === "compact") art = `<text x="500" y="258" text-anchor="middle" fill="${ink}" font-family="${serif}" font-size="240" font-weight="700">${esc(item.name.split(" ").map(w=>w[0]).join("").slice(0,3))}</text>`;
  const construction = mode === "construction" ? `<g stroke="#8390a3" stroke-width="1" opacity=".7">${[80,140,200,260,320,380].map(y=>line(45,y,955,y,1,"#8390a3")).join("")}${[100,300,500,700,900].map(x=>line(x,35,x,405,1,"#8390a3")).join("")}<circle cx="500" cy="220" r="190" fill="none"/></g>` : "";
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="440" viewBox="0 0 1000 440" role="img" aria-label="${name} wordmark"><title>${name} — typographic concept</title><rect width="1000" height="440" fill="${paper}"/>${construction}<g transform="translate(500 0) scale(.76 1) translate(-500 0)">${art}</g><text x="48" y="404" fill="${ink}" font-family="Courier New,monospace" font-size="15" letter-spacing="3">THE WORDMARK ARCHIVE / ${String(item.treatment+1).padStart(2,"0")}</text></svg>`;
}

