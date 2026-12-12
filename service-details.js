async function initDetail(){
 const data=await (await fetch("previous-work.json")).json();
 const q=new URLSearchParams(location.search), project=data.projects.find(p=>p.id===q.get("project")), service=data.services.find(s=>s.id===(q.get("service")||(project&&project.service_ids[0])));
 const title=document.getElementById("detail-title"), summary=document.getElementById("detail-summary");
 if(project){
   title.textContent=project.title;summary.textContent=project.summary;
   document.getElementById("project-info").innerHTML=`<div class="project-meta"><span>${project.sector}</span><span>•</span><span>${project.location}</span></div><div class="tag-list">${project.service_ids.map(id=>data.services.find(s=>s.id===id)).filter(Boolean).map(s=>`<a class="tag" href="service-details.html?service=${s.id}">${s.title}</a>`).join("")}</div>`;
   document.getElementById("indicators").innerHTML=project.indicators.map(i=>`<article class="service-card"><p>${i.label}</p><h3>${i.value}</h3></article>`).join("");
   document.getElementById("detail-disclaimer").textContent=project.source_note+" "+data.page.disclaimer;
 } else { document.getElementById("project-info").remove(); document.getElementById("indicators").remove(); document.getElementById("detail-disclaimer").textContent=data.page.disclaimer; }
 if(service){
   document.getElementById("service-info").innerHTML=`<h2 style="color:var(--green)">${service.title}</h2><p>${service.description}</p>`;
   document.getElementById("scope").innerHTML=service.scope.map((x,i)=>`<article class="service-card"><h3>0${i+1}</h3><p>${x}</p></article>`).join("");
 }else{title.textContent="لم يتم العثور على الدراسة المطلوبة";summary.textContent="يرجى العودة إلى صفحة سابقة الأعمال واختيار نموذج متاح.";}
}
initDetail().catch(()=>{document.getElementById("detail-title").textContent="تعذر تحميل التفاصيل";});
