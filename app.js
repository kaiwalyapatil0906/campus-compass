const $ = (id) => document.getElementById(id);
const floorOrder = ["Ground Floor","First Floor","Second Floor","Third Floor","Fourth Floor","Fifth Floor","Sixth Floor","Seventh Floor","Basement","Floor not specified","Multiple floors","Ground access"];
let activeFloor = "All floors";
let activeCategory = "All categories";
const norm = value => String(value || "").toLowerCase().replace(/[^a-z0-9 ]/g," ").replace(/\s+/g," ").trim();
const statusClass = p => /needs verification|conflict/i.test(p.verified || "") ? "check" : /student reported|reported|visually supported|approximate location/i.test(p.verified || "") ? "reported" : "";
const statusText = p => { const v=p.verified||""; if(/needs verification|conflict/i.test(v)) return "Needs verification"; if(/approximate location/i.test(v)) return "Approximate location"; if(/student reported|reported|visually supported/i.test(v)) return "Student reported"; if(/officially documented|officially verified/i.test(v)) return "Officially documented"; return "Needs verification"; };
function card(p){
  const b=document.createElement("button"); b.type="button"; b.className="place-card";
  const top=document.createElement("div"), name=document.createElement("strong"), meta=document.createElement("small");
  name.textContent=p.name; meta.textContent=[p.room,p.floor].filter(Boolean).join(" · "); top.append(name,meta);
  const bottom=document.createElement("div"); bottom.className="card-bottom";
  const badge=document.createElement("span"); badge.className="status "+statusClass(p); badge.textContent=statusText(p);
  const arrow=document.createElement("span"); arrow.textContent="↗"; bottom.append(badge,arrow); b.append(top,bottom);
  b.addEventListener("click",()=>showDetail(p)); return b;
}
function getVisiblePlaces(){
  const q=norm($("searchInput").value);
  return places.filter(p=>{
    const floorOK=activeFloor==="All floors" || (p.floor||"Floor not specified")===activeFloor;
    const categoryOK=activeCategory==="All categories" || p.category===activeCategory;
    const haystack=norm([p.name,p.room,p.category,p.building,p.floor,p.landmark,p.verified,...(p.aliases||[])].join(" "));
    return floorOK && categoryOK && (!q || haystack.includes(q));
  });
}
function renderPlaces(){
  const q=$("searchInput").value.trim();
  const items=getVisiblePlaces();
  const title=q?`Search results for “${q}”`:activeFloor!=="All floors"?`${activeFloor} locations`:activeCategory!=="All categories"?`${activeCategory} locations`:"Popular places";
  $("resultsTitle").textContent=title;
  $("resultCount").textContent=`${items.length} places`;
  const shown=(!q && activeFloor==="All floors" && activeCategory==="All categories")?items.slice(0,12):items;
  $("placeList").replaceChildren(...shown.map(card));
  $("noResults").classList.toggle("hidden",shown.length!==0);
}
function setActiveFloor(f){
  activeFloor=f;
  document.querySelectorAll(".floor-button").forEach(b=>b.classList.toggle("active",b.dataset.floor===f));
  renderPlaces();
}
function renderFloors(){
  const floors=[...new Set(places.map(p=>p.floor||"Floor not specified"))].sort((a,b)=>floorOrder.indexOf(a)-floorOrder.indexOf(b));
  const all=["All floors",...floors];
  $("floorButtons").replaceChildren(...all.map(f=>{
    const btn=document.createElement("button"); btn.type="button"; btn.className="floor-button"+(f===activeFloor?" active":""); btn.dataset.floor=f;
    const strong=document.createElement("b"),small=document.createElement("small"); strong.textContent=f;
    const count=f==="All floors"?places.length:places.filter(p=>(p.floor||"Floor not specified")===f).length;
    small.textContent=`${count} listed places`; btn.append(strong,small); btn.addEventListener("click",()=>{setActiveFloor(f);$("resultsSection").scrollIntoView({behavior:"smooth"});}); return btn;
  }));
}
function renderCategories(){
  const select=$("categoryFilter");
  const categories=[...new Set(places.map(p=>p.category).filter(Boolean))].sort();
  select.replaceChildren(new Option("All categories","All categories"),...categories.map(c=>new Option(c,c)));
  select.addEventListener("change",()=>{activeCategory=select.value;renderPlaces();});
}
function showDetail(p){
  const root=$("placeDetail"); root.replaceChildren();
  const badge=document.createElement("span"); badge.className="status "+statusClass(p); badge.textContent=statusText(p);
  const h=document.createElement("h2"); h.textContent=p.name;
  const room=document.createElement("p"); room.textContent=[p.room,p.floor,p.category].filter(Boolean).join(" · ");
  const verify=document.createElement("p"); verify.textContent=p.verified||"Verification status not recorded.";
  const meta=document.createElement("div"); meta.className="detail-meta";
  [["LANDMARK",p.landmark||"Not published"],["TIMINGS",p.timings||"Not published"]].forEach(([label,value])=>{const d=document.createElement("div"),s=document.createElement("small"),b=document.createElement("b");s.textContent=label;b.textContent=value;d.append(s,b);meta.append(d);});
  const dh=document.createElement("h3"); dh.textContent="Guidance";
  const ol=document.createElement("ol"); (p.directions||["Ask college staff for the current route."]).forEach(t=>{const li=document.createElement("li");li.textContent=t;ol.append(li);});
  root.append(badge,h,room,verify,meta,dh,ol);
  if(p.source){const source=document.createElement("p");source.className="source-link";source.append("Source: ");const a=document.createElement("a");a.href=p.source;a.target="_blank";a.rel="noopener noreferrer";a.textContent="View source document ↗";source.append(a);root.append(source);}
  if(p.photo){const img=document.createElement("img");img.src=p.photo;img.alt=p.photoNote||"Campus photograph";img.style="width:100%;border-radius:12px;margin-top:12px";root.append(img);if(p.photoNote){const note=document.createElement("p");note.textContent=p.photoNote;root.append(note);}}
  $("placeDialog").showModal();
}
const photos=[
 ["college-exterior.jpg","College exterior"],
 ["atrium-ground-level.webp","Atrium — ground-level view"],
 ["atrium-overview.jpg","Atrium overview"],
 ["atrium-looking-up.jpg","Atrium looking upward"],
 ["atrium-wide-1.webp","Atrium wide view"],
 ["atrium-interior-levels.webp","Atrium interior levels"],
 ["upper-corridor.webp","Upper corridor"],
 ["atrium-upper-walkway.webp","Upper-floor walkway"],
 ["classroom-lecture.webp","Classroom view"],
 ["atrium-wide-2.webp","Atrium wide view — alternate angle"]
];
function renderGallery(){
  const grid=$("photoGallery");
  photos.forEach(([src,label])=>{const f=document.createElement("figure");f.className="gallery-item";const img=document.createElement("img");img.loading="lazy";img.src=`assets/images/${src}`;img.alt=label;const cap=document.createElement("figcaption");cap.textContent=label;f.append(img,cap);grid.append(f);});
}
const qrLinks=[
 ["Official college website","College homepage and notices","https://vivacollege.org/","assets/qr/college-website.png"],
 ["Admission process","Official admission rules and process","https://vivacollege.org/Admission-process.aspx","assets/qr/admission-process.png"],
 ["Admission eligibility","Official course eligibility information","https://vivacollege.org/Admission-Eligibility.aspx","assets/qr/admission-eligibility.png"],
 ["University admission registration","University of Mumbai pre-admission portal linked in the college's 2026–27 notice","https://muugadmission.samarth.edu.in/","assets/qr/university-registration.png"]
];
function renderQR(){
  const grid=$("qrGrid");
  qrLinks.forEach(([title,desc,url,imgSrc])=>{const c=document.createElement("article");c.className="qr-card";const img=document.createElement("img");img.src=imgSrc;img.alt=`QR code for ${title}`;const h=document.createElement("h3");h.textContent=title;const p=document.createElement("p");p.textContent=desc;const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener noreferrer";a.textContent="Open official page ↗";c.append(img,h,p,a);grid.append(c);});
}
$("searchInput").addEventListener("input",renderPlaces);
$("clearSearch").addEventListener("click",()=>{$("searchInput").value="";renderPlaces();$("searchInput").focus();});
$("closeDialog").addEventListener("click",()=>$ ("placeDialog").close());
renderFloors();renderCategories();renderPlaces();renderGallery();renderQR();
