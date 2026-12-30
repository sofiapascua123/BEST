// Birthday Club — prototipo inicial.
// IMPORTANTE: este código guarda datos en el navegador (localStorage).
// El código compartido NO es seguridad real. Para uso online entre 5 celulares
// hay que conectar autenticación y base de datos (por ejemplo Firebase/Supabase).

const CLUB_CODE = "AMIGAS5"; // Cambien este código antes de probar.
const STORAGE_KEY = "birthdayClubDemo_v1";
const colors = ["#F6C9D8", "#DCCCF5", "#C9E5F4", "#D0EACF", "#f9a1a1"];
const emojis = ["🌷", "🦋", "☁️", "🍀", "🌼"];
const defaultFriends = Array.from({length:5},(_,i)=>({
  id:i+1, name:`Amiga ${i+1}`, nickname:"", birthday:"", color:colors[i], emoji:emojis[i],
  photo:"", favoriteColor:"", flower:"", food:"", music:"", perfume:"", clothingSize:"",
  shoeSize:"", likes:"", dislikes:"", extra:""
}));
let data = loadData();

function loadData(){
  try { const saved=JSON.parse(localStorage.getItem(STORAGE_KEY)); return saved || {friends:defaultFriends,wishes:[],photos:[],letters:[],plans:[]}; }
  catch { return {friends:defaultFriends,wishes:[],photos:[],letters:[],plans:[]}; }
}
function save(){ localStorage.setItem(STORAGE_KEY,JSON.stringify(data)); renderAll(); }
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function friendName(id){return data.friends.find(f=>f.id===Number(id))?.name || "Amiga";}
function friendOptions(){return data.friends.map(f=>`<option value="${f.id}">${escapeHTML(f.name)}</option>`).join("");}

const loginScreen=document.getElementById("loginScreen"), app=document.getElementById("app");
document.getElementById("loginButton").addEventListener("click",()=>{
  if(document.getElementById("clubCode").value===CLUB_CODE){loginScreen.classList.add("hidden");app.classList.remove("hidden");renderAll();}
  else document.getElementById("loginError").textContent="Ese código no coincide. ¡Probá otra vez!";
});
document.getElementById("clubCode").addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("loginButton").click();});
document.getElementById("logoutButton").addEventListener("click",()=>{app.classList.add("hidden");loginScreen.classList.remove("hidden");document.getElementById("clubCode").value="";});
document.querySelectorAll("[data-section]").forEach(btn=>btn.addEventListener("click",e=>{
  e.preventDefault(); const id=btn.dataset.section;
  document.querySelectorAll(".page-section").forEach(s=>s.classList.toggle("active",s.id===id));
  document.querySelectorAll(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.section===id));
  window.scrollTo({top:0,behavior:"smooth"});
}));

function friendCard(f){return `<button class="friend-card" style="background:${f.color};--tilt:${(f.id%2? -1:1)}deg" data-profile="${f.id}">
  <div class="friend-photo">${f.photo?`<img src="${f.photo}" alt="">`:f.emoji}</div>
  <p class="friend-name">${escapeHTML(f.name)}</p><p class="friend-date">${f.birthday?formatDate(f.birthday):"Una fecha especial ♡"}</p>
</button>`;}
function formatDate(date){if(!date)return "";const [y,m,d]=date.split("-");return `${d}/${m}`;}
function renderFriends(){
  document.getElementById("friendCollage").innerHTML=data.friends.map(friendCard).join("");
  document.getElementById("profileGrid").innerHTML=data.friends.map(friendCard).join("");
  document.querySelectorAll("[data-profile]").forEach(b=>b.addEventListener("click",()=>openProfile(Number(b.dataset.profile))));
}
function openProfile(id){
 const f=data.friends.find(x=>x.id===id); const dialog=document.getElementById("profileDialog");
 const fields=[["Apodo",f.nickname],["Color favorito",f.favoriteColor],["Flor favorita",f.flower],["Comida favorita",f.food],["Música favorita",f.music],["Perfume / aroma",f.perfume],["Talle de ropa",f.clothingSize],["Talle de calzado",f.shoeSize],["Me gusta",f.likes],["No me gusta",f.dislikes],["Algo más sobre mí",f.extra]];
 document.getElementById("profileDialogContent").innerHTML=`<p class="eyebrow">A LITTLE PROFILE</p><h2>${escapeHTML(f.name)} ${f.emoji}</h2><p>${f.birthday?`Cumpleaños: ${formatDate(f.birthday)}`:"Todavía no agregó su cumpleaños."}</p>
 <div class="profile-details">${fields.filter(x=>x[1]).map(x=>`<div class="detail-chip"><b>${x[0]}</b>${escapeHTML(x[1])}</div>`).join("")||"<p>Todavía no completó sus gustos.</p>"}</div>
 <button class="primary-btn edit-btn" id="editProfileBtn">Editar este perfil</button>`;
 dialog.showModal();
 document.getElementById("editProfileBtn").addEventListener("click",()=>editProfile(id));
}
document.getElementById("closeProfile").addEventListener("click",()=>document.getElementById("profileDialog").close());
function editProfile(id){
 const f=data.friends.find(x=>x.id===id);
 document.getElementById("profileDialogContent").innerHTML=`<p class="eyebrow">MY LITTLE SPACE</p><h2>Editar perfil ♡</h2>
 <form id="editProfileForm">
 <div class="form-grid">
 ${field("Nombre","name",f.name,true)}${field("Apodo","nickname",f.nickname)}
 <label>Fecha de cumpleaños<input name="birthday" type="date" value="${f.birthday}"></label>
 ${field("Color favorito","favoriteColor",f.favoriteColor)}${field("Flor favorita","flower",f.flower)}
 ${field("Comida favorita","food",f.food)}${field("Música favorita","music",f.music)}
 ${field("Perfume / aroma","perfume",f.perfume)}${field("Talle de ropa","clothingSize",f.clothingSize)}
 ${field("Talle de calzado","shoeSize",f.shoeSize)}
 </div>
 <label>Me gusta<textarea name="likes" rows="2">${escapeHTML(f.likes)}</textarea></label>
 <label>No me gusta<textarea name="dislikes" rows="2">${escapeHTML(f.dislikes)}</textarea></label>
 <label>Algo más sobre mí<textarea name="extra" rows="2">${escapeHTML(f.extra)}</textarea></label>
 <button class="primary-btn">Guardar cambios</button></form>`;
 document.getElementById("editProfileForm").addEventListener("submit",e=>{
  e.preventDefault();const fd=new FormData(e.target);for(const [k,v] of fd.entries())f[k]=String(v).trim();save();openProfile(id);
 });
}
function field(label,name,value,required=false){return `<label>${label}<input name="${name}" value="${escapeHTML(value||"")}" ${required?"required":""} maxlength="100"></label>`;}
function renderCalendar(){
 const sorted=data.friends.filter(f=>f.birthday).sort((a,b)=>a.birthday.slice(5).localeCompare(b.birthday.slice(5)));
 document.getElementById("birthdayList").innerHTML=sorted.length?sorted.map(f=>`<div class="birthday-row"><div class="date-bubble">${formatDate(f.birthday).slice(0,2)}</div><div><h3>${escapeHTML(f.name)} ${f.emoji}</h3><p>${formatDate(f.birthday)}</p></div></div>`).join(""):'<div class="empty">Todavía no hay cumpleaños cargados. ¡Completen sus perfiles! 🎂</div>';
 const upcoming=sorted.find(f=>f.birthday.slice(5)>=new Date().toISOString().slice(5))||sorted[0];
 document.getElementById("nextBirthday").textContent=upcoming?`${upcoming.name} · ${formatDate(upcoming.birthday)}`:"Agreguen sus fechas en cada perfil.";
}
function renderWishlist(){
 const select=document.getElementById("wishlistFriend");const old=select.value;select.innerHTML=friendOptions();if(old)select.value=old;
 const id=Number(select.value||1);const wishes=data.wishes.filter(w=>w.friendId===id);
 document.getElementById("wishlistGrid").innerHTML=wishes.length?wishes.map(w=>`<article class="wish-card"><span class="pill">${escapeHTML(w.priority)}</span><h3>${escapeHTML(w.title)}</h3>${w.url?`<a href="${escapeHTML(w.url)}" target="_blank" rel="noopener">Ver producto ↗</a>`:"<p>Sin enlace agregado</p>"}</article>`).join(""):'<div class="empty">Todavía no hay deseos en esta lista. ✨</div>';
}
document.getElementById("wishlistFriend").addEventListener("change",renderWishlist);
document.getElementById("wishForm").addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(e.target);data.wishes.push({friendId:Number(document.getElementById("wishlistFriend").value||1),title:fd.get("title"),url:fd.get("url"),priority:fd.get("priority")});e.target.reset();save();});
document.getElementById("photoForm").addEventListener("submit",e=>{
 e.preventDefault();const fd=new FormData(e.target),file=fd.get("photo");if(!file)return;
 const reader=new FileReader();reader.onload=()=>{data.photos.unshift({caption:fd.get("caption"),src:reader.result});save();e.target.reset();};reader.readAsDataURL(file);
});
function renderGallery(){document.getElementById("galleryGrid").innerHTML=data.photos.length?data.photos.map(p=>`<article class="gallery-item"><img src="${p.src}" alt="${escapeHTML(p.caption)}"><p>${escapeHTML(p.caption||"Un recuerdo ♡")}</p></article>`).join(""):'<div class="empty">Todavía no hay fotos. ¡Suban el primer recuerdo! 📸</div>';}
document.getElementById("letterForm").addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(e.target);data.letters.unshift({author:fd.get("author"),recipient:fd.get("recipient"),visibility:fd.get("visibility"),message:fd.get("message"),date:new Date().toLocaleDateString("es-AR")});save();e.target.reset();});
function renderLetters(){document.getElementById("letterList").innerHTML=data.letters.length?data.letters.map(l=>`<article class="letter-card ${l.visibility==="Privada"?"private":""}"><span class="pill">${l.visibility==="Privada"?"🔒 Privada":"♡ Pública"}</span><h3>Para ${escapeHTML(l.recipient==="Todas"?"todas":friendName(l.recipient))}</h3><p>${escapeHTML(l.message)}</p><span class="letter-meta">De ${friendName(l.author)} · ${l.date}</span></article>`).join(""):'<div class="empty">Todavía no hay cartitas. ¡Escriban la primera! 💌</div>';}
document.getElementById("planForm").addEventListener("submit",e=>{e.preventDefault();const fd=new FormData(e.target);data.plans.unshift({title:fd.get("title"),place:fd.get("place"),description:fd.get("description"),status:"Idea pendiente"});save();e.target.reset();});
function renderPlans(){document.getElementById("planList").innerHTML=data.plans.length?data.plans.map(p=>`<article class="plan-card"><span class="pill">${p.status}</span><h3>${escapeHTML(p.title)}</h3><p>${escapeHTML(p.description||"")}</p>${p.place?`<a href="${p.place.startsWith("http")?escapeHTML(p.place):"#"}" target="_blank" rel="noopener">${escapeHTML(p.place)}</a>`:""}</article>`).join(""):'<div class="empty">Todavía no hay planes. ¡Propongan una salida! 🧺</div>';}
function renderAll(){
 renderFriends();renderCalendar();renderWishlist();renderGallery();renderLetters();renderPlans();
 document.querySelectorAll(".friend-options").forEach(s=>{const val=s.value;s.innerHTML=friendOptions();if(val)s.value=val;});
 document.getElementById("letterRecipient").innerHTML='<option value="Todas">Todas 💕</option>'+friendOptions();
}
renderAll();
