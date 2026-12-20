const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const STORAGE_KEY = "basecamp-demo-v1";
const initialPosts = [
 {id:"p1",title:"Blue corner problem",grade:"V4",gym:"The Climbing Network",tent:"Boulder Board",description:"I can get to the big blue hold, but the next move feels desperate. Any ideas for the feet?",author:"Milo",likes:12,comments:["Try flagging hard with your left foot before moving.","Could be a high right heel?"] ,status:"unsolved",image:"https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=900&q=82"},
 {id:"p2",title:"Tiny feet, big reach",grade:"V6",gym:"Monk",tent:"Boulder Board",description:"Working this one for a few sessions. Is there a more controlled way to make the last move?",author:"Jules",likes:8,comments:["I used a drop-knee and it made the reach much easier."],status:"unsolved",image:"https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=900&q=80"},
 {id:"p3",title:"A shoe for wide feet?",grade:"—",gym:"Gear talk",tent:"Shoes",description:"Looking for shoe recommendations that don't crush wider feet. What has worked for you?",author:"Sam",likes:19,comments:["Try them on in person if you can — fit varies a lot by model."],status:"solved",image:"https://images.unsplash.com/photo-1522163182402-834f871fd851?auto=format&fit=crop&w=900&q=75"}
];
let state = loadState();
let activeFilter = "all";
let pendingImage = "";
function loadState(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {posts:initialPosts,profile:{name:"Crag Regular",bio:"Here for the beta and the people."}}}catch{return {posts:initialPosts,profile:{name:"Crag Regular",bio:"Here for the beta and the people."}}}}
function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function escapeHtml(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function renderPosts(){
 const q=$("#search").value.trim().toLowerCase();
 const posts=state.posts.filter(p=>(activeFilter==="all"||p.status===activeFilter)&&[p.title,p.gym,p.grade,p.tent,p.description].join(" ").toLowerCase().includes(q));
 $("#post-grid").innerHTML=posts.length?posts.map(p=>`<article class="post-card" data-id="${p.id}" tabindex="0" role="button" aria-label="Open ${escapeHtml(p.title)}">
  <div class="post-image">${p.image?`<img src="${p.image}" alt="${escapeHtml(p.title)}" loading="lazy">`:`<div class="post-image-placeholder">BASECAMP / ${escapeHtml(p.grade)}</div>`}<span class="grade-tag">${escapeHtml(p.grade||"—")}</span></div>
  <div class="post-content"><div class="post-meta"><span>${escapeHtml(p.tent)}</span><span>${escapeHtml(p.gym||"CRAG UNKNOWN")}</span></div><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.description||"No beta notes yet. Be the first to add something.")}</p><div class="post-footer"><span>BY ${escapeHtml(p.author||"CLIMBER")} · ${p.comments.length} REPLIES</span><span class="post-actions"><button class="like-button ${p.liked?"liked":""}" data-like="${p.id}" aria-label="Like post">♥ ${p.likes}</button><span>↗</span></span></div></div></article>`).join(""):`<div class="empty-state">NO PROBLEMS FOUND. TRY ANOTHER SEARCH OR POST THE FIRST ONE.</div>`;
}
function renderProfile(){$("#profile-name").textContent=(state.profile.name||"Crag Regular").toUpperCase();$("#profile-bio").textContent=state.profile.bio||"Here for the beta and the people."}
function openDialog(id){$(id).showModal()}
function closeDialog(el){el.closest("dialog").close()}
document.addEventListener("click",e=>{
 const open=e.target.closest("[data-open-compose]");if(open){pendingImage="";$("#post-image").value="";openDialog("#compose-dialog")}
 const close=e.target.closest("[data-close]");if(close)closeDialog(close);
 const filter=e.target.closest("[data-filter]");if(filter){activeFilter=filter.dataset.filter;$$(".filter-tab").forEach(b=>b.classList.toggle("selected",b===filter));renderPosts()}
 const like=e.target.closest("[data-like]");if(like){e.stopPropagation();const p=state.posts.find(x=>x.id===like.dataset.like);if(p){p.liked=!p.liked;p.likes+=p.liked?1:-1;save();renderPosts()}return}
 const card=e.target.closest(".post-card");if(card){showDetail(card.dataset.id);return}
 const tent=e.target.closest("[data-tent]");if(tent){e.preventDefault();activeFilter="all";$("#search").value=tent.dataset.tent==="Boulder Board"?"":tent.dataset.tent;$("#board").scrollIntoView({behavior:"smooth"});renderPosts()}
});
$("#search").addEventListener("input",renderPosts);
$("#post-image").addEventListener("change",e=>{const f=e.target.files[0];if(!f)return;const reader=new FileReader();reader.onload=()=>pendingImage=reader.result;reader.readAsDataURL(f)});
$("#compose-form").addEventListener("submit",e=>{e.preventDefault();const title=$("#post-title").value.trim();if(!title)return;state.posts.unshift({id:"p"+Date.now(),title,grade:$("#post-grade").value.trim()||"—",gym:$("#post-gym").value.trim()||"Unknown gym",tent:$("#post-tent").value,description:$("#post-description").value.trim(),author:state.profile.name||"Crag Regular",likes:0,comments:[],status:"unsolved",image:pendingImage});save();renderPosts();$("#compose-dialog").close();e.target.reset();$("#board").scrollIntoView({behavior:"smooth"})});
$("#edit-profile").addEventListener("click",()=>{ $("#edit-name").value=state.profile.name||"";$("#edit-bio").value=state.profile.bio||"";openDialog("#profile-dialog")});
$("#profile-form").addEventListener("submit",e=>{e.preventDefault();state.profile={name:$("#edit-name").value.trim()||"Crag Regular",bio:$("#edit-bio").value.trim()};save();renderProfile();$("#profile-dialog").close()});
function showDetail(id){const p=state.posts.find(x=>x.id===id);if(!p)return;$("#detail-content").innerHTML=`${p.image?`<img class="detail-image" src="${p.image}" alt="${escapeHtml(p.title)}">`:`<div class="detail-image"></div>`}<div class="detail-body"><div class="eyebrow dark-eyebrow">${escapeHtml(p.tent)} / ${escapeHtml(p.gym)}</div><h2>${escapeHtml(p.title)} <span>${escapeHtml(p.grade)}</span></h2><p>${escapeHtml(p.description)}</p><div class="post-meta"><span>POSTED BY ${escapeHtml(p.author)}</span><span>${p.likes} LIKES</span></div><div class="comment-list"><strong class="eyebrow dark-eyebrow">BETA & DISCUSSION</strong><div id="comments">${p.comments.map(c=>`<div class="comment">${escapeHtml(c)}</div>`).join("")||'<p class="form-note">No replies yet. Start the conversation.</p>'}</div><form class="comment-form" id="comment-form"><input id="comment-input" required maxlength="240" placeholder="Add your beta…"><button type="submit">REPLY ↗</button></form></div></div>`;
 $("#detail-dialog").showModal();$("#comment-form").addEventListener("submit",e=>{e.preventDefault();const val=$("#comment-input").value.trim();if(!val)return;p.comments.push(val);save();showDetail(id)},{once:true})}
$$(".nav-link").forEach(a=>a.addEventListener("click",()=>{$$(".nav-link").forEach(n=>n.classList.remove("active"));a.classList.add("active");$(".desktop-nav").classList.remove("open");$(".menu-toggle").setAttribute("aria-expanded","false")}));
$(".menu-toggle").addEventListener("click",()=>{const nav=$(".desktop-nav");nav.classList.toggle("open");$(".menu-toggle").setAttribute("aria-expanded",nav.classList.contains("open"))});
$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
renderPosts();renderProfile();
