// Read-only Domus adapter: Propria remains the source of truth.
const ORIGIN = "https://propria.sacrumflorilegium.com";
export async function onRequestGet({ request }) {
  const params = new URL(request.url).searchParams;
  const date = params.get("date");
  const rubrics = params.get("rubrics") || "1954";
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date || "") || !Number.isFinite(Date.parse(date+"T12:00:00Z")) ||
      new Date(date+"T12:00:00Z").toISOString().slice(0,10)!==date || !["1954","1960"].includes(rubrics)) {
    return Response.json({error:"Invalid date or rubrics."},{status:400});
  }
  const year = date.slice(0,4);
  const paths = rubrics === "1954" ? [
    "/data/mass/pre-1955/"+year+"/"+date+".json?v=spanish-1",
    "/api/mass/1954/"+date, "/api/mass/"+date+"?rubrics=1954"
  ] : ["/data/mass/"+year+"/"+date+".json?v=spanish-1","/api/mass/"+date];
  for (const path of paths) {
    try {
      const response = await fetch(ORIGIN+path,{headers:{Accept:"application/json"},cf:{cacheTtl:900,cacheEverything:true}});
      if (!response.ok) continue;
      const mass = await response.json();
      if (mass.date!==date || mass.rubricKey!==rubrics || !Array.isArray(mass.sections)) continue;
      const sections = mass.sections.filter(s=>s.kind==="lesson"||s.kind==="gospel").map(s=>({
        kind:s.kind, latin:s.latin, english:s.english, spanish:s.spanish||null
      }));
      if (!sections.some(s=>s.kind==="lesson") || !sections.some(s=>s.kind==="gospel")) continue;
      return Response.json({date,rubrics,title:mass.title||"",sections},{
        headers:{"Cache-Control":"public, max-age=300, s-maxage=900","X-Content-Type-Options":"nosniff"}
      });
    } catch (error) { console.warn("Propria audio source",String(error)); }
  }
  return Response.json({error:"Readings unavailable for this date."},{status:503,headers:{"Cache-Control":"no-store"}});
}
