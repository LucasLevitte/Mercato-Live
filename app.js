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
const T={
fr:{openOnSite:"Lire sur Mercato Live",articleSource:"Source originale",articleDisclaimer:"Résumé établi à partir des informations disponibles dans le flux du média. Les éléments non confirmés restent présentés comme des rumeurs.",backToFeed:"← Retour au fil",translationUnavailable:"Traduction momentanément indisponible : extrait original affiché.",tagline:"LE FOOTBALL BOUGE. ON LE SAIT.",eyebrow:"CENTRE DU MERCATO",hero1:"Le mercato",hero2:"ne dort jamais.",heroText:"Les dernières infos transferts du football mondial.",articles:"ARTICLES",world:"MONDE",coverage:"COUVERTURE",lastUpdate:"DERNIÈRE MAJ",news:"ACTUALITÉS",refresh:"Actualiser",searchPlaceholder:"Rechercher un joueur, club ou pays…",all:"Tout",officials:"Officiels",negotiations:"Négociations",rumours:"Rumeurs",loading:"Chargement des actualités…",favoritesIntro:"Retrouve ici les articles que tu as enregistrés.",preferences:"Préférences",language:"Langue de l’application",languageNote:"Les titres et résumés sont traduits automatiquement dans la langue choisie lorsque le service est disponible.",about:"À propos",aboutText:"Mercato Live rassemble des actualités publiées par des médias externes. Les liens ouvrent les articles d’origine.",version:"Version 3.0 · Interface multilingue",noteLabel:"À savoir :",noticeText:"les articles proviennent de flux RSS publics. Le classement est automatique et peut se tromper. Ouvre l'article d'origine pour vérifier.",newsTab:"ACTUALITÉS",favoritesTab:"FAVORIS",searchTab:"RECHERCHE",settingsTab:"PARAMÈTRES",emptySearch:"Aucun article ne correspond à ta recherche.",emptyFeed:"Aucun article disponible pour le moment. Réessaie dans quelques instants.",emptyFavorites:"Tu n’as pas encore enregistré d’article.",readArticle:"Lire l’article ↗",save:"Ajouter aux favoris",remove:"Retirer des favoris",unknownDate:"Date inconnue",minAgo:"Il y a {n} min",hourAgo:"Il y a {n} h",dayAgo:"Il y a {n} j",noConnection:"Impossible de joindre les flux. Vérifie ta connexion puis réessaie.",updating:"MISE À JOUR",offline:"HORS LIGNE",ready:"PRÊT",sourceLine:"Sources : Transfermarkt, BBC Sport, The Guardian et Get French Football News"},
en:{openOnSite:"Read on Mercato Live",articleSource:"Original source",articleDisclaimer:"Summary based on information available in the publisher’s feed. Unconfirmed details remain labelled as rumours.",backToFeed:"← Back to feed",translationUnavailable:"Translation temporarily unavailable: showing the original excerpt.",tagline:"FOOTBALL MOVES. WE KNOW.",eyebrow:"TRANSFER CENTRE",hero1:"The transfer",hero2:"market never sleeps.",heroText:"The latest football transfer news from around the world.",articles:"ARTICLES",world:"WORLD",coverage:"COVERAGE",lastUpdate:"LAST UPDATE",news:"NEWS",refresh:"Refresh",searchPlaceholder:"Search for a player, club or country…",all:"All",officials:"Official",negotiations:"Negotiations",rumours:"Rumours",loading:"Loading news…",favoritesIntro:"Your saved articles appear here.",preferences:"Preferences",language:"App language",languageNote:"Headlines and summaries are automatically translated into your selected language when the service is available.",about:"About",aboutText:"Mercato Live gathers news published by external media. Links open the original articles.",version:"Version 3.0 · Multilingual interface",noteLabel:"Note:",noticeText:"Articles come from public RSS feeds. Status classification is automatic and may be wrong. Open the original article to verify.",newsTab:"NEWS",favoritesTab:"FAVOURITES",searchTab:"SEARCH",settingsTab:"SETTINGS",emptySearch:"No articles match your search.",emptyFeed:"No articles available right now. Please try again shortly.",emptyFavorites:"You have not saved any articles yet.",readArticle:"Read article ↗",save:"Add to favourites",remove:"Remove from favourites",unknownDate:"Unknown date",minAgo:"{n} min ago",hourAgo:"{n} hr ago",dayAgo:"{n} days ago",noConnection:"Could not reach the feeds. Check your connection and try again.",updating:"UPDATING",offline:"OFFLINE",ready:"READY",sourceLine:"Sources: Transfermarkt, BBC Sport, The Guardian and Get French Football News"},
es:{openOnSite:"Leer en Mercato Live",articleSource:"Fuente original",articleDisclaimer:"Resumen basado en la información disponible en el feed del medio. Los detalles no confirmados siguen marcados como rumores.",backToFeed:"← Volver a noticias",translationUnavailable:"Traducción no disponible temporalmente: se muestra el texto original.",tagline:"EL FÚTBOL SE MUEVE. LO SABEMOS.",eyebrow:"CENTRO DEL MERCADO",hero1:"El mercado",hero2:"nunca duerme.",heroText:"Las últimas noticias de fichajes del fútbol mundial.",articles:"ARTÍCULOS",world:"MUNDO",coverage:"COBERTURA",lastUpdate:"ÚLTIMA ACTUALIZACIÓN",news:"NOTICIAS",refresh:"Actualizar",searchPlaceholder:"Buscar jugador, club o país…",all:"Todo",officials:"Oficiales",negotiations:"Negociaciones",rumours:"Rumores",loading:"Cargando noticias…",favoritesIntro:"Aquí encontrarás los artículos que hayas guardado.",preferences:"Preferencias",language:"Idioma de la aplicación",languageNote:"Los titulares y resúmenes se traducen automáticamente al idioma elegido cuando el servicio está disponible.",about:"Acerca de",aboutText:"Mercato Live reúne noticias publicadas por medios externos. Los enlaces abren los artículos originales.",version:"Versión 3.0 · Interfaz multilingüe",noteLabel:"Nota:",noticeText:"Los artículos proceden de fuentes RSS públicas. La clasificación es automática y puede equivocarse. Abre el artículo original para comprobarlo.",newsTab:"NOTICIAS",favoritesTab:"FAVORITOS",searchTab:"BUSCAR",settingsTab:"AJUSTES",emptySearch:"Ningún artículo coincide con tu búsqueda.",emptyFeed:"No hay artículos disponibles. Inténtalo de nuevo en unos instantes.",emptyFavorites:"Todavía no has guardado ningún artículo.",readArticle:"Leer artículo ↗",save:"Añadir a favoritos",remove:"Quitar de favoritos",unknownDate:"Fecha desconocida",minAgo:"Hace {n} min",hourAgo:"Hace {n} h",dayAgo:"Hace {n} días",noConnection:"No se pueden cargar las fuentes. Comprueba tu conexión e inténtalo de nuevo.",updating:"ACTUALIZANDO",offline:"SIN CONEXIÓN",ready:"LISTO",sourceLine:"Fuentes: Transfermarkt, BBC Sport, The Guardian y Get French Football News"},
de:{openOnSite:"Auf Mercato Live lesen",articleSource:"Originalquelle",articleDisclaimer:"Zusammenfassung anhand der Informationen im Feed des Mediums. Unbestätigte Angaben bleiben als Gerüchte gekennzeichnet.",backToFeed:"← Zurück zu den Nachrichten",translationUnavailable:"Übersetzung vorübergehend nicht verfügbar: Originaltext wird angezeigt.",tagline:"FUSSBALL BEWEGT. WIR WISSEN ES.",eyebrow:"TRANSFERZENTRUM",hero1:"Der Transfermarkt",hero2:"schläft niemals.",heroText:"Die neuesten Transfermeldungen aus dem Weltfußball.",articles:"ARTIKEL",world:"WELT",coverage:"ABDECKUNG",lastUpdate:"LETZTES UPDATE",news:"NACHRICHTEN",refresh:"Aktualisieren",searchPlaceholder:"Spieler, Verein oder Land suchen…",all:"Alle",officials:"Offiziell",negotiations:"Verhandlungen",rumours:"Gerüchte",loading:"Nachrichten werden geladen…",favoritesIntro:"Hier findest du deine gespeicherten Artikel.",preferences:"Einstellungen",language:"App-Sprache",languageNote:"Überschriften und Zusammenfassungen werden automatisch in die gewählte Sprache übersetzt, sofern der Dienst verfügbar ist.",about:"Über Mercato Live",aboutText:"Mercato Live sammelt Nachrichten externer Medien. Links öffnen die Originalartikel.",version:"Version 3.0 · Mehrsprachige Oberfläche",noteLabel:"Hinweis:",noticeText:"Die Artikel stammen aus öffentlichen RSS-Feeds. Die automatische Einordnung kann falsch sein. Bitte prüfe den Originalartikel.",newsTab:"NEWS",favoritesTab:"FAVORITEN",searchTab:"SUCHE",settingsTab:"EINSTELLUNGEN",emptySearch:"Keine Artikel für deine Suche gefunden.",emptyFeed:"Derzeit sind keine Artikel verfügbar. Bitte versuche es später erneut.",emptyFavorites:"Du hast noch keine Artikel gespeichert.",readArticle:"Artikel lesen ↗",save:"Zu Favoriten hinzufügen",remove:"Aus Favoriten entfernen",unknownDate:"Unbekanntes Datum",minAgo:"Vor {n} Min.",hourAgo:"Vor {n} Std.",dayAgo:"Vor {n} Tagen",noConnection:"Feeds nicht erreichbar. Prüfe deine Verbindung und versuche es erneut.",updating:"AKTUALISIERUNG",offline:"OFFLINE",ready:"BEREIT",sourceLine:"Quellen: Transfermarkt, BBC Sport, The Guardian und Get French Football News"},
pt:{openOnSite:"Ler no Mercato Live",articleSource:"Fonte original",articleDisclaimer:"Resumo baseado nas informações disponíveis no feed do meio. Os detalhes não confirmados continuam identificados como rumores.",backToFeed:"← Voltar às notícias",translationUnavailable:"Tradução temporariamente indisponível: a mostrar o excerto original.",tagline:"O FUTEBOL MEXE-SE. NÓS SABEMOS.",eyebrow:"CENTRO DO MERCADO",hero1:"O mercado",hero2:"nunca dorme.",heroText:"As últimas notícias de transferências do futebol mundial.",articles:"ARTIGOS",world:"MUNDO",coverage:"COBERTURA",lastUpdate:"ÚLTIMA ATUALIZAÇÃO",news:"NOTÍCIAS",refresh:"Atualizar",searchPlaceholder:"Pesquisar jogador, clube ou país…",all:"Tudo",officials:"Oficiais",negotiations:"Negociações",rumours:"Rumores",loading:"A carregar notícias…",favoritesIntro:"Aqui encontrarás os artigos que guardaste.",preferences:"Preferências",language:"Idioma da aplicação",languageNote:"Os títulos e resumos são traduzidos automaticamente para o idioma escolhido quando o serviço está disponível.",about:"Sobre",aboutText:"Mercato Live reúne notícias publicadas por meios externos. Os links abrem os artigos originais.",version:"Versão 3.0 · Interface multilingue",noteLabel:"Nota:",noticeText:"Os artigos vêm de feeds RSS públicos. A classificação é automática e pode estar errada. Abre o artigo original para confirmar.",newsTab:"NOTÍCIAS",favoritesTab:"FAVORITOS",searchTab:"PESQUISA",settingsTab:"DEFINIÇÕES",emptySearch:"Nenhum artigo corresponde à tua pesquisa.",emptyFeed:"Não há artigos disponíveis neste momento. Tenta novamente em breve.",emptyFavorites:"Ainda não guardaste artigos.",readArticle:"Ler artigo ↗",save:"Adicionar aos favoritos",remove:"Remover dos favoritos",unknownDate:"Data desconhecida",minAgo:"Há {n} min",hourAgo:"Há {n} h",dayAgo:"Há {n} dias",noConnection:"Não foi possível aceder aos feeds. Verifica a ligação e tenta novamente.",updating:"A ATUALIZAR",offline:"SEM LIGAÇÃO",ready:"PRONTO",sourceLine:"Fontes: Transfermarkt, BBC Sport, The Guardian e Get French Football News"},
it:{openOnSite:"Leggi su Mercato Live",articleSource:"Fonte originale",articleDisclaimer:"Riepilogo basato sulle informazioni disponibili nel feed della testata. I dettagli non confermati restano indicati come indiscrezioni.",backToFeed:"← Torna alle notizie",translationUnavailable:"Traduzione temporaneamente non disponibile: viene mostrato il testo originale.",tagline:"IL CALCIO SI MUOVE. NOI LO SAPPIAMO.",eyebrow:"CENTRO DEL CALCIOMERCATO",hero1:"Il mercato",hero2:"non dorme mai.",heroText:"Le ultime notizie di mercato dal calcio mondiale.",articles:"ARTICOLI",world:"MONDO",coverage:"COPERTURA",lastUpdate:"ULTIMO AGGIORNAMENTO",news:"NOTIZIE",refresh:"Aggiorna",searchPlaceholder:"Cerca un giocatore, club o paese…",all:"Tutti",officials:"Ufficiali",negotiations:"Trattative",rumours:"Rumors",loading:"Caricamento notizie…",favoritesIntro:"Qui trovi gli articoli che hai salvato.",preferences:"Preferenze",language:"Lingua dell’app",languageNote:"Titoli e riassunti vengono tradotti automaticamente nella lingua scelta quando il servizio è disponibile.",about:"Informazioni",aboutText:"Mercato Live raccoglie notizie pubblicate da media esterni. I link aprono gli articoli originali.",version:"Versione 3.0 · Interfaccia multilingue",noteLabel:"Nota:",noticeText:"Gli articoli provengono da feed RSS pubblici. La classificazione automatica può essere errata. Apri l’articolo originale per verificare.",newsTab:"NOTIZIE",favoritesTab:"PREFERITI",searchTab:"RICERCA",settingsTab:"IMPOSTAZIONI",emptySearch:"Nessun articolo corrisponde alla ricerca.",emptyFeed:"Nessun articolo disponibile al momento. Riprova tra poco.",emptyFavorites:"Non hai ancora salvato articoli.",readArticle:"Leggi l’articolo ↗",save:"Aggiungi ai preferiti",remove:"Rimuovi dai preferiti",unknownDate:"Data sconosciuta",minAgo:"{n} min fa",hourAgo:"{n} h fa",dayAgo:"{n} giorni fa",noConnection:"Impossibile raggiungere i feed. Controlla la connessione e riprova.",updating:"AGGIORNAMENTO",offline:"OFFLINE",ready:"PRONTO",sourceLine:"Fonti: Transfermarkt, BBC Sport, The Guardian e Get French Football News"}
};
let lang=localStorage.getItem("ml-language")||"fr",allItems=[],filter="Tous",loading=false,currentView="news",activeArticle=null;
const savedRaw=(()=>{try{const value=JSON.parse(localStorage.getItem("ml-favorites")||"[]");return Array.isArray(value)?value:[]}catch(error){return[]}})();
let favorites=new Map(Array.isArray(savedRaw)?savedRaw.filter(x=>x&&typeof x==="object"&&x.link).map(x=>[x.link,x]):[]);
const $=s=>document.querySelector(s),feed=$("#feed"),search=$("#search");
const tr=(key,vars={})=>(T[lang][key]||T.fr[key]||key).replace(/\{(\w+)\}/g,(_,k)=>vars[k]??"");
function cleanText(value=""){const doc=new DOMParser().parseFromString(String(value),"text/html");return(doc.body.textContent||"").replace(/\s+/g," ").trim();}
function classify(item){const text=`${item.title||""} ${cleanText(item.description||"")}`;if(officialWords.test(text))return"Officiel";if(negotiationWords.test(text))return"Négociation";return"Rumeur";}
function relativeDate(value){const date=new Date(value);if(Number.isNaN(date.getTime()))return tr("unknownDate");const mins=Math.floor(Math.max(0,Date.now()-date.getTime())/60000);if(mins<60)return tr("minAgo",{n:mins});const hours=Math.floor(mins/60);if(hours<24)return tr("hourAgo",{n:hours});const days=Math.floor(hours/24);if(days<7)return tr("dayAgo",{n:days});return date.toLocaleDateString(lang,{day:"2-digit",month:"short"});}
function safeHost(url){try{return new URL(url).hostname.replace(/^www\./,"")}catch{return"Source"}}
function emptyMessage(message){
 const div=document.createElement("div");
 div.className="empty";
 div.textContent=message;
 return div;
}

function render(){
 const query=search.value.trim().toLowerCase();

 const filtered=allItems.filter(item=>{
  const matchesFilter=filter==="Tous"||item.status===filter;
  const text=`${item.title} ${item.summary} ${item.source}`.toLowerCase();
  return matchesFilter&&text.includes(query);
 });

 $("#total").textContent=allItems.length;

 feed.replaceChildren();

 if(!filtered.length){
  feed.append(emptyMessage(query?tr("emptySearch"):tr("emptyFeed")));
  return;
 }

 filtered.forEach(item=>feed.append(makeCard(item)));
}

function renderFavorites(){
 const root=$("#favoritesFeed");
 if(!root)return;

 root.replaceChildren();

 if(!favorites.size){
  root.append(emptyMessage(tr("emptyFavorites")));
  return;
 }

 favorites.forEach(item=>{
  root.append(makeCard(item));
 });
}

function toggleFavorite(item){
 if(favorites.has(item.link)){
  favorites.delete(item.link);
 }else{
  favorites.set(item.link,item);
 }

 localStorage.setItem(
  "ml-favorites",
  JSON.stringify([...favorites.values()])
 );

 renderFavorites();
 render();
}
function makeCard(item){
 const article=document.createElement("article");article.className="card";
 const top=document.createElement("div");top.className="cardtop";
 const tag=document.createElement("span");tag.className="tag "+(item.status==="Officiel"?"official":item.status==="Négociation"?"negociation":"rumour");tag.textContent=item.status==="Officiel"?tr("officials").toUpperCase():item.status==="Négociation"?tr("negotiations").toUpperCase():tr("rumours").toUpperCase();
 const time=document.createElement("span");time.className="time";time.textContent=relativeDate(item.pubDate);top.append(tag,time);
 const title=document.createElement("h2");title.className="article-title";title.textContent=item.translatedTitle||item.title||"Mercato Live";
 const summary=document.createElement("p");summary.className="detail";summary.textContent=item.translatedSummary||item.summary||"";
 const meta=document.createElement("div");meta.className="article-meta";meta.textContent=`${item.source} · ${safeHost(item.link)}`;
 const actions=document.createElement("div");actions.className="card-actions";
 const open=document.createElement("button");open.type="button";open.className="read-link open-article";open.textContent=tr("openOnSite");open.addEventListener("click",()=>showArticle(item));
 const save=document.createElement("button");save.type="button";save.className="save-button";const isSaved=favorites.has(item.link);save.textContent=isSaved?"★":"☆";save.setAttribute("aria-label",isSaved?tr("remove"):tr("save"));save.title=isSaved?tr("remove"):tr("save");save.addEventListener("click",()=>toggleFavorite(item));actions.append(open,save);
 article.append(top,title,summary,meta,actions);return article;
}
function showArticle(item){activeArticle=item;currentView="article";["newsView","favoritesView","settingsView","articleView"].forEach(id=>$("#"+id).classList.toggle("hidden",id!=="articleView"));$("#notice").classList.add("hidden");document.querySelectorAll(".tab").forEach(b=>b.classList.remove("selected"));renderArticle();window.scrollTo({top:0,behavior:"smooth"});}
function renderArticle(){if(!activeArticle)return;const item=activeArticle;const root=$("#articleView");root.replaceChildren();const back=document.createElement("button");back.className="back-button";back.textContent=tr("backToFeed");back.addEventListener("click",()=>setView("news"));root.append(back);const tag=document.createElement("span");tag.className="tag "+(item.status==="Officiel"?"official":item.status==="Négociation"?"negociation":"rumour");tag.textContent=item.status==="Officiel"?tr("officials").toUpperCase():item.status==="Négociation"?tr("negotiations").toUpperCase():tr("rumours").toUpperCase();root.append(tag);const h=document.createElement("h1");h.className="story-title";h.textContent=item.translatedTitle||item.title;root.append(h);const meta=document.createElement("p");meta.className="article-meta";meta.textContent=`${item.source} · ${relativeDate(item.pubDate)}`;root.append(meta);const body=document.createElement("div");body.className="story-body";body.textContent=item.translatedSummary||item.summary||"";root.append(body);const disclaimer=document.createElement("p");disclaimer.className="story-disclaimer";disclaimer.textContent=tr("articleDisclaimer");root.append(disclaimer);const sourceBox=document.createElement("div");sourceBox.className="source-box";const sourceTitle=document.createElement("b");sourceTitle.textContent=tr("articleSource");const sourceLink=document.createElement("a");sourceLink.href=item.link;sourceLink.target="_blank";sourceLink.rel="noopener noreferrer";sourceLink.textContent=`${item.source} · ${safeHost(item.link)} ↗`;sourceBox.append(sourceTitle,sourceLink);root.append(sourceBox);}
async function translateItem(item){
 if(lang==="en"&&item.translationLang==="en")return;

 const key=`ml-translation-v4-${lang}-${item.link}`;

 try{
  const cached=localStorage.getItem(key);

  if(cached){
   const v=JSON.parse(cached);
   if(v.title&&v.summary&&!/QUERY LENGTH LIMIT EXCEEDED/i.test(v.title+" "+v.summary)){
    item.translatedTitle=v.title;
    item.translatedSummary=v.summary;
    item.translationFailed=false;
    return;
   }
   localStorage.removeItem(key);
  }

  async function translateText(text){
   if(!text)return "";

   const chunks=[];
   let remaining=text;

   while(remaining.length>0){
    let end=Math.min(350,remaining.length);

    if(end<remaining.length){
     const space=remaining.lastIndexOf(" ",end);
     if(space>150)end=space;
    }

    chunks.push(remaining.slice(0,end));
    remaining=remaining.slice(end);
   }

   const translated=[];

   for(let i=0;i<chunks.length;i++){
    const chunk=chunks[i];
    const url=`https://api.mymemory.translated.net/get?q=${encodeURIComponent(chunk)}&langpair=autodetect|${lang}&de=Mercatolive.com%40gmail.com`;

    const r=await fetch(url);
    if(!r.ok)throw new Error("Translation unavailable");

    const data=await r.json();
    const result=data?.responseData?.translatedText;

    if(
 !result||
 /QUERY LENGTH LIMIT EXCEEDED|MYMEMORY WARNING/i.test(result)||
 (lang!=="en"&&result.trim().toLowerCase()===chunk.trim().toLowerCase()&&chunk.length>30)
){
 throw new Error("Translation failed");
}

    translated.push(result);

    if(i<chunks.length-1){
     await new Promise(resolve=>setTimeout(resolve,1000));
    }
   }

   return translated.join(" ");
  }

  item.translatedTitle=await translateText(item.title);
  item.translatedSummary=await translateText(item.summary||"");

  item.translationFailed=false;

  localStorage.setItem(key,JSON.stringify({
   title:item.translatedTitle,
   summary:item.translatedSummary
  }));

 }catch(e){
  item.translatedTitle=item.title;
  item.translatedSummary=item.summary;
  item.translationFailed=true;
 }
}
async function loadCollectedFeed(){
 const response=await fetch("./data/news.json?ts="+Date.now(),{cache:"no-store"});
 if(!response.ok)throw new Error("Fichier automatique indisponible");

 const data=await response.json();
 if(!Array.isArray(data.items))throw new Error("Format JSON invalide");

 return data.items
  .filter(item=>item.rejected!==true)
  .map(item=>{
   const x={
    title:cleanText(item.title),
    summary:cleanText(item.summary||"").slice(0,2200),
    description:item.summary||"",
    link:item.link,
    pubDate:item.pubDate,
    source:item.source||"Mercato Live",
    verified:item.verified===true
   };
   const manuallyValidated=item.verified===true && item.approved===true;
   return {...x,status:manuallyValidated?item.status:classify(x)};
  })
  .filter(x=>x.title&&x.link);
}

async function refresh(){
 if(loading)return;
 loading=true;
 const button=$("#refresh"),connection=$("#connection");
 button.disabled=true;
 button.textContent="↻ …";
 connection.textContent=tr("updating");
 connection.className="connection busy";

 let merged=[],ok=0,usedJson=false;

 try{
  merged=await loadCollectedFeed();
  ok=merged.length?1:0;
  usedJson=true;
 }catch(error){
  merged=[];
  ok=0;
 }

 const seen=new Set();
 allItems=merged.filter(item=>{
  if(seen.has(item.link))return false;
  seen.add(item.link);
  return true;
 }).sort((a,b)=>new Date(b.pubDate)-new Date(a.pubDate));

 $("#updated").textContent=new Date().toLocaleTimeString(lang,{hour:"2-digit",minute:"2-digit"});
 connection.textContent=ok?(usedJson?"FLUX AUTOMATIQUE":tr("offline")):tr("offline");
 connection.className="connection "+(ok?"good":"bad");

 if(!ok){
  feed.replaceChildren(emptyMessage(tr("noConnection")));
  $("#total").textContent="0";
 }else{
  render();

  (async()=>{
    for(let i=0;i<allItems.length;i+=2){
      await Promise.allSettled(
        allItems.slice(i,i+2).map(translateItem)
      );
      render();
      renderFavorites();
      await new Promise(resolve=>setTimeout(resolve,1500));
    }
  })();
 }

 renderFavorites();
 button.disabled=false;
 button.textContent="↻ "+tr("refresh");
 loading=false;
}
function setView(view){currentView=view;$("#newsView").classList.toggle("hidden",view!=="news");$("#favoritesView").classList.toggle("hidden",view!=="favorites");$("#settingsView").classList.toggle("hidden",view!=="settings");$("#articleView").classList.toggle("hidden",view!=="article");$("#notice").classList.toggle("hidden",view==="settings");document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("selected",b.dataset.view===view||(view==="search"&&b.dataset.view==="news")));if(view==="favorites")renderFavorites();if(view==="search"){setView("news");search.focus();search.scrollIntoView({behavior:"smooth",block:"center"});}}
function applyLanguage(){
 document.documentElement.lang=lang;
 document.querySelectorAll("[data-i18n]").forEach(el=>{
  el.textContent=tr(el.dataset.i18n);
 });
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{
  el.placeholder=tr(el.dataset.i18nPlaceholder);
 });
 $("#language").value=lang;
 $("#sourceLine").textContent=tr("sourceLine");
 $("#refresh").textContent="↻ "+tr("refresh");

 if(allItems.length){
  render();

  (async()=>{
   for(let i=0;i<allItems.length;i+=2){
    await Promise.allSettled(allItems.slice(i,i+2).map(translateItem));
    await new Promise(resolve=>setTimeout(resolve,1500));
   }

   render();
   renderFavorites();
   if(currentView==="article")renderArticle();
  })();
 }

 renderFavorites();
 if(currentView==="article")renderArticle();
}document.querySelectorAll("[data-filter]").forEach(button=>button.addEventListener("click",()=>{document.querySelectorAll("[data-filter]").forEach(x=>x.classList.remove("active"));button.classList.add("active");filter=button.dataset.filter;render();}));
search.addEventListener("input",render);$("#refresh").addEventListener("click",refresh);document.querySelectorAll(".tab").forEach(button=>button.addEventListener("click",()=>setView(button.dataset.view)));$("#language").addEventListener("change",e=>{lang=e.target.value;localStorage.setItem("ml-language",lang);applyLanguage();});
applyLanguage();refresh();
if("serviceWorker"in navigator)window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));
window.setInterval(()=>{if(document.visibilityState==="visible")refresh()},15*60*1000);
