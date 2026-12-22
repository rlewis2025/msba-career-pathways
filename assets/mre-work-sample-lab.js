
/* WFUSB MRE Work Sample Lab. All sample values fictional; students opt in to local downloads. */
(function(){
"use strict";
var meta=null,cases=null,byId={},current="",drafts={},checks={};
var $=function(id){return document.getElementById(id);};
function clean(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c];});}
function say(s){var x=$("mreLabStatus");if(x)x.textContent=s;}
function value(id){return ($(id)&&$(id).value||"").trim();}
function role(){return byId[current]||null;}
function caseInfo(){return cases&&cases[current]||null;}
function metricRows(c){
 return (c.metrics||[]).map(function(m){return'<span class="mre-lab-tag">'+clean(m.name)+' · '+clean(m.unit)+'</span>';}).join("");
}
function planSteps(c){
 return [
  "Clarify the business problem, stakeholders, assumptions, and relevant employer role.",
  "Define 3 KPIs with units, target, source, time period and quality checks.",
  "Analyze the fictional CSV or a permitted real project and build a defensible work sample.",
  "Present findings, alternatives, risks and a decision-ready recommendation."
 ];
}
var questions=[
"Can I explain how the KPIs were defined and calculated?",
"Can I show the working analysis, model, dashboard, workpaper or decision memo?",
"Have I documented my own role, decisions and collaboration?",
"Have I tested assumptions, reconciled sources and recorded limitations?",
"Are my AI use, confidentiality protections and any simulated figures disclosed?",
"Can I defend my recommendation in a 90-second interview walkthrough?"
];
function saveDraft(){
 if(!current)return;
 drafts[current]={scope:value("mreLabScope"),sprint:value("mreLabTimeline"),artifact:value("mreLabArtifact"),problem:value("mreLabNotes"),ownership:value("mreLabOwnership"),validation:value("mreLabValidation"),action:value("mreLabAction")};
 checks[current]=Array.from(document.querySelectorAll("#mreLabChecklist input")).map(function(e){return e.checked;});
}
function restoreDraft(){
 var d=drafts[current]||{};
 ["Scope","Timeline","Artifact","Notes","Ownership","Validation","Action"].forEach(function(k){
  var id="mreLab"+k,field=$(id);if(field){var key={Notes:"problem",Scope:"scope",Timeline:"sprint",Artifact:"artifact",Ownership:"ownership",Validation:"validation",Action:"action"}[k];if(d[key]!=null)field.value=d[key];else if(field.tagName!=="SELECT")field.value="";}
 });
}
function updateProgress(){
 var a=Array.from(document.querySelectorAll("#mreLabChecklist input")),sum=a.filter(function(e){return e.checked;}).length;
 $("mreLabProgressText").textContent=sum+" of "+a.length+" preparation checks completed";
 $("mreLabProgressFill").style.width=(a.length?100*sum/a.length:0)+"%";
 $("mreLabProgressFill").parentNode.setAttribute("aria-valuenow",String(sum));
}
function render(){
 var r=role(),c=caseInfo();if(!r||!c)return;
 $("mreLabTitle").textContent=r.title;
 $("mreLabSector").textContent=(r.stage==="internship"?"Internship example":"Full-time / early-career example")+" · Fictional scenario";
 $("mreLabProblem").textContent=c.problem;
 $("mreLabMetrics").innerHTML=metricRows(c);
 $("mreLabSample").textContent=c.deliverable+" Suggested source evidence: "+r.evidence;
 $("mreLabSteps").innerHTML=planSteps(c).map(function(t){return"<li>"+clean(t)+"</li>";}).join("");
 $("mreLabPitch").textContent="Explain the business objective, one KPI that is off target, the method you used, your recommendation, the decision owner, and how success would be monitored.";
 $("mreLabInterview").textContent=c.interview;
 $("mreLabResume").textContent="Sample wording only: Applied [method or tool] to [accurately described project or simulated case], evaluated [verified evidence or assumptions], and recommended [documented action]. Do not claim results you did not achieve.";
 $("mreLabChecklist").innerHTML=questions.map(function(q,i){return '<label class="mre-lab-check"><input type="checkbox" data-mre-check="'+i+'" '+((checks[current]||[])[i]?"checked":"")+'><span>'+clean(q)+'</span></label>';}).join("");
 restoreDraft();updateProgress();
 $("mreLabBrief").hidden=true;$("mreLabResult").textContent="";
 say("Choose a work sample and document your own evidence. All written entries remain in this browser tab.");
}
function selectRole(id,scroll){
 if(!byId[id])return;
 if(current)saveDraft();
 current=id;$("mreLabRole").value=id;render();
 if(scroll){location.hash="mre-evidence-lab";$("mre-evidence-lab").scrollIntoView({block:"start",behavior:"smooth"});}
}
function coachingBrief(){
 saveDraft();
 var r=role(),c=caseInfo(),d=drafts[current]||{},a=checks[current]||[];
 var label={simulation:"Simulated practice",course:"Course project",practicum:"Practicum / consulting project",internship:"Internship / work experience",organization:"Student organization / community impact"};
 return [
 "WAKE FOREST UNIVERSITY SCHOOL OF BUSINESS | MARKET READINESS & EMPLOYMENT",
 meta.programName+" | WORK SAMPLE LAB | COACHING PREPARATION BRIEF",
 "STUDENT DRAFT · not independently verified · no employer endorsement",
 "",
 "TARGET ROLE: "+r.title,
 "ROLE EXAMPLE SOURCE: "+r.codes+" (October 27, 2026 MRE research)",
 "EVIDENCE TYPE: "+(label[d.scope]||"Not specified"),
 "PREPARATION WINDOW: "+(d.sprint||"Not specified"),
 "ILLUSTRATIVE PRACTICE PROBLEM: "+c.problem,
 "ROLE SKILL SIGNALS: "+r.hard+" Professional capabilities: "+r.soft,
 "SUGGESTED WORK SAMPLE: "+c.deliverable,
 "MEASURES TO DEFINE: "+c.metrics.map(function(m){return m.name+" ("+m.unit+")";}).join("; "),
 "",
 "MY ACTUAL OR PLANNED WORK SAMPLE: "+(d.artifact||"(Not entered)"),
 "MY BUSINESS QUESTION / RECOMMENDATION: "+(d.problem||"(Not entered)"),
 "MY INDIVIDUAL CONTRIBUTION: "+(d.ownership||"(Not entered)"),
 "MY VALIDATION / LIMITATIONS: "+(d.validation||"(Not entered)"),
 "MY NEXT ACTION: "+(d.action||"(Not entered)"),
 "",
 "SELF-REPORTED PREPARATION CHECKS:",
 ...questions.map(function(q,i){return(a[i]?"[x] ":"[ ] ")+q;}),
 "",
 "90-SECOND INTERVIEW PREPARATION:",
 $("mreLabPitch").textContent,
 "FOLLOW-UP PRACTICE: "+c.interview,
 "ELIGIBILITY TO VERIFY: "+r.eligibility,
 "",
 "IMPORTANT: Metrics, case and CSV are fabricated learning examples, not employer data or observed outcomes.",
 "Do not present modeled or simulated numbers as achieved results. Confirm all résumé/interview claims with evidence and a career coach.",
 "Research: https://docs.google.com/document/d/1lJOsqR8vA87h49KnvtLWwyQbdhiqRd_2/edit"
 ].join("\n");
}
function downloadFile(name,content,type){
 var blob=new Blob([content],{type:type}),url=URL.createObjectURL(blob),a=document.createElement("a");
 a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();
 setTimeout(function(){URL.revokeObjectURL(url);},1000);
}
function exportCSV(){
 var c=caseInfo(),r=role();if(!c||!r)return;
 var dates=["2026-05","2026-06","2026-07","2026-08","2026-09","2026-10"];
 var rows=[["month","metric","unit","simulated_value","illustrative_target","scenario","data_status"]];
 c.metrics.forEach(function(m){
  dates.forEach(function(month,i){
   var progress=i/5,from=Number(m.start),target=Number(m.target),v=from+(target-from)*progress*.75;
   if(m.unit==="count"||m.unit==="days"||m.unit==="hours"||m.unit==="USD"||m.unit==="USD thousands")v=Math.round(v);
   else if(m.unit==="score"||m.unit==="ratio")v=Math.round(v*100)/100;
   else v=Math.round(v*10)/10;
   rows.push([month,m.name,m.unit,v,target,r.title,"FICTIONAL / SIMULATED / NOT AN OBSERVED OUTCOME"]);
  });
 });
 function q(z){return '"'+String(z==null?"":z).replace(/"/g,'""')+'"';}
 var csv=rows.map(function(row){return row.map(q).join(",");}).join("\r\n");
 downloadFile("WFUSB_"+meta.program.toUpperCase()+"_"+current+"_SAMPLE_KPI_DATA.csv",csv,"text/csv;charset=utf-8");
 say("Excel-compatible CSV downloaded. These 18 sample values are for practice. Review the metric definitions before you begin.");
}
function copyBrief(){
 var s=coachingBrief();
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(function(){say("Coaching brief copied.");}).catch(function(){say("Clipboard unavailable. Use Download TXT.");});}
 else say("Clipboard unavailable. Use Download TXT.");
}
function addLaunchButton(){
 var detail=$("mreDemandDetail");if(!detail||detail.querySelector("[data-mre-lab-launch]"))return;
 var row=detail.querySelector(".mre-demand-actions");if(!row)return;
 var b=document.createElement("button");b.type="button";b.className="mre-demand-button";b.dataset.mreLabLaunch="1";b.textContent="Build a Work Sample";row.insertBefore(b,row.firstChild);
}
function init(){
 if(!$("mreWorkSampleLab"))return;
 Promise.all([
  fetch("data/in-demand-skills.json",{cache:"no-store"}).then(function(r){if(!r.ok)throw Error("role catalog unavailable");return r.json();}),
  fetch("data/work-sample-cases.json",{cache:"no-store"}).then(function(r){if(!r.ok)throw Error("case catalog unavailable");return r.json();})
 ]).then(function(arr){
  meta=arr[0];var caseFile=arr[1];cases=caseFile.cases||{};
  if(!meta.roles||meta.roles.length!==8||Object.keys(cases).length!==8||meta.program!==caseFile.program)throw Error("role and case data mismatch");
  meta.roles.forEach(function(r){byId[r.id]=r;});
  $("mreLabRole").innerHTML=meta.roles.map(function(r){return '<option value="'+clean(r.id)+'">'+clean(r.title)+'</option>';}).join("");
  var d=$("mreDemandRole");current=d&&byId[d.value]?d.value:(meta.program==="msa"||meta.program==="msba"?meta.program+"-5":meta.program+"-1");
  $("mreLabRole").value=current;render();
  Array.from(document.querySelectorAll("#mreWorkSampleLab [data-requires-data]")).forEach(function(el){el.disabled=false;});
  var skills=$("mreDemandDetail");
  if(skills){
   new MutationObserver(addLaunchButton).observe(skills,{childList:true});
   addLaunchButton();
   skills.addEventListener("click",function(event){
    if(event.target.closest("[data-mre-lab-launch]")){
     var cur=$("mreDemandRole");selectRole(cur&&byId[cur.value]?cur.value:current,true);
    }
   });
  }
  say("The lab is ready. Student entries remain in this tab until it is closed or refreshed.");
 }).catch(function(e){say("Unable to load role-linked work sample data. "+e.message);});
 $("mreLabRole").addEventListener("change",function(e){selectRole(e.target.value,false);});
 $("mreLabChecklist").addEventListener("change",function(e){if(e.target.hasAttribute("data-mre-check")){checks[current]=Array.from(document.querySelectorAll("#mreLabChecklist input")).map(function(x){return x.checked;});updateProgress();}});
 $("mreLabGenerate").addEventListener("click",function(){$("mreLabResult").textContent=coachingBrief();$("mreLabBrief").hidden=false;say("Coaching brief generated. Review it for accuracy before sharing.");});
 $("mreLabDownload").addEventListener("click",function(){downloadFile("WFUSB_"+meta.program.toUpperCase()+"_Work_Sample_Coaching_Brief.txt",coachingBrief(),"text/plain;charset=utf-8");say("Text brief downloaded to your device.");});
 $("mreLabCopy").addEventListener("click",copyBrief);
 $("mreLabSampleData").addEventListener("click",exportCSV);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();
})();
