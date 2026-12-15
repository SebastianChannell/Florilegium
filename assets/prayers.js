const root = "https://assets.sacrumflorilegium.com/domus/";
const sections = document.querySelectorAll("[data-prayer-file]");
const historicalNotice = "Historical indulgence notices are reproduced as printed in the 1911 edition and are not a statement of present indulgence law.";

function appendPrayerText(el, text) {
  for (const part of text.split(/(✠)/g)) {
    if (part === "✠") {
      const cross = document.createElement("span");
      cross.className = "prayer-cross";
      cross.textContent = part;
      el.append(cross);
    } else if (part) el.append(document.createTextNode(part));
  }
}
function node(tag, cls, text) {
  const el = document.createElement(tag);
  if (cls) el.className = cls;
  if (text !== undefined) appendPrayerText(el, text);
  return el;
}
function inline(el, text) {
  text.split(/(\*[^*\n]+\*)/g).forEach(part => {
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) el.append(node("em", "prayer-note-inline", part.slice(1,-1)));
    else appendPrayerText(el, part);
  });
}
function paragraph(text) {
  const p = node("p", "prayer-paragraph");
  const lines = text.split("\n");
  lines.forEach((line,i) => {
    if(i) p.append(lines[i-1].endsWith("  ") || /^[VR]\.\s/.test(line) ? document.createElement("br") : document.createTextNode(" "));
    const m = line.trim().match(/^([VR]\.)\s+(.*)$/);
    if(m){p.append(node("span","prayer-versicle",m[1]),document.createTextNode(" ")); inline(p,m[2]);}
    else inline(p,line.trim());
  });
  return p;
}
function parallel(left,right) {
  const grid = node("div","prayer-parallel");
  const a = left.trim().split(/\n\s*\n/), b = right.trim().split(/\n\s*\n/);
  if(a.length === b.length) {
    for(let i=0;i<a.length;i++) {
      const la=paragraph(a[i]), en=paragraph(b[i]); la.lang="la"; en.lang="en"; grid.append(la,en);
    }
  } else {
    for (const [parts,lang] of [[a,"la"],[b,"en"]]) {
      const col=node("div","prayer-column"); col.lang=lang; parts.forEach(p=>col.append(paragraph(p))); grid.append(col);
    }
  }
  return grid;
}
async function getText(file) {
  const response = await fetch(root + file + "?v=" + Date.now(), {cache:"no-store"});
  if (!response.ok) throw new Error("Prayer file unavailable ("+response.status+")");
  const text = await response.text();
  if (!text.trim() || /^\s*<(?:!doctype|html)/i.test(text)) throw new Error("Invalid prayer file");
  return text;
}
async function render(text, depth=0) {
  if(depth>4) throw new Error("Too many nested prayer files");
  const frag=document.createDocumentFragment();
  const lines=text.replace(/^\uFEFF/,"").replace(/\r\n?/g,"\n").split("\n");
  let i=0;
  const special = l => /^(?:#{1,3}\s|>\s?|:::parallel\s*$|---\s*$|\{\{[a-z0-9-]+\}\}\s*$)/i.test(l);
  while(i<lines.length) {
    const line=lines[i];
    if(!line.trim()){i++;continue;}
    if(line.trim()===":::parallel"){
      i++; const sides=[[],[]];let side=0;
      while(i<lines.length && lines[i].trim()!==":::"){
        if(lines[i].trim()==="|||"){if(side)throw new Error("Duplicate bilingual separator");side=1;}
        else sides[side].push(lines[i]); i++;
      }
      if(i===lines.length || !side || !sides.every(x=>x.join("").trim()))throw new Error("Incomplete bilingual prayer");
      frag.append(parallel(sides[0].join("\n"),sides[1].join("\n")));i++;continue;
    }
    const heading=line.match(/^(#{1,3})\s+(.+)$/);
    if(heading){frag.append(node(heading[1].length===1?"h2":"h3",heading[1].length===1?"prayer-title":"prayer-heading",heading[2].trim()));i++;continue;}
    if(/^>\s?/.test(line)){
      const note=[];while(i<lines.length && /^>\s?/.test(lines[i]))note.push(lines[i++].replace(/^>\s?/,""));
      frag.append(node("p","prayer-note",note.join(" ")));continue;
    }
    if(line.trim()==="---"){frag.append(node("hr","prayer-divider"));i++;continue;}
    const include=line.trim().match(/^\{\{([a-z0-9-]+)\}\}$/);
    if(include){frag.append(await render(await getText("communes/"+include[1]+".md"),depth+1));i++;continue;}
    const parts=[line];i++;
    while(i<lines.length&&lines[i].trim()&&!special(lines[i]))parts.push(lines[i++]);
    frag.append(paragraph(parts.join("\n")));
  }
  return frag;
}
const bookKey = "domus.prayerBook";
const selector = node("select", "prayer-book");
selector.setAttribute("aria-label", "Prayer book");
selector.append(new Option("With God", "lasance"), new Option("The Liturgical Year", "gueranger"));
document.querySelector(".domus-prayers-label, .prayer-reader-header h1")?.after(selector);

function restoreBook() {
  try {
    selector.value = localStorage.getItem(bookKey) === "gueranger" ? "gueranger" : "lasance";
  } catch { /* The selection still works on this page in private browsing. */ }
}
restoreBook();
selector.addEventListener("change", () => {
  try { localStorage.setItem(bookKey, selector.value); } catch {}
});
function syncBook() {
  const previous = selector.value;
  restoreBook();
  if (selector.value !== previous) selector.dispatchEvent(new Event("bookchange"));
}
window.addEventListener("storage", syncBook);
window.addEventListener("pageshow", event => { if (event.persisted) syncBook(); });

function prayerDate() {
  const chosen = new URLSearchParams(location.search).get("date");
  const today = new Date();
  return /^\d{4}-\d{2}-\d{2}$/.test(chosen) ? chosen :
    [today.getFullYear(), today.getMonth()+1, today.getDate()].map(n => String(n).padStart(2,"0")).join("-");
}

for(const section of sections) {
  const source = section.querySelector(".prayer-reader-source");
  const originalSource = source.textContent;
  const hour = section.dataset.prayerFile === "matutinae.md" ? "morning" : "evening";
  const body=section.querySelector(".prayer-content");
  let request=0;
  async function load(){
    const current=++request;
    body.setAttribute("aria-busy","true");
    try{
      const year = selector.value === "gueranger";
      const date = prayerDate();
      source.textContent = year ? "The Liturgical Year · Dom Guéranger · " + date : originalSource;
      body.replaceChildren(node("p","prayer-note","Loading prayers…"));
      let text;
      if (year) {
        const { prayerDay, prayerText } = await import("./liturgical-year.mjs?v=4");
        if (current !== request) return;
        const day = prayerDay(date, hour);
        if (!day) {
          if (current === request) body.replaceChildren(node("p", "prayer-note",
            "Volumes I–VII cover Advent through Low Sunday, including the following Monday when the Annunciation is deferred. Choose a date in that period on Domus or select With God above."));
          return;
        }
        source.textContent = "The Liturgical Year · Dom Guéranger · Vol. " + day.volume + " · " + date;
        text = await prayerText(hour, day);
      } else {
        text = await getText(section.dataset.prayerFile);
      }
      const content = await render(text);
      if(current!==request)return;
      body.replaceChildren(content);
      if (!year || hour === "evening") {
        body.append(node("p","prayer-note prayer-historical", year
          ? "The indulgence notices are reproduced as historical texts."
          : historicalNotice));
      }
    }catch(error){
      if(current!==request)return;
      if(!body.querySelector(".prayer-paragraph")){
        const retry=node("button","prayer-retry","Try again");
        retry.type="button";
        retry.addEventListener("click",()=>void load());
        body.replaceChildren(node("p","prayer-note","The prayer file could not be loaded. Please try again."),retry);
      }
      console.warn("Domus prayer file:",error);
    }finally{if(current===request)body.removeAttribute("aria-busy");}
  }
  selector.addEventListener("change", load);
  selector.addEventListener("bookchange", load);
  if(section.tagName==="DETAILS"){
    section.addEventListener("toggle",()=>{if(section.open)void load();});
    if(section.open)void load();
  }else void load();
}
