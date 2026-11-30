// Test site only (a host name that starts with "test."): every load starts as a first-time visitor, so the sign-up, cookie choice and saved request can be tried again. Does nothing on the live site.
if(/^test\./i.test(location.hostname)){try{localStorage.clear()}catch(e){}try{sessionStorage.clear()}catch(e){}}
const $=id=>document.getElementById(id);
const P={manage:["Manage Booking | Fly First Class International","Find your request with its reference ID, change your trip, or see the requests linked to your email address or phone number."],thanks:["Thank you | Fly First Class International","We have received your request."],thanksm:["Thank you | Fly First Class International","We have received your message."],terms:["Terms of Service | Fly First Class International","The terms that apply when you send a quote request to Fly First Class International: validity, pricing, confidentiality and communication."],privacy:["Privacy Policy | Fly First Class International","How Fly First Class International collects and uses your information, including cookies, and the choices you have."],home:["First Class Airline Tickets up to 70% Off | Fly First Class","Insider first and business class fares up to 70% off market airfares, arranged by an advisor with 20+ years of experience. Request a free quote."],about:["About Us | Fly First Class International","20+ years of dedicated service in first and business class travel. Meet the team behind Fly First Class International and its insider fares."],services:["First & Business Class Travel Services | Fly First Class","First class tickets, business class fares, multi-city and executive travel, plus how it works and your questions answered."],listings:["First & Business Class Routes and Fares | Fly First Class","Explore first and business class routes, cabins and airlines from your nearest airport, then request a free quote."],contact:["Contact Us | Fly First Class International","Request a free quote for first class travel. Share your route and dates and an advisor will reply with your best fares."]};
const RP={home:"/",about:"/about/",services:"/services/",listings:"/routes/",contact:"/contact/",manage:"/manage-booking/",terms:"/terms/",privacy:"/privacy-policy/"};
const AIRS=[["Singapore Airlines","singapore-airlines","SQ","Asia Pacific"],["Cathay Pacific Airways","cathay-pacific","CX","Asia Pacific"],["Japan Airlines","japan-airlines","JL","Asia Pacific"],["All Nippon Airways","all-nippon-airways","NH","Asia Pacific"],["Thai Airways","thai-airways","TG","Asia Pacific"],["Emirates","emirates","EK","Middle East"],["Etihad","etihad","EY","Middle East"],["Qatar Airways","qatar-airways","QR","Middle East"],["British Airways","british-airways","BA","Europe"],["Lufthansa Airlines","lufthansa","LH","Europe"],["Air France","air-france","AF","Europe"],["Swiss","swiss","LX","Europe"],["KLM","klm","KL","Europe"],["Virgin Atlantic Airways","virgin-atlantic","VS","Europe"],["Iberia Airlines","iberia","IB","Europe"],["South African Airways","south-african-airways","SA","Africa and Oceania"],["Qantas Airways","qantas","QF","Africa and Oceania"],["Air New Zealand","air-new-zealand","NZ","Africa and Oceania"]];
AIRS.forEach(a=>{const k="al-"+a[1];RP[k]="/airlines/"+a[1]+"/";P[k]=[(t=>t.length>60?t.replace(" | Fly First Class",""):t)(a[0]+" Business & First Class Fares | Fly First Class"),"Business and first class fares on "+a[0]+" up to 70% off market airfares, arranged by an advisor with 20+ years of experience. Request a free quote."]});
const PR={};Object.keys(RP).forEach(k=>PR[RP[k]]=k);
const SITE="https://flyfirstclass.com";
// Each page has its own address. The page is read from the path; the older "#about" style links still work and are rewritten to the clean address.
function curRoute(){const h=(location.hash||"").slice(1);if(h=="thanks"||h=="thanksm")return h;const p=location.pathname.replace(/index\.html$/,"").replace(/\/*$/,"/");if(PR[p])return PR[p];return P[h]?h:"home"}
// History calls can be refused (a page opened straight from a file, or inside a preview frame): the older #address then does the same job
function hs(m,p,k){try{history[m](null,"",p)}catch(e){if(m=="pushState"&&k&&k!="home")location.hash="#"+k;else if(m=="pushState"&&k)location.hash=""}}
// Each address carries only its own page, so a link to another page is a normal page load there (the home page carries every page and still switches in place)
const here=k=>!!document.getElementById("p-"+(k.slice(0,3)=="al-"?"airline":k));
function goTo(k){if(!here(k)&&RP[k]){location.href=RP[k];return}hs("pushState",RP[k]||"/",k);go()}
function nav(){const h=(location.hash||"").slice(1);if(h&&RP[h])hs("replaceState",RP[h]);go()}
function meta(sel,attr,v){const e=document.querySelector(sel);if(e)e.setAttribute(attr,v)}
function go(){let h=curRoute();if((h=="thanks"||h=="thanksm")&&!(window.TY&&window.TY.k==h)){h="home";hs("replaceState",RP.home)}document.body.dataset.pg=h;const sid=h.slice(0,3)=="al-"?"airline":h;if(!document.getElementById("p-"+sid)&&RP[h]&&RP[h]!==location.pathname){location.replace(RP[h]+(h=="thanks"||h=="thanksm"?"":location.search));return}document.querySelectorAll(".pg").forEach(s=>s.hidden=s.id!=="p-"+sid);document.querySelectorAll("[data-n]").forEach(a=>a.classList.toggle("on",a.dataset.n===h||(sid=="airline"&&a.dataset.n=="listings")));document.title=P[h][0];document.querySelector("meta[name=description]").content=P[h][1];{const u=SITE+(RP[h]||"/");meta("link[rel=canonical]","href",u);meta("meta[property='og:url']","content",u);meta("meta[property='og:title']","content",P[h][0]);meta("meta[property='og:description']","content",P[h][1]);meta("meta[name='twitter:title']","content",P[h][0]);meta("meta[name='twitter:description']","content",P[h][1])}$("nav").classList.remove("open");$("mb").setAttribute("aria-expanded","false");window.mnShut&&mnShut();window.qmShut&&qmShut();if(sid=="airline"&&window.__rd)airPage(h.slice(3));scrollTo(0,0);if(h=="contact"){window.__ft0=Date.now();window.cprShow&&window.cprShow()}if(h=="listings"&&window.__rd)initL();if(h=="manage"&&window.mgShow)mgShow();window.NLREADY&&nlRoute(h)}
addEventListener("popstate",nav);addEventListener("hashchange",()=>{if(RP[(location.hash||"").slice(1)])nav()});
document.addEventListener("click",e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;const a=e.target.closest("a[href]");if(!a||a.target||a.hasAttribute("download")||a.hasAttribute("data-j")||a.hasAttribute("data-quote"))return;const u=new URL(a.href,location.href);if(u.origin!==location.origin||u.search||PR[u.pathname]===undefined||!here(PR[u.pathname]))return;e.preventDefault();setTimeout(()=>{if(u.pathname!==location.pathname||location.hash)hs("pushState",u.pathname,PR[u.pathname]);go()},0)});   // after the other click handlers on the same link (they fill in the form first)
nav();
$("mb").onclick=()=>{const o=$("nav").classList.toggle("open");$("mb").setAttribute("aria-expanded",o)};
{const d=document.querySelector(".b-diff"),q=matchMedia("(max-width:980px)"),f=()=>{if(!d)return;if(q.matches){d.tabIndex=0;d.setAttribute("role","group");d.setAttribute("aria-label","What makes us different")}else{d.removeAttribute("tabindex");d.removeAttribute("role");d.removeAttribute("aria-label")}};f();q.addEventListener("change",f)}

// ---- Bot checks: quiet and automatic, never a puzzle ----
// Before routes, photos or requests are looked up, or a quote is sent, the page gets a short-lived signed pass from the server (POST /api/guard).
// The server weighs a few signals: is this a normal browser, has anyone used the page, is the hidden field empty and, if you set it up, an invisible
// Cloudflare Turnstile check. A visitor who looks automated just gets a plain message with an email address and phone number. Nobody is asked to
// pick pictures or type distorted text.
const GD={cfg:null,cfgP:null,tok:"",lv:0,exp:0,ev:0,t0:Date.now(),busy:null,badAt:0,badEv:-1};
const GMSG="We couldn't confirm that this request came from a person, so it wasn't processed. Please email quote@flyfirstclass.com or call 212-221-1860 (US local) and we'll help right away.";
["pointerdown","pointermove","keydown","touchstart","wheel","click"].forEach(v=>addEventListener(v,e=>{if(e.isTrusted&&GD.ev<60)GD.ev++},{passive:true,capture:true}));
function gSig(){const n=navigator,u=n.userAgent||"";let h=0;
 try{if(/HeadlessChrome|PhantomJS/i.test(u))h+=2;const mob=/Mobi|Android|iPhone|iPad/.test(u);
  if(/Chrome\//.test(u)&&!/Edg\/|OPR\/|CriOS|FxiOS/.test(u)&&!window.chrome&&!mob)h++;
  if(!(n.languages&&n.languages.length))h++;
  if(!mob&&/Chrome\//.test(u)&&n.plugins&&n.plugins.length===0)h++;
  if(!(screen.width&&screen.height))h++;
  if(window.outerWidth===0&&window.outerHeight===0)h++}catch(e){h++}
 return{wd:n.webdriver===true,ev:GD.ev,h,age:Date.now()-GD.t0}}
function cfToken(site){return new Promise(res=>{let done=false,w=null;const fin=v=>{if(!done){done=true;res(v)}};setTimeout(()=>fin(""),8000);
 const go=()=>{try{const box=document.createElement("div");box.setAttribute("aria-hidden","true");box.style.cssText="position:fixed;left:-9999px;top:0;width:1px;height:1px;overflow:hidden";document.body.appendChild(box);
  w=turnstile.render(box,{sitekey:site,callback:t=>fin(t),"error-callback":()=>fin(""),"timeout-callback":()=>fin(""),"unsupported-callback":()=>fin(""),"before-interactive-callback":()=>{fin("!");try{turnstile.remove(w)}catch(e){}}})}catch(e){fin("")}};
 if(window.turnstile)go();else{const sc=document.createElement("script");sc.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";sc.async=true;sc.onload=go;sc.onerror=()=>fin("");document.head.appendChild(sc)}})}
function gHave(need){if(GD.tok&&Date.now()<GD.exp-30000&&GD.lv>=need)return GD.tok;try{const o=JSON.parse(sessionStorage.getItem("ffc-g")||"null");if(o&&o.exp>Date.now()+30000&&o.lv>=need){Object.assign(GD,{tok:o.t,lv:o.lv,exp:o.exp});return GD.tok}}catch(e){}return""}
async function gToken(need,quiet){
 if(quiet)return gHave(need);
 if(GD.cfg===null){GD.cfgP=GD.cfgP||(async()=>{try{const r=await fetch("/api/guard"),j=r.ok&&(r.headers.get("content-type")||"").includes("json")?await r.json():null;GD.cfg=j||{on:false}}catch(e){GD.cfg={on:false}}})();await GD.cfgP}
 if(!GD.cfg.on)return"";
 if(GD.tok&&Date.now()<GD.exp-30000&&GD.lv>=need)return GD.tok;
 try{const o=JSON.parse(sessionStorage.getItem("ffc-g")||"null");if(o&&o.exp>Date.now()+30000&&o.lv>=need){Object.assign(GD,{tok:o.t,lv:o.lv,exp:o.exp});return GD.tok}}catch(e){}
 if(GD.badAt&&Date.now()-GD.badAt<60000&&GD.ev<=GD.badEv)return null;
 if(GD.busy)return GD.busy;
 return GD.busy=(async()=>{try{
  const cf=GD.cfg.site?await cfToken(GD.cfg.site):"";
  const r=await fetch("/api/guard",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({cf,s:gSig()})});
  if(r.status==403){GD.badAt=Date.now();GD.badEv=GD.ev;return null}
  if(!r.ok)return"";
  const j=await r.json();if(!j.g)return"";
  GD.tok=j.g;GD.lv=j.lv||0;GD.exp=Date.now()+(j.ttl||1800)*1000;GD.badAt=0;try{sessionStorage.setItem("ffc-g",JSON.stringify({t:GD.tok,lv:GD.lv,exp:GD.exp}))}catch(e){}
  return GD.tok}catch(e){return""}finally{GD.busy=null}})()}
// 0 = a person, 1 = an AI assistant, 2 = a verified AI assistant (read from the current pass; set by the server in guard.php)
function gAgent(){try{return JSON.parse(atob(GD.tok.split(".")[0].replace(/-/g,"+").replace(/_/g,"/"))).a||0}catch(e){return 0}}
// gf() = fetch with the pass. quiet=true (page-load calls such as the home carousel and its photos) never starts a check.
async function gf(u,o,need,quiet,again){o=o||{};let t="";try{t=await gToken(need||0,quiet)}catch(e){}
 if(t===null)return new Response(JSON.stringify({bot:true,error:GMSG}),{status:403,headers:{"Content-Type":"application/json"}});
 const h={...(o.headers||{})};if(t)h["X-FFC-Guard"]=t;
 const r=await fetch(u,{...o,headers:h});
 if(r.status==403&&!again){let j=null;try{j=await r.clone().json()}catch(e){}if(j&&j.stale){GD.tok="";GD.exp=0;try{sessionStorage.removeItem("ffc-g")}catch(e){}return gf(u,o,need,quiet,true)}}
 return r}
// ---- Route data and search ----
function cpl(ref){const r=esc(ref);return`<button type="button" class="cpy" data-copy="${r}" aria-label="Copy reference ID ${r}">${r}</button>`}
async function copyText(t){try{await navigator.clipboard.writeText(t);return true}catch(e){}
 try{const a=document.createElement("textarea");a.value=t;a.setAttribute("readonly","");a.style.cssText="position:fixed;left:-9999px;top:0;opacity:0";document.body.appendChild(a);a.select();a.setSelectionRange(0,t.length);const ok=document.execCommand("copy");a.remove();return ok}catch(e){return false}}
document.addEventListener("click",async e=>{const c=e.target.closest(".cpy");if(!c)return;e.preventDefault();
 const ok=await copyText(c.dataset.copy||c.textContent.trim()),st=document.getElementById("cps");
 c.dataset.s=ok?"copied":"fail";if(st){st.textContent="";setTimeout(()=>{st.textContent=ok?"Reference ID "+c.dataset.copy+" copied.":"Could not copy the reference ID."},30)}
 clearTimeout(c._t);c._t=setTimeout(()=>{delete c.dataset.s},1900)});
const esc=x=>String(x).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const AP={SYD:"Sydney",MEL:"Melbourne",SIN:"Singapore",HKG:"Hong Kong",TYO:"Tokyo",DXB:"Dubai",DOH:"Doha",LHR:"London",CDG:"Paris",FRA:"Frankfurt",JFK:"New York",LAX:"Los Angeles"};
const PH={};"LHR London e;LGW London Gatwick e;CDG Paris e;AMS Amsterdam e;FRA Frankfurt e;MUC Munich e;ZRH Zurich e;GVA Geneva e;VIE Vienna e;BRU Brussels e;CPH Copenhagen e;ARN Stockholm e;OSL Oslo e;HEL Helsinki e;DUB Dublin e;MAN Manchester e;EDI Edinburgh e;LIS Lisbon e;OPO Porto e;MAD Madrid e;BCN Barcelona e;FCO Rome e;MXP Milan e;VCE Venice e;ATH Athens e;IST Istanbul e;PRG Prague e;WAW Warsaw e;BUD Budapest e;HAM Hamburg e;BER Berlin e;NCE Nice e;KEF Reykjavik e;DXB Dubai x;DOH Doha x;AUH Abu Dhabi x;RUH Riyadh x;JED Jeddah x;MCT Muscat x;KWI Kuwait City x;BAH Bahrain x;AMM Amman x;TLV Tel Aviv x;JNB Johannesburg f;CPT Cape Town f;NBO Nairobi f;ADD Addis Ababa f;LOS Lagos f;CMN Casablanca f;CAI Cairo f;MRU Mauritius f;ACC Accra f;SIN Singapore a;HKG Hong Kong a;NRT Tokyo Narita a;HND Tokyo Haneda a;TYO Tokyo a;KIX Osaka a;ICN Seoul a;PVG Shanghai a;PEK Beijing a;CAN Guangzhou a;TPE Taipei a;BKK Bangkok a;HKT Phuket a;KUL Kuala Lumpur a;CGK Jakarta a;DPS Bali a;MNL Manila a;SGN Ho Chi Minh City a;HAN Hanoi a;DEL Delhi a;BOM Mumbai a;BLR Bangalore a;MAA Chennai a;CMB Colombo a;MLE Maldives a;SYD Sydney a;MEL Melbourne a;BNE Brisbane a;PER Perth a;ADL Adelaide a;AKL Auckland a;CHC Christchurch a;NAN Fiji a;JFK New York m;EWR Newark m;BOS Boston m;IAD Washington m;PHL Philadelphia m;ATL Atlanta m;MIA Miami m;MCO Orlando m;ORD Chicago m;DFW Dallas m;IAH Houston m;DEN Denver m;PHX Phoenix m;LAS Las Vegas m;SFO San Francisco m;LAX Los Angeles m;SAN San Diego m;SEA Seattle m;HNL Honolulu m;YYZ Toronto m;YUL Montreal m;YVR Vancouver m;YYC Calgary m;MEX Mexico City m;CUN Cancun m;PTY Panama City m;BOG Bogota m;LIM Lima m;GRU Sao Paulo m;GIG Rio de Janeiro m;EZE Buenos Aires m;SCL Santiago m;SJU San Juan m;NAS Nassau m".split(";").forEach(s=>{const a=s.split(" "),c=a[0],r=a.pop();PH[c]=[a.slice(1).join(" "),{e:"europe",a:"apac",m:"americas",x:"me",f:"africa"}[r]]});
const PIC={LHR:"1513635269975-59663e0ac1ad",TYO:"1540959733332-eab4deabeeaf",NRT:"1540959733332-eab4deabeeaf",HND:"1540959733332-eab4deabeeaf",SIN:"1525625293386-3f8f99389edd",CDG:"1502602898657-3e91760cbb34",DXB:"1512453979798-5ea266f8880c",JFK:"1480714378408-67cf0d13bc1b",SYD:"1506973035872-a4ec16b8e8d9",FCO:"1552832230-c0197dd311b5",HKG:"1536599018102-9f803c140fc1"};
const N={...AP};Object.entries(PH).forEach(([k,v])=>{N[k]=N[k]||v[0]});
const AL={SQ:"Singapore Airlines",CX:"Cathay Pacific Airways",QF:"Qantas Airways",EK:"Emirates",QR:"Qatar Airways",BA:"British Airways",AF:"Air France",LH:"Lufthansa Airlines",JL:"Japan Airlines"};
const RT={};"SYD-SIN:SQ,QF;SYD-HKG:CX,QF;SYD-LAX:QF,UA;SYD-DXB:EK,QF;SYD-DOH:QR;SYD-TYO:JL,QF;MEL-SIN:SQ,QF;MEL-HKG:CX;MEL-DXB:EK;MEL-DOH:QR;SIN-LHR:SQ,BA;SIN-FRA:SQ,LH;SIN-CDG:SQ,AF;SIN-HKG:SQ,CX;SIN-TYO:SQ,JL;SIN-DXB:SQ,EK;SIN-JFK:SQ;SIN-LAX:SQ;HKG-LHR:CX,BA;HKG-JFK:CX;HKG-LAX:CX;HKG-TYO:CX,JL;HKG-CDG:CX,AF;HKG-FRA:CX,LH;HKG-DXB:CX,EK;HKG-DOH:CX,QR;DXB-LHR:EK,BA;DXB-CDG:EK,AF;DXB-FRA:EK,LH;DXB-JFK:EK;DXB-LAX:EK;DXB-TYO:EK;DOH-LHR:QR,BA;DOH-CDG:QR,AF;DOH-FRA:QR,LH;DOH-JFK:QR;DOH-LAX:QR;LHR-JFK:BA,AA;LHR-LAX:BA,UA;LHR-TYO:BA,JL;LHR-CDG:BA,AF;LHR-FRA:BA,LH;CDG-JFK:AF,UA;CDG-LAX:AF;CDG-TYO:AF,JL;FRA-JFK:LH,UA;FRA-LAX:LH;FRA-TYO:LH,JL;JFK-LAX:AA,UA;JFK-TYO:JL,UA;LAX-TYO:JL,UA".split(";").forEach(x=>{const[q,a]=x.split(":"),[o,d]=q.split("-");(RT[o]=RT[o]||{})[d]=a.split(",");(RT[d]=RT[d]||{})[o]=a.split(",")});
const FIRSTAL=new Set(["SQ","EK","CX","QF","BA","LH","JL"]);
// Sample fallback, used when /api/routes is not available. Same shape as the live API:
// [{iata,city,stops,cabins:[{c:"First"|"Business",a:["Airline",...]}]}]
function sample(o,d){return Object.keys(AP).filter(k=>k!=o&&(!d||k==d)).map(k=>{const a=(RT[o]||{})[k],c=(a||["EK","QR","SQ"]).filter(x=>AL[x]),f=c.filter(x=>FIRSTAL.has(x)).map(x=>AL[x]);return c.length?{iata:k,city:AP[k],stops:a?0:1,cabins:[...(f.length?[{c:"First",a:f}]:[]),{c:"Business",a:c.map(x=>AL[x])}]}:null}).filter(Boolean)}
// Polls /api/routes: documented routes arrive instantly from the server cache, new ones fill in as they are fetched.
// cur() says whether this search is still the one on screen; once the visitor starts another, the old polling loop stops at once.
async function getRoutes(o,d,cb,cur){let r=null;const OLD={live:true,list:[],pending:0,error:"",stale:true};
 try{for(let i=0;i<80;i++){if(cur&&!cur())return OLD;const x=await gf("/api/routes?origin="+o+(d?"&dest="+d:""));if(cur&&!cur())return OLD;if(x.status==403){const jb=await x.json().catch(()=>({}));if(jb.bot)return{live:true,list:[],pending:0,error:jb.error||GMSG,bot:true}}if(!x.ok)break;const j=await x.json();if(cur&&!cur())return OLD;
   r={live:true,list:j.routes||[],pending:j.pending||0,error:j.error||"",rtw:!!j.rtw};
   if(!r.pending)break;if(cb)cb(r);await new Promise(t=>setTimeout(t,3000))}}catch(e){r=null}
 if(r&&(r.list.length||!r.error))return r;
 return{live:false,list:sample(o,d),pending:0,error:r&&r.error?"live routes temporarily unavailable":""}}
const cd=v=>{v=(v||"").trim();const m=v.match(/\(([A-Za-z]{3})\)/)||v.match(/^([A-Za-z]{3})$/);if(m)return m[1].toUpperCase();const n=v.toLowerCase();return Object.keys(N).find(k=>N[k].toLowerCase()==n)};
const nm=c=>(N[c]||c)+" ("+c+")";
// "Direct", "1 stop" or "1 stop via Doha (DOH)" (the server adds the stop cities once it has them; routes saved earlier fill in at the next daily refresh)
const stpP=(n,v)=>(n?(n==1?"1 stop":n+" stops"):"Direct")+(n&&v&&v.length?" via "+v.join(" or "):"");
const stp=x=>esc(stpP(x.stops,x.via));
// The stops of a route the visitor chose, as kept in the quote request: {n, via:[up to 3 stop lists]}.
const stX=(n,v)=>typeof n=="number"&&n>=0&&n<=9?{n,via:(n&&Array.isArray(v)?v:[]).map(String).filter(Boolean).slice(0,3)}:null;
const stS=s=>s?stpP(s.n,s.via):"";
const stD=x=>typeof x.stops=="number"?` data-stops="${x.stops}" data-via="${esc((x.via||[]).slice(0,3).join("|"))}"`:"";
const stFD=d=>d.stops===undefined||d.stops===""?null:stX(+d.stops,(d.via||"").split("|"));
// Stops stay hidden until the visitor asks for them; a direct route has nothing to hide, so it just says "Direct".
const stx=x=>!x.stops?`<span class="sx dr">Direct</span>`:`<button type="button" class="mo stb" aria-expanded="false">Show Stops</button><span class="sx" hidden>${stp(x)}</span>`;
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".stb");if(!b)return;const x=b.parentNode.querySelector(".sx"),o=x.hidden;x.hidden=!o;b.setAttribute("aria-expanded",String(o));b.textContent=o?"Hide Stops":"Show Stops"});
// ---- Airport fields and multi-city rows (shared by the booking block, Listings and the request editor) ----
function ac(inp){
 const w=document.createElement("div"),ul=document.createElement("ul");w.className="dd";ul.className="dl ac";ul.setAttribute("role","listbox");ul.hidden=true;
 inp.parentNode.insertBefore(w,inp);w.append(inp,ul);inp.setAttribute("role","combobox");inp.setAttribute("aria-autocomplete","list");inp.setAttribute("aria-expanded","false");
 let items=[],cur=-1,tm,sq=0;
 const draw=()=>{ul.innerHTML=items.map((x,i)=>`<li role="option" data-i="${i}" class="${i==cur?"on":""}"><i class="nm">${esc(x.name)}</i><span>${esc(x.iata)}</span></li>`).join("");ul.hidden=!items.length;inp.setAttribute("aria-expanded",!!items.length);if(items.length)ul.querySelectorAll(".nm").forEach(n=>n.classList.toggle("cut",n.scrollWidth>n.clientWidth+1))};
 const pick=i=>{const x=items[i];if(!x)return;N[x.iata]=x.name;inp.value=x.name+" ("+x.iata+")";items=[];draw();inp.dispatchEvent(new Event("change",{bubbles:true}))};
 const local=q=>{q=q.toLowerCase();return Object.keys(N).filter(k=>k.toLowerCase()==q||N[k].toLowerCase().startsWith(q)).slice(0,8).map(k=>({iata:k,name:N[k]}))};
 w.close=()=>{items=[];draw()};
 inp.addEventListener("input",()=>{const q=inp.value.trim();clearTimeout(tm);cur=-1;if(q.length<2||/\(/.test(q)){items=[];draw();return}
  items=local(q);draw();const my=++sq;
  tm=setTimeout(async()=>{try{const r=await fetch("/api/places?q="+encodeURIComponent(q));if(!r.ok||my!=sq)return;const j=await r.json();if(my!=sq)return;const seen=new Set(items.map(x=>x.iata));j.forEach(x=>{N[x.iata]=x.name;if(!seen.has(x.iata))items.push(x)});items=items.slice(0,8);draw()}catch(e){}},200)});
 inp.addEventListener("keydown",e=>{if(ul.hidden)return;if(e.key=="ArrowDown"||e.key=="ArrowUp"){e.preventDefault();cur=(cur+(e.key=="ArrowDown"?1:-1)+items.length)%items.length;draw()}else if(e.key=="Enter"&&cur>=0){e.preventDefault();pick(cur)}else if(e.key=="Escape")w.close()});
 ul.addEventListener("mousedown",e=>{const li=e.target.closest("li");if(li){e.preventDefault();pick(+li.dataset.i)}});
 inp.addEventListener("blur",()=>setTimeout(()=>{w.close();const v=inp.value.trim();if(!v)return;const c=okPlace(v);inp.value=c?N[c]+" ("+c+")":""},150))}
// A place box only keeps a choice: "Name (CODE)", a known 3-letter code or an exact name. Anything else typed and left is cleared.
function okPlace(v){v=(v||"").trim();let m=v.match(/^(.*\S)\s*\(([A-Za-z]{3})\)$/);if(m){const c=m[2].toUpperCase();if(!N[c])N[c]=m[1];return c}
 if(/^[A-Za-z]{3}$/.test(v)&&N[v.toUpperCase()])return v.toUpperCase();const l=v.toLowerCase();return v?Object.keys(N).find(k=>N[k].toLowerCase()==l)||"":""}
// Extra destination boxes (Destination 2 to 5): used by the booking form and by the request editor.
let DXU=0;
function DL(host,add,cnt,cls){const rows=()=>[...host.querySelectorAll(".mcx1")];
 const upd=()=>{rows().forEach((r,i)=>{r.querySelector("label").textContent="Destination "+(i+2);r.querySelector(".mcr").setAttribute("aria-label","Remove destination "+(i+2))});add.hidden=rows().length>=4;cnt.textContent=(rows().length+1)+" of 5 destinations"};
 const put=v=>{const id="dx"+(++DXU),d=document.createElement("div");d.className="mcx1 "+(cls||"c mc1");d.innerHTML=`<label for="${id}"></label><input id="${id}" placeholder="City or airport" autocomplete="off"><button type="button" class="btn sm o mcr">Remove</button>`;host.append(d);const i=d.querySelector("input");ac(i);if(v)i.value=v;upd();return i};
 add.onclick=()=>{if(rows().length<4)put("").focus()};
 host.addEventListener("click",e=>{const b=e.target.closest(".mcr");if(b){b.closest(".mcx1").remove();upd()}});
 return{put,rows,upd,n:()=>rows().length,get:()=>rows().map(r=>r.querySelector("input")).filter(i=>i.value.trim()),clear:()=>{rows().forEach(r=>r.remove());upd()}}}
// ---- Dropdown wiring ----
if(document.getElementById("bf")){["ty","cb"].forEach(i=>csel($(i)));$("cb").value="Business class"}   // the booking block opens on Business class
["fa","fb","la","lb"].forEach(i=>{if(document.getElementById(i))ac($(i))});   // airport boxes: the booking block and the Listings search
const MC=document.getElementById("mcl")?DL($("mcl"),$("mca"),$("mcn")):null;   // the booking block (home and airline pages)
// ---- Listings (routes near the visitor) ----
let LO=null,LR=[],LV="all",LS="all",LIVE=false,LG=false,LI=false,seq=0,PEND=0,LRTW=false,ERRM="",BOTM="",LD="";
const ctry=n=>/^(United States|United Kingdom|United Arab Emirates|Netherlands|Philippines|Bahamas|Maldives|Seychelles|Gambia|Dominican Republic|Czech Republic|Cayman Islands|Marshall Islands|Comoros|Central African Republic)$/.test(n||"")?"the "+n:(n||"");   // "the United States", "the Netherlands"
let GEO;const geoOnce=()=>GEO||(GEO=geoOrigin());
async function geoOrigin(){try{const r=await fetch("/api/geo");if(r.ok){const g=await r.json();if(g.airport)return{code:g.airport,city:g.airportCity||g.city,cc:g.countryCode||"",place:g.city||"",country:g.country||""}}}catch(e){}return null}
// Hand-picked photos for the featured-fare destinations on hero slide 2: [Unsplash photo id, photographer, photo page]. Others fall back to the usual destination photo.
const DPIC={CPH:["1761408631616-28be60406669","Bob Jenkin","colorful-buildings-line-a-harbor-with-boats-rgoK-w86-RI"],
DFW:["1621904878414-d4ca4756bd7e","R K","city-buildings-under-blue-sky-during-daytime-h1n7o0yb0sE"],
HKG:["1620015092538-e33c665fc181","Manson","hong-kong-skyline-across-victoria-harbour-4vf1KEkD7Gc"],
MLE:["1573843981267-be1999ff37cd","Rayyu Maldives","aerial-photography-of-resort-rooms-and-island-xPsFXsbXJRg"],
LHR:["1543832923-44667a44c804","David Monaghan","tower-bridge-london-J-wEJwSiAbQ"],
JFK:["1485871981521-5b1fd3805eee","Michael Discenza","landscape-photo-of-new-york-empire-state-building-5omwAMDxmkU"],
FRA:["1564335357796-fe17930f8c57","Kai Pilger","river-in-city-m9TjCeDQvhE"],
YVR:["1647655806923-e8202f4f2b8c","Adrian Yu","vancouver-skyline-and-false-creek-waterfront-Wc45W-dQFlA"],
SFO:["1501594907352-04cda38ebc29","Maarten van den Heuvel","golden-gate-bridge-during-daytime-gZXx8lKAb7Y"],
AUH:["1512632578888-169bbbc64f33","David Rodrigo","sheikh-zayed-grand-mosque-in-abu-dhabi-kZ1zThg6G40"],
DXB:["1607414851776-f2fcc379fb48","Karen Dalton","city-skyline-across-body-of-water-during-sunset-nk7rQ24o0v8"]};
// ---- Listings rows: banner, cards, photos and filter chips ----
// One wide banner (destination name + photo) above the rows when a specific destination is searched; the rows then drop their own pictures.
function banner(l){const n=N[LD]||(LR.find(x=>x.iata==LD)||{}).city||LD,pic=PIC[LD];
 return`<div class="im ban" data-c="${esc(n)}" data-i="${esc(LD)}">${pic?`<img src="https://images.unsplash.com/photo-${pic}?auto=format&fit=crop&w=1600&q=75" alt="${esc(n)} city view" loading="lazy" onerror="this.remove()">`:""}<div class="bt"><span>Routes to</span><h2>${esc(n)}</h2><p>${esc(LO.city)} (${esc(LO.code)}) to ${esc(n)} (${esc(LD)})${l.length?" &middot; "+l.length+" option"+(l.length==1?"":"s"):""}</p></div></div>`}
const card=x=>{const n=N[x.iata]||x.city||x.iata,fc=x.cabins.some(k=>k.c=="First");return`<article class="lr${LD?" nb":""}">${LD?"":`<div class="im" data-c="${esc(n)}" data-i="${esc(x.iata)}">${PIC[x.iata]?`<img src="https://images.unsplash.com/photo-${PIC[x.iata]}?auto=format&fit=crop&w=700&q=70" alt="${esc(n)} city view" loading="lazy" onerror="this.remove()">`:""}<div class="tags">${x.cabins.map(k=>`<span>${k.c}</span>`).join("")}</div></div>`}<div class="rb"><div><h3>${esc(LO.code)} to ${esc(x.iata)}</h3><p>${esc(LO.city)} to ${esc(n)}</p><p class="sp">${stx(x)}</p></div><div class="rcab">${x.cabins.map(k=>`<div><b>${k.c}</b><span class="lgs">${lgx(k.a)}</span></div>`).join("")}</div><button class="btn sm go" type="button" data-from="${esc(LO.city)} (${esc(LO.code)})" data-to="${esc(n)} (${esc(x.iata)})" data-cab="${fc?"First class":"Business class"}"${stD(x)}>Request This Route</button></div></article>`};
// Photos for Listings rows whose destination has no bundled picture: fetched from the server (Unsplash, cached there).
const PHC=new Map();
// One server call for the photos of these destination codes; what comes back is kept in PHC. Returns the reply ({photos, pending}), or null.
async function phAsk(need){const r=await gf("/api/photos?codes="+need.join(","),{},0,true);if(!r.ok)return null;const j=await r.json();Object.entries(j.photos||{}).forEach(([c,v])=>PHC.set(c,v));return j}
function paint(){document.querySelectorAll("#lg .im[data-i],#tcar .dim[data-i]").forEach(e=>{const p=PHC.get(e.dataset.i);if(!p||e.querySelector("img"))return;const im=new Image();im.onload=()=>{if(e.querySelector("img"))return;im.alt=e.dataset.c+" city view";e.insertAdjacentElement("afterbegin",im);if(p.credit)e.insertAdjacentHTML("beforeend",`<a class="cr" href="${esc(p.link)}" target="_blank" rel="noopener">Photo: ${esc(p.credit)} / Unsplash</a>`)};im.src=p.url})}
async function fillPhotos(n=0){const need=[...new Set([...document.querySelectorAll("#lg .im[data-i],#tcar .dim[data-i]")].map(e=>e.dataset.i))].filter(c=>!PIC[c]&&!PHC.has(c));
 if(!need.length||n>10)return;
 try{const j=await phAsk(need);if(!j)return;paint();if(j.pending&&j.pending.length)setTimeout(()=>fillPhotos(n+1),3500)}catch(e){}}
// Filters that cannot match the search are hidden: with a destination only its own region is offered, and a cabin nobody flies is dropped.
function chipsFor(){const REG=["europe","apac","americas","me","africa"],dr=LD?(PH[LD]||[])[1]:"";
 [...$("ch").children].forEach(b=>{const f=b.dataset.f;let show=true;
  if(LD&&REG.includes(f))show=f===dr;
  else if(!PEND&&LR.length&&(f=="first"||f=="business"))show=LR.some(x=>x.cabins.some(k=>k.c==(f=="first"?"First":"Business")));
  b.hidden=!show});
 if($("ch").querySelector(".on")&&$("ch").querySelector(".on").hidden){LV="all";[...$("ch").children].forEach((b,i)=>b.classList.toggle("on",i==0))}}
// ---- Stops: filter Listings by the cities where the trip stops ----
// A route row has stops (0 = direct) and via (up to 3 alternative stop lists, for example "Doha (DOH)" or "Dubai (DXB) and Singapore (SIN)").
const stN=x=>typeof x.stops=="number"?x.stops:-1;
const viaCodes=x=>[...new Set((x.via||[]).flatMap(s=>[...String(s).matchAll(/\(([A-Z]{3})\)/g)].map(m=>m[1])))];
const viaName=c=>{for(const x of LR)for(const s of x.via||[]){const m=String(s).match(new RegExp("([^()]+?)\\s*\\("+c+"\\)"));if(m)return m[1].replace(/^\s*and\s+/,"").trim()}return N[c]||c};
const lvOK=x=>LV=="all"||(LV=="first"?x.cabins.some(k=>k.c=="First"):LV=="business"?x.cabins.some(k=>k.c=="Business"):(PH[x.iata]||[])[1]==LV);
const stOK=x=>LS=="all"||(LS=="0"?stN(x)===0:LS=="1"?stN(x)===1:LS=="2"?stN(x)>=2:viaCodes(x).includes(LS.slice(4)));
// The stop filters offered always fit what is on screen: a choice that would not narrow the list (or find nothing) is not shown.
function stopsFor(){const E=$("sch"),rows=LR.filter(lvOK),k=[rows.some(x=>stN(x)===0),rows.some(x=>stN(x)===1),rows.some(x=>stN(x)>=2)],cnt={};
 rows.forEach(x=>viaCodes(x).forEach(c=>cnt[c]=(cnt[c]||0)+1));
 const vias=Object.keys(cnt).filter(c=>cnt[c]<rows.length).sort((a,b)=>cnt[b]-cnt[a]||(viaName(a)<viaName(b)?-1:1)).slice(0,8),bs=[["all","Any stops"]];
 if(k.filter(Boolean).length>1){if(k[0])bs.push(["0","Direct"]);if(k[1])bs.push(["1","1 stop"]);if(k[2])bs.push(["2","2 or more stops"])}
 vias.forEach(c=>bs.push(["via:"+c,"Via "+viaName(c)]));
 if(!bs.some(b=>b[0]==LS))LS="all";
 E.hidden=bs.length<2;
 E.innerHTML=bs.length<2?"":`<span class="cl">Stops</span>`+bs.map(([f,t])=>`<button type="button" data-s="${esc(f)}"${f==LS?' class="on"':""}>${esc(t)}</button>`).join("")}
const skel=n=>Array(n).fill('<div class="lsk" aria-hidden="true"><i></i><div><b></b><b></b><b></b></div></div>').join("");
const rtwCard=()=>`<article class="lr"><div class="im" data-c="Around the World"><img src="https://images.unsplash.com/photo-1507812984078-917a274065be?auto=format&fit=crop&w=700&q=70" alt="Aircraft wing at sunset seen from the window" loading="lazy" onerror="var n=this.nextElementSibling;if(n&&n.classList.contains('cr'))n.remove();this.remove()"><a class="cr" href="https://unsplash.com/photos/window-view-of-airplane-during-golden-hour-rn-NLirHQPY?utm_source=fly_first_class&utm_medium=referral" target="_blank" rel="noopener">Photo: Leonardo Yip / Unsplash</a><div class="tags"><span>First</span><span>Business</span></div></div><div class="rb"><div><h3>Around the World</h3><p>${esc(LO.city)} and back, with the stops you choose</p><p class="sp">Multi-city first and business class</p></div><div class="rcab"><div><b>Multi-city</b><span class="lgs">Planned around your dates</span></div></div><button class="btn sm go" type="button" data-rtw="1">Plan This Trip</button></div></article>`;
function renderL(){
 chipsFor();stopsFor();
 const l=LR.filter(x=>lvOK(x)&&stOK(x));
 $("ls").textContent=`${l.length} route${l.length==1?"":"s"} from ${LO.city} (${LO.code})`+(PEND?` · checking ${PEND} more`:"")+(LIVE?"":" · sample data"+(ERRM?" ("+ERRM+")":""))+(LG?"":" · location not detected")+".";
 $("lg").innerHTML=(LD?banner(l):"")+(l.length?l.map(card).join("")+(PEND&&!BOTM?skel(2):"")+(LRTW&&!LD&&!PEND?rtwCard():""):`<p class="note">${BOTM?esc(BOTM):PEND?"Checking live availability with the airlines. Results appear as they come in.":(LIVE&&!LR.length)?"No first or business class routes found from this airport yet.":"No routes match this filter."}</p>${PEND&&!BOTM?skel(3):""}`);paint();fillPhotos()}
async function loadL(d){const my=++seq;PEND=0;LRTW=false;ERRM="";BOTM="";LD=d||"";LR=[];LS="all";chipsFor();stopsFor();$("ls").textContent="Checking live availability with the airlines...";$("lg").innerHTML=(LD?banner([]):"")+skel(3);if(LD){paint();fillPhotos()}
 const up=x=>{if(my!=seq)return;LR=x.list;LIVE=x.live;PEND=x.pending||0;LRTW=!!x.rtw;ERRM=x.bot?"":x.error||"";BOTM=x.bot?x.error:"";renderL()};
 up(await getRoutes(LO.code,d,up,()=>my==seq))}
async function initL(force){if(LI&&!force)return;LI=true;$("ls").textContent="Detecting your location...";const g=await(force?geoOrigin():geoOnce());LG=!!g;LO=g||{code:"LHR",city:"London"};N[LO.code]=LO.city;$("la").value=LO.city+" ("+LO.code+")";$("lb").value="";LV="all";[...$("ch").children].forEach((b,i)=>b.classList.toggle("on",i==0));loadL()}
$("lu").onclick=()=>initL(true);
$("lf").onsubmit=e=>{e.preventDefault();const o=cd($("la").value),d=cd($("lb").value);if(!o){$("ls").textContent="Choose a departure city to search.";return}N[o]=N[o]||$("la").value.replace(/\s*\(.*\)/,"");LO={code:o,city:N[o]};LG=true;LV="all";[...$("ch").children].forEach((b,i)=>b.classList.toggle("on",i==0));loadL(d)};
$("ch").onclick=e=>{const b=e.target.closest("button");if(!b||!LO)return;LV=b.dataset.f;[...$("ch").children].forEach(x=>x.classList.toggle("on",x==b));renderL()};
$("sch").onclick=e=>{const b=e.target.closest("button[data-s]");if(!b||!LO)return;const f=b.dataset.s;LS=f;renderL();const nb=[...$("sch").querySelectorAll("button")].find(x=>x.dataset.s==f);if(nb)nb.focus()};
$("lg").onclick=e=>{if(e.target.closest("button[data-rtw]")){goRTW();return}const b=e.target.closest("button[data-to]");if(!b)return;const st=stFD(b.dataset);if(st&&st.n>=1)pickRoute(b.dataset.from,b.dataset.to,b.dataset.cab,st);else book(b.dataset.from,b.dataset.to,b.dataset.cab,[],st)};
// ---- Newsletter: a section on the home page and one quiet prompt that can appear on any page ----
// The prompt first appears after about 90 seconds on the site (time in a hidden tab does not count), on whichever page the visitor is on. Once it is up it stays
// in its corner as they move between pages, and after a reload in the same tab, until they close it or subscribe. It steps aside (and returns) while the cookie notice is
// open, while they type in another field, while a date or passenger picker is open and while the home page's own sign-up is on screen. Once it is closed or used it
// stays away for 90 days (for good after subscribing).
const NLK="ffc-nl",NLSEC=90,NLAWAY=90*864e5,NLRE=/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
let NLMEM=null,NLN=0;   // NLMEM is only used when the browser will not store anything
function nlState(){let o=NLMEM;if(!o){try{o=JSON.parse(localStorage.getItem(NLK)||"null")}catch(e){o=null}}
 if(o&&o.s=="ok")return"ok";if(o&&o.s=="x"&&Date.now()-o.t<NLAWAY)return"x";return""}
function nlRemember(s){const o={s,t:Date.now()};try{localStorage.setItem(NLK,JSON.stringify(o));NLMEM=null}catch(e){NLMEM=o}}
function nlSeen(){let v="";try{v=sessionStorage.getItem("ffc-ns")||""}catch(e){return NLP.shown}return v=="closed"||v=="1"}   // "open" = on screen now, "closed" = done for this visit
function nlPage(h){return h=="thanksm"?"thanks":h}
function nlForm(src,short){const k=++NLN;
 return`<form class="nl-f" novalidate data-src="${src}"><div class="nl-r"><label class="nl-vh" for="nle${k}">Email address</label><input class="nl-in" id="nle${k}" type="email" name="email" autocomplete="email" inputmode="email" placeholder="Email address" maxlength="254" required><button class="nl-b" type="submit">Subscribe</button></div>`
 +`<div class="nl-hp" aria-hidden="true"><label for="nlw${k}">Leave this field empty</label><input id="nlw${k}" class="nl-hpi" name="website" tabindex="-1" autocomplete="off"></div>`
 +`<p class="nl-m" role="status" aria-live="polite"></p><p class="nl-fine">By subscribing you agree to receive our newsletter by email. Unsubscribe at any time${short?"":" with the link in every message"}. <a href="/privacy-policy/">Privacy Policy</a></p></form>`}
function nlMount(box,src,short){box.innerHTML=nlForm(src,short);box.querySelector("form").dataset.t0=Date.now()}
document.addEventListener("submit",e=>{const f=e.target.closest&&e.target.closest(".nl-f");if(!f)return;e.preventDefault();nlSend(f)});
async function nlSend(f){
 if(f.dataset.busy)return;
 const inp=f.querySelector(".nl-in"),msg=f.querySelector(".nl-m"),btn=f.querySelector(".nl-b"),em=inp.value.trim(),wrap=f.closest(".nl-wrap");
 const bad=t=>{msg.className="nl-m err";msg.textContent=t;inp.setAttribute("aria-invalid","true")};
 inp.removeAttribute("aria-invalid");msg.className="nl-m";msg.textContent="";
 if(!NLRE.test(em)||em.length>254){bad("Please enter a valid email address.");inp.focus();return}
 f.dataset.busy="1";btn.disabled=true;const was=btn.textContent;btn.textContent="Subscribing…";
 const r=await srv("POST","/api/subscribe",{email:em,source:f.dataset.src,consent:true,hp:f.querySelector(".nl-hpi").value,ft:Date.now()-(+f.dataset.t0||Date.now())});
 delete f.dataset.busy;btn.disabled=false;btn.textContent=was;
 if(r&&r.s==200&&r.d&&r.d.ok){
  nlRemember("ok");wrap.classList.add("done");
  msg.className="nl-m";msg.innerHTML=r.d.confirm?`<b>Almost done.</b> We have sent a confirmation email to ${esc(em)}. Click the link in it to finish subscribing. If you cannot find it, check your spam folder.`:`<b>Thank you.</b> You are on our newsletter list.`;
  if(wrap.closest(".nlp"))setTimeout(()=>{if(NLP.el)nlClose(false)},9000);else if(NLP.el)nlClose(false);return}   // subscribed on the home page: the prompt has no more to ask
 if(r&&r.s==429)return bad("Too many attempts just now. Please try again in a little while.");
 if(r&&r.s==403&&r.d&&r.d.bot)return bad(r.d.error||GMSG);
 if(r&&r.s==400&&r.d&&r.d.error)return bad(r.d.error);
 bad("We could not reach our server just now. Please try again in a moment, or email quote@flyfirstclass.com.")}
// The prompt
const NLP={secs:0,page:0,route:"",el:null,done:false,shown:false};
function nlOpen(){
 try{sessionStorage.setItem("ffc-ns","open")}catch(e){}NLP.shown=true;
 const el=document.createElement("aside");el.className="nlp";el.id="nlp";el.setAttribute("aria-label","Newsletter");
 el.innerHTML=`<button class="nlp-x" type="button" aria-label="Close the newsletter prompt"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button><p class="nlp-t">Fare and route updates</p><div class="nl-wrap"><div class="nlp-f"></div><button class="nlp-n" type="button">No Thanks</button></div>`;
 nlMount(el.querySelector(".nlp-f"),nlPage(NLP.route),1);
 el.querySelector(".nlp-x").onclick=el.querySelector(".nlp-n").onclick=()=>nlClose(true);
 document.body.appendChild(el);NLP.el=el;nlSync();requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add("in")))}
function nlClose(remember){const el=NLP.el;if(!el)return;NLP.el=null;NLP.done=true;try{sessionStorage.setItem("ffc-ns","closed")}catch(e){}if(remember&&nlState()!="ok")nlRemember("x");
 const back=el.contains(document.activeElement);el.classList.remove("in");setTimeout(()=>el.remove(),380);if(back)try{document.body.focus()}catch(e){}}
// True while the prompt should keep out of the way (it fades out and comes back when this is false again)
function nlBusy(el){
 if(!$("cnb").hidden)return true;                                                                       // the cookie notice comes first
 const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&!(el&&el.contains(a)))return true;   // never while someone is typing elsewhere
 if(document.querySelector(".cal:not([hidden]),.pxp:not([hidden]),.qm:not([hidden])"))return true;                         // a date or passenger picker is open
 if(NLP.route=="home"){const s=$("nls");if(s){const r=s.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)return true}}   // the home page's own sign-up is on screen
 return false}
function nlSync(){const el=NLP.el;if(el)el.classList.toggle("away",nlBusy(el))}
function nlMaybe(){
 if(NLP.done||NLP.el||NLP.secs<NLSEC||NLP.page<4)return;                       // 90 seconds on the site, and a few seconds on this page so it never jumps out on arrival
 if(nlState()||nlSeen())return;
 if(nlBusy(null))return;
 if(/^(contact|manage|thanks|thanksm|terms|privacy)$/.test(NLP.route)||(()=>{try{return!!BK}catch(e){return false}})())return;   // never on the quote form, or while a request is open
 if(Date.now()-(NLP.cn||0)<20000)return;   // let the cookie choice settle first
 nlOpen()}
function nlRoute(h){NLP.route=h;NLP.page=0;if(NLP.el){const f=NLP.el.querySelector("form");if(f)f.dataset.src=nlPage(h);nlSync()}}   // the prompt follows the visitor from page to page
document.addEventListener("keydown",e=>{if(e.key=="Escape"&&NLP.el&&NLP.el.contains(document.activeElement))nlClose(true)});
setInterval(()=>{if(document.visibilityState!="visible")return;NLP.secs++;NLP.page++;if(!NLP.done&&!NLP.el)nlMaybe();nlSync()},1000);
document.addEventListener("focusin",()=>nlSync());document.addEventListener("focusout",()=>setTimeout(nlSync,0));
addEventListener("scroll",()=>{if(NLP.el&&NLP.route=="home")nlSync()},{passive:true});
new MutationObserver(()=>{if($("cnb").hidden)NLP.cn=Date.now();document.body.classList.toggle("cn-on",!$("cnb").hidden);nlSync()}).observe($("cnb"),{attributes:true,attributeFilter:["hidden"]});
document.addEventListener("focusin",e=>document.body.classList.toggle("typing",/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)));document.addEventListener("focusout",()=>document.body.classList.remove("typing"));
window.nlQuoteDone=()=>{nlRemember("ok");if(NLP.el)nlClose(false)};     // joined through the tick-box on the quote form
try{if(sessionStorage.getItem("ffc-ns")=="open"&&!nlState())NLP.secs=NLSEC}catch(e){}   // it was on screen before a reload: bring it back (after a few seconds) rather than starting the 90 seconds again
if(document.getElementById("nlh"))nlMount($("nlh"),"home");   // the home page only
window.NLREADY=1;nlRoute(curRoute());
// ---- Cookie and privacy choices: nothing optional is collected unless the visitor accepts ----
let CONSENT=null,ACTKIND="";   // true = accepted, false = declined, null = not chosen yet
try{const c=JSON.parse(localStorage.getItem("ffc-consent")||"null");if(c&&typeof c.a=="boolean")CONSENT=c.a}catch(e){}
function setConsent(a){CONSENT=a;try{localStorage.setItem("ffc-consent",JSON.stringify({a,t:Date.now(),v:1}))}catch(e){}$("cnb").hidden=true}
function fold(o){$("cnd").hidden=!o;$("cnx").setAttribute("aria-expanded",String(o));$("cnx").textContent=o?"Show Less":"Read More"}
$("cnx").onclick=()=>fold($("cnd").hidden);
function showConsent(){fold(false);$("cns").textContent=CONSENT===null?"":"Your current choice: "+(CONSENT?"Accepted":"Declined")+".";$("cnb").hidden=false}
$("cny").onclick=()=>setConsent(true);$("cnn").onclick=()=>setConsent(false);
document.addEventListener("click",e=>{if(e.target.closest(".ckset")){showConsent();$("cny").focus()}});
if(CONSENT===null)showConsent();document.body.classList.toggle("cn-on",!$("cnb").hidden);
// What accepting allows: these details are added to the email we receive when a request is sent (nothing is stored on the site).
function collectEnv(){const n=navigator,u=n.userAgent||"",ud=n.userAgentData,s=window.screen||{};let m,br;
 if(m=u.match(/(Edg|OPR|Firefox|FxiOS|CriOS)\/([\d.]+)/))br=({Edg:"Edge",OPR:"Opera",Firefox:"Firefox",FxiOS:"Firefox",CriOS:"Chrome"})[m[1]]+" "+m[2].split(".")[0];
 else if(m=u.match(/Chrome\/([\d.]+)/))br="Chrome "+m[1].split(".")[0];
 else if(m=u.match(/Version\/([\d.]+).*Safari/))br="Safari "+m[1];else br=u.slice(0,40);
 const os=/Windows NT/.test(u)?"Windows":/Android ([\d.]+)/.test(u)?"Android "+RegExp.$1:/iPhone|iPad|iPod/.test(u)?"iOS":/Mac OS X/.test(u)?"macOS":/CrOS/.test(u)?"ChromeOS":/Linux/.test(u)?"Linux":"Unknown";
 let tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
 return{browser:br,os:(ud&&ud.platform)||os,ua:u.slice(0,300),lang:(n.languages||[n.language]).filter(Boolean).join(", "),platform:n.platform||"",screen:s.width+"x"+s.height,viewport:innerWidth+"x"+innerHeight,dpr:String(devicePixelRatio||1),colors:String(s.colorDepth||""),cores:String(n.hardwareConcurrency||""),memory:n.deviceMemory?n.deviceMemory+" GB":"",touch:String(n.maxTouchPoints||0),tz,mobile:String(!!(ud&&ud.mobile)||/Mobi|Android|iPhone/.test(u))}}
// ---- Analytics: one dataLayer event for Google Tag Manager each time a quote request with a route is sent. Route and trip details only; never a name, email, phone number or reference ID. ----
function trkLead(b){try{if(!b||!b.from||!b.to)return;const t=x=>String(x==null?"":x).slice(0,100),a=+b.a||0,k=+b.k||0;
 (window.dataLayer=window.dataLayer||[]).push({event:"form_submission_lead",form_name:"quote_request",route:t(b.from)+" > "+t(b.to),origin:t(b.from),destination:t(b.to),trip_type:t(b.trip),cabin:t(b.cabin),passengers:a+k,adults:a,children:k,consent_accepted:CONSENT===true})}catch(e){}}
async function sendQuote(kind,ref,d,ph,x){x=x||{};const consent=CONSENT===true;let tz="";try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||""}catch(e){}
 const r=await srv("POST","/api/send",{hp:d.get("website")||"",ft:"ft" in x?x.ft:(window.__ft0?Date.now()-window.__ft0:null),ref,kind,trip:x.trip||(BK?tripOf(BK):(REQ&&REQ.ref==ref?REQ.trip:{})),contact:{first:d.get("fn"),middle:d.get("mn"),last:d.get("ln"),email:d.get("e"),phone:ph},message:d.get("m")||"",newsletter:!!d.get("nl"),consent,env:consent?collectEnv():null,localTime:new Date().toLocaleString("en-GB",{weekday:"short",day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",second:"2-digit"}),tz});
 if(r&&r.s==403&&r.d&&r.d.bot)return{ok:false,bot:true,error:r.d.error};return r&&r.s==200&&r.d.sent?{ok:true}:{ok:false,error:(r&&r.d&&r.d.error)||"our mail server could not be reached"}}
// ---- Reference IDs: a quote request is stored for 6 months under its ID; the ID looks it up, changes it and fills in the saved contact details ----
let REQ=null,ACTREF=null;const UNSENT={};
const RAL="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",REFRE=/^FFC-[A-HJ-NP-Z2-9]{8}$/;
const mkRef=()=>{const a=new Uint32Array(8);crypto.getRandomValues(a);return"FFC-"+[...a].map(x=>RAL[x%32]).join("")};
const normRef=v=>{v=(v||"").toUpperCase().replace(/\s+/g,"").replace(/^FFC-?/,"");return v?"FFC-"+v:""};
// The server keeps requests for everyone. If it cannot be reached (page opened as a file or preview), they are kept in this browser instead.
let MEMQ={};const lsGet=()=>{try{const o=JSON.parse(localStorage.getItem("ffc-reqs")||"{}");MEMQ=o;return o}catch(e){return MEMQ}},lsPut=o=>{MEMQ=o;try{localStorage.setItem("ffc-reqs",JSON.stringify(o))}catch(e){}};
// The last request this visitor sent or opened is remembered on this device so the contact page can offer to modify it. Only the reference ID, expiry and route are kept: no name, email or phone.
const LASTK="ffc-last";
function lastForget(){window.__last=null;try{localStorage.removeItem(LASTK)}catch(e){}}
function lastGet(){let o=window.__last||null;   // in-memory copy only exists when the browser refused to store it
 if(!o){try{o=JSON.parse(localStorage.getItem(LASTK)||"null")}catch(e){o=null}}
 if(o&&REFRE.test(o.ref)&&o.exp>Date.now())return o;
 if(o)lastForget();return null}
function lastSet(r){if(!r||!REFRE.test(r.ref||""))return;const t=r.trip||{},o={ref:r.ref,exp:r.exp||Date.now()+183*864e5,from:String(t.from||"").slice(0,80),to:String(t.to||"").slice(0,80)};try{localStorage.setItem(LASTK,JSON.stringify(o));window.__last=null}catch(e){window.__last=o}}
const lsFind=ref=>{const o=lsGet(),r=o[ref];if(r&&r.exp>Date.now())return r;if(r){delete o[ref];lsPut(o)}return null};
async function srv(m,u,b){try{const r=await gf(u,{method:m,headers:b?{"Content-Type":"application/json"}:undefined,body:b?JSON.stringify(b):undefined},1);if(!(r.headers.get("content-type")||"").includes("json"))return null;return{s:r.status,d:await r.json()}}catch(e){return null}}
const RQ={
 async create(x){const r=await srv("POST","/api/requests",x);if(r&&r.s==200&&r.d.ref)return r.d;
  const n=Date.now(),ref=x.ref&&REFRE.test(x.ref)&&!lsFind(x.ref)?x.ref:mkRef(),rec={ref,created:n,updated:n,exp:n+183*864e5,trip:x.trip||{},contact:x.contact||{},message:x.message||"",local:true},o=lsGet();o[ref]=rec;lsPut(o);return rec},
 async get(ref){const r=await srv("GET","/api/requests/"+ref);if(r&&r.s==200)return r.d;if(r&&(r.s==429||(r.s==403&&r.d&&r.d.bot)))return{limit:true,error:r.d.error};return lsFind(ref)},
 async put(ref,p){const r=await srv("POST","/api/requests/"+ref,p);if(r&&r.s==200)return r.d;if(r&&(r.s==429||(r.s==403&&r.d&&r.d.bot)))return{limit:true,error:r.d.error};const l=lsFind(ref);if(!l)return null;const o=lsGet(),n=Date.now();Object.assign(l,{trip:p.trip||l.trip,contact:p.contact||l.contact,updated:n,exp:n+183*864e5});o[ref]=l;lsPut(o);return l}};
const tripOf=b=>({from:b.from,to:b.to,via:b.via||[],cabin:b.cabin,type:b.trip,adults:b.a,children:b.k,dep:b.dep,dep2:b.dep2,ret:b.ret,ret2:b.ret2,flex:!!b.flex,...(b.stops?{stops:b.stops}:{})});
const bkOf=r=>{const t=r.trip||{},a=Math.max(1,t.adults||1),k=t.children||0;return{from:t.from,to:t.to,via:t.via||[],cabin:t.cabin||"First class",trip:t.type||"One way",pax:paxText(a,k),a,k,dep:t.dep||"",dep2:t.dep2||"",ret:t.ret||"",ret2:t.ret2||"",flex:!!t.flex,...(t.stops?{stops:t.stops}:{}),ref:r.ref,at:new Date(r.created).toLocaleString("en-GB",{day:"numeric",month:"short",year:"numeric",hour:"numeric",minute:"2-digit"})}};
const whoName=c=>[c.first,c.middle,c.last].filter(Boolean).join(" "),dlong=t=>new Date(t).toLocaleDateString("en-GB",{day:"numeric",month:"short",year:"numeric"});
const phShow=p=>{if(!p)return"";try{if(LP){const n=LP.parsePhoneNumberFromString(p);if(n)return n.formatInternational()}}catch(e){}return p};
// The request is shown on the Manage Booking page (mgRender, further down). Finding one from the booking box takes the visitor there.
function renderAll(note,mail){mgRender(note,mail)}
async function lookup(k){const inp=$("lk"+k),E=$("lke"+k),ref=normRef(inp.value),bt=inp.closest("form").querySelector("button");E.hidden=true;
 if(!REFRE.test(ref)){E.textContent="Enter your reference ID, for example FFC-AB12CD34.";E.hidden=false;REQ=null;renderAll();return"none"}
 bt.disabled=true;const r=await RQ.get(ref);bt.disabled=false;
 if(!r||r.limit){E.textContent=r&&r.limit?r.error:"We couldn't find that reference ID. Check it and try again. IDs are kept for 6 months from the last change.";E.hidden=false;REQ=null;renderAll();return r&&r.limit?"limit":"none"}
 REQ=r;lastSet(r);MGTAB="trip";renderAll();if(curRoute()!="manage")goTo("manage");return"ok"}
function fillContact(c){c=c||{};$("fn").value=c.first||"";$("mn").value=c.middle||"";$("ln").value=c.last||"";$("e").value=c.email||"";$("pe").hidden=true;
 if(c.phone){$("p").value=c.phone;pd="";$("p").dispatchEvent(new Event("input"))}else $("p").value=""}
// Buttons that ask the advisor something about the open request (Upgrade, Check In on the Manage Booking page) fill in the contact form and open it.
document.addEventListener("click",e=>{const a=e.target.closest("[data-act]");if(a){const k=a.dataset.act,msg=a.dataset.msg||"";
  if(!REQ){ACTREF=null;ACTKIND="";$("m").value=msg;return}
  ACTREF=REQ.ref;ACTKIND=k;setBK(bkOf(REQ));fillContact(REQ.contact);$("m").value=(msg?msg+" ":"")+"Reference: "+REQ.ref;return}
 const g=e.target.closest("[data-mg]");
 if(g){const m=g.dataset.mg;if(m=="edit"){e.preventDefault();openEd()}else if(m=="editc"){e.preventDefault();openEd("contact")}else if(m=="close"){mgClose()}else if(m=="hs"){HS.open=true;MGH=true}return}   // "hs" is the link in the booking box: the page link handler does the going, mgShow opens the history
 const tb=e.target.closest("#mg-tabs button");if(tb){mgTab(tb.dataset.tab);return}
 const hb=e.target.closest("[data-hs]");if(hb){hsClick(hb);return}
 if(e.target.closest("#eds"))saveEd(e,true);else if(e.target.closest("#edc"))closeEd();
 else if(e.target.closest("#cpm"))cprModify();else if(e.target.closest("#cpn"))cprNo();else if(e.target.closest("#cpf"))cprForget()});
document.addEventListener("submit",e=>{const f=e.target;if(f.classList.contains("lk")){e.preventDefault();lookup(+f.dataset.k)}else if(f.id=="edf")saveEd(e);else if(f.dataset&&f.dataset.hs){e.preventDefault();hsSubmit(f)}});
// ---- No text cursor, selection, copy or paste outside form fields ----
const inF=t=>{t=t&&(t.nodeType==1?t:t.parentElement);return !!(t&&t.closest("input,textarea"))};
["copy","cut","paste","selectstart","dragstart"].forEach(v=>document.addEventListener(v,e=>{if(!inF(e.target))e.preventDefault()}));
document.addEventListener("keydown",e=>{if((e.ctrlKey||e.metaKey)&&"cxav".includes(e.key.toLowerCase())&&!inF(e.target))e.preventDefault()});
// ---- Accepted cards (logos shown greyed out; the name shows if a logo cannot load) ----
const PAY=[["Visa","visa"],["Mastercard","mastercard"],["American Express","amex"],["Discover","discover"],["JCB","jcb"]];
function payE(i){i.replaceWith(Object.assign(document.createElement("span"),{textContent:i.alt}))}
{const h=PAY.map(([n,f])=>`<img src="https://cdn.jsdelivr.net/gh/aaronfagan/svg-credit-card-payment-icons@main/flat/${f}.svg" alt="${n}" title="${n}" loading="lazy" onerror="payE(this)">`).join("");["pay1","pay3","pay4","pay5"].forEach(i=>{const e=document.getElementById(i);if(e)e.innerHTML=h})}
// ---- Partner airline row ----
const AIRC={"Singapore Airlines":"SQ","Emirates":"EK","Etihad":"EY","Qatar Airways":"QR","Cathay Pacific Airways":"CX","British Airways":"BA","Lufthansa Airlines":"LH","Air France":"AF","Swiss":"LX","KLM":"KL","Virgin Atlantic Airways":"VS","South African Airways":"SA","Qantas Airways":"QF","Air New Zealand":"NZ","Iberia Airlines":"IB","Japan Airlines":"JL","All Nippon Airways":"NH","Thai Airways":"TG"};
// Logos load from a public airline-logo service; if one fails the airline name shows instead. Replace with official brand-kit files when you have them.
const alogo=n=>AIRC[n]?`<img class="alg" src="https://pics.avs.io/200/60/${AIRC[n]}.png" alt="${esc(n)}" title="${esc(n)}" data-c="${AIRC[n]}" loading="lazy" onerror="lgE(this)">`:`<span class="alt">${esc(n)}</span>`;
function lgE(i){if(!i.dataset.k){i.dataset.k=1;i.classList.add("raw");i.src="https://images.kiwi.com/airlines/128x128/"+i.dataset.c+".png"}else i.replaceWith(Object.assign(document.createElement("span"),{className:"alt",textContent:i.alt}))}
// A "go" button close to the edge of its box or the screen: the hover arrow overlaps the label (fading it) instead of poking out.
const edge=b=>{if(b.classList.contains("fare")||matchMedia("(hover:none)").matches)return;const r=b.getBoundingClientRect();let sp=document.documentElement.clientWidth-r.right;
 for(let a=b.parentElement;a&&a!==document.body;a=a.parentElement){const c=getComputedStyle(a);if(parseFloat(c.borderRightWidth)>0||c.overflowX!=="visible")sp=Math.min(sp,a.getBoundingClientRect().right-parseFloat(c.borderRightWidth)-r.right)}
 b.classList.toggle("ov",sp<40)};
["pointerover","focusin"].forEach(t=>document.addEventListener(t,e=>{const b=e.target.closest&&e.target.closest(".btn.go");if(b)edge(b)}));
// Long airline lists show the first few logos and a "+N more" button for the rest.
const LMAX=5;
const lgx=a=>a.length<=LMAX?a.map(alogo).join(""):a.slice(0,LMAX).map(alogo).join("")+`<span class="lx" hidden>${a.slice(LMAX).map(alogo).join("")}</span><button type="button" class="mo" aria-expanded="false" data-n="${a.length-LMAX}">+${a.length-LMAX} More</button>`;
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".mo:not(.stb)");if(!b)return;const x=b.parentNode.querySelector(".lx"),o=x.hidden;x.hidden=!o;b.setAttribute("aria-expanded",String(o));b.textContent=o?"Show Fewer":"+"+b.dataset.n+" More"});
const AIRL=["Singapore Airlines","Emirates","Etihad","Qatar Airways","Cathay Pacific Airways","British Airways","Lufthansa Airlines","Air France","Swiss","KLM","Virgin Atlantic Airways","South African Airways","Qantas Airways","Air New Zealand","Iberia Airlines","Japan Airlines","All Nippon Airways","Thai Airways"];
{const q=document.getElementById("mq");if(q){const li=AIRL.map(x=>`<li>${alogo(x)}</li>`).join("");q.innerHTML=`<ul aria-label="Partner airlines">${li}</ul><ul aria-hidden="true">${li}</ul>`}}
// ---- Listings menu (full-width panel under the header) ----
(()=>{const mn=$("mn"),link=mn.querySelector("a[data-n]");let t=null,mute=0;
 const wide=()=>matchMedia("(min-width:901px)").matches,hov=()=>matchMedia("(hover:hover)").matches&&wide();
 const set=o=>{clearTimeout(t);mn.classList.toggle("open",o);link.setAttribute("aria-expanded",String(o))};
 link.setAttribute("aria-haspopup","true");link.setAttribute("aria-expanded","false");link.setAttribute("aria-controls","mp");
 window.mnShut=()=>set(false);
 // mouse on a wide screen: hover opens it and the link still goes to Listings. Touch or a narrow screen: tapping Listings opens and closes the list (its first link is "Listings overview")
 link.addEventListener("click",e=>{if(!hov()){e.preventDefault();set(!mn.classList.contains("open"))}});
 mn.addEventListener("mouseenter",()=>{if(hov())set(true)});
 mn.addEventListener("mouseleave",()=>{if(hov()){clearTimeout(t);t=setTimeout(()=>set(false),180)}});
 mn.addEventListener("focusin",()=>{if(hov()&&Date.now()>mute)set(true)});
 mn.addEventListener("focusout",e=>{if(hov()&&!mn.contains(e.relatedTarget))set(false)});
 document.addEventListener("keydown",e=>{if(e.key=="Escape"&&mn.classList.contains("open")){const inside=mn.contains(document.activeElement);set(false);mute=Date.now()+400;if(inside)link.focus({preventScroll:true})}});
 document.addEventListener("click",e=>{if(!mn.contains(e.target))set(false)});
 mn.querySelector(".mp").addEventListener("click",e=>{if(e.target.closest("a"))set(false)});
 addEventListener("resize",()=>set(false));
})();
window.__rd=1;go();
