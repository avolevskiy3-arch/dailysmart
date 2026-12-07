let allArticles=[];
const grid=document.querySelector("#article-grid");
const empty=document.querySelector("#empty-state");
function escapeHTML(s=""){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
function card(a){const image=a.image?`<img src="${escapeHTML(a.image)}" alt="" loading="lazy">`:"✦";return `<article class="article-card"><div class="article-image">${image}</div><div class="article-content"><div class="article-meta"><span class="article-category">${escapeHTML(a.category)}</span><span>${escapeHTML(a.date||"")}</span><span>${escapeHTML(a.readTime||"")}</span></div><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.excerpt)}</p><a class="read-more" href="/story.html?id=${encodeURIComponent(a.id)}">Read story →</a></div></article>`}
function render(filter="All"){const items=allArticles.filter(a=>filter==="All"||a.category===filter);grid.innerHTML=items.map(card).join("");empty.hidden=items.length>0;}
document.addEventListener("DOMContentLoaded",async()=>{document.querySelector("#year").textContent=new Date().getFullYear();try{const r=await fetch("/articles.json");allArticles=await r.json();allArticles.sort((a,b)=>(b.date||"").localeCompare(a.date||""));render();}catch(e){grid.innerHTML="<p>Stories are temporarily unavailable.</p>";}
document.querySelectorAll("[data-filter]").forEach(el=>el.addEventListener("click",()=>{const f=el.dataset.filter;document.querySelectorAll(".filter").forEach(b=>b.classList.toggle("active",b.dataset.filter===f));render(f);}));
const toggle=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");toggle.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));});
});