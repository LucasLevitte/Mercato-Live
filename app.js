const SOURCES = [
  {name:"Transfermarkt",url:"https://www.transfermarkt.co.uk/rss/news"},
  {name:"BBC Sport",url:"https://feeds.bbci.co.uk/sport/football/rss.xml"},
  {name:"The Guardian",url:"https://www.theguardian.com/football/transfer-window/rss"},
  {name:"Get French Football News",url:"https://www.getfootballnewsfrance.com/feed/"}
];
const API="https://api.rss2json.com/v1/api.json?rss_url=";
const transferWords=/transfer|transfert|mercato|signing|signs for|joins|joined|loan deal|prêt|loan|deal agreed|bid for|offre|négoci|negotiat|rumou?r|linked with|interest in|move to|departure|exit|release clause|clause libératoire|official|officiel|confirmed|confirme|announced|annonce|contract extension|prolongation/i;
const officialWords=/officially|official announcement|confirmed|has signed|have signed|signs for|joins|joined|announced|announces|officiel|official statement|prolongs|extends contract/i;
const negotiationWords=/talks|negotiat|bid|offer|agreement|deal close|medical|interest|target|pursuit|discussions|in talks|approach|loan move|set to sign|expected to sign|agreement in principle/i;
let allItems=[],filter="Tous",loading=false;
const feed=document.querySelector("#feed"),search=document.querySelector("#search");
function cleanText(value=""){
  const doc=new DOMParser().parseFromString(String(value),"text/html");
  return (doc.body.textContent||"").replace(/\s+/g," ").trim();
}
function classify(item){
  const text=`${item.title||""} ${cleanText(item.description||"")}`;
  if(officialWords.test(text)) return "Officiel";
  if(negotiationWords.test(text)) return "Négociation";
  return "Rumeur";
}
function relativeDate(value){
  const date=new Date(value); if(Number.isNaN(date.getTime())) return "Date inconnue";
  const diff=Math.max(0,Date.now()-date.getTime());
  const mins=Math.floor(diff/60000); if(mins<60) return `Il y a ${mins} min`;
  const hours=Math.floor(mins/60); if(hours<24) return `Il y a ${hours} h`;
  const days=Math.floor(hours/24); if(days<7) return `Il y a ${days} j`;
  return date.toLocaleDateString("fr-FR",{day:"2-digit",month:"short"});
}
function safeHost(url){try{return new URL(url).hostname.replace(/^www\./,"")}catch{return "Source"}}
function makeCard(item){
  const article=document.createElement("article"); article.className="card";
  const top=document.createElement("div"); top.className="cardtop";
  const tag=document.createElement("span"); tag.className="tag "+(item.status==="Officiel"?"official":item.status==="Négociation"?"negociation":"rumour"); tag.textContent=item.status.toUpperCase();
  const time=document.createElement("span"); time.className="time"; time.textContent=relativeDate(item.pubDate);
  top.append(tag,time);
  const title=document.createElement("h2"); title.className="article-title"; title.textContent=item.title||"Actualité mercato";
  const summary=document.createElement("p"); summary.className="detail"; summary.textContent=item.summary||"Ouvre l'article pour lire les détails.";
  const meta=document.createElement("div"); meta.className="article-meta"; meta.textContent=`${item.source} · ${safeHost(item.link)}`;
  const link=document.createElement("a"); link.className="read-link"; link.href=item.link; link.target="_blank"; link.rel="noopener noreferrer"; link.textContent="Lire l'article ↗";
  article.append(top,title,summary,meta,link); return article;
}
function render(){
  const q=search.value.trim().toLocaleLowerCase("fr");
  const shown=allItems.filter(x=>(filter==="Tous"||x.status===filter)&&`${x.title} ${x.summary} ${x.source}`.toLocaleLowerCase("fr").includes(q));
  document.querySelector("#total").textContent=String(shown.length);
  feed.replaceChildren();
  if(!shown.length){const empty=document.createElement("div");empty.className="empty";empty.textContent=allItems.length?"Aucun article ne correspond à ta recherche.":"Aucun article disponible pour le moment. Réessaie dans quelques instants.";feed.append(empty);return;}
  shown.forEach(item=>feed.append(makeCard(item)));
}
async function loadFeed(source){
  const url=API+encodeURIComponent(source.url);
  const response=await fetch(url,{cache:"no-store"}); if(!response.ok) throw new Error(`HTTP ${response.status}`);
  const data=await response.json(); if(data.status!=="ok"||!Array.isArray(data.items)) throw new Error("Flux indisponible");
  return data.items.map(item=>({title:cleanText(item.title),summary:cleanText(item.description||item.content||"").slice(0,260),link:item.link,pubDate:item.pubDate,source:source.name})).filter(x=>x.title&&x.link&&transferWords.test(`${x.title} ${x.summary}`)).map(x=>({...x,status:classify(x)}));
}
async function refresh(){
  if(loading)return; loading=true;
  const button=document.querySelector("#refresh"),connection=document.querySelector("#connection");
  button.disabled=true;button.textContent="↻ Chargement…";connection.textContent="MISE À JOUR";connection.className="connection busy";
  const results=await Promise.allSettled(SOURCES.map(loadFeed));
  const merged=[];let ok=0;
  results.forEach((result)=>{if(result.status==="fulfilled"){ok++;merged.push(...result.value)}});
  const seen=new Set();allItems=merged.filter(item=>{const key=item.link;if(seen.has(key))return false;seen.add(key);return true;}).sort((a,b)=>new Date(b.pubDate)-new Date(a.pubDate));
  document.querySelector("#updated").textContent=new Date().toLocaleTimeString("fr-FR",{hour:"2-digit",minute:"2-digit"});
  connection.textContent=ok?`${ok}/${SOURCES.length} SOURCES`:"HORS LIGNE";connection.className="connection "+(ok?"good":"bad");
  if(!ok){feed.innerHTML='<div class="empty">Impossible de joindre les flux pour le moment. Vérifie ta connexion puis réessaie.</div>';document.querySelector("#total").textContent="0";}
  else render();
  button.disabled=false;button.textContent="↻ Actualiser";loading=false;
}
document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));button.classList.add("active");filter=button.dataset.filter;render()}));
search.addEventListener("input",render);document.querySelector("#refresh").addEventListener("click",refresh);
refresh();
if("serviceWorker" in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
// Actualisation périodique lorsque l'application reste ouverte.
window.setInterval(()=>{if(document.visibilityState==="visible")refresh()},15*60*1000);
