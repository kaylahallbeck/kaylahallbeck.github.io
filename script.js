const byId=id=>document.getElementById(id);
const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;};
const data=PORTFOLIO;
const categories=["All projects",...new Set(data.projects.map(p=>p.category))];
function tagList(values){const box=el("div","tags");values.forEach(v=>box.append(el("span","",v)));return box;}
function addImage(parent,src,alt){if(!src)return;const img=el("img");img.src=src;img.alt=alt;img.addEventListener("error",()=>img.remove());parent.append(img);}
let active=categories[0];
function render(){byId("filters").replaceChildren();categories.forEach(c=>{const b=el("button","",c);b.type="button";b.setAttribute("aria-pressed",String(c===active));b.onclick=()=>{active=c;render();[...byId("filters").children].find(n=>n.textContent===c)?.focus();};byId("filters").append(b);});byId("projects").replaceChildren();data.projects.filter(p=>active===categories[0]||p.category===active).forEach(p=>{const card=el("button","project");card.type="button";const visual=el("div","project-visual "+p.tone);if(p.image){addImage(visual,p.image,p.title);};visual.append(el("small","",p.mark));const body=el("div","project-body");body.append(el("span","project-meta",p.category+" · "+p.period),el("h3","",p.title),el("p","",p.summary),tagList(p.tags));const more=el("div","project-open");more.append(el("span","","View project"),el("span","","↗"));body.append(more);card.append(visual,body);card.onclick=()=>showProject(p);byId("projects").append(card);});}
const dialog=byId("detail");
function showProject(p){const box=byId("detail-content");box.replaceChildren();const title=el("h2","",p.title);title.id="detail-title";box.append(title,el("p","project-meta",p.category+" · "+p.period));addImage(box,p.image,p.title);box.append(el("p","",p.overview),tagList(p.tags));function list(title,items){if(!items?.length)return;box.append(el("h3","",title));const ul=el("ul");items.forEach(i=>ul.append(el("li","",i)));box.append(ul);}list("Project contributions",p.contributions);list("Results and status",p.results);if(p.report){const a=el("a","","Read technical report ↗");a.href=p.report;a.target="_blank";a.rel="noopener";box.append(a);}dialog.showModal();}
byId("close-detail").onclick=()=>dialog.close();dialog.addEventListener("click",e=>{if(e.target===dialog)dialog.close();});
data.skills.forEach(s=>byId("skills").append(el("span","",s)));
data.experience.forEach(e=>{const row=el("article","experience-row"),left=el("div"),right=el("div");left.append(el("h3","",e.title),el("p","",e.organization));right.append(el("small","",e.period),el("p","",e.description));row.append(left,right);byId("experience-list").append(row);});
if(data.portrait)addImage(byId("portrait"),data.portrait,"Kayla Hallbeck");
function link(label,href){if(!href)return;const a=el("a","button primary",label+" ↗");a.href=href;byId("contact-links").append(a);}
link("Email",data.email?"mailto:"+data.email:"");link("LinkedIn",data.linkedin);link("Résumé",data.resume);byId("year").textContent=new Date().getFullYear();render();
