const form = document.getElementById("surveyForm");
const msg = document.getElementById("formMessage");
const rating = document.getElementById("rating");
rating.addEventListener("input",()=>document.getElementById("ratingValue").textContent=`${rating.value} / 5`);
const charts = {};
const palette = ["#8b7cff","#55d6e8","#f3a86b","#6dd6a5","#f27d9b","#b7a8ff","#8fa8c9"];
function drawChart(id,type,items){
  const ctx=document.getElementById(id);
  if(charts[id]) charts[id].destroy();
  charts[id]=new Chart(ctx,{type,data:{labels:items.map(x=>x.label),datasets:[{data:items.map(x=>x.count),backgroundColor:palette,borderColor:"#111a2d",borderWidth:2,borderRadius:5}]},options:{responsive:true,maintainAspectRatio:false,plugins:{legend:{display:type==="doughnut",labels:{color:"#a6b1c8",boxWidth:10,font:{size:10}}}},scales:type==="bar"?{x:{ticks:{color:"#a6b1c8"},grid:{display:false}},y:{beginAtZero:true,ticks:{color:"#a6b1c8",precision:0},grid:{color:"#293650"}}}:{}}});
}
async function loadStats(){
 try{
  const r=await fetch("/api/stats");const s=await r.json();
  document.getElementById("total").textContent=s.total;
  document.getElementById("average").textContent=s.averageImpact ? `${s.averageImpact} / 5` : "—";
  drawChart("toolsChart","doughnut",s.tools);drawChart("frequencyChart","bar",s.frequency);
  drawChart("timeChart","doughnut",s.timeSaved);drawChart("concernsChart","bar",s.concerns);
  const progress=Math.min(100,s.total/121*100);document.querySelector(".progress i").style.width=progress+"%";
 }catch(e){console.error(e)}
}
function selected(name){return [...document.querySelectorAll(`input[name="${name}"]:checked`)].map(x=>x.value)}
form.addEventListener("submit",async e=>{
 e.preventDefault();msg.textContent="Submitting…";
 const d=new FormData(form);
 const payload={
  respondentToken:localStorage.getItem("aiResearchToken") || crypto.randomUUID(),
  age_group:d.get("age_group"),university:d.get("university"),study_year:d.get("study_year"),
  ai_tools:selected("ai_tools"),usage_frequency:d.get("usage_frequency"),purposes:selected("purposes"),
  time_saved:d.get("time_saved"),productivity_impact:Number(d.get("productivity_impact")),
  concerns:d.get("concerns"),consent:document.getElementById("consent").checked
 };
 try{
  const r=await fetch("/api/survey",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)});
  const result=await r.json();
  if(!r.ok)throw new Error(result.error||"Submission failed");
  localStorage.setItem("aiResearchToken",payload.respondentToken);
  msg.textContent=result.message;form.reset();rating.value=3;document.getElementById("ratingValue").textContent="3 / 5";
  await loadStats();
 }catch(err){msg.textContent=err.message}
});
loadStats();setInterval(loadStats,30000);
