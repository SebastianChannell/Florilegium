const $ = id => document.getElementById("audio-"+id);
const panel = document.getElementById("hodie-audio");
let synth; try { synth=window.speechSynthesis; } catch {}
const supported=!!synth && typeof window.SpeechSynthesisUtterance==="function";
let date="", rubrics="1954", lang="en", mass=null, tracks=[], index=0, request=0, controller=null;
let generation=0, mode="idle", progress=0, timer=null, active=null;
const playIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l12-7z"/></svg>';
const pauseIcon='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
function status(text){ $("status").textContent=text; }
function link(){
  const url=new URL("https://propria.sacrumflorilegium.com/");
  url.searchParams.set("date",date);
  if(rubrics==="1954")url.searchParams.set("rubrics","1954");
  if(lang==="es")url.searchParams.set("lang","es");
  $("propria-link").href=url.href;
}
function plain(value){ return new DOMParser().parseFromString(value||"","text/html").body.textContent.trim(); }
function toTrack(section){
  const translation=lang==="es"?section.spanish:section.english;
  const label=section.kind==="lesson"?"Lectio":"Evangelium";
  if(!translation?.html) return {label,ref:"",text:""};
  let reference="";
  const lines=translation.html.split(/<br\s*\/?>/i).map(line=>{
    const doc=new DOMParser().parseFromString(line,"text/html");
    const body=doc.body;
    const rubric=body.querySelector(".rubric");
    if(rubric && rubric.textContent.trim().match(/\d+:\d+/)) reference ||= rubric.textContent.trim();
    // Preserve decorative initials; omit standalone rubrics, including the priest's private concluding prayer.
    if(rubric && rubric.textContent.trim()==="S." && body.textContent.trim().startsWith("S.")) return "";
    for(const element of body.querySelectorAll(".rubric,.marker,.rubric-symbol")){
      if(element.matches(".rubric") && element.querySelector("strong em") && /^\p{L}$/u.test(element.textContent.trim())) element.replaceWith(element.textContent);
      else element.remove();
    }
    return body.textContent.replace(/\s+/g," ").trim();
  }).filter(Boolean);
  return {label,ref:reference,text:lines.join("\n")};
}
function setProgress(n){progress=Math.max(0,Math.min(100,n));$("progress").value=progress;
  $("progress-label").textContent=mode==="idle"?"Ready to listen":mode==="done"?"Completed":mode==="gap"?"Next reading follows…":Math.round(progress)+"% of reading";
}
function render(){
  const current=tracks[index];
  $("now").textContent=current?.label||"Lectio · Evangelium";
  $("ref").textContent=current?.ref||"";
  $("count").textContent=tracks.length?(index+1)+" of "+tracks.length:"";
  $("play").disabled=!supported||!current?.text;
  $("play").innerHTML=mode==="playing"?pauseIcon:playIcon;
  $("play").setAttribute("aria-label",mode==="playing"?"Pause":mode==="paused"?"Resume":"Play readings");
  $("prev").disabled=!supported||index===0||!tracks[index-1]?.text;
  $("next").disabled=!supported||index>=tracks.length-1||!tracks[index+1]?.text;
  $("stop").disabled=mode==="idle";
  $("summary").textContent=mode==="playing"?"Playing · "+current?.label:mode==="paused"?"Paused · "+current?.label:"Lectio · Evangelium · Propria";
  [...$("queue").children].forEach((button,i)=>button.setAttribute("aria-current",String(i===index)));
  setProgress(progress);
}
function voices(){
  const select=$("voice"),old=select.value;
  select.replaceChildren(new Option("Device default",""));
  if(supported) for(const voice of synth.getVoices().filter(v=>v.lang.toLowerCase().startsWith(lang))) select.add(new Option(voice.name,voice.voiceURI));
  if([...select.options].some(o=>o.value===old))select.value=old;
}
function cancel(){
  generation++;clearTimeout(timer);mode="idle";active=null;
  if(supported)try{synth.cancel()}catch{}
}
function rebuild(){
  cancel();index=0;progress=0;
  tracks=mass?mass.sections.map(toTrack):[];
  $("feast").textContent=mass?.title||"";
  $("queue").replaceChildren();
  tracks.forEach((track,i)=>{
    const button=document.createElement("button");button.type="button";button.disabled=!supported||!track.text;
    const text=document.createElement("span");text.textContent=String(i+1).padStart(2,"0")+" · "+track.label;
    const ref=document.createElement("small");ref.textContent=track.ref||"Translation unavailable";text.append(ref);
    const icon=document.createElement("span");icon.textContent="▶";icon.setAttribute("aria-hidden","true");
    button.append(text,icon);button.addEventListener("click",()=>start(i));$("queue").append(button);
  });
  render();
  if(mass) status(!supported?"Speech synthesis is unavailable in this browser. Open Propria to read.":tracks.some(t=>!t.text)?"A selected translation is unavailable; choose another language or open Propria.":"Press play to listen to the appointed readings.");
}
async function load(){
  if(!date||!panel.open)return;
  controller?.abort();controller=new AbortController();
  const id=++request,selected=date,edition=rubrics;
  status("Loading appointed readings…");
  try{
    const response=await fetch("./api/mass-readings?date="+encodeURIComponent(selected)+"&rubrics="+edition,{headers:{Accept:"application/json"},signal:controller.signal});
    if(!response.ok)throw Error("Mass readings: "+response.status);
    const data=await response.json();
    if(data.date!==selected||data.rubrics!==edition||!Array.isArray(data.sections))throw Error("Unexpected readings");
    if(id!==request)return;
    mass=data;rebuild();
  }catch(error){
    if(id!==request||error.name==="AbortError")return;
    status("Readings unavailable for this date. You can still open Propria.");
  }
}
function reset(){
  request++;controller?.abort();mass=null;rebuild();link();status("Open to load the appointed readings.");
  if(panel.open)void load();
}
export function updateAudioDate(value){
  if(date===value)return;
  date=value;reset();
}
function start(i){
  if(!supported||!tracks[i]?.text)return;
  cancel();index=i;progress=0;mode="playing";render();
  const id=generation,track=tracks[i];
  try{
    const u=new SpeechSynthesisUtterance(track.text);
    active=u;u.lang=lang==="es"?"es-ES":"en-US";u.rate=Number($("rate").value);
    const voice=synth.getVoices().find(v=>v.voiceURI===$("voice").value);
    if(voice){u.voice=voice;u.lang=voice.lang;}
    status("Starting audio…");
    timer=setTimeout(()=>{if(id===generation){cancel();render();status("Speech did not start. Try another voice or Safari.")}},10000);
    u.onstart=()=>{if(id!==generation)return;clearTimeout(timer);status("Reading "+track.label+"…");};
    u.onboundary=e=>{if(id===generation)setProgress(e.charIndex/track.text.length*100);};
    u.onend=()=>{
      if(id!==generation)return;clearTimeout(timer);active=null;progress=100;
      if(i+1<tracks.length && tracks[i+1].text){
        mode="gap";render();status("Next reading follows…");
        timer=setTimeout(()=>{if(id===generation)start(i+1)},1000);
      }else{
        mode="done";render();status(i+1<tracks.length?"Next translation unavailable.":"All appointed readings completed.");
      }
    };
    u.onerror=()=>{if(id!==generation)return;cancel();render();status("Speech could not play. Try another voice or Safari.");};
    synth.speak(u);
  }catch{cancel();render();status("Speech could not play on this device.");}
}
$("play").addEventListener("click",()=>{
  if(!supported)return;
  if(mode==="playing"){try{synth.pause();mode="paused";render();status("Paused.");}catch{cancel();render();}}
  else if(mode==="paused"){try{synth.resume();mode="playing";render();status("Reading…");}catch{start(index);}}
  else start(mode==="done"?0:mode==="gap"?index+1:index);
});
$("stop").addEventListener("click",()=>{cancel();progress=0;render();status("Playback stopped.");});
$("prev").addEventListener("click",()=>start(index-1));
$("next").addEventListener("click",()=>start(index+1));
for(const button of document.querySelectorAll("[data-audio-rubrics]"))button.addEventListener("click",()=>{
  if(rubrics===button.dataset.audioRubrics)return;
  rubrics=button.dataset.audioRubrics;
  for(const b of document.querySelectorAll("[data-audio-rubrics]"))b.setAttribute("aria-pressed",String(b===button));
  reset();
});
for(const button of document.querySelectorAll("[data-audio-lang]"))button.addEventListener("click",()=>{
  if(lang===button.dataset.audioLang)return;
  lang=button.dataset.audioLang;
  for(const b of document.querySelectorAll("[data-audio-lang]"))b.setAttribute("aria-pressed",String(b===button));
  voices();link();if(mass)rebuild();
});
for(const select of [$("rate"),$("voice")])select.addEventListener("change",()=>{if(["playing","paused","gap"].includes(mode)){cancel();progress=0;render();status("Settings changed. Press play to restart the reading.");}});
panel.addEventListener("toggle",()=>{if(panel.open&&!mass)void load();});
if(supported)synth.addEventListener?.("voiceschanged",voices);
window.addEventListener("pagehide",()=>{cancel();render();});
voices();render();
