/* Acupuncture: meridians and points. Source: the 9 lecture PDFs (KI, PC, SJ, GB, LR, Du, Ren, eight extraordinary vessels, extra points).
   Where a PDF gives no point type (mostly the Kidney file), the standard classification is used. */
const NAMES = {};
const CH = {
  1:"Kidney (KI)", 2:"Pericardium (PC)", 3:"Sanjiao (SJ / TE)", 4:"Gall Bladder (GB)", 5:"Liver (LR)",
  6:"Du Mai (DU / GV)", 7:"Ren Mai (RN / CV)", 8:"Eight Extraordinary Vessels", 9:"Extra Points", 10:"Mixed / Cross-channel"
};
const META = {
  title:"Acupuncture: Channels & Points", subtitle:"Pathways · point types · locations · indications",
  exact:true, shuffleDefault:true, capQuiz:true, guide:"notes", chapterLabel:"Channel / topic", allLabel:"All channels and topics", chapterWord:"a channel",
  color:"#b45309", color2:"#f59e0b", tagbg:"#fef3c7", selbg:"#fffbeb",
  chapters: Object.values(CH),
  types:[
    {key:"single", kind:"single", label:"Single choice", pick:30},
    {key:"multi",  kind:"multi",  label:"Double choice", hint:"pick 2", pick:10},
    {key:"fill",   kind:"fill",   label:"Fill in the blank", hint:"type it", pick:15},
    {key:"essay",  kind:"self",   label:"Essay", hint:"write and self-check", pick:4},
    {key:"case",   kind:"self",   label:"Case study", hint:"prescribe points, then self-check", pick:3}
  ],
  intro:[
    "Pick one channel in the menu to practice it fully (every question of that channel). \"All channels\" gives a random mix.",
    "Fill-in answers accept the pinyin name or the code (for example Neiguan or PC6). If you were right but worded differently, tap \"My answers were right\" in the review.",
    "Essays and case studies are self-checked: tick the key points you covered. Case studies have more than one acceptable prescription; the key points show the main ideas.",
    "Point types (jing-well, ying-spring, shu-stream, jing-river, he-sea, yuan-source, luo, xi-cleft, front-mu, influential, confluent) follow your PDFs. Where a PDF is silent, the standard textbook classification is used."
  ]
};
const ITEMS = [];
let _seq = 0;
function _b(type,ch,o){ ITEMS.push(Object.assign({type, seq:_seq++, ch:CH[ch], t:CH[ch]}, o)); }
/* S = single choice: c correct, w wrong options */
function S(ch,q,c,w,e){ _b("single",ch,{q,c,w,e}); }
/* D = double choice: c = 2 correct options, w = wrong options */
function D(ch,q,c,w,e){ _b("multi",ch,{q,c,w,e}); }
/* F = fill in blanks: blanks = [[show, [accepted answers], exactOnly?], ...] */
function F(ch,q,blanks,e){ _b("fill",ch,{q,b:blanks.map(x=>({show:x[0],acc:x[1],exact:!!x[2]})),e}); }
/* E = essay, C = case study (a = model answer, k = key points to tick) */
function E(ch,q,a,k){ _b("essay",ch,{q,a,k}); }
function C(ch,q,a,k){ _b("case",ch,{q,a,k}); }
