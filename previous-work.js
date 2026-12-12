async function loadContent(){
  const response = await fetch("previous-work.json");
  const data = await response.json();
  const $ = (id)=>document.getElementById(id);
  $("page-title").textContent=data.page.title;
  $("eyebrow").textContent=data.page.eyebrow;
  $("intro-title").textContent=data.page.intro_title;
  $("intro").textContent=data.page.intro;
  $("disclaimer").textContent=data.page.disclaimer;

  const serviceMap=new Map(data.services.map(s=>[s.id,s]));
  const projects=data.projects.filter(p=>Array.isArray(p.indicators)&&p.indicators.some(i=>i.label&&i.value));
  const filters=["الكل",...new Set(projects.map(p=>p.sector))];
  $("filters").innerHTML=filters.map((f,i)=>`<button class="filter ${i===0?"active":""}" data-filter="${f}">${f}</button>`).join("");

  const grid=$("project-grid");
  grid.innerHTML=projects.map(p=>`
    <article class="project-card" data-sector="${p.sector}">
      <img class="project-image" src="${p.image}" alt="${p.image_alt||p.title}" loading="lazy">
      <div class="project-body">
        <div class="project-meta"><span>${p.sector}</span><span>•</span><span>${p.location}</span></div>
        <h3>${p.title}</h3><p>${p.summary}</p>
        <div class="tag-list">${p.service_ids.map(id=>serviceMap.get(id)).filter(Boolean).map(s=>`<span class="tag">${s.title}</span>`).join("")}</div>
        <a class="text-link" href="service-details.html?project=${encodeURIComponent(p.id)}">استعراض نطاق الدراسة والمؤشرات ←</a>
      </div>
    </article>`).join("");

  // لا تظهر أي بطاقة لا تتوفر لها صورة فعلية قابلة للتحميل.
  document.querySelectorAll(".project-image").forEach(img=>{
    img.addEventListener("error",()=>{img.closest(".project-card").remove();refreshEmpty();});
  });
  function refreshEmpty(){ $("empty-state").hidden=grid.querySelectorAll(".project-card:not([hidden])").length>0; }
  document.querySelectorAll(".filter").forEach(btn=>btn.addEventListener("click",()=>{
    document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b===btn));
    grid.querySelectorAll(".project-card").forEach(card=>card.hidden=btn.dataset.filter!=="الكل"&&card.dataset.sector!==btn.dataset.filter);
    refreshEmpty();
  }));
  $("service-grid").innerHTML=data.services.map(s=>`
    <article class="service-card"><h3>${s.title}</h3><p>${s.description}</p>
    <a href="service-details.html?service=${encodeURIComponent(s.id)}">تفاصيل الخدمة ←</a></article>`).join("");
  refreshEmpty();
}
loadContent().catch(err=>{console.error(err);document.getElementById("empty-state").hidden=false;document.getElementById("empty-state").textContent="تعذر تحميل بيانات الصفحة. تحقق من وجود ملف previous-work.json بجوار ملفات الصفحة.";});
