
/* WFUSB MRE | In-Demand Job Skills | shared student-facing module. */
(function () {
  "use strict";
  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function(ch) {
      return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch];
    });
  }
  function init() {
    var app = document.getElementById("mreDemandApp");
    if (!app) return;
    var stageSelect = document.getElementById("mreDemandStage");
    var roleSelect = document.getElementById("mreDemandRole");
    var detail = document.getElementById("mreDemandDetail");
    var status = document.getElementById("mreDemandStatus");
    var catalog, selectedRole, selectedSkill = 0, readiness = "practice";
    var allRoles = [];
    var labels = {learn:"I need to learn it",practice:"I am practicing",prove:"I have a work sample"};
    function notice(t) { status.textContent = t; }
    function roleSkills(r) {
      return String(r.hard || "").split(/\s*;\s*/).map(function(x){return x.trim();}).filter(Boolean).slice(0,7);
    }
    function prepareSelect() {
      var stage = stageSelect.value;
      var prev = roleSelect.value;
      var options = allRoles.filter(function(r) {return stage === "all" || r.stage === stage;});
      roleSelect.innerHTML = "";
      options.forEach(function(r) {
        var o = document.createElement("option"); o.value = r.id; o.textContent = r.title;
        roleSelect.appendChild(o);
      });
      if (options.some(function(r){return r.id === prev;})) roleSelect.value = prev;
      else if (options.length) roleSelect.value = options[0].id;
      selectedSkill=0; readiness="practice"; renderRole();
    }
    function renderRole() {
      selectedRole = allRoles.find(function(r){return r.id === roleSelect.value;});
      if (!selectedRole) {detail.textContent = "Choose a role family to explore.";return;}
      var r=selectedRole, skills=roleSkills(r);
      if (selectedSkill>=skills.length) selectedSkill=0;
      var tech = skills.map(function(sk,i){
        return '<button type="button" class="mre-skill-btn" data-mre-skill="'+i+'" aria-pressed="'+(i===selectedSkill?'true':'false')+'">'+escapeHtml(sk)+'</button>';
      }).join("");
      var people=String(r.soft||"").split(/\s*;\s*/).map(function(z){return z.trim();}).filter(Boolean).map(function(z){return '<li>'+escapeHtml(z)+'</li>';}).join("");
      var choice = skills[selectedSkill] || "Role-specific technical application";
      detail.innerHTML =
       '<div class="mre-demand-role-line"><div><h3>'+escapeHtml(r.title)+'</h3><p class="mre-demand-ref">Employer example(s): '+escapeHtml(r.codes)+' · MRE October 2026 research</p></div><span class="mre-demand-badge">'+(r.stage==="internship"?"Internship example":"Full-time entry example")+'</span></div>'+
       '<div class="mre-demand-grid"><div class="mre-demand-card"><h4>Technical and functional skill signals</h4><p class="mre-demand-note">Select one capability to prioritize. Requirements differ by individual employer and role.</p><div class="mre-skill-list" role="group" aria-label="Choose a priority skill">'+tech+'</div><h4 style="margin-top:17px!important">People and professional skills</h4><ul class="mre-demand-list">'+people+'</ul></div>'+
       '<div class="mre-demand-card"><h4>Evidence that makes you credible</h4><p class="mre-demand-note">'+escapeHtml(r.evidence)+'</p><h4>Eligibility reminder</h4><p class="mre-demand-note">'+escapeHtml(r.eligibility)+'</p><label for="mreDemandReadiness" style="display:block;font-size:12px;font-weight:800;margin-top:12px">Your current evidence level (self-check)</label><select id="mreDemandReadiness" style="width:100%;border-radius:7px;border:1px solid #c8b58c;background:#fff;padding:9px;font-size:13px;margin-top:6px"><option value="learn">I need to learn this skill</option><option value="practice">I am practicing this skill</option><option value="prove">I have an artifact I can explain</option></select><p class="mre-demand-micro">Your selection is a self-assessment, not verification or certification.</p></div></div>'+
       '<div class="mre-demand-proof"><strong>My priority skill: '+escapeHtml(choice)+'</strong><p>Build or identify one relevant project, practicum, internship, simulation or other authentic work sample. Explain your individual contribution, quality checks and business decision; label simulated results accurately.</p></div>'+
       '<div class="mre-demand-actions"><button type="button" class="mre-demand-button primary" data-mre-action="plan">Add to Job Search Plan</button><button type="button" class="mre-demand-button" data-mre-action="builder">Open matching Skill Builder</button><a class="mre-demand-button" href="#curriculum">Curriculum evidence</a><a class="mre-demand-button" href="#linkedin-learning">LinkedIn Learning</a><button type="button" class="mre-demand-button" data-mre-action="copy">Copy preparation brief</button></div>'+
       '<p class="mre-demand-micro">Role samples are coaching priorities, not live vacancies or universal hiring requirements. Validate the actual posting, graduation window, work authorization, location and any credential requirements.</p>';
      var sel=document.getElementById("mreDemandReadiness"); if(sel)sel.value=readiness;
      notice("");
    }
    function brief() {
      var r=selectedRole, sk=roleSkills(r)[selectedSkill]||"Role-specific skill";
      return "WFUSB MRE | "+catalog.programName+" career preparation\nRole: "+r.title+"\nSelected skill: "+sk+"\nSelf-check: "+labels[readiness]+"\nProfessional skills: "+r.soft+"\nSuggested work-sample evidence: "+r.evidence+"\nEligibility to verify: "+r.eligibility+"\nNext step: Produce or locate a truthful artifact, practice explaining it, and review it with an MRE career coach.\nSource: MRE Entry-Level Roles & Skills Intelligence, Oct 27, 2026. Representative employer examples "+r.codes+"; not a current vacancy listing.";
    }
    function copyBrief() {
      var t=brief();
      if(navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(t).then(function(){notice("Preparation brief copied.");}).catch(function(){fallbackCopy(t);});
      } else fallbackCopy(t);
    }
    function fallbackCopy(t) {
      var ta=document.createElement("textarea");ta.value=t;ta.style.position="fixed";ta.style.left="-9999px";document.body.appendChild(ta);ta.select();
      var ok=false;try{ok=document.execCommand("copy");}catch(e){}ta.remove();
      notice(ok?"Preparation brief copied.":"Copy was unavailable. You can select the role and evidence on this page.");
    }
    function addToPlan() {
      var r=selectedRole, sk=roleSkills(r)[selectedSkill]||"Role-specific skill";
      var plan = document.getElementById(catalog.planAnchor);
      if(!plan) {notice("Open the Job Search Plan using the website navigation.");return;}
      var existing=plan.querySelector(".mre-demand-plan-bridge");
      if(existing)existing.remove();
      var banner=document.createElement("div");banner.className="mre-demand-plan-bridge";banner.setAttribute("role","status");
      var title=document.createElement("strong"); title.textContent="From In-Demand Job Skills: "+r.title;
      var summary=document.createElement("p");summary.textContent="Focus: "+sk+" · "+labels[readiness]+". Suggested evidence: "+r.evidence+" Select a matching skill in the plan's Step 2; confirm the actual job requirements with your coach.";
      banner.appendChild(title);banner.appendChild(summary);
      var first=plan.querySelector(".section-header");if(first)first.parentNode.insertBefore(banner,first.nextSibling);else plan.insertBefore(banner,plan.firstChild);
      var sel=document.getElementById(catalog.planSelect);
      if(sel && r.planValue && Array.from(sel.options).some(function(o){return o.value===r.planValue;})){
        sel.value=r.planValue;sel.dispatchEvent(new Event("change",{bubbles:true}));
      }
      window.location.hash="#"+catalog.planAnchor; plan.scrollIntoView({behavior:"smooth",block:"start"});
      notice("Selected role sent to the on-page Job Search Plan.");
    }
    function openBuilder() {
      var r=selectedRole;
      var buttons=Array.from(document.querySelectorAll("#skills .se-role-btn"));
      var match=buttons.find(function(b){
        var a=b.getAttribute("data-skill-role")||"",o=b.getAttribute("onclick")||"";
        return a===r.builderKey || o.indexOf("'"+r.builderKey+"'")>=0;
      });
      if(match) {try{match.click();}catch(e){}} 
      var skills=document.getElementById("skills");
      if(skills){window.location.hash="#skills";skills.scrollIntoView({behavior:"smooth",block:"start"});}
      notice(match?"Matching role family opened in Skill Builder. Choose the closest skill in Step 2.":"Skill Builder opened. Select the closest role and priority skill.");
    }
    stageSelect.addEventListener("change",prepareSelect);
    roleSelect.addEventListener("change",function(){selectedSkill=0;readiness="practice";renderRole();});
    detail.addEventListener("click",function(e){
      var target=e.target.closest("[data-mre-skill]"); if(target){selectedSkill=Number(target.dataset.mreSkill);renderRole();return;}
      var act=e.target.closest("[data-mre-action]");if(!act)return;
      if(act.dataset.mreAction==="plan")addToPlan();
      else if(act.dataset.mreAction==="builder")openBuilder();
      else if(act.dataset.mreAction==="copy")copyBrief();
    });
    detail.addEventListener("change",function(e){if(e.target.id==="mreDemandReadiness") readiness=e.target.value;});
    fetch("data/in-demand-skills.json",{cache:"no-store"}).then(function(r){if(!r.ok)throw Error("Data file unavailable");return r.json();}).then(function(data){
      if(!data || !Array.isArray(data.roles) || data.roles.length!==8)throw Error("Unexpected role data");
      catalog=data; allRoles=data.roles;
      stageSelect.value=(data.program==="msa"||data.program==="msm"||data.program==="msba")?"full-time":"all";
      prepareSelect();
    }).catch(function(err){detail.innerHTML='<p class="mre-demand-note">Skills intelligence could not load. Please refresh the page or use the existing Skill Builder and Job Search Plan.</p>';notice("Unable to load role profiles: "+err.message);});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);
  else init();
})();
