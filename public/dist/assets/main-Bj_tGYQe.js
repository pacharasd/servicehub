const ke=[{id:"cleaning",label:"งานบริการรักษาความสะอาด",short:"รักษาความสะอาด",icon:"sparkles",tone:"mint"},{id:"waste",label:"งานบริการมูลฝอย",short:"บริการมูลฝอย",icon:"recycle",tone:"sky"},{id:"sanitation",label:"งานบริหารจัดการสิ่งปฏิกูล",short:"จัดการสิ่งปฏิกูล",icon:"droplet",tone:"amber"},{id:"projects",label:"งานพัฒนาระบบจัดการมูลฝอย",short:"พัฒนาระบบ",icon:"chart",tone:"violet"}],ue={name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},te=[{id:"road-washings",group:"cleaning",label:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",short:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",icon:"road",titleField:"location",fields:[ue,{name:"cleaning_zone_id",label:"เขตรักษาความสะอาด",type:"reference",reference:"cleaning-zones",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"waterway-cleanings",group:"cleaning",label:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",short:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",icon:"waves",titleField:"waterway_name",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"waterway_name",label:"ชื่อแหล่งน้ำ",type:"text",required:!0},{name:"distance_km",label:"ระยะทางปฏิบัติงาน",type:"number",unit:"เมตร",required:!0},{name:"quantity",label:"ปริมาณที่กำจัดได้",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"road-sweepings",group:"cleaning",label:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",short:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",icon:"sparkles",titleField:"road",fields:[ue,{name:"road",label:"ถนน",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"outsourced-cleanings",group:"cleaning",label:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",short:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",icon:"users",titleField:"location",fields:[ue,{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0},{name:"community",label:"ชุมชน",type:"text",required:!0}]},{id:"waste-collections",group:"waste",label:"งานบริหารจัดการมูลฝอย",short:"งานบริหารจัดการมูลฝอย",icon:"recycle",titleField:"source",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"source",label:"แหล่งที่เก็บ",type:"text",required:!0},{name:"waste_type_id",label:"ประเภทขยะมูลฝอย",type:"reference",reference:"waste-types",required:!0},{name:"weight",label:"น้ำหนัก",type:"number",unit:"กิโลกรัม",required:!0},{name:"hazardous_waste_name",label:"ชื่อขยะอันตราย",type:"text",required:!1,wasteTypeCode:"WASTE-004"}]},{id:"drain-cleanings",group:"sanitation",label:"งานลอกท่อระบายน้ำ",short:"ลอกท่อระบายน้ำ",icon:"droplet",titleField:"location",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"drain_work_type_id",label:"ประเภทงาน",type:"reference",reference:"drain-work-types",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"เมตร",required:!0},{name:"sediment_quantity",label:"ปริมาณตะกอน",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"septic-pumpings",group:"sanitation",label:"งานสูบสิ่งปฏิกูล",short:"สูบสิ่งปฏิกูล",icon:"truck",titleField:"service_date",fields:[{...ue,label:"วันที่"},{name:"service_users_count",label:"จำนวนผู้ใช้บริการ",type:"integer",unit:"คน",min:1,required:!0},{name:"volume",label:"ปริมาณสิ่งปฏิกูล (ลบ.ม.)",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"fee_amount",label:"จำนวนเงิน (บาท)",type:"number",unit:"บาท",required:!0},{name:"pond_id",label:"บ่อหมักที่ใส่",type:"reference",reference:"fermentation-ponds",required:!1},{name:"remark",label:"หมายเหตุ",type:"text",required:!1}]},{id:"septic-treatments",group:"sanitation",label:"การบำบัดสิ่งปฏิกูล",short:"บำบัดสิ่งปฏิกูล",icon:"flask",titleField:"service_date",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"treated_volume",label:"บำบัดสิ่งปฏิกูลรวม",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"sludge_quantity",label:"ปริมาณตะกอนสำหรับทำปุ๋ย",type:"number",unit:"กิโลกรัม",required:!0},{name:"fertilizer_remaining",label:"ปุ๋ยอินทรีย์สูตร 2 คงเหลือ",type:"number",unit:"กิโลกรัม",required:!0},{name:"microbial_note",label:"ข้อมูลการใส่น้ำจุลินทรีย์ชีวภาพ",type:"textarea",required:!0}]},{id:"waste-management-projects",group:"projects",label:"โครงการพัฒนาระบบจัดการมูลฝอย",short:"โครงการพัฒนา",icon:"chart",titleField:"project_name",fields:[ue,{name:"project_name",label:"ชื่อโครงการ",type:"text",required:!0},{name:"communities_count",label:"จำนวนชุมชนที่เข้าร่วม",type:"integer",unit:"ชุมชน",required:!0},{name:"participants_count",label:"ผู้เข้าร่วมโครงการ",type:"integer",unit:"คน",required:!0}]}];function _e(e){const t=te.find(s=>s.id===e);if(!t)return"";const a=ke.findIndex(s=>s.id===t.group)+1,r=te.filter(s=>s.group===t.group).findIndex(s=>s.id===e)+1;return a&&r?`${a}.${r}`:""}function pt(e){const t=ke.findIndex(a=>a.id===e);return t<0?"":String(t+1)}class Je extends Error{constructor(t,a=0,r=null){super(t),this.name="ApiError",this.status=a,this.data=r,this.errors=r&&typeof r=="object"&&r.errors?r.errors:{}}get fieldErrors(){const t={};if(!this.errors||typeof this.errors!="object")return t;for(const[a,r]of Object.entries(this.errors))t[a]=Array.isArray(r)?r[0]||"":String(r||"");return t}get isValidationError(){return this.status===422}get isRateLimited(){return this.status===429}get isUnauthorized(){return this.status===401||this.status===419}get isForbidden(){return this.status===403}}function Ja(){return document.querySelector('meta[name="csrf-token"]')?.content||""}function Qa(){return window.serviceHubUrls?.login||"/login"}function y(e){const t=window.serviceHubUser;return t?(Array.isArray(t.roles)?t.roles:[]).includes("super-admin")?!0:(Array.isArray(t.permissions)?t.permissions:[]).includes(e):!1}const er=["super-admin","admin"];function Ze(){const e=window.serviceHubUser?.roles??[];return Array.isArray(e)&&e.some(t=>er.includes(t))}function ot(e){if(!Ze())return!1;if((window.serviceHubUser?.roles??[]).includes("super-admin"))return!0;const a=window.serviceHubUser?.permissions??[];return Array.isArray(a)&&a.includes(e)}function He(e){return(window.serviceHubUrls?.apiActivities||"/api/activities/__MODULE__").replace("__MODULE__",encodeURIComponent(e))}function We(e){return(window.serviceHubUrls?.apiReferences||"/api/references/__TYPE__").replace("__TYPE__",encodeURIComponent(e))}async function D(e,t={}){const a=Ja(),r={Accept:"application/json","X-Requested-With":"XMLHttpRequest",...a?{"X-CSRF-TOKEN":a}:{},...t.headers||{}};let s=t.body;const n=typeof FormData<"u"&&s instanceof FormData,i=typeof Blob<"u"&&s instanceof Blob,o=typeof URLSearchParams<"u"&&s instanceof URLSearchParams;s&&typeof s=="object"&&!n&&!i&&!o&&(s=JSON.stringify(s),r["Content-Type"]||(r["Content-Type"]="application/json"));let l;try{l=await fetch(e,{credentials:"same-origin",...t,headers:r,body:s})}catch(u){throw u instanceof Je?u:new Je(u.message||"ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง",0)}if(l.status===401||l.status===419){const u=Qa();throw window.location.assign(u),new Je("เซสชันของคุณหมดอายุ กรุณาเข้าสู่ระบบใหม่",l.status)}const d=await l.json().catch(()=>({}));if(!l.ok){let u=d.message,m=0;if(l.status===429){const f=l.headers?.get?.("Retry-After"),x=Number(f);m=Number.isFinite(x)&&x>0?Math.ceil(x):Math.max(0,Math.ceil((Date.parse(f||"")-Date.now())/1e3)||0),u=m?`คำขอส่งมาถี่เกินไป กรุณารอ ${m} วินาทีแล้วลองใหม่อีกครั้ง`:"คำขอส่งมาถี่เกินไป กรุณารอสักครู่แล้วลองใหม่อีกครั้ง (Too Many Attempts)"}else l.status===403?u=u||"คุณไม่มีสิทธิ์ดำเนินการในส่วนนี้":l.status===422?u=u||"ข้อมูลที่ส่งไม่ถูกต้อง กรุณาตรวจสอบข้อมูลอีกครั้ง":u=u||`เกิดข้อผิดพลาด (${l.status})`;const p=new Je(u,l.status,d);throw p.fields=d.errors||{},p.retryAfterSeconds=m,p}return d}async function Sa(e,t={}){let a=1;const r=[];for(;;){const s=e.includes("?")?"&":"?",n=`${e}${s}per_page=100&page=${a}`,i=await D(n,t);Array.isArray(i.data)&&r.push(...i.data);const o=i.meta?.last_page||1;if(a>=o)break;a++}return r}function Ie(){return window.serviceHubUrls?.apiPonds||"/api/ponds"}const Ea=" — เทศบาลนครนนทบุรี",Ct="/dashboard";function lt(e=window.location.hash){let t=e||"";if(t.startsWith("#")&&(t=t.slice(1)),t.startsWith("figmacapture="))return{hash:"#/dashboard",path:"/dashboard",parts:["dashboard"],params:new URLSearchParams,query:{}};const[a,r=""]=(t||Ct).split("?"),s=a.startsWith("/")?a:`/${a}`,n=s.split("/").filter(Boolean),i=new URLSearchParams(r),o=Object.fromEntries(i.entries());return{hash:`#${s}${r?`?${r}`:""}`,path:s,parts:n.length?n:["dashboard"],params:i,query:o}}function se(){return lt()}function sa(e,t=Ea){const a=(e||"แดชบอร์ดฝ่ายบริการ").trim();a.endsWith(t.trim())?document.title=a:document.title=`${a}${t}`}function tr(e){const[t,a]=e.parts;return t==="dashboard"||!e.parts.length?"แดชบอร์ดฝ่ายบริการ":t==="login"?"เข้าสู่ระบบ":t==="users"?"จัดการผู้ใช้งาน":t==="profile"?"โปรไฟล์ส่วนบุคคล":t==="audit-logs"?"ประวัติการแก้ไข":t==="cleaning-zones"?"เขตรักษาความสะอาด":t==="drain-work-types"?"ประเภทงานลอกท่อ":t==="waste-types"?"ประเภทขยะมูลฝอย":t==="ponds"?"แผนผังบ่อหมักสิ่งปฏิกูล":t==="reports"?te.find(s=>s.id===a)?.short||"รายงาน":t==="module"?te.find(s=>s.id===a)?.short||"งานบริการ":"แดชบอร์ดฝ่ายบริการ"}class ar{constructor(t={},a={}){let r={};t&&typeof t=="object"&&!t.defaultRoute&&!t.routes?r={routes:t,...a}:r=t||{},this.routes={},this.options={defaultRoute:Ct,titleSuffix:Ea,...r},this.current=lt(),this.beforeHooks=[],this.afterHooks=[],this.notFoundHandler=null,this.navigationSequence=0,this.options.routes&&this.registerRoutes(this.options.routes)}registerRoutes(t){for(const[a,r]of Object.entries(t))typeof r=="function"?this.routes[a]={handler:r}:this.routes[a]=r}setNotFound(t){this.notFoundHandler=t}beforeEach(t){this.beforeHooks.push(t)}afterEach(t){this.afterHooks.push(t)}navigate(t,a={}){let r=t||Ct;r.startsWith("#")&&(r=r.slice(1)),r.startsWith("/")||(r=`/${r}`);const s=`#${r}`;window.location.hash===s?this.resolve():a.replace?window.location.replace(s):window.location.hash=s,a.noScroll||window.scrollTo({top:0,behavior:"smooth"})}async checkGuards(t,a){if(t.parts[0]==="login"){const s=window.serviceHubUrls?.login||"/login";return window.location.replace(s),!1}for(const s of this.beforeHooks){const n=await s(t);if(n===!1)return!1;if(typeof n=="string")return n}if(a?.guard){const s=await a.guard(t);if(s===!1)return!1;if(typeof s=="string")return s}const r=t.parts[0];if(r==="users"&&!Ze()||r==="audit-logs"&&!y("audit-logs.view")||r==="cleaning-zones"&&!y("cleaning-zones.view")||r==="drain-work-types"&&!y("drain-work-types.view")||r==="waste-types"&&!y("waste-types.view"))return!1;if(r==="module"&&t.parts[1]){const s=t.parts[1];if(!y(`${s}.view`))return!1}return!0}async resolve(){const t=++this.navigationSequence,a=lt();a.isCurrent=()=>t===this.navigationSequence&&lt().hash===a.hash,this.current=a;const r=a.parts[0]||"dashboard",s=this.routes[r]||this.routes["*"],n=await this.checkGuards(a,s);if(!a.isCurrent())return;if(n===!1){typeof this.options.onDenied=="function"?await this.options.onDenied(a):this.notFoundHandler&&await this.notFoundHandler(a),sa("ไม่พบหน้าหรือไม่มีสิทธิ์เข้าถึง",this.options.titleSuffix);return}if(typeof n=="string"){this.navigate(n);return}let i="";s?.title?i=typeof s.title=="function"?s.title(a):s.title:i=tr(a),sa(i,this.options.titleSuffix);try{s?.handler?await s.handler(a):this.notFoundHandler&&await this.notFoundHandler(a)}catch(o){if(!a.isCurrent())return;if(typeof this.options.onError=="function")await this.options.onError(o,a);else throw o;return}if(a.isCurrent()){for(const o of this.afterHooks)o(a);typeof this.options.afterRender=="function"&&this.options.afterRender(a)}}init(){window.addEventListener("hashchange",()=>this.resolve()),this.resolve()}}let Re=null;function rr(e={},t={}){return Re=new ar(e,t),Re.init(),Re}function A(e,t={}){Re?Re.navigate(e,t):(window.location.hash=e.startsWith("#")?e:`#${e}`,window.scrollTo({top:0,behavior:"smooth"}))}const c=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),h=(e,t={})=>new Intl.NumberFormat("th-TH",{maximumFractionDigits:2,...t}).format(Number(e)||0);function P(e){if(!e)return"—";const t=String(e).slice(0,10);return new Intl.DateTimeFormat("th-TH",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Bangkok"}).format(new Date(`${t}T12:00:00+07:00`))}const sr={"super-admin":"ผู้แก้ไขข้อมูล",viewer:"ผู้ดูข้อมูล"},nr={"super-admin":"border-red-200 bg-red-50 text-red-700",viewer:"border-gray-200 bg-gray-50 text-gray-700"};function qa(e){const t=String(e||"").trim().split(/\s+/);return t.length>=2?(t[0][0]+t[1][0]).toUpperCase():String(e||"?")[0].toUpperCase()}const me=e=>`#/module/${e}`,na={grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',sparkles:'<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 17 .7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7L19 17ZM4 17l.5 1L6 18.5 4.5 19 4 20l-.5-1L2 18.5l1.5-.5L4 17Z"/>',recycle:'<path d="m7 19-2-3.4a2 2 0 0 1 0-2l1-1.7M9 5h5.2a2 2 0 0 1 1.7 1l1.4 2.4M19 11l2 3.5a2 2 0 0 1 0 2l-1.4 2.4a2 2 0 0 1-1.7 1H13"/><path d="m4 12 2.8-.8L7.5 14M17 7.5l.5 3 2.8-.9M11 21l2-2-2-2"/>',droplet:'<path d="M12 22a8 8 0 0 0 8-8c0-4.4-8-12-8-12S4 9.6 4 14a8 8 0 0 0 8 8Z"/>',chart:'<path d="M3 3v18h18"/><path d="m7 16 4-5 3 2 5-7"/>',road:'<path d="M7 3 4 21M17 3l3 18M12 3v3m0 4v4m0 4v3"/>',waves:'<path d="M2 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 14c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',truck:'<path d="M2 5h12v12H2zM14 9h4l4 4v4h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',flask:'<path d="M9 3h6M10 3v7l-5.5 9a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 10V3M8 16h8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',plus:'<path d="M12 5v14M5 12h14"/>',arrow:'<path d="m5 12 14 0m-6-6 6 6-6 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',ellipsis:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L10 16l-4 1 1-4 9.5-9.5Z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',empty:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 10h8M8 14h5"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',login:'<path d="M10 17l5-5-5-5M15 12H3M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',layers:'<path d="m12 2 10 6.5-10 6.5L2 8.5 12 2Z"/><path d="m2 15.5 10 6.5 10-6.5"/><path d="m2 12 10 6.5 10-6.5"/>',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',bars:'<path d="M18 20V10M12 20V4M6 20v-6"/>'};function b(e,t=20,a="",r={}){const s=na[e];s||typeof process>"u"&&console.warn(`[icons] ไม่พบ icon ชื่อ "${e}" — ใช้ "grid" แทน`);const n=s||na.grid,o=!!(r["aria-label"]||r.title||r.role==="img")?'role="img"':'aria-hidden="true"',l=Object.entries(r).filter(([d])=>d!=="aria-hidden"&&d!=="role").map(([d,u])=>`${d}="${c(u)}"`).join(" ");return`<svg class="${a}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${o} ${l}>${n}</svg>`}function V(e,t,a,r="",s="",n=""){return`<div class="mb-5 flex min-w-0 max-w-full flex-col justify-between gap-3 border-b border-line pb-4 sm:mb-6 sm:flex-row sm:items-end">
    <div class="flex min-w-0 max-w-full flex-1 items-start gap-3.5">
      ${s?`<span class="stop-tag stop-tag-lg" aria-label="หมวดงาน ${c(s)}">${c(s)}</span>`:""}
      <div class="min-w-0 flex-1">
        <h1 class="type-page-title break-words text-ink">${c(t)}</h1>
        ${n?`<p class="mt-1 text-sm text-ink">${c(n)}</p>`:""}
        <p class="mt-1 break-words text-xs leading-relaxed text-muted sm:text-sm">${c(a)}</p>
      </div>
    </div>
    ${r?`<div class="w-full shrink-0 sm:w-auto">${r}</div>`:""}
  </div>`}const Se=(e,t,a="plus")=>`<a href="${t}" class="inline-flex min-h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm type-primary-action text-white transition hover:bg-primary-dark">${b(a,18)}${c(e)}</a>`,ee=(e,t,a="arrow")=>`<a href="${t}" class="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-sm type-body text-ink transition hover:border-[#9eb3ab] hover:bg-[#f2f4f0]">${c(e)}${b(a,17)}</a>`;let ia=null,oe=null;function La(){return oe&&document.body.contains(oe)||(oe=document.getElementById("toast-container"),oe||(oe=document.createElement("div"),oe.id="toast-container",oe.className="fixed inset-x-4 bottom-4 z-[70] flex flex-col gap-2 sm:inset-x-auto sm:bottom-5 sm:right-5 pointer-events-none",document.body.appendChild(oe))),oe}function M(e,t="success"){const a=La();a.innerHTML="",clearTimeout(ia);const r=t==="error",s=r?"border-red-200 bg-white text-red-700":"border-[#c6e9d8] bg-white text-primary-dark",n=r?"info":"check",i=document.createElement("div");i.role="status",i.setAttribute("aria-live","polite"),i.className=`app-toast pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm font-semibold shadow-xl transition-all duration-200 ${s}`,i.innerHTML=`
    ${b(n,19,"shrink-0")}
    <span class="flex-1">${c(e)}</span>
    <button type="button" class="ml-2 rounded-lg p-1 text-muted hover:bg-canvas transition" aria-label="ปิดข้อความ">
      ${b("close",17)}
    </button>
  `,i.querySelector("button")?.addEventListener("click",()=>{i.remove()}),a.appendChild(i),ia=setTimeout(()=>{i.remove()},4200)}function we(){document.querySelectorAll("select.field:not(.custom-select-applied):not(.master-native-select)").forEach(e=>{e.classList.add("custom-select-applied"),e.style.display="none";const t=document.createElement("div");t.className="relative w-full";const a=document.createElement("button");a.type="button",a.className=e.className.replace("custom-select-applied","").replace("hidden","")+" flex items-center justify-between text-left";const r=()=>'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-muted" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';a.innerHTML=`<span class="truncate">${e.options[e.selectedIndex]?.text||""}</span>${r()}`,e.getAttribute("aria-invalid")==="true"&&a.setAttribute("aria-invalid","true");const s=document.createElement("div");s.className="absolute left-0 top-[calc(100%+6px)] z-20 hidden w-full overflow-y-auto max-h-60 rounded-xl border border-line bg-white shadow-xl custom-select-menu py-1";const n=()=>{a.innerHTML=`<span class="truncate">${e.options[e.selectedIndex]?.text||""}</span>${r()}`},i=Array.from(e.options).filter(o=>!o.disabled);i.forEach(o=>{const l=document.createElement("div");l.className=`cursor-pointer px-4 py-2.5 text-sm transition hover:bg-[#e9f5ee] ${o.selected?"bg-[#EEF2EF] font-bold text-primary":""}`,l.textContent=o.text,l.onclick=()=>{e.value=o.value,e.dispatchEvent(new Event("change",{bubbles:!0})),e.dispatchEvent(new Event("input",{bubbles:!0})),s.classList.add("hidden"),n(),Array.from(s.children).forEach((d,u)=>{d.className=`cursor-pointer px-4 py-2.5 text-sm transition hover:bg-[#e9f5ee] ${i[u].selected?"bg-[#EEF2EF] font-bold text-primary":""}`})},s.appendChild(l)}),a.onclick=o=>{o.preventDefault();const l=!s.classList.contains("hidden");document.querySelectorAll(".custom-select-menu").forEach(d=>d.classList.add("hidden")),l||s.classList.remove("hidden")},e.parentNode.insertBefore(t,e),t.appendChild(a),t.appendChild(s),t.appendChild(e)})}const Qe=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"],ir=["อา.","จ.","อ.","พ.","พฤ.","ศ.","ส."],Q=e=>String(e).padStart(2,"0"),Aa=e=>`${String(e.getUTCFullYear()).padStart(4,"0")}-${Q(e.getUTCMonth()+1)}-${Q(e.getUTCDate())}`,$e=(e,t,a)=>{const r=new Date(0);return r.setUTCFullYear(e,t-1,a),r.setUTCHours(0,0,0,0),r};function Wt(e,t="date"){const a=String(e).match(t==="month"?/^(\d{4})-(\d{2})$/:/^(\d{4})-(\d{2})-(\d{2})$/);if(!a)return!1;const[,r,s,n="1"]=a,i=$e(+r,+s,+n);return+r>=1&&+r<=9999&&i.getUTCFullYear()===+r&&i.getUTCMonth()+1===+s&&i.getUTCDate()===+n}function Ca(e,t="date"){if(!String(e).trim())return"";const a=String(e).trim().match(t==="month"?/^(\d{1,2})\/(\d{4,5})$/:/^(\d{1,2})\/(\d{1,2})\/(\d{4,5})$/);if(!a)return null;const r=a.slice(1).map(Number),s=r.at(-1)-543,n=t==="month"?r[0]:r[1],i=`${String(s).padStart(4,"0")}-${Q(n)}${t==="month"?"":`-${Q(r[0])}`}`;return Wt(i,t)?i:null}function or(e,t="date"){if(!Wt(e,t))return"";const[a,r,s]=e.split("-").map(Number);return`${t==="month"?"":`${Q(s)}/`}${Q(r)}/${a+543}`}function Fe(){const e=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date);return["year","month","day"].map(t=>e.find(a=>a.type===t).value).join("-")}function lr(e,t,a=!1){const[r,s,n]=e.split("-").map(Number),i=$e(r,s,n),o={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-i.getUTCDay(),End:6-i.getUTCDay()};if(t in o)i.setUTCDate(n+o[t]);else if(t==="PageUp"||t==="PageDown"){const l=(t==="PageUp"?-1:1)*(a?12:1);i.setUTCDate(1),i.setUTCMonth(i.getUTCMonth()+l);const d=$e(i.getUTCFullYear(),i.getUTCMonth()+2,0).getUTCDate();i.setUTCDate(Math.min(n,d))}return Aa(i)}const Pe=new WeakMap;let j=null,oa=!1,dr=0;function Kt(e){const{canonical:t,text:a,button:r}=e;a.value=or(t.value,e.mode),a.disabled=r.disabled=t.disabled,e.committed=t.value,a.setCustomValidity(!t.value&&a.required?"กรุณาระบุวันที่ พ.ศ.":""),a.removeAttribute("aria-invalid")}function Tt(e=document){e.querySelectorAll("[data-thai-canonical]").forEach(t=>Kt(Pe.get(t)))}function dt(e,t,a=!0){const r=e.committed!==t;e.canonical.value=t,Kt(e),r&&a&&e.canonical.dispatchEvent(new Event("change",{bubbles:!0}))}function Ta(e,t){const a=Ca(e.text.value,e.mode);let r=a===null?`กรุณากรอก${e.mode==="month"?"เดือน/ปี":"วัน/เดือน/ปี"} พ.ศ. ที่ถูกต้อง`:"";return a===""&&e.text.required&&(r="กรุณาระบุวันที่ พ.ศ."),a&&(e.min&&a<e.min||e.max&&a>e.max)&&(r="วันที่อยู่นอกช่วงที่กำหนด"),e.text.setCustomValidity(r),r?(e.canonical.value="",e.text.setAttribute("aria-invalid","true"),!1):(dt(e,a,t),!0)}function xe(e=!0){if(!j)return;const{dialog:t,binding:a}=j;j=null,t.remove(),a.button.setAttribute("aria-expanded","false"),e&&a.text.isConnected&&a.text.focus()}function et(e=null){const t=j,{binding:a,dialog:r,year:s,month:n}=t,i=a.canonical.value,o=Fe(),l=`พ.ศ. ${s+543}`,d=m=>a.min&&m<a.min||a.max&&m>a.max;let u;if(a.mode==="month")u=`<div class="grid grid-cols-3 gap-1">${Qe.map((m,p)=>{const f=`${String(s).padStart(4,"0")}-${Q(p+1)}`;return`<button type="button" data-value="${f}" class="rounded-lg border border-line px-1 py-3 text-xs ${i===f?"bg-primary text-white":""}" ${d(f)?"disabled":""} aria-label="${m} ${l}">${m}</button>`}).join("")}</div>`;else{const m=$e(s,n,1),p=$e(s,n+1,0).getUTCDate(),f=Array.from({length:p},(B,q)=>`${String(s).padStart(4,"0")}-${Q(n)}-${Q(q+1)}`).filter(B=>!d(B)),x=e||t.focusDate,w=f.includes(x)?x:f[0],E=Array.from({length:Math.ceil((m.getUTCDay()+p)/7)*7},(B,q)=>{const U=q-m.getUTCDay()+1;if(U<1||U>p)return"<td></td>";const T=`${String(s).padStart(4,"0")}-${Q(n)}-${Q(U)}`,Z=T===i,v=new Intl.DateTimeFormat("th-TH-u-ca-buddhist",{dateStyle:"full",timeZone:"UTC"}).format($e(s,n,U));return`<td role="gridcell" aria-selected="${Z}"><button type="button" data-value="${T}" tabindex="${T===w?0:-1}" aria-label="${c(v)}" ${T===o?'aria-current="date"':""} ${d(T)?"disabled":""} class="h-9 w-full rounded-lg text-sm ${Z?"bg-primary text-white":T===o?"border border-primary":"hover:bg-canvas"}">${U}</button></td>`}),_=Array.from({length:E.length/7},(B,q)=>`<tr>${E.slice(q*7,q*7+7).join("")}</tr>`).join("");u=`<table role="grid" aria-label="${Qe[n-1]} ${l}" class="w-full table-fixed"><thead><tr>${ir.map(B=>`<th scope="col" class="py-2 text-xs text-muted">${B}</th>`).join("")}</tr></thead><tbody>${_}</tbody></table>`}r.innerHTML=`<div class="flex items-center justify-between gap-2"><h2 id="thai-calendar-title" class="font-bold" aria-live="polite">${a.mode==="month"?"เลือกเดือน":Qe[n-1]} ${l}</h2><button type="button" data-calendar="close" class="min-h-11 px-2 text-sm text-primary">ปิด</button></div>
    <div class="my-2 flex items-center gap-2"><button type="button" data-calendar="previous" aria-label="${a.mode==="month"?"ปีก่อนหน้า":"เดือนก่อนหน้า"}" class="min-h-11 px-2">‹</button>${a.mode==="date"?`<label class="min-w-0 flex-1"><span class="sr-only">เดือน</span><select data-calendar="month" class="field text-sm">${Qe.map((m,p)=>`<option value="${p+1}" ${n===p+1?"selected":""}>${m}</option>`).join("")}</select></label>`:""}<label class="min-w-0 flex-1"><span class="sr-only">ปี พ.ศ.</span><input data-calendar="year" type="number" class="field text-sm" min="544" max="10542" value="${s+543}"></label><button type="button" data-calendar="next" aria-label="${a.mode==="month"?"ปีถัดไป":"เดือนถัดไป"}" class="min-h-11 px-2">›</button></div>${u}<p class="mt-2 text-xs text-muted">ใช้ลูกศรเลือกวัน Enter เพื่อยืนยัน และ Escape เพื่อปิด</p><div class="mt-3 flex justify-between gap-2"><button type="button" data-calendar="clear" class="min-h-11 px-3 text-primary">ล้างค่า</button><button type="button" data-calendar="today" class="min-h-11 px-3 text-primary">${a.mode==="month"?"เดือนนี้":"วันนี้"}</button></div>`,e&&r.querySelector(`[data-value="${e}"]`)?.focus()}function la(e){xe(!1);let t=e.canonical.value||(e.mode==="month"?Fe().slice(0,7):Fe());e.min&&t<e.min&&(t=e.min),e.max&&t>e.max&&(t=e.max);const[a,r,s=1]=t.split("-").map(Number),n=document.createElement("dialog");n.id="thai-calendar",n.className="thai-calendar rounded-2xl border border-line bg-white p-3 text-ink shadow-xl",n.setAttribute("aria-labelledby","thai-calendar-title"),document.body.append(n),j={binding:e,dialog:n,year:a,month:r,focusDate:`${String(a).padStart(4,"0")}-${Q(r)}-${Q(s)}`},e.button.setAttribute("aria-expanded","true"),et(),n.addEventListener("cancel",i=>{i.preventDefault(),xe()}),n.addEventListener("click",i=>{const o=i.target.closest("button");if(!o||!j)return;if(o.dataset.value){dt(e,o.dataset.value),xe();return}const l=o.dataset.calendar;if(l==="close")xe();else if(l==="clear")dt(e,""),xe();else if(l==="today"){const d=e.mode==="month"?Fe().slice(0,7):Fe();e.min&&d<e.min||e.max&&d>e.max||(dt(e,d),xe())}else if(l==="previous"||l==="next"){const d=$e(j.year,j.month,1);if(d.setUTCMonth(d.getUTCMonth()+(l==="previous"?-1:1)*(e.mode==="month"?12:1)),d.getUTCFullYear()<1||d.getUTCFullYear()>9999)return;j.year=d.getUTCFullYear(),j.month=d.getUTCMonth()+1,j.focusDate=Aa(d),et(),n.querySelector(`[data-calendar="${l}"]`)?.focus()}}),n.addEventListener("change",i=>{const o=i.target.dataset.calendar;if(o==="month")j.month=Number(i.target.value);else if(o==="year"){const l=Number(i.target.value)-543;if(!Number.isInteger(l)||l<1||l>9999){i.target.value=j.year+543;return}j.year=l}else return;j.focusDate=`${String(j.year).padStart(4,"0")}-${Q(j.month)}-01`,et(),n.querySelector(`[data-calendar="${o}"]`)?.focus()}),n.addEventListener("keydown",i=>{if(i.key==="Escape"){i.preventDefault(),xe();return}if(i.key==="Tab"){const u=[...n.querySelectorAll('button:not([disabled]):not([tabindex="-1"]), input, select')],m=u[0],p=u.at(-1);i.shiftKey&&document.activeElement===m?(i.preventDefault(),p.focus()):!i.shiftKey&&document.activeElement===p&&(i.preventDefault(),m.focus())}if(e.mode!=="date"||!i.target.dataset.value||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(i.key))return;i.preventDefault();const o=lr(i.target.dataset.value,i.key,i.shiftKey);if(!Wt(o)||e.min&&o<e.min||e.max&&o>e.max)return;const[l,d]=o.split("-").map(Number);j.year=l,j.month=d,j.focusDate=o,et(o)}),n.showModal(),(n.querySelector('[data-value][tabindex="0"]:not([disabled])')||n.querySelector('[data-calendar="close"]')).focus()}function da(e=document){e.querySelectorAll('input[type="date"], input[type="month"]').forEach(t=>{const a=t.type,r=document.createElement("input"),s=t.id,n=s===t.name&&s?`${s}-display`:s||`thai-date-${++dr}`;if(n!==s&&s)for(const u of t.labels||[])u.htmlFor===s&&(u.htmlFor=n);r.type="text",r.id=n,r.className=t.className,r.inputMode="numeric",r.autocomplete="off",r.required=t.required,r.placeholder=a==="month"?"เดือน/ปี พ.ศ.":"วัน/เดือน/ปี พ.ศ.",r.setAttribute("aria-describedby",`${t.getAttribute("aria-describedby")||""} ${n}-format`.trim()),t.hasAttribute("aria-invalid")&&r.setAttribute("aria-invalid",t.getAttribute("aria-invalid")),r.setAttribute("data-thai-display","");const i=document.createElement("span");i.className="thai-date-field";const o=document.createElement("button");o.type="button",o.className="thai-date-open",o.textContent="▦",o.setAttribute("aria-label",a==="month"?"เปิดตัวเลือกเดือนภาษาไทย":"เปิดปฏิทินภาษาไทย"),o.setAttribute("aria-haspopup","dialog"),o.setAttribute("aria-expanded","false"),o.setAttribute("aria-controls","thai-calendar");const l=document.createElement("span");l.id=`${n}-format`,l.className="sr-only",l.textContent=a==="month"?"กรอกเดือน/ปี พ.ศ. เช่น 10/2569":"กรอกวัน/เดือน/ปี พ.ศ. เช่น 09/10/2569",t.before(i),i.append(t,r,o,l),t.type="hidden",t.id=`${n}-iso`,t.required=!1,t.dataset.thaiCanonical=a;const d={canonical:t,text:r,button:o,mode:a,min:t.min,max:t.max,initialValue:t.value};Pe.set(t,d),Kt(d),t.getAttribute("aria-invalid")==="true"&&r.setAttribute("aria-invalid","true"),r.addEventListener("input",()=>{const u=Ca(r.value,a);r.setCustomValidity(u===null?"กรุณากรอกวันที่ พ.ศ. ให้ครบและถูกต้อง":u===""&&r.required?"กรุณาระบุวันที่ พ.ศ.":""),u===null&&(t.value="")}),r.addEventListener("change",()=>Ta(d,!0)),r.addEventListener("keydown",u=>{u.key==="ArrowDown"&&u.altKey&&(u.preventDefault(),la(d))}),o.addEventListener("click",()=>la(d))})}function cr(e){oa||(oa=!0,da(e),new MutationObserver(()=>{j&&!j.binding.text.isConnected&&xe(!1),da(e),e.querySelectorAll("[data-thai-canonical]").forEach(t=>{const a=Pe.get(t);a.text.disabled!==t.disabled&&(a.text.disabled=t.disabled),a.button.disabled!==t.disabled&&(a.button.disabled=t.disabled)})}).observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["disabled"]}),document.addEventListener("submit",t=>{const r=[...t.target.querySelectorAll("[data-thai-canonical]")].filter(s=>!s.disabled);for(const s of r){const n=Pe.get(s);if(!Ta(n,!1)||!n.text.checkValidity()){t.preventDefault(),t.stopImmediatePropagation(),n.text.reportValidity(),n.text.focus();return}}},!0),document.addEventListener("reset",t=>setTimeout(()=>{t.target.querySelectorAll("[data-thai-canonical]").forEach(a=>{a.value=Pe.get(a).initialValue}),Tt(t.target)},0)))}function tt(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${r}`}function ur(e){const t=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date),a=n=>Number(t.find(i=>i.type===n).value),r=new Date(a("year"),a("month")-1,a("day")),s=tt(r);switch(e){case"all":return{from:"",to:""};case"today":return{from:s,to:s};case"7d":{const n=new Date(r);return n.setDate(n.getDate()-6),{from:tt(n),to:s}}case"month":{const n=new Date(r.getFullYear(),r.getMonth(),1);return{from:tt(n),to:s}}case"30d":{const n=new Date(r);return n.setDate(n.getDate()-29),{from:tt(n),to:s}}default:return{from:s,to:s}}}const mr=[{id:"all",label:"ทั้งหมด"},{id:"today",label:"วันนี้"},{id:"7d",label:"7 วันล่าสุด"},{id:"month",label:"เดือนนี้"},{id:"30d",label:"30 วันล่าสุด"}];function $t({from:e="",to:t="",formId:a="",cls:r=""}={}){return`
    <div class="flex flex-wrap items-center gap-1.5 ${r}" role="group" aria-label="ช่วงเวลาด่วน">
      <span class="text-xs font-semibold text-muted mr-1">ช่วงด่วน:</span>
      ${mr.map(s=>{const n=ur(s.id),i=s.id==="all"?!e&&!t:!!e&&e===n.from&&t===n.to;return`
          <button
            type="button"
            data-action="set-date-preset"
            data-preset="${s.id}"
            data-from="${n.from}"
            data-to="${n.to}"
            ${a?`data-form="${c(a)}"`:""}
            class="min-h-11 inline-flex items-center rounded-md px-3 py-2 text-xs font-bold transition ${i?"bg-primary text-white":"border border-line bg-white text-muted hover:border-primary/40 hover:text-ink"}"
            aria-pressed="${i}"
          >
            ${c(s.label)}
          </button>
        `}).join("")}
    </div>
  `}function pr(e,t=300){let a=null;return function(...r){clearTimeout(a),a=setTimeout(()=>{e.apply(this,r)},t)}}const fr=new URL(""+new URL("nonthaburi-logo-BUg5neRh.png",import.meta.url).href,import.meta.url).href,at=(e,t)=>{const a=pt(e);return a?`<span class="line-tag" aria-hidden="true">${a}</span>`:b(t,18,"shrink-0")},_t=e=>te.find(t=>t.id===e)?.group,Yt="#/cleaning-zones",Gt="#/waste-types",Xt=[{type:"group",id:"cleaning",label:"งานบริการรักษาความสะอาด",icon:"sparkles",children:[{module:"road-washings",label:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",children:[{module:"cleaning-zones",href:Yt,label:"เขตรักษาความสะอาด"}]},{module:"waterway-cleanings",label:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ"},{module:"road-sweepings",label:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ"},{module:"outsourced-cleanings",label:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม"}]},{type:"link",module:"waste-collections",label:"งานบริหารจัดการมูลฝอย",icon:"recycle",children:[{module:"waste-types",href:Gt,label:"ประเภทขยะมูลฝอย"}]},{type:"group",id:"sanitation",label:"งานบริหารจัดการสิ่งปฏิกูล",icon:"droplet",children:[{module:"drain-cleanings",label:"งานลอกท่อระบายน้ำ",children:[{module:"drain-work-types",href:"#/drain-work-types",label:"ประเภทงานลอกท่อ"}]},{module:"septic-pumpings",label:"งานสูบสิ่งปฏิกูล",children:[{module:"fermentation-ponds",href:"#/ponds",label:"แผนผังบ่อหมัก"}]},{module:"septic-treatments",label:"การบำบัดสิ่งปฏิกูล"}]},{type:"link",module:"waste-management-projects",label:"โครงการต่าง ๆ",icon:"chart"}];let S=!1,X=!1,ae=!1,ca=!1;try{ae=localStorage.getItem("servicehub.sidebar-collapsed")==="true"}catch{}const ne=new Set;function ja(e=!ae){ae=e;try{localStorage.setItem("servicehub.sidebar-collapsed",String(e))}catch{}Ke()}function br(e){ja(!1),ne.add(e);const t=document.getElementById(`sidebar-group-${e}`)||document.getElementById(`sidebar-subgroup-${e}`);t&&(t.hidden=!1),document.querySelectorAll(`[data-group="${e}"][aria-expanded]`).forEach(a=>a.setAttribute("aria-expanded","true")),document.querySelector(`[data-group="${e}"][aria-expanded] svg:last-child`)?.classList.add("rotate-180"),document.querySelector(`[data-group="${e}"][aria-expanded]`)?.focus()}function ft(e){const t=S;S=typeof e=="boolean"?e:!S,Ke(),!t&&S&&document.querySelector('#sidebar [data-action="close-menu"]')?.focus(),t&&!S&&window.innerWidth<1024&&document.querySelector('[data-action="open-menu"]')?.focus()}function bt(){X=!1;const e=document.getElementById("user-menu-dropdown"),t=document.getElementById("user-menu-button");e&&(e.classList.add("opacity-0","invisible","-translate-y-1","pointer-events-none"),e.classList.remove("opacity-100","visible","translate-y-0","pointer-events-auto"),e.hidden=!0),t&&(t.setAttribute("aria-expanded","false"),t.classList.remove("border-primary","bg-[#EEF2EF]"),t.querySelector("svg:last-child")?.classList.remove("rotate-180"))}function xr(){X=!X;const e=document.getElementById("user-menu-dropdown"),t=document.getElementById("user-menu-button");e&&(X?(e.classList.remove("opacity-0","invisible","-translate-y-1","pointer-events-none"),e.classList.add("opacity-100","visible","translate-y-0","pointer-events-auto"),e.hidden=!1,e.querySelector("a, button")?.focus()):(e.classList.add("opacity-0","invisible","-translate-y-1","pointer-events-none"),e.classList.remove("opacity-100","visible","translate-y-0","pointer-events-auto"),e.hidden=!0,t?.focus())),t&&(t.setAttribute("aria-expanded",String(X)),t.classList.toggle("border-primary",X),t.classList.toggle("bg-[#EEF2EF]",X),t.querySelector("svg:last-child")?.classList.toggle("rotate-180",X))}function le(e){const t=Xt.find(a=>a.type==="group"&&a.children.some(r=>r.module===e||r.children?.some(s=>s.module===e)));if((e==="waste-collections"||e==="waste-types")&&ne.add("waste-collections"),t){ne.add(t.id);const a=t.children.find(r=>r.children?.some(s=>s.module===e)||r.module===e&&r.children);a&&ne.add(a.module)}}function gr(e){ne.has(e)?ne.delete(e):ne.add(e)}function Ke(){const e=window.innerWidth<1024;document.documentElement.classList.toggle("sidebar-collapsed",ae),document.querySelectorAll('[data-action="toggle-desktop-sidebar"]').forEach(s=>{s.setAttribute("aria-expanded",String(!ae)),s.setAttribute("aria-label",ae?"ขยายเมนู":"ย่อเมนู")}),document.querySelectorAll(".sidebar-expanded").forEach(s=>{s.inert=!e&&ae}),document.querySelectorAll(".sidebar-rail").forEach(s=>{s.inert=e||!ae}),document.body.style.overflow=e&&S?"hidden":"",document.querySelectorAll(".app-shell").forEach(s=>{s.inert=e&&S});const t=document.getElementById("sidebar"),a=document.getElementById("mobile-backdrop");a&&(a.classList.toggle("opacity-100",e&&S),a.classList.toggle("pointer-events-auto",e&&S),a.classList.toggle("visible",e&&S),a.classList.toggle("opacity-0",!e||!S),a.classList.toggle("pointer-events-none",!e||!S),a.classList.toggle("invisible",!e||!S)),t&&(t.inert=e&&!S,t.setAttribute("aria-hidden",String(!S&&e)),e?(t.classList.toggle("-translate-x-full",!S),t.classList.toggle("translate-x-0",S),t.classList.toggle("invisible",!S),t.classList.toggle("pointer-events-none",!S),t.classList.toggle("visible",S),t.classList.toggle("pointer-events-auto",S)):(t.classList.remove("-translate-x-full","invisible","pointer-events-none"),t.classList.add("translate-x-0","visible","pointer-events-auto")));const r=document.querySelector('[data-action="open-menu"]');r&&r.setAttribute("aria-expanded",String(S))}const re="text-[#C9D8D2] hover:bg-[#123A33] hover:text-white",rt="text-[#AFC4BC] hover:bg-[#123A33] hover:text-white",St="bg-[#123A33] text-white";function hr(e,t){if(e.type==="link"){if(!y(`${e.module}.view`))return"";const n=t===e.module;if(!e.children)return`<a href="${me(e.module)}" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm leading-5 ${n?"nav-active":re}" ${n?'aria-current="page"':""}>${at(_t(e.module),e.icon)}<span class="min-w-0 whitespace-normal break-words">${c(e.label)}</span></a>`;const i=e.children.filter(d=>y(`${d.module}.view`));if(!i.length)return`<a href="${me(e.module)}" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm leading-5 ${n?"nav-active":re}" ${n?'aria-current="page"':""}>${at(_t(e.module),e.icon)}<span class="min-w-0 whitespace-normal break-words">${c(e.label)}</span></a>`;const o=i.some(d=>d.module===t),l=ne.has(e.module);return`<div class="mb-0.5 min-w-0"><div class="flex min-w-0 items-stretch rounded-md ${n?"nav-active":o?St:"text-[#C9D8D2]"}"><a href="${me(e.module)}" class="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-l-md px-3 py-2 text-sm leading-5 hover:bg-[#123A33] hover:text-white" ${n?'aria-current="page"':""}>${at(_t(e.module),e.icon)}<span class="min-w-0 whitespace-normal break-words">${c(e.label)}</span></a><button type="button" data-action="toggle-sidebar-subgroup" data-group="${e.module}" aria-expanded="${l}" aria-controls="sidebar-subgroup-${e.module}" aria-label="${l?"ปิด":"เปิด"}เมนูย่อยของ${c(e.label)}" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-r-md hover:bg-[#123A33] hover:text-white">${b("chevronDown",16,`transition-transform ${l?"rotate-180":""}`)}</button></div><div id="sidebar-subgroup-${e.module}" class="route-line" ${l?"":"hidden"}>${i.map(d=>{const u=t===d.module;return`<a href="${d.href||me(d.module)}" class="my-0.5 flex min-h-11 min-w-0 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${u?"nav-active":rt}" ${u?'aria-current="page"':""}><span class="min-w-0 whitespace-normal break-words">${c(d.label)}</span></a>`}).join("")}</div></div>`}const a=e.children.filter(n=>y(`${n.module}.view`));if(!a.length)return"";const r=ne.has(e.id),s=a.some(n=>n.module===t||n.children?.some(i=>i.module===t&&y(`${i.module}.view`)));return`<div class="mb-0.5">
    <button type="button" data-action="toggle-sidebar-group" data-group="${e.id}" aria-expanded="${r}" aria-controls="sidebar-group-${e.id}" class="flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm leading-5 ${s?St:re}">
      ${at(e.id,e.icon)}<span class="min-w-0 flex-1 whitespace-normal break-words">${c(e.label)}</span>${b("chevronDown",16,`shrink-0 transition-transform ${r?"rotate-180":""}`)}
    </button>
    <div id="sidebar-group-${e.id}" class="route-line" ${r?"":"hidden"}>
      ${a.map(n=>{const i=t===n.module,o=n.href||me(n.module);if(!n.children)return`<a href="${o}" class="my-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${i?"nav-active":rt}" ${i?'aria-current="page"':""}><span class="whitespace-normal break-words">${c(n.label)}</span></a>`;const l=n.children.filter(m=>y(`${m.module}.view`));if(!l.length)return`<a href="${o}" class="my-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${i?"nav-active":rt}" ${i?'aria-current="page"':""}><span class="whitespace-normal break-words">${c(n.label)}</span></a>`;const d=ne.has(n.module),u=n.children.some(m=>m.module===t);return`<div class="my-0.5 min-w-0"><div class="flex min-w-0 items-stretch rounded-md ${i?"nav-active":u?St:"text-[#AFC4BC]"}"><a href="${o}" class="flex min-h-11 min-w-0 flex-1 items-center rounded-l-md px-3 py-2 text-[13px] leading-5 hover:bg-[#123A33] hover:text-white" ${i?'aria-current="page"':""}><span class="min-w-0 whitespace-normal break-words">${c(n.label)}</span></a><button type="button" data-action="toggle-sidebar-subgroup" data-group="${n.module}" aria-expanded="${d}" aria-controls="sidebar-subgroup-${n.module}" aria-label="${d?"ปิด":"เปิด"}เมนูย่อยของ${c(n.label)}" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-r-md hover:bg-[#123A33] hover:text-white">${b("chevronDown",16,`transition-transform ${d?"rotate-180":""}`)}</button></div><div id="sidebar-subgroup-${n.module}" class="route-line route-line-nested" ${d?"":"hidden"}>${l.map(m=>{const p=t===m.module;return`<a href="${m.href||me(m.module)}" class="my-0.5 flex min-h-11 min-w-0 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${p?"nav-active":rt}" ${p?'aria-current="page"':""}><span class="min-w-0 whitespace-normal break-words">${c(m.label)}</span></a>`}).join("")}</div></div>`}).join("")}
    </div>
  </div>`}function yr(e,t){const a=window.serviceHubUrls?.logo||fr;return`
    <div id="mobile-backdrop" class="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs transition-opacity duration-200 motion-reduce:transition-none lg:hidden ${S?"opacity-100 pointer-events-auto visible":"opacity-0 pointer-events-none invisible"}" data-action="close-menu" aria-hidden="true"></div>
    <aside id="sidebar" role="complementary" aria-label="แถบเมนูหลัก" class="fixed inset-y-0 left-0 z-50 flex w-[296px] max-w-[calc(100vw-24px)] flex-col border-r border-[#1E463E] bg-[#0A2A25] text-[#E6F0EE] transition-transform duration-200 motion-reduce:transition-none lg:translate-x-0 lg:visible lg:pointer-events-auto ${S?"translate-x-0 visible pointer-events-auto":"-translate-x-full invisible pointer-events-none"}" ${S?'aria-hidden="false"':'aria-hidden="true"'}>
      <div class="sidebar-brand flex h-[68px] items-center gap-3 border-b-2 border-[#A8873A] px-4">
        <img src="${a}" alt="ตราเทศบาลนครนนทบุรี" class="h-10 w-10 shrink-0 rounded-full bg-white p-0.5 object-contain">
        <div class="sidebar-brand-text min-w-0 flex-1"><div class="text-[15px] font-bold text-white leading-snug">เทศบาลนครนนทบุรี</div><div class="text-[12px] leading-snug text-[#C9D8D2]">สำนักสาธารณสุขและสิ่งแวดล้อม</div></div>
        <button type="button" class="ml-auto flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-[#AFC4BC] hover:bg-[#123A33] hover:text-white lg:hidden" data-action="close-menu" aria-label="ปิดเมนู">${b("close",20)}</button>
      </div>
      ${$r(e,t)}
      <nav aria-label="เมนูหลัก" role="navigation" class="sidebar-expanded scrollbar-thin flex-1 overflow-y-auto px-3 pb-6 pt-3">
        <a href="#/dashboard" class="mb-1 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${t?"nav-active":re}" ${t?'aria-current="page"':""}>${b("grid",18)}<span>แดชบอร์ดฝ่ายบริการ</span></a>
        ${Xt.map(r=>hr(r,e)).join("")}
        ${!y("road-washings.view")&&y("cleaning-zones.view")?`<a href="${Yt}" class="mb-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${e==="cleaning-zones"?"nav-active":re}">เขตรักษาความสะอาด</a>`:""}
        ${!y("drain-cleanings.view")&&y("drain-work-types.view")?`<a href="#/drain-work-types" class="flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${e==="drain-work-types"?"nav-active":re}">ประเภทงานลอกท่อ</a>`:""}
        ${!y("waste-collections.view")&&y("waste-types.view")?`<a href="${Gt}" class="mb-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${e==="waste-types"?"nav-active":re}">ประเภทขยะมูลฝอย</a>`:""}
        <div class="my-2 border-t border-[#1E463E] pt-2">
          <a href="#/reports" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="reports"?"nav-active":re}" ${e==="reports"?'aria-current="page"':""}>${b("chart",18)}รายงาน</a>
          ${y("audit-logs.view")?`<a href="#/audit-logs" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="audit-logs"?"nav-active":re}">${b("info",18)}ประวัติการแก้ไข</a>`:""}
        </div>
        ${Ze()?`<div class="my-2 border-t border-[#1E463E] pt-2"><a href="#/users" class="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="users"?"nav-active":re}" ${e==="users"?'aria-current="page"':""}>${b("users",18)}<span>จัดการผู้ใช้งาน</span></a></div>`:""}
        <div class="mt-2 border-t border-[#1E463E] pt-2">
          <a href="#/profile" class="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="profile"?"nav-active":re}" ${e==="profile"?'aria-current="page"':""}>
            ${b("users",18)}<span>โปรไฟล์ของฉัน</span>
          </a>
        </div>
      </nav>
    </aside>
  `}function vr(e=[]){const t=window.serviceHubUser||{},a=(t.name||t.username||"U").slice(0,1).toUpperCase(),r=(t.name||t.username||"U").slice(0,2).toUpperCase(),s=(t.roles||[])[0]||"viewer";return`
    <header role="banner" class="app-header sticky top-0 z-30 flex h-14 lg:h-16 w-full max-w-full min-w-0 items-center justify-between border-b border-line bg-[#FFFFFF] px-4 sm:px-6">
      <div class="flex min-w-0 flex-1 items-center gap-2 sm:gap-3">
        <button type="button" data-action="toggle-desktop-sidebar" class="desktop-sidebar-toggle min-h-11 min-w-11 items-center justify-center rounded-md text-muted hover:bg-canvas" aria-label="${ae?"ขยายเมนู":"ย่อเมนู"}" aria-expanded="${!ae}" aria-controls="sidebar">${b("menu",20)}</button>
        <button type="button" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-md p-2 text-ink hover:bg-canvas lg:hidden" data-action="open-menu" aria-label="เปิดเมนู" aria-expanded="${S}" aria-controls="sidebar">${b("menu",22)}</button>
        <nav aria-label="เส้นทางหน้า" role="navigation" class="flex min-w-0 flex-1 items-center gap-1.5 sm:gap-2 overflow-hidden whitespace-nowrap text-xs text-muted sm:text-sm">
          <a class="shrink-0 hover:text-primary" href="#/dashboard">หน้าหลัก</a>
          ${e.map(n=>`${b("chevron",14,"shrink-0 text-[#9ba8a3]")}${n.code?`<span class="stop-tag stop-tag-sm" aria-hidden="true">${c(n.code)}</span>`:""}<span class="min-w-0 truncate ${n.current?"font-bold text-ink":""}">${n.href?`<a href="${n.href}" class="inline-block max-w-[85px] xs:max-w-[120px] sm:max-w-none truncate align-bottom hover:text-primary">${c(n.label)}</a>`:`<span class="inline-block max-w-[85px] xs:max-w-[120px] sm:max-w-none truncate align-bottom">${c(n.label)}</span>`}</span>`).join("")}
        </nav>
      </div>
      <div class="ml-2 flex shrink-0 items-center gap-2 sm:gap-3">
        <div id="user-menu-container" class="relative">
          <button type="button" data-action="toggle-user-menu" id="user-menu-button" aria-haspopup="menu" aria-expanded="${X}" aria-controls="user-menu-dropdown" class="flex min-h-11 items-center gap-2 rounded-md border border-line bg-white px-2.5 py-1.5 text-xs text-ink transition hover:border-[#9eb3ab] hover:bg-canvas focus:outline-none focus:ring-2 focus:ring-primary/20 ${X?"border-primary bg-[#EEF2EF]":""}" aria-label="เมนูผู้ใช้งาน ${c(t.name||t.username)}">
            <span class="flex h-7 w-7 shrink-0 items-center justify-center rounded-sm bg-[#0A2A25] text-xs font-bold text-white">${c(a)}</span>
            <span class="hidden max-w-[130px] truncate sm:inline">${c(t.name||t.username)}</span>
            ${b("chevronDown",14,`shrink-0 text-muted transition-transform duration-150 ${X?"rotate-180":""}`)}
          </button>
          <div id="user-menu-dropdown" class="absolute right-0 top-full mt-1.5 w-64 max-w-[calc(100vw-24px)] rounded-md border border-line bg-white p-1.5 z-50 transition-all ${X?"opacity-100 visible translate-y-0 pointer-events-auto":"opacity-0 invisible -translate-y-1 pointer-events-none"}" role="menu" aria-labelledby="user-menu-button" ${X?"":"hidden"}>
            <div class="rounded-sm bg-canvas p-3 border border-line">
              <div class="flex items-center gap-3">
                <div class="flex h-9 w-9 shrink-0 items-center justify-center rounded-sm bg-[#0A2A25] text-sm font-bold text-white">
                  ${c(r)}
                </div>
                <div class="min-w-0 flex-1">
                  <div class="text-xs font-bold text-ink truncate">${c(t.name||t.username)}</div>
                  <div class="text-[11px] text-muted truncate">@${c(t.username)}</div>
                  <div class="mt-1">
                    <span class="inline-flex items-center rounded-xs border px-1.5 py-0.5 text-[10px] ${nr[s]||"border-gray-200 bg-gray-50 text-gray-700"}">
                      ${c(sr[s]||s)}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div class="my-1 border-t border-line"></div>
            <a href="#/profile" data-action="close-user-menu" role="menuitem" class="flex min-h-11 items-center gap-2.5 rounded-sm px-3 py-2 text-xs text-ink transition hover:bg-canvas hover:text-primary-dark">
              ${b("users",16,"text-primary")}
              <span>โปรไฟล์ของฉัน</span>
            </a>
            <div class="my-1 border-t border-line"></div>
            <form method="POST" action="${c(window.serviceHubUrls?.logout||"/logout")}" class="m-0">
              <input type="hidden" name="_token" value="${c(document.querySelector('meta[name="csrf-token"]')?.content)}">
              <button type="submit" role="menuitem" class="flex w-full min-h-11 items-center gap-2.5 rounded-sm px-3 py-2 text-left text-xs text-[#991B1B] transition hover:bg-[#FDF3F2]">
                ${b("logout",16,"text-[#B91C1C]")}
                <span>ออกจากระบบ</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </header>
  `}function ua(e,t=null,a=[],r=!1){return document.documentElement.classList.toggle("sidebar-collapsed",ae),queueMicrotask(Ke),`
    ${yr(t,r)}
    <div class="app-shell min-h-screen w-full max-w-full min-w-0 lg:pl-[296px]">
      ${vr(a)}
      <main id="main-content" role="main" tabindex="-1" class="app-content mx-auto w-full min-w-0 max-w-[1510px] px-3.5 pb-16 pt-5 sm:px-7 sm:pt-7 lg:px-9">
        ${e}
      </main>
      <footer class="app-footer border-t border-line bg-white px-4 py-4 text-xs text-muted sm:px-7 lg:px-9"><div class="mx-auto flex max-w-[1510px] flex-wrap items-center justify-between gap-x-6 gap-y-1"><span>ระบบฐานข้อมูลงานบริการ สำนักสาธารณสุขและสิ่งแวดล้อม เทศบาลนครนนทบุรี</span><span>© 2569 เทศบาลนครนนทบุรี</span></div></footer>
      <div id="shell-live-status" role="status" aria-live="polite" class="sr-only"></div>
    </div>
  `}function G(e,t,a=null,r=[],s=!1){const n=JSON.stringify([a,s,window.serviceHubUser?.roles,window.serviceHubUser?.permissions]),i=JSON.stringify([r,window.serviceHubUser]),o=e.querySelector("#sidebar"),l=e.querySelector("#main-content");if(!o||!l||!e.querySelector(".app-shell"))e.innerHTML=ua(t,a,r,s);else{if(e.dataset.navigationKey!==n||e.dataset.headerKey!==i){const d=document.createElement("template");d.innerHTML=ua("",a,r,s),e.dataset.navigationKey!==n&&Da(o,d.content.querySelector("#sidebar"),!0),e.dataset.headerKey!==i&&e.querySelector(".app-header").replaceWith(d.content.querySelector(".app-header"))}l.innerHTML=t}e.dataset.navigationKey=n,e.dataset.headerKey=i,Ke()}function Da(e,t,a=!1){if(e.isEqualNode(t))return;if(e.nodeType!==1){e.nodeValue!==t.nodeValue&&(e.nodeValue=t.nodeValue);return}const r=i=>a&&["class","aria-hidden","inert"].includes(i);for(const i of[...e.attributes])!r(i.name)&&!t.hasAttribute(i.name)&&e.removeAttribute(i.name);for(const i of t.attributes)!r(i.name)&&e.getAttribute(i.name)!==i.value&&e.setAttribute(i.name,i.value);const s=[...e.childNodes],n=[...t.childNodes];for(let i=0;i<Math.max(s.length,n.length);i++){const o=s[i],l=n[i];l?o?o.nodeType!==l.nodeType||o.nodeName!==l.nodeName?o.replaceWith(l.cloneNode(!0)):Da(o,l):e.append(l.cloneNode(!0)):o.remove()}}function wr(){ca||(ca=!0,window.addEventListener("resize",Ke),document.addEventListener("keydown",kr),document.addEventListener("mouseover",ma),document.addEventListener("focusin",e=>{ma(e),X&&!e.target.closest("#user-menu-container")&&bt()}),document.addEventListener("mouseout",Ae),document.addEventListener("focusout",Ae),document.addEventListener("click",e=>{S&&e.target.closest("#sidebar a[href]")&&ft(!1);const t=e.target.closest("[data-action]"),a=t?.dataset.action;if(a==="toggle-desktop-sidebar"&&(Ae(),ja()),a==="expand-sidebar-group"&&(Ae(),br(t.dataset.group)),a==="toggle-sidebar-group"||a==="toggle-sidebar-subgroup"){gr(t.dataset.group);const r=ne.has(t.dataset.group);t.setAttribute("aria-expanded",String(r)),t.setAttribute("aria-label",`${r?"ปิด":"เปิด"}เมนูย่อย`);const s=document.getElementById(t.getAttribute("aria-controls"));s&&(s.hidden=!r),t.querySelector("svg:last-child")?.classList.toggle("rotate-180",r)}}))}function $r(e,t){const a=[{label:"แดชบอร์ดฝ่ายบริการ",icon:"grid",href:"#/dashboard",active:t}];for(const r of Xt)(r.type==="group"?!r.children.some(s=>y(`${s.module}.view`)):!y(`${r.module}.view`))||a.push({label:r.label,icon:r.icon,group:r.type==="group"?r.id:r.children?.some(s=>y(`${s.module}.view`))?r.module:null,href:r.module?me(r.module):null,active:e===r.module||r.children?.some(s=>s.module===e||s.children?.some(n=>n.module===e))});return!y("road-washings.view")&&y("cleaning-zones.view")&&a.push({label:"เขตรักษาความสะอาด",icon:"road",href:Yt,active:e==="cleaning-zones"}),!y("drain-cleanings.view")&&y("drain-work-types.view")&&a.push({label:"ประเภทงานลอกท่อ",icon:"droplet",href:"#/drain-work-types",active:e==="drain-work-types"}),!y("waste-collections.view")&&y("waste-types.view")&&a.push({label:"ประเภทขยะมูลฝอย",icon:"recycle",href:Gt,active:e==="waste-types"}),a.push({label:"รายงาน",icon:"chart",href:"#/reports",active:e==="reports"}),y("audit-logs.view")&&a.push({label:"ประวัติการแก้ไข",icon:"info",href:"#/audit-logs",active:e==="audit-logs"}),Ze()&&a.push({label:"จัดการผู้ใช้งาน",icon:"users",href:"#/users",active:e==="users"}),a.push({label:"โปรไฟล์ของฉัน",icon:"users",href:"#/profile",active:e==="profile"}),`<nav class="sidebar-rail" aria-label="เมนูแบบย่อ">${a.map(r=>{const s=`data-nav-label="${c(r.label)}" aria-label="${c(r.label)}" class="rail-item ${r.active?"nav-active":""}"`;return r.group?`<button type="button" data-action="expand-sidebar-group" data-group="${r.group}" ${s}>${b(r.icon,20)}</button>`:`<a href="${r.href}" ${s} ${r.active?'aria-current="page"':""}>${b(r.icon,20)}</a>`}).join("")}</nav>`}function Ae(){document.getElementById("nav-tooltip")?.remove(),document.querySelectorAll('[aria-describedby="nav-tooltip"]').forEach(e=>e.removeAttribute("aria-describedby"))}function ma(e){const t=e.target.closest?.("[data-nav-label]");if(!t||window.innerWidth<1024||!ae)return;Ae();const a=document.createElement("div");a.id="nav-tooltip",a.role="tooltip",a.textContent=t.dataset.navLabel,a.className="nav-tooltip";const r=t.getBoundingClientRect();a.style.top=`${Math.min(window.innerHeight-80,Math.max(8,r.top))}px`,t.setAttribute("aria-describedby","nav-tooltip"),document.body.append(a)}function kr(e){e.key==="Escape"&&(Ae(),X&&(bt(),document.getElementById("user-menu-button")?.focus()),ft(!1));const t=document.getElementById("user-menu-dropdown");if(X&&["ArrowDown","ArrowUp","Home","End"].includes(e.key)){const a=[...t.querySelectorAll('[role="menuitem"]')],r=a.indexOf(document.activeElement),s=e.key==="Home"?0:e.key==="End"?a.length-1:(r+(e.key==="ArrowDown"?1:-1)+a.length)%a.length;e.preventDefault(),a[s]?.focus()}if(e.key==="Tab"&&S&&window.innerWidth<1024){const a=[...document.querySelectorAll("#sidebar a[href], #sidebar button")].filter(r=>!r.closest("[hidden],.sidebar-rail"));e.shiftKey&&document.activeElement===a[0]?(e.preventDefault(),a.at(-1)?.focus()):!e.shiftKey&&document.activeElement===a.at(-1)&&(e.preventDefault(),a[0]?.focus())}}const _r=(e,t,a)=>{if(t<=0||e<=0)return"0%";const r=e/t*100;return r<.1?"<0.1%":`${a(Math.round(r*10)/10)}%`};function Sr({breakdown:e,esc:t,number:a,icon:r}){const s=Array.isArray(e)?e:[];if(!s.length)return'<p class="col-span-full mt-1 text-xs text-muted">ยังไม่มีข้อมูลประเภทขยะ</p>';const n=s.reduce((o,l)=>o+(Number(l.weight)||0),0),i=["fileText","recycle","leaf","flask","box"];return s.map((o,l)=>{const d=Number(o.weight)||0,u=_r(d,n,a);return`<div class="flex min-w-0 items-start gap-2 text-left"><span class="mt-0.5 shrink-0 text-[#0B4D45]">${r?r(i[l%i.length],16):""}</span><div class="min-w-0 flex-1 text-left"><dt class="text-xs leading-snug text-muted">${t(o.name||"ไม่ระบุประเภท")}</dt><dd class="m-0 mt-0.5 text-left text-sm font-bold tabular-nums text-ink"><strong>${a(d)}</strong> <span class="block text-xs font-normal text-muted">กิโลกรัม (${u})</span></dd></div></div>`}).join("")}function Er({groups:e,summary:t,esc:a,number:r,icon:s}){const n=e.reduce((o,l)=>o+(t[l.id]||0),0);if(!n)return'<p class="mt-4 text-sm text-muted">ไม่มีรายการสำหรับแสดงสัดส่วนในช่วงนี้</p>';const i="#0B4D45";return`<dl class="m-0 flex flex-col gap-3">${e.map(o=>{const l=t[o.id]||0,d=l/n*100,u=Math.round(d*10)/10;return`<div class="distribution-row border-b border-line pb-3 last:border-b-0 last:pb-0"><div class="min-w-0"><dt class="truncate text-sm text-ink">${a(o.label)}</dt><dd class="m-0 mt-1 flex items-center gap-3"><span class="w-24 shrink-0 text-xs tabular-nums text-muted"><strong class="text-sm font-bold text-ink">${r(l)}</strong> รายการ</span><div class="distribution-track h-2 flex-1 overflow-hidden rounded-sm bg-[#E5EAE7]" aria-hidden="true"><div class="distribution-fill h-full rounded-sm" style="width:${d}%;background-color:${i}"></div></div><strong class="w-12 shrink-0 text-right text-xs font-bold tabular-nums text-ink">${r(u)}%</strong></dd></div></div>`}).join("")}</dl>`}const qr={distance_km:"กิโลเมตร",quantity:"ลูกบาศก์เมตร",weight:"กิโลกรัม",sediment_quantity:"ลูกบาศก์เมตร",volume:"ลูกบาศก์เมตร",treated_volume:"ลูกบาศก์เมตร",fee_amount:"บาท",sludge_quantity:"กิโลกรัม",fertilizer_remaining_latest:"กิโลกรัม",communities_count:"ชุมชน",participants_count:"คน"},Lr={fertilizer_remaining_latest:"ปุ๋ยคงเหลือล่าสุด"},st={top:"",headerBg:"bg-[#F3F5F2] border-b border-line",softIcon:"bg-[#EEF2EF] text-ink",band:"bg-[#F3F5F2] text-ink",iconText:"text-muted"},qe={cleaning:{...st,groupIcon:"truck",subtitle:"ดูแลความสะอาดถนน คลองสาธารณะ และพื้นที่สาธารณะ"},waste:{...st,groupIcon:"recycle",subtitle:"จัดเก็บ ขนส่ง และกำจัดขยะมูลฝอยอย่างถูกต้อง"},sanitation:{...st,groupIcon:"truck",subtitle:"สูบ ขนส่ง และบำบัดสิ่งปฏิกูลตามมาตรฐาน"},projects:{...st,groupIcon:"bars",subtitle:"โครงการและการพัฒนาระบบจัดการมูลฝอย"}},Ar='<p class="text-xs text-muted">ยังไม่มีข้อมูลในช่วงเวลาที่เลือก</p>',Ue=e=>new Intl.DateTimeFormat("th-TH",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Bangkok"}).format(new Date(`${String(e).slice(0,10)}T12:00:00+07:00`)),Cr=e=>e?new Intl.DateTimeFormat("th-TH",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date(String(e).replace(" ","T")+(String(e).includes("Z")||/[+-]\d\d:\d\d$/.test(String(e))?"":"+00:00"))):"—";function Tr({data:e,loading:t,error:a,params:r,groups:s,modules:n,icon:i,esc:o,number:l,moduleHref:d}){const u=r.get("from")||e?.period?.from||"",m=r.get("to")||e?.period?.to||"",p=!!(u||m),f=`
    ${V("","แดชบอร์ดฝ่ายบริการ","ภาพรวมงานบริการทุกหมวดจากฐานข้อมูลจริง ตามสิทธิ์การเข้าถึงของคุณ")}
    <div class="mb-5 rounded-md border border-line bg-white">
      <section aria-labelledby="dashboard-filter-title" class="p-4 sm:px-5 sm:py-3.5">
        <h2 id="dashboard-filter-title" class="sr-only">${p?"ช่วงวันที่ดำเนินงาน":"ข้อมูลสะสมทั้งหมดตั้งแต่เริ่มระบบ"}</h2>
        <div class="flex flex-wrap items-end justify-between gap-3">
          <form id="dashboard-filter" class="grid min-w-0 flex-1 basis-[440px] gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] sm:items-end">
            <label class="min-w-0 text-xs font-bold text-ink">ตั้งแต่วันที่<input class="field mt-1" type="date" name="from" value="${o(u)}" placeholder="ทั้งหมด"></label>
            <label class="min-w-0 text-xs font-bold text-ink">ถึงวันที่<input class="field mt-1" type="date" name="to" value="${o(m)}" placeholder="ทั้งหมด"></label>
            <button type="submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0D4A44] px-4 text-sm font-bold text-white hover:bg-[#0B4D45]">${i("filter",16)}<span>กรองข้อมูล</span></button>
            ${p?'<a href="#/dashboard" class="flex min-h-11 items-center justify-center rounded-md border border-line bg-white px-3 text-sm text-muted hover:bg-canvas" title="คืนค่าเป็นทั้งหมดทุกช่วงเวลา">ดูทั้งหมด</a>':""}
          </form>
          ${$t({from:u,to:m,formId:"dashboard-filter"})}
          <p id="dashboard-filter-error" role="alert" class="hidden w-full mt-2 text-sm text-red-700"></p>
        </div>
      </section>
    </div>
  `;if(t||!e&&!a)return`${f}<div role="status" aria-live="polite" class="rounded-md border border-line bg-white p-6 text-sm text-muted">กำลังโหลดข้อมูลภาพรวม…</div>`;if(a)return`${f}<div role="alert" class="rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700"><p class="font-semibold">โหลดข้อมูลภาพรวมไม่สำเร็จ</p><p class="mt-1">${o(a)}</p><button type="button" data-action="retry-dashboard" class="mt-3 min-h-11 rounded-md border border-red-300 bg-white px-4 font-semibold">ลองอีกครั้ง</button></div>`;const x=n.filter(g=>Object.hasOwn(e.module_summary,g.id)),w=g=>x.some(k=>k.id===g),E=g=>e.period?.from&&e.period?.to?`${d(g)}?${new URLSearchParams({from:e.period.from,to:e.period.to})}`:d(g),_=e.period.total,B=x.filter(g=>e.module_summary[g.id].count>0).length,q=(g,k,W,L)=>`
    <div class="dashboard-card bg-white px-5 py-4">
      <p class="text-sm text-muted">${g}</p>
      <p class="dashboard-kpi-number type-kpi mt-1 text-ink">${l(k)} <span class="text-sm font-normal text-muted">${W}</span></p>
      <p class="mt-1 text-xs text-muted">${L}</p>
    </div>
  `,U=g=>g?.missing?`ยังไม่ระบุจำนวน ${l(g.missing)} รายการ`:"",T=(g,k,W)=>{const L=Lr[k]||g.fields.find(I=>I.name===k)?.label||k,fe=k==="service_users_count"?U(e.module_summary[g.id]?.service_users_coverage):"";return`<div class="border-l border-line pl-3 text-left"><span class="block text-xs text-muted">${o(L)}:</span><strong class="mt-0.5 block break-words text-sm font-bold tabular-nums text-ink">${W===null?k==="service_users_count"?"ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ":"ไม่มีข้อมูล":`${l(W)} ${g.fields.find(I=>I.name===k)?.unit||qr[k]||""}`}</strong>${fe?`<span class="mt-0.5 block text-xs text-muted">${fe}</span>`:""}</div>`},Z=(g,k)=>e.module_summary[g]?.metrics[k]??0,F=e.module_summary["waste-collections"]?.waste_overview,ie={cleaning:[["ระยะทางงานอื่นรวม",x.filter(g=>g.group==="cleaning"&&g.id!=="waterway-cleanings").reduce((g,k)=>g+Z(k.id,"distance_km"),0),"กิโลเมตร","","road"],...w("waterway-cleanings")?[["ระยะทางงานคลอง",Z("waterway-cleanings","distance_km"),"เมตร","","waves"],["ผักตบชวาและมูลฝอยที่กำจัด",Z("waterway-cleanings","quantity"),"ลูกบาศก์เมตร","","box"]]:[]],waste:[["น้ำหนักมูลฝอย",Z("waste-collections","weight"),"กิโลกรัม","","bag"]],sanitation:[...w("drain-cleanings")?[["ตะกอนจากงานลอกท่อ",Z("drain-cleanings","sediment_quantity"),"ลูกบาศก์เมตร","","box"]]:[],...w("septic-pumpings")?[["สิ่งปฏิกูลที่สูบ",Z("septic-pumpings","volume"),"ลูกบาศก์เมตร","","droplet"],["ผู้ใช้บริการงานสูบสิ่งปฏิกูล",e.module_summary["septic-pumpings"].metrics.service_users_count??null,"คน",U(e.module_summary["septic-pumpings"].service_users_coverage),"users"]]:[],...w("septic-treatments")?[["บำบัดสิ่งปฏิกูลรวม",Z("septic-treatments","treated_volume"),"ลูกบาศก์เมตร","","flask"],["ตะกอนสำหรับทำปุ๋ย",Z("septic-treatments","sludge_quantity"),"กิโลกรัม","","leaf"]]:[]],projects:[["ผู้เข้าร่วมโครงการ",Z("waste-management-projects","participants_count"),"คน","","users"]]},pe=s.filter(g=>x.some(k=>k.group===g.id)),Te=pe.map(g=>{const k=qe[g.id]||qe.cleaning,W=x.find(K=>K.group===g.id),L=e.group_summary[g.id]||0,fe=g.id==="waste"?"sm:grid-cols-2 lg:grid-cols-3":g.id==="cleaning"?"sm:grid-cols-3":g.id==="sanitation"?"sm:grid-cols-2 lg:grid-cols-3":"sm:grid-cols-2",I=ie[g.id].map(([K,Y,ce,be,R])=>`
      <div class="flex min-w-0 items-start gap-2 text-left">
        <div class="min-w-0 flex-1 text-left">
          <dt class="text-xs leading-snug text-muted">${K}</dt><dd class="m-0 mt-0.5 text-left text-sm font-bold tabular-nums text-ink">${Y===null?"ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ":`${l(Y)} ${ce}`}${be?`<span class="block text-xs font-normal text-muted">${be}</span>`:""}</dd>
        </div>
      </div>
    `).join(""),$=g.id==="waste"?Sr({breakdown:F?.breakdown,esc:o,number:l,icon:i}):"",N=g.id==="projects"&&L===0?Ar:"";return`
      <section class="dashboard-card department-card flex min-w-0 flex-col justify-between rounded-md border border-line bg-white p-5 ${k.top}">
        <div>
          <div class="flex items-start justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <div class="min-w-0">
                <h3 class="flex items-center gap-2.5 break-words text-base font-bold text-ink"><span class="stop-tag" aria-hidden="true">${pt(g.id)}</span>${o(g.label)}</h3>
                <p class="mt-0.5 text-xs text-muted">${k.subtitle}</p>
              </div>
            </div>
            ${W?`<a href="${E(W.id)}" class="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"><span>ดูรายละเอียด</span>${i("chevron",14)}</a>`:""}
          </div>
          <div class="mt-3">
            <p class="type-kpi tabular-nums text-ink">${l(L)} <span class="text-xs font-normal text-muted">${p?"รายการในช่วงที่เลือก":"รายการสะสม"}</span></p>
          </div>
          <dl class="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 border-t border-[#EAEEEC] pt-3.5 ${fe}">${I}${$}${N?`<div class="flex items-center justify-end">${N}</div>`:""}</dl>
        </div>
      </section>
    `}).join(""),he=pe.map(g=>{const k=x.filter(I=>I.group===g.id),W=qe[g.id]||qe.cleaning,L=e.group_summary[g.id]||0,fe=k.map(I=>{const $=e.module_summary[I.id],N=Object.entries($.metrics).map(([K,Y])=>T(I,K,Y)).join("");return`
        <a href="${E(I.id)}" class="dash-stop grid min-w-0 grid-cols-1 items-center gap-3 border-t border-[#EAEEEC] bg-white px-4 py-3.5 transition hover:bg-[#F9FAF7] focus-visible:outline sm:px-5 lg:grid-cols-[minmax(280px,380px)_minmax(0,1fr)_auto]">
          <div class="flex min-w-0 items-center justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <span class="stop-tag stop-tag-quiet" aria-hidden="true">${_e(I.id)}</span><span class="min-w-0 break-words text-sm font-bold leading-snug text-ink">${o(I.short)}</span>
            </div>
            <strong class="shrink-0 text-sm font-bold tabular-nums text-ink">${l($.count)} <span class="text-xs font-normal text-muted">รายการ</span></strong>
          </div>
          <div class="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">${N||'<span class="text-xs text-muted">ไม่มีค่าปริมาณ</span>'}</div>
          <span class="hidden text-muted lg:inline-flex">${i("chevron",16)}</span>
        </a>
      `}).join("");return`
      <div class="overflow-hidden rounded-md border border-line bg-white">
        <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 ${W.headerBg}">
          <div class="flex min-w-0 items-center gap-3">
            <div class="min-w-0">
              <h3 class="flex items-center gap-2.5 text-sm font-bold text-ink"><span class="stop-tag" aria-hidden="true">${pt(g.id)}</span>${o(g.label)}</h3>
              <p class="mt-0.5 text-xs text-muted">${W.subtitle}</p>
            </div>
          </div>
          <span class="inline-flex items-baseline gap-1.5 text-xs text-muted"><strong class="text-base font-bold tabular-nums text-ink">${l(L)}</strong> รายการรวม</span>
        </div>
        ${fe}
      </div>
    `}).join(""),je=e.recent.slice(0,6).map(g=>{const k=n.find(W=>W.id===g.module);return k?(qe[k.group]||qe.cleaning,`
      <a href="${d(k.id)}/${encodeURIComponent(g.id)}" class="flex min-w-0 flex-col gap-2 border-t border-[#EAEEEC] px-4 py-3 transition hover:bg-[#F9FAF7] first:border-t-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <div class="min-w-0 flex-1">
            <strong class="block break-words text-sm font-bold text-ink">${o(g.title||k.short)}</strong>
            <span class="block break-words text-xs text-muted">${o(k.short)}</span>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 text-xs sm:flex-col sm:items-end">
          <span class="inline-flex items-center gap-1 font-bold tabular-nums text-ink"><span class="font-normal text-muted">ดำเนินงาน:</span> ${Ue(g.service_date)}</span>
          <time class="text-xs tabular-nums text-muted" datetime="${o(g.created_at)}">บันทึกเมื่อ ${Cr(g.created_at)}</time>
        </div>
      </a>
    `):""}).join(""),Ye=p?"รายการในช่วงที่เลือก":"รายการสะสมทั้งหมด",Ge=e.period?.from&&e.period?.to?`${Ue(e.period.from)} – ${Ue(e.period.to)}`:u?`ตั้งแต่ ${Ue(u)} เป็นต้นไป`:m?`ถึง ${Ue(m)}`:"ข้อมูลสะสมตั้งแต่เริ่มระบบ",Xe=`
    <div class="dashboard-panels mb-6 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
      <section class="flex min-w-0 flex-col overflow-hidden rounded-md border border-line bg-white" aria-labelledby="distribution-heading">
        <div class="flex items-start gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3.5 sm:px-5">
          <div class="min-w-0">
            <h2 id="distribution-heading" class="text-base font-bold text-ink">สัดส่วนจำนวนรายการตามกลุ่มงาน</h2>
            <p class="mt-0.5 text-xs text-muted">${p?"ใช้ช่วงวันที่ที่เลือก":"ข้อมูลสะสมทั้งหมด"} · เฉพาะกลุ่มที่คุณมีสิทธิ์ดู</p>
          </div>
        </div>
        <div class="flex-1 p-4 sm:p-5">
          ${Er({groups:pe,summary:e.group_summary,esc:o,number:l,icon:i})}
        </div>
      </section>
      <section class="flex min-w-0 flex-col overflow-hidden rounded-md border border-line bg-white" aria-labelledby="recent-heading">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3.5 sm:px-5">
          <div class="flex min-w-0 items-start gap-3">
            <div class="min-w-0">
              <h2 id="recent-heading" class="text-base font-bold text-ink">สมุดบันทึกกิจกรรมล่าสุด</h2>
              <p class="mt-0.5 text-xs text-muted">เรียงตามเวลาบันทึก ครอบคลุมข้อมูลทุกช่วงเวลา</p>
            </div>
          </div>
          <a href="#/reports" class="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"><span>ดูรายงานสรุป</span>${i("chevron",14)}</a>
        </div>
        <div class="flex-1">${je||'<p class="p-4 text-sm text-muted">ยังไม่มีรายการบันทึก</p>'}</div>
      </section>
    </div>
  `;return`
    ${f}
    <section aria-label="ยอดรวม" class="dashboard-summary mb-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-[#D8DDD8] sm:grid-cols-3">${q(Ye,_,"รายการ",Ge+(p?` · จากยอดสะสมทั้งหมด ${l(e.total)} รายการ`:""))}${q("หมวดงานที่มีข้อมูล",B,"หมวด",p?"มีรายการในช่วงวันที่ที่เลือก":"มีรายการสะสม เฉพาะหมวดที่คุณมีสิทธิ์ดู")}${q("ดำเนินงานวันนี้",e.today,"รายการ","วันนี้ตามเวลาไทย ไม่ขึ้นกับช่วงที่เลือก")}</section>
    <section aria-labelledby="group-heading" class="mb-6"><div class="mb-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-2"><h2 id="group-heading" class="text-lg font-bold text-ink">ดัชนีภาพรวม 4 กลุ่มงาน</h2><span class="text-xs text-muted">สรุปจำนวนรายการและปริมาณงานหลักตามสายงาน</span></div>${x.length?`<div class="dashboard-summary grid grid-cols-1 gap-4 lg:grid-cols-2">${Te}</div>`:'<p class="rounded-md border border-line bg-white p-4 text-sm text-muted">ไม่มีหมวดงานที่คุณมีสิทธิ์ดู</p>'}</section>
    ${Xe}
    <section aria-labelledby="module-heading" class="mb-6"><div class="mb-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2"><div class="flex items-center gap-2.5"><h2 id="module-heading" class="text-lg font-bold text-ink">ทะเบียนงานบริการรายหมวด (9 หมวดงาน)</h2></div><p class="text-xs text-muted">${p?"จำนวนและปริมาณในช่วงวันที่ที่เลือก":"จำนวนและปริมาณสะสมทั้งหมด"}; คลิกที่หมวดงานเพื่อดูรายละเอียดหรือบันทึกข้อมูล</p></div>${p&&_===0?'<p class="mb-4 rounded-md border border-line bg-white p-4 text-sm text-muted">ยังไม่มีรายการดำเนินงานในช่วงวันที่นี้ ลองเลือกช่วงอื่นเพื่อดูข้อมูล</p>':""}<div class="space-y-4">${he}</div></section>
`}let ct=null;function Ua(e,t){if(e.key!=="Tab")return;const a=[...t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(n=>!n.closest("[hidden]")&&n.offsetParent!==null);if(!a.length){e.preventDefault();return}const r=a[0],s=a[a.length-1];e.shiftKey&&document.activeElement===r?(e.preventDefault(),s.focus()):!e.shiftKey&&document.activeElement===s&&(e.preventDefault(),r.focus())}function jr({title:e="",content:t="",footer:a="",trigger:r=null,onClose:s=null,initialFocusSelector:n="input:not([disabled]), select:not([disabled]), button:not([disabled])",maxWidth:i="max-w-[440px]"}={}){ut();const o=r||document.activeElement,l=document.createElement("div");l.id="accessible-drawer-root",l.className="drawer-container",l.innerHTML=`
    <div id="drawer-backdrop" class="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-200" aria-hidden="true" data-action="drawer-close"></div>
    <div id="drawer-panel" role="dialog" aria-modal="true" aria-labelledby="drawer-title" class="fixed inset-y-0 right-0 z-50 flex w-full ${c(i)} flex-col bg-white shadow-2xl transition-transform duration-300">
      <div class="flex h-[68px] shrink-0 items-center justify-between border-b border-line px-5 sm:px-6">
        <h2 id="drawer-title" class="text-base font-bold text-ink">${c(e)}</h2>
        <button type="button" data-action="drawer-close" class="rounded-xl p-2 text-muted hover:bg-canvas transition" aria-label="ปิด">${b("close",20)}</button>
      </div>
      <div class="flex-1 overflow-y-auto px-5 py-6 sm:px-6">
        ${typeof t=="string"?t:""}
      </div>
      ${a?`
      <div class="flex shrink-0 items-center justify-end gap-3 border-t border-line px-5 py-4 sm:px-6 bg-[#fafbfa]">
        ${a}
      </div>`:""}
    </div>
  `,t instanceof HTMLElement&&l.querySelector(".flex-1").appendChild(t),document.body.appendChild(l),document.body.style.overflow="hidden";const d=m=>{if(m.key==="Escape")m.preventDefault(),ut();else if(m.key==="Tab"){const p=document.getElementById("drawer-panel");p&&Ua(m,p)}},u=m=>{m.target.closest('[data-action="drawer-close"]')&&(m.preventDefault(),ut())};return document.addEventListener("keydown",d),l.addEventListener("click",u),ct={root:l,triggerElement:o,onKeydown:d,onClick:u,onClose:s},requestAnimationFrame(()=>{requestAnimationFrame(()=>{const m=document.getElementById("drawer-panel");if(!m)return;const p=n?m.querySelector(n):null;p&&typeof p.focus=="function"?p.focus():m.querySelector('button[data-action="drawer-close"]')?.focus()})}),l}function ut(){if(!ct)return;const{root:e,triggerElement:t,onKeydown:a,onClick:r,onClose:s}=ct;document.removeEventListener("keydown",a),e.removeEventListener("click",r),e.remove(),document.body.style.overflow="",ct=null,t&&typeof t.focus=="function"&&t.focus(),typeof s=="function"&&s()}function Ne({title:e="ยืนยันการดำเนินการ",message:t="คุณต้องการดำเนินการต่อหรือไม่",confirmText:a="ยืนยัน",cancelText:r="ยกเลิก",variant:s="danger",iconName:n="trash"}={}){return new Promise(i=>{const o=document.activeElement,l=document.createElement("div");l.id="accessible-modal-root",l.className="modal-container fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#0d241e]/55 p-4 backdrop-blur-xs";const d={danger:{iconBg:"bg-[#fff0ed] text-[#b64b43]",btnConfirm:"bg-[#b84d45] hover:bg-[#a43e37] text-white"},warning:{iconBg:"bg-[#fff8eb] text-[#b2721a]",btnConfirm:"bg-[#b2721a] hover:bg-[#9a6214] text-white"},primary:{iconBg:"bg-[#eaf5ef] text-primary",btnConfirm:"bg-primary hover:bg-primary-dark text-white"}}[s]||{iconBg:"bg-[#fff0ed] text-[#b64b43]",btnConfirm:"bg-[#b84d45] hover:bg-[#a43e37] text-white"};l.innerHTML=`
      <div role="alertdialog" aria-modal="true" aria-labelledby="confirm-modal-title" aria-describedby="confirm-modal-desc" class="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-2xl">
        <div class="mb-4 flex h-11 w-11 items-center justify-center rounded-xl ${d.iconBg}">
          ${b(n,21)}
        </div>
        <h2 id="confirm-modal-title" class="text-lg font-bold text-ink">${c(e)}</h2>
        <p id="confirm-modal-desc" class="mt-2 text-sm leading-relaxed text-muted">${c(t)}</p>
        <div class="mt-7 flex justify-end gap-2.5">
          <button type="button" id="confirm-modal-cancel" class="min-h-11 rounded-xl border border-line px-4 text-sm font-bold text-ink hover:bg-canvas transition">
            ${c(r)}
          </button>
          <button type="button" id="confirm-modal-confirm" class="min-h-11 rounded-xl px-4 text-sm font-bold transition ${d.btnConfirm}">
            ${c(a)}
          </button>
        </div>
      </div>
    `,document.body.appendChild(l);const u=document.body.style.overflow;document.body.style.overflow="hidden";const m=l.querySelector("#confirm-modal-cancel"),p=l.querySelector("#confirm-modal-confirm"),f=w=>{document.removeEventListener("keydown",x),l.remove(),document.body.style.overflow=u,o&&typeof o.focus=="function"&&o.focus(),i(w)},x=w=>{if(w.key==="Escape")w.preventDefault(),f(!1);else if(w.key==="Tab"){const E=l.querySelector('[role="alertdialog"]');E&&Ua(w,E)}};l.addEventListener("click",w=>{w.target===l&&f(!1)}),m?.addEventListener("click",()=>f(!1)),p?.addEventListener("click",()=>f(!0)),document.addEventListener("keydown",x),setTimeout(()=>{m?.focus()},50)})}const Ee={"super-admin":{label:"ผู้แก้ไขข้อมูล",color:"bg-[#fef2e8] text-[#b25d1a] border-[#f9d4b4]"},viewer:{label:"ผู้ดูข้อมูล",color:"bg-[#f3f0fb] text-[#5a469b] border-[#cdc5ef]"}};function Dr(e){const t=Ee[e]||{label:e,color:"bg-[#f2f4f3] text-[#52665e] border-[#d8e3de]"};return`<span class="inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${t.color}">${c(t.label)}</span>`}let J={loading:!1,error:null,users:[],summary:{},meta:{},roles:[]},C={q:"",role:"all",status:"all",sort:"created_at",direction:"desc",page:1},pa=null;function Ur(){return`
    <div id="user-directory-root" class="w-full min-w-0 max-w-full">
      ${Ma()}
    </div>
  `}function Ma(){const{loading:e,error:t,users:a,summary:r,meta:s}=J,i=ot("users.create")?`<button type="button" data-action="um-open-create" class="inline-flex min-h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-[0_5px_16px_rgba(23,122,103,.16)] transition hover:bg-primary-dark">${b("plus",18)}เพิ่มผู้ใช้งาน</button>`:"";return`
    ${V("การจัดการระบบ","จัดการผู้ใช้งาน","บริหารบัญชีผู้ใช้ สิทธิ์การเข้าถึง และความปลอดภัยของระบบ",i)}
    ${Mr(r)}
    ${Fr()}
    ${e?`<div role="status" aria-live="polite" class="flex items-center justify-center py-16 text-muted text-sm">${b("filter",20,"animate-spin mr-2")} กำลังโหลดข้อมูลผู้ใช้งาน...</div>`:t?`<div role="alert" class="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">${c(t)}</div>`:Ir(a,s)}
  `}function Mr(e){return`
    <section aria-label="สรุปสถิติผู้ใช้" class="mb-6 grid grid-cols-2 divide-x divide-y divide-line overflow-hidden rounded-md border border-line bg-white xl:grid-cols-4 xl:divide-y-0">
      ${[{label:"บัญชีผู้ใช้ทั้งหมด",value:e.total_accounts??"—",icon:"users",bg:"bg-[#e6f4ee]",color:"text-primary"},{label:"ใช้งานอยู่",value:e.active_users??"—",icon:"check",bg:"bg-[#e7f3f8]",color:"text-[#3485a5]"},{label:"ผู้ดูแลระบบ",value:e.administrators??"—",icon:"sparkles",bg:"bg-[#fff3e5]",color:"text-[#bb7934]"},{label:"การยืนยันตัวตน 2FA",value:e.two_factor_enrolled??(e.total_accounts!=null?"พร้อมใช้งาน":"—"),icon:"lock",bg:"bg-[#f3f0fb]",color:"text-[#6b4fb8]"}].map(a=>`
        <div class="p-4 sm:p-5">
          <div class="flex items-center justify-between gap-2">
            <p class="text-xs text-muted">${c(a.label)}</p>
            <div class="flex h-8 w-8 shrink-0 items-center justify-center rounded-sm ${a.bg} ${a.color}">
              ${b(a.icon,16)}
            </div>
          </div>
          <p class="mt-2.5 text-2xl font-bold tabular-nums leading-none text-ink">${c(String(a.value))}</p>
        </div>
      `).join("")}
    </section>
  `}function Fr(){const{q:e,role:t,status:a,sort:r,direction:s}=C,n=[{value:"all",label:"ทุกบทบาท"},...Object.entries(Ee).map(([o,l])=>({value:o,label:l.label}))],i=[{value:"all",label:"ทุกสถานะ"},{value:"active",label:"ใช้งานอยู่"},{value:"inactive",label:"ระงับแล้ว"}];return`
    <section aria-label="ค้นหาและกรองผู้ใช้" class="mb-5 panel-shadow rounded-2xl border border-line bg-white p-4 sm:p-5">
      <div class="flex flex-wrap items-end gap-3">
        <div class="w-full min-w-0 sm:min-w-[200px] sm:flex-1">
          <label for="um-search" class="mb-1.5 block text-xs font-bold text-[#55645F]">ค้นหา</label>
          <div class="relative">
            ${b("search",18,"pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9daf9f]")}
            <input id="um-search" type="search" placeholder="ชื่อหรือชื่อผู้ใช้..." class="field pl-10" value="${c(e)}" data-action="um-search" autocomplete="off">
          </div>
        </div>
        <div class="w-full min-w-0 sm:w-[160px]">
          <label for="um-role" class="mb-1.5 block text-xs font-bold text-[#55645F]">บทบาท</label>
          <select id="um-role" class="field master-native-select" data-action="um-filter-role">
            ${n.map(o=>`<option value="${o.value}"${t===o.value?" selected":""}>${c(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="w-full min-w-0 sm:w-[160px]">
          <label for="um-status" class="mb-1.5 block text-xs font-bold text-[#55645F]">สถานะ</label>
          <select id="um-status" class="field master-native-select" data-action="um-filter-status">
            ${i.map(o=>`<option value="${o.value}"${a===o.value?" selected":""}>${c(o.label)}</option>`).join("")}
          </select>
        </div>
        <div class="w-full min-w-0 sm:w-[180px]">
          <label for="um-sort" class="mb-1.5 block text-xs font-bold text-[#55645F]">เรียงตาม</label>
          <select id="um-sort" class="field master-native-select" data-action="um-filter-sort">
            <option value="created_at:desc"${r==="created_at"&&s==="desc"?" selected":""}>วันที่สร้าง (ใหม่สุด)</option>
            <option value="created_at:asc"${r==="created_at"&&s==="asc"?" selected":""}>วันที่สร้าง (เก่าสุด)</option>
            <option value="name:asc"${r==="name"&&s==="asc"?" selected":""}>ชื่อ (ก–ฮ)</option>
            <option value="name:desc"${r==="name"&&s==="desc"?" selected":""}>ชื่อ (ฮ–ก)</option>
          </select>
        </div>
        <button type="button" data-action="um-clear-filters" class="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-line px-4 text-xs font-semibold text-muted hover:bg-canvas sm:w-auto">ล้างตัวกรอง</button>
      </div>
    </section>
  `}function Ir(e,t){const a=ot("users.update"),r=ot("users.disable"),s=ot("users.update");if(!e.length)return`
      <div class="panel-shadow flex flex-col items-center rounded-2xl border border-line bg-white px-6 py-16 text-center">
        <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#f1f7f2] text-primary">
          ${b("users",27)}
        </div>
        <h3 class="text-base font-bold">ไม่พบผู้ใช้งาน</h3>
        <p class="mt-1 max-w-sm text-sm leading-relaxed text-muted">ลองเปลี่ยนคำค้นหาหรือตัวกรอง หรือเพิ่มผู้ใช้งานใหม่</p>
      </div>
    `;const{current_page:n=1,last_page:i=1,total:o=0,per_page:l=10}=t;return`
    <section aria-labelledby="um-table-title" class="panel-shadow overflow-hidden w-full max-w-full min-w-0 rounded-2xl border border-line bg-white">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
        <div>
          <h2 id="um-table-title" class="text-sm font-bold">รายการผู้ใช้งาน</h2>
          <p class="mt-0.5 text-xs text-muted">พบ ${h(o)} บัญชี</p>
        </div>
      </div>
      <div class="data-table-scroll block overflow-x-auto w-full max-w-full min-w-0">
        <table class="w-full min-w-[680px] text-left text-sm" role="table" aria-label="ตารางผู้ใช้งาน">
          <thead class="bg-[#f9fbf9] text-xs font-semibold text-muted">
            <tr>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">ผู้ใช้งาน</th>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">ชื่อผู้ใช้</th>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">บทบาท</th>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">สถานะ</th>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">วันที่สร้าง</th>
              ${a||r||s?'<th scope="col" class="px-5 py-3.5 whitespace-nowrap text-right">การดำเนินการ</th>':""}
            </tr>
          </thead>
          <tbody class="divide-y divide-[#eef2ee]">
            ${e.map(d=>{const u=d.role??d.roles?.[0]?.name??d.roles?.[0]??"",m=!!d.is_active,p=String(d.id)===String(window.serviceHubUser?.id);return`
                <tr class="transition hover:bg-[#fafcfa]" data-user-id="${c(String(d.id))}">
                  <td class="px-5 py-3.5">
                    <div class="flex items-center gap-3">
                      <span aria-hidden="true" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e0f0e8] text-[13px] font-bold text-primary-dark">
                        ${c(qa(d.name))}
                      </span>
                      <span class="font-semibold text-ink break-words max-w-[160px]">${c(d.name)}</span>
                    </div>
                  </td>
                  <td class="px-5 py-3.5 text-muted font-mono text-xs">${c(d.username)}</td>
                  <td class="px-5 py-3.5">${u?Dr(u):'<span class="text-muted">—</span>'}</td>
                  <td class="px-5 py-3.5">
                    <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${m?"bg-[#eef7f2] text-[#156e3a]":"bg-[#fef2f2] text-[#b91c1c]"}">
                      <span class="h-1.5 w-1.5 rounded-full ${m?"bg-[#22c55e]":"bg-[#ef4444]"}"></span>
                      ${m?"ใช้งานอยู่":"ระงับแล้ว"}
                    </span>
                  </td>
                  <td class="px-5 py-3.5 text-xs text-muted whitespace-nowrap">${P(d.created_at)}</td>
                  ${a||r||s?`
                  <td class="px-5 py-3.5 text-right">
                    <div class="flex items-center justify-end gap-1.5">
                      ${a?`<button type="button" data-action="um-edit-user" data-id="${c(String(d.id))}" class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-semibold text-ink hover:bg-canvas" aria-label="แก้ไข ${c(d.name)}">${b("edit",15)}แก้ไข</button>`:""}
                      ${r&&!p?`<button type="button" data-action="um-toggle-status" data-id="${c(String(d.id))}" data-active="${m?"1":"0"}" data-name="${c(d.name)}" class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-semibold ${m?"text-[#b91c1c] hover:bg-red-50":"text-[#156e3a] hover:bg-[#eef7f2]"}" aria-label="${m?"ระงับ":"เปิดใช้"} ${c(d.name)}">${b(m?"close":"check",15)}${m?"ระงับ":"เปิดใช้"}</button>`:""}
                      ${s&&!p?`<button type="button" data-action="um-reset-password" data-id="${c(String(d.id))}" data-name="${c(d.name)}" class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-semibold text-muted hover:bg-canvas" aria-label="รีเซ็ตรหัสผ่าน ${c(d.name)}">${b("logout",15)}รีเซ็ต</button>`:""}
                      ${r&&!p?`<button type="button" data-action="um-delete-user" data-id="${c(String(d.id))}" data-name="${c(d.name)}" class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-red-200 px-2.5 text-xs font-semibold text-[#b91c1c] hover:bg-red-50" aria-label="ลบบัญชี ${c(d.name)}">${b("trash",15)}ลบ</button>`:""}
                    </div>
                  </td>`:""}
                </tr>
              `}).join("")}
          </tbody>
        </table>
      </div>
      ${i>1?`
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3.5 text-xs text-muted sm:px-6 sm:py-4">
        <span>แสดง ${h((n-1)*l+1)}–${h(Math.min(n*l,o))} จาก ${h(o)} บัญชี</span>
        <div class="flex items-center gap-2">
          <button type="button" data-action="um-page" data-page="${n-1}" class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 py-1.5 ${n===1?"opacity-45 cursor-not-allowed":"hover:bg-canvas"}" ${n===1?'disabled aria-disabled="true"':""}>ก่อนหน้า</button>
          <span class="px-1 font-bold text-ink">${n} / ${i}</span>
          <button type="button" data-action="um-page" data-page="${n+1}" class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 py-1.5 ${n===i?"opacity-45 cursor-not-allowed":"hover:bg-canvas"}" ${n===i?'disabled aria-disabled="true"':""}>ถัดไป</button>
        </div>
      </div>`:""}
    </section>
  `}function Rr(){const e="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!",t=new Uint8Array(16);return crypto.getRandomValues(t),Array.from(t).map(a=>e[a%e.length]).join("")}async function de(e=M){J.loading=!0,J.error=null,fa(e);const t=new URLSearchParams;C.q&&t.set("q",C.q),C.role&&C.role!=="all"&&t.set("role",C.role),C.status&&C.status!=="all"&&t.set("status",C.status),t.set("sort",C.sort),t.set("direction",C.direction),t.set("page",String(C.page)),t.set("per_page","10");try{const a=window.serviceHubUrls?.apiUsers||"/api/users",r=await D(`${a}?${t}`);J.users=r.data??[],J.summary=r.summary??{},J.meta=r.meta??{}}catch(a){J.error=a.message||"ไม่สามารถโหลดข้อมูลผู้ใช้งานได้"}finally{J.loading=!1,fa(e)}}async function Pr(){try{const e=window.serviceHubUrls?.apiRoles||"/api/roles",t=await D(e);J.roles=t.data??[]}catch{J.roles=Object.keys(Ee).map(e=>({name:e}))}}function fa(e=M){const t=document.getElementById("user-directory-root");t&&(t.innerHTML=Ma(),Br(t,e))}function Br(e,t=M){e.querySelector('[data-action="um-search"]')?.addEventListener("input",a=>{clearTimeout(pa),pa=setTimeout(()=>{C.q=a.target.value.trim(),C.page=1,de(t)},300)}),e.querySelector('[data-action="um-filter-role"]')?.addEventListener("change",a=>{C.role=a.target.value,C.page=1,de(t)}),e.querySelector('[data-action="um-filter-status"]')?.addEventListener("change",a=>{C.status=a.target.value,C.page=1,de(t)}),e.querySelector('[data-action="um-filter-sort"]')?.addEventListener("change",a=>{const[r,s]=a.target.value.split(":");C.sort=r,C.direction=s,C.page=1,de(t)}),e.querySelector('[data-action="um-clear-filters"]')?.addEventListener("click",()=>{Object.assign(C,{q:"",role:"all",status:"all",sort:"created_at",direction:"desc",page:1}),de(t)}),e.querySelectorAll('[data-action="um-page"]').forEach(a=>{a.addEventListener("click",()=>{C.page=Number(a.dataset.page),de(t)})}),e.querySelector('[data-action="um-open-create"]')?.addEventListener("click",a=>{Et({mode:"create",trigger:a.currentTarget,toastFn:t})}),e.querySelectorAll('[data-action="um-edit-user"]').forEach(a=>{a.addEventListener("click",r=>{const s=J.users.find(o=>String(o.id)===a.dataset.id);if(!s)return;const n=s.role??s.roles?.[0]?.name??s.roles?.[0]??"",i={...s,role:n};Et({mode:"edit",user:i,trigger:r.currentTarget,toastFn:t})})}),e.querySelectorAll('[data-action="um-reset-password"]').forEach(a=>{a.addEventListener("click",r=>{const s={id:a.dataset.id,name:a.dataset.name};Et({mode:"reset",user:s,trigger:r.currentTarget,toastFn:t})})}),e.querySelectorAll('[data-action="um-toggle-status"]').forEach(a=>{a.addEventListener("click",async()=>{const r=a.dataset.id,s=a.dataset.active==="1",n=a.dataset.name;if(await Ne({title:s?"ยืนยันการระงับการใช้งาน":"ยืนยันการเปิดใช้งาน",message:`คุณต้องการ${s?"ระงับการใช้งาน":"เปิดใช้งาน"}บัญชี "${n}" ใช่หรือไม่? ${s?"ผู้ใช้จะถูกตัดเซสชันการเข้าใช้งานทันที":""}`,confirmText:s?"ระงับการใช้งาน":"เปิดใช้งาน",variant:s?"danger":"primary",iconName:s?"close":"check"})){a.disabled=!0;try{const o=window.serviceHubUrls?.apiUsers||"/api/users";await D(`${o}/${encodeURIComponent(r)}/status`,{method:"PATCH",body:{is_active:!s}}),t(s?"ระงับการใช้งานบัญชีแล้ว":"เปิดใช้งานบัญชีแล้ว"),await de(t)}catch(o){t(o.message||"ไม่สามารถเปลี่ยนสถานะผู้ใช้ได้","error"),a.disabled=!1}}})}),e.querySelectorAll('[data-action="um-delete-user"]').forEach(a=>{a.addEventListener("click",async()=>{if(await Ne({title:"ยืนยันการลบบัญชีถาวร",message:`ลบบัญชี "${a.dataset.name}" ถาวรใช่หรือไม่? งานที่บัญชีนี้บันทึกไว้จะไม่แสดงชื่อผู้บันทึก และไม่สามารถย้อนกลับได้`,confirmText:"ลบบัญชี",variant:"danger",iconName:"trash"})){a.disabled=!0;try{const s=window.serviceHubUrls?.apiUsers||"/api/users",n=await D(`${s}/${encodeURIComponent(a.dataset.id)}`,{method:"DELETE"});t(n?.message||"ลบบัญชีผู้ใช้เรียบร้อยแล้ว"),await de(t)}catch(s){t(s.errors?.user?.[0]||s.message||"ไม่สามารถลบบัญชีผู้ใช้ได้","error"),a.disabled=!1}}})})}function Et({mode:e,user:t=null,trigger:a=null,toastFn:r=M}){const s=e==="reset",n=e==="edit",i=s?`รีเซ็ตรหัสผ่าน — ${c(t?.name)}`:n?"แก้ไขข้อมูลผู้ใช้":"เพิ่มผู้ใช้งานใหม่",o=J.roles.length?J.roles:Object.keys(Ee).map(p=>({name:p})),l=document.createElement("div");l.innerHTML=`
    <div id="drawer-server-error" class="mb-4 hidden rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700" role="alert"></div>
    <form id="um-drawer-form" novalidate class="space-y-4">
      ${s?`
        <div>
          <label for="um-new-password" class="mb-1.5 block text-sm font-semibold text-ink">รหัสผ่านใหม่ <span class="text-red-500">*</span></label>
          <div class="relative">
            <input id="um-new-password" name="password" type="password" autocomplete="new-password" class="field pr-12 font-mono" required minlength="7" aria-describedby="um-password-error">
            <button type="button" data-action="toggle-pwd-visibility" data-target="um-new-password" class="absolute inset-y-0 right-0 flex min-h-11 min-w-11 items-center justify-center rounded-r-xl text-muted transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-primary/20" aria-label="แสดงรหัสผ่าน" aria-pressed="false" aria-controls="um-new-password">
              ${b("eye",18)}
            </button>
          </div>
          <p id="um-password-error" class="mt-1 text-xs text-muted" role="alert">ความยาวอย่างน้อย 7 ตัวอักษร</p>
          <button type="button" id="um-gen-pw-btn" class="mt-2 text-xs font-semibold text-primary hover:underline">สุ่มรหัสผ่านปลอดภัย</button>
        </div>
      `:`
        <div>
          <label for="um-name" class="mb-1.5 block text-sm font-semibold text-ink">ชื่อ-นามสกุล <span class="text-red-500">*</span></label>
          <input id="um-name" name="name" type="text" autocomplete="name" class="field" value="${c(t?.name??"")}" required maxlength="255" aria-describedby="um-name-error">
          <p id="um-name-error" class="mt-1 hidden text-xs text-red-600" role="alert"></p>
        </div>
        ${n?`
        <div>
          <p class="text-xs font-bold text-muted uppercase">ชื่อผู้ใช้</p>
          <p class="mt-1 font-mono text-sm font-bold text-ink">@${c(t?.username??"")}</p>
        </div>`:`
        <div>
          <label for="um-username" class="mb-1.5 block text-sm font-semibold text-ink">ชื่อผู้ใช้ (Username) <span class="text-red-500">*</span></label>
          <input id="um-username" name="username" type="text" autocomplete="username" class="field font-mono" placeholder="3-100 ตัวอักษร (a-z, 0-9, . - _)" required maxlength="100" aria-describedby="um-username-error">
          <p id="um-username-error" class="mt-1 hidden text-xs text-red-600" role="alert"></p>
        </div>`}
        <div>
          <label for="um-drawer-role" class="mb-1.5 block text-sm font-semibold text-ink">บทบาท <span class="text-red-500">*</span></label>
          <select id="um-drawer-role" name="role" class="field master-native-select">
            ${o.map(p=>`<option value="${c(p.name)}"${t?.role===p.name?" selected":""}>${c(Ee[p.name]?.label||p.name)}</option>`).join("")}
          </select>
        </div>
        ${n?"":`
        <div>
          <label for="um-password" class="mb-1.5 block text-sm font-semibold text-ink">รหัสผ่านเริ่มต้น <span class="text-red-500">*</span></label>
          <div class="relative">
            <input id="um-password" name="password" type="password" autocomplete="new-password" class="field pr-12 font-mono" required minlength="7" aria-describedby="um-password-error">
            <button type="button" data-action="toggle-pwd-visibility" data-target="um-password" class="absolute inset-y-0 right-0 flex min-h-11 min-w-11 items-center justify-center rounded-r-xl text-muted transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-primary/20" aria-label="แสดงรหัสผ่าน" aria-pressed="false" aria-controls="um-password">
              ${b("eye",18)}
            </button>
          </div>
          <p id="um-password-error" class="mt-1 text-xs text-muted" role="alert">ความยาวอย่างน้อย 7 ตัวอักษร</p>
          <button type="button" id="um-gen-init-pw-btn" class="mt-2 text-xs font-semibold text-primary hover:underline">สุ่มรหัสผ่านปลอดภัย</button>
        </div>`}
      `}
    </form>
  `;const d=`
    <button type="button" data-action="drawer-close" class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-semibold text-ink hover:bg-canvas">ยกเลิก</button>
    <button type="submit" form="um-drawer-form" id="um-drawer-submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark">
      ${s?"รีเซ็ตรหัสผ่าน":n?"บันทึกการแก้ไข":"สร้างผู้ใช้งาน"}
    </button>
  `;l.querySelectorAll('[data-action="toggle-pwd-visibility"]').forEach(p=>{p.addEventListener("click",()=>{const f=l.querySelector(`#${p.dataset.target}`);if(!f)return;const x=f.type==="password";f.type=x?"text":"password",p.innerHTML=b(x?"eyeOff":"eye",18),p.setAttribute("aria-label",x?"ซ่อนรหัสผ่าน":"แสดงรหัสผ่าน"),p.setAttribute("aria-pressed",String(x))})});const u=()=>{const p=Rr(),f=l.querySelector("#um-password")||l.querySelector("#um-new-password");if(f){f.value=p,f.type="text";const x=l.querySelector(`[data-target="${f.id}"]`);x&&(x.innerHTML=b("eyeOff",18),x.setAttribute("aria-label","ซ่อนรหัสผ่าน"),x.setAttribute("aria-pressed","true"))}};l.querySelector("#um-gen-pw-btn")?.addEventListener("click",u),l.querySelector("#um-gen-init-pw-btn")?.addEventListener("click",u);const m=l.querySelector("#um-drawer-form");m.addEventListener("submit",async p=>{p.preventDefault();const f=document.getElementById("um-drawer-submit"),x=l.querySelector("#drawer-server-error");x.classList.add("hidden"),x.textContent="",l.querySelectorAll('[aria-invalid="true"]').forEach(_=>_.removeAttribute("aria-invalid")),l.querySelectorAll("#um-password-error").forEach(_=>{_.textContent="ความยาวอย่างน้อย 7 ตัวอักษร",_.classList.remove("text-red-600"),_.classList.add("text-muted")}),l.querySelectorAll("#um-name-error, #um-username-error").forEach(_=>{_.textContent="",_.classList.add("hidden")});const w=new FormData(m),E={};e==="create"?(E.name=String(w.get("name")||"").trim(),E.username=String(w.get("username")||"").trim(),E.password=String(w.get("password")||""),E.role=String(w.get("role")||"")):e==="edit"?(E.name=String(w.get("name")||"").trim(),E.role=String(w.get("role")||"")):e==="reset"&&(E.password=String(w.get("password")||"")),f&&(f.disabled=!0,f.classList.add("opacity-60"));try{const _=window.serviceHubUrls?.apiUsers||"/api/users";let B,q;e==="create"?(B=_,q="POST"):e==="edit"?(B=`${_}/${encodeURIComponent(t.id)}`,q="PUT"):(B=`${_}/${encodeURIComponent(t.id)}/reset-password`,q="POST"),await D(B,{method:q,body:E}),ut(),r(e==="create"?"สร้างผู้ใช้งานเรียบร้อยแล้ว":e==="edit"?"บันทึกการแก้ไขแล้ว":"รีเซ็ตรหัสผ่านเรียบร้อยแล้ว"),await de(r)}catch(_){f&&(f.disabled=!1,f.classList.remove("opacity-60")),_.status===422&&_.errors?(Object.entries(_.errors).forEach(([B,q])=>{const U=m.querySelector(`[name="${B}"]`),T=m.querySelector(`#um-${B}-error`);U&&U.setAttribute("aria-invalid","true"),T&&(T.textContent=q[0],T.classList.remove("hidden","text-muted"),T.classList.add("text-red-600"))}),m.querySelector('[aria-invalid="true"]')?.focus()):(x.textContent=_.message||"เกิดข้อผิดพลาดในการบันทึกข้อมูล",x.classList.remove("hidden"))}}),jr({title:i,content:l,footer:d,trigger:a,initialFocusSelector:e==="reset"?"#um-new-password":"#um-name"})}function Hr(e){return setTimeout(()=>{de(M),J.roles.length||Pr()},0),Ur()}const Nr=(e,t)=>Math.round((Date.parse(`${t}T00:00:00Z`)-Date.parse(`${e}T00:00:00Z`))/864e5);function zr(e,t,a,r=28){if(!t||t.available||!t.conflict_date)return e;const s=t.conflict_date;if(s>a)return`${e} · มีรายการใส่ ${P(s)}`;const n=Nr(s,a);return`${e} · ${n>=r?"หมักครบแล้ว":"กำลังหมัก"} ${n} วัน`}function Or(e,t,a,r=28){const s=new Map(t.map(l=>[String(l.id),l]));let n="",i=0;for(const l of e.options){if(!l.value)continue;l.dataset.name||(l.dataset.name=l.textContent.trim());const d=s.get(l.value),u=!!(d&&!d.available);u&&i++,l.disabled=u,l.textContent=zr(l.dataset.name,d,a,r),u&&l.selected&&(n=l.dataset.name)}n&&(e.value="");let o=e.parentElement.querySelector("[data-pit-note]");return o||(o=document.createElement("p"),o.dataset.pitNote="",o.className="mt-1 text-xs text-[#8A4B0B]",o.setAttribute("role","status"),e.after(o)),o.textContent=n?`${n} ไม่ว่างในวันที่เลือก กรุณาเลือกบ่ออื่น`:i?"บ่อสีเทาใส่ไม่ได้ เพราะยังมีสิ่งปฏิกูลอยู่ ต้องปล่อยลงลานทรายก่อน":"",o.hidden=!o.textContent,n}function jt(e){if(!e||e.dataset.module!=="septic-pumpings"||e.dataset.pitBound)return;const t=e.querySelector('select[name="pond_id"]'),a=e.querySelector('[name="service_date"]');if(!t||!a)return;e.dataset.pitBound="1";let r=0;const s=async()=>{const n=a.value;if(!n)return;const i=++r,o=new URLSearchParams({date:n});e.dataset.id&&o.set("except",e.dataset.id);try{const l=await D(`${Ie()}/availability?${o}`);if(i!==r||!e.isConnected)return;Or(t,l.data||[],n,l.meta?.ferment_days||28)}catch{}};a.addEventListener("change",s),s()}const Jt=(e,t)=>{const a=[...new Set(e.fields.map(r=>r.unit).filter(Boolean))];return[`สาย ${pt(e.group)}`,t?.label,a.length?`หน่วย ${a.join(" / ")}`:""].filter(Boolean).join(" · ")};let Fa=[],O={"cleaning-zones":[],"waste-types":[],"drain-work-types":[]};const Dt=new Set,ba=new Set;let mt=null;function Ia(e){Dt.delete(e),O[e]=[]}const xa=e=>Number(String(e.name).replace(/\D/g,""))||0,Vr=e=>e.status==="fermenting"?`หมักอยู่ เหลือ ${h(e.days_left)} วัน`:e.status==="ready"?"หมักครบ 28 วันแล้ว":"ว่าง";async function Zr(e){const t=[...e].sort((a,r)=>xa(a)-xa(r));try{const a=We("fermentation-ponds").replace(/references\/fermentation-ponds.*$/,"ponds"),{data:r=[]}=await D(a),s=new Map(r.map(n=>[String(n.id),n]));return t.map(n=>s.has(String(n.id))?{...n,option_label:`${n.name} · ${Vr(s.get(String(n.id)))}`}:n)}catch{return t}}async function qt(e){const t=[...new Set(e.fields.filter(a=>a.type==="reference").map(a=>a.reference))];for(const a of t)Dt.has(a)||!y(`${a}.view`)||(O[a]=await Sa(We(a)),a==="fermentation-ponds"&&(O[a]=await Zr(O[a])),Dt.add(a))}async function Wr(e,t=new URLSearchParams){const a=te.find(n=>n.id===e);if(!a)throw new Error("Unknown activity module");const r=new URLSearchParams({per_page:"6",page:String(Math.max(1,Number.parseInt(t.get("page"),10)||1))});for(const n of["q","from","to","sort",...a.fields.filter(i=>i.type==="reference").map(i=>i.name)])t.get(n)&&r.set(n,t.get(n));const s=await D(`${He(e)}?${r}`);return Fa=Array.isArray(s.data)?s.data:[],s}function Ra(e,t,a=O){return e?t==null||t===""?e.name==="drain_work_type_id"?"ยังไม่ระบุประเภทงาน":e.name==="service_users_count"?"ไม่ระบุ":"—":e.type==="reference"?c(a[e.reference]?.find(r=>String(r.id)===String(t))?.name||"ไม่พบข้อมูลอ้างอิง"):e.type==="number"||e.type==="integer"?`${h(t)}${e.unit?` ${c(e.unit)}`:""}`:e.type==="date"?P(t):c(t):"—"}const xt=e=>e.type==="number"||e.type==="integer",Kr=e=>xt(e)&&e.unit&&!String(e.label).includes("(")?`${e.label} (${e.unit})`:e.label;function Yr(e,t,a){return xt(e)&&t!==void 0&&t!==null&&t!==""?h(t):Ra(e,t,a)}function Qt(e,t){return t["waste-types"]?.some(a=>String(a.id)===String(e)&&a.code==="WASTE-004")||!1}function Gr(e){if(e?.dataset.module!=="waste-collections")return;const t=e.elements.waste_type_id,a=e.querySelector("[data-hazardous-waste-field]"),r=e.elements.hazardous_waste_name;if(!a||!r)return;const s=t?.selectedOptions[0]?.dataset.code==="WASTE-004";a.hidden=!s,r.disabled=!s,s||(r.value="",r.removeAttribute("aria-invalid"),e.querySelector("#field-hazardous_waste_name-help").textContent="")}function ga(e,t="",a="",r=O){const s=`field-${e.name}`,n=`id="${s}" name="${e.name}" class="field" ${e.required?"required":""} ${a?'aria-invalid="true"':""} aria-describedby="${s}-help"`;let i;if(e.type==="textarea")i=`<textarea ${n} rows="4" maxlength="10000">${c(t)}</textarea>`;else if(e.type==="reference")i=`
      <select ${e.name==="pond_id"?n.replace('class="field"','class="field master-native-select"'):n}>
        <option value="" ${e.required?"disabled":""} ${t?"":"selected"}>${e.required?`เลือก${c(e.label)}`:`ไม่ระบุ${c(e.label)}`}</option>
        ${(r[e.reference]||[]).filter(o=>o.is_active||String(o.id)===String(t)).map(o=>`
          <option value="${c(o.id)}" data-code="${c(o.code||"")}" ${String(t)===String(o.id)?"selected":""}>
            ${c(o.option_label||o.name)}${o.symbol?` (${c(o.symbol)})`:""}
          </option>
        `).join("")}
      </select>
    `;else if(e.type==="select")i=`
      <select ${n}>
        <option value="" disabled ${t?"":"selected"}>ระบุ${c(e.label)}</option>
        ${(e.options||[]).map(o=>`<option value="${c(o)}" ${t===o?"selected":""}>${c(o)}</option>`).join("")}
      </select>
    `;else{const o=e.type==="number"||e.type==="integer",l=e.type==="number"?["distance_km","fee_amount"].includes(e.name)?"0.01":"0.001":"1";i=`<input ${n} type="${o?"number":e.type}" ${o?`step="${l}" min="${e.min??0}"`:""} ${e.type==="text"?`maxlength="${e.name==="project_name"?500:e.name==="remark"?1e3:255}"`:""} value="${c(t)}" placeholder="${e.type==="text"?`ระบุ${c(e.label)}`:""}">`}return`
    <div class="${e.type==="textarea"?"sm:col-span-2":""}">
      <label for="${s}" class="mb-1.5 block text-sm font-semibold text-[#41564c]">
        ${c(e.label)} ${e.required?'<span class="text-[#bf5b53]" aria-label="จำเป็น">*</span>':""}
      </label>
      ${i}
      <p id="${s}-help" class="mt-1.5 min-h-4 text-xs ${a?"text-[#b73c35]":"text-muted"}">
        ${a?c(a):e.unit?`หน่วย: ${c(e.unit)}`:"&nbsp;"}
      </p>
    </div>
  `}function Xr(e,t,a=O){const r=Object.fromEntries(new FormData(e)),s={};return t.fields.forEach(n=>{if(n.wasteTypeCode&&!Qt(r.waste_type_id,a)){r[n.name]=null;return}const i=String(r[n.name]??"").trim();if(r[n.name]=i,n.required&&!i)s[n.name]=`กรุณาระบุ${n.label}`;else if(n.wasteTypeCode&&[...i].length>255)s[n.name]="ชื่อขยะอันตรายต้องไม่เกิน 255 ตัวอักษร";else if(i&&(n.type==="number"||n.type==="integer")){const o=Number(i);(!Number.isFinite(o)||o<(n.min??0)||n.name==="service_users_count"&&o>4294967295||n.type==="integer"&&!Number.isInteger(o))&&(s[n.name]=`กรุณาระบุ${n.label}เป็นจำนวนที่ถูกต้อง`)}else i&&n.type==="date"&&(!/^\d{4}-\d{2}-\d{2}$/.test(i)||Number.isNaN(new Date(`${i}T00:00:00Z`).getTime())||new Date(`${i}T00:00:00Z`).toISOString().slice(0,10)!==i)?s[n.name]="กรุณาระบุวันที่ที่ถูกต้อง":n.type==="reference"&&i&&!a[n.reference]?.some(o=>String(o.id)===i&&(o.is_active||n.name==="drain_work_type_id"&&e.dataset.originalDrainType===i))&&(s[n.name]=`กรุณาเลือก${n.label}จากรายการ`)}),t.fields.some(n=>n.name==="end_date")&&r.end_date&&r.service_date&&r.end_date<r.service_date&&(s.end_date="วันที่สิ้นสุดต้องไม่ก่อนวันเริ่ม"),{data:r,errors:s}}function Jr({module:e,group:t,params:a,records:r=Fa,references:s=O,meta:n=null}){const i=a.get("q")||"",o=a.get("from")||"",l=a.get("to")||"",d=a.get("sort")||"newest",u=6,m=Math.max(0,Number(n?.total??r.length)||0),p=Math.max(1,Number(n?.last_page)||Math.ceil(m/u)||1),f=Math.min(p,Math.max(1,Number(n?.current_page??a.get("page"))||1)),x=r,w=["septic-pumpings","septic-treatments","drain-cleanings"].includes(e.id)?e.fields.filter(v=>v.name!=="service_date"):e.fields.filter(v=>v.name!=="service_date").slice(0,["waste-collections","waterway-cleanings"].includes(e.id)?4:3),E=v=>{const F=new URLSearchParams(a);return F.set("page",String(v)),`#/module/${e.id}?${F}`},_=e.fields.filter(v=>v.type==="reference"&&v.name!=="drain_work_type_id").map(v=>{const F=a.get(v.name)||"";return`
      <div class="w-full min-w-0 sm:w-[170px]">
        <label for="${v.name}-filter" class="mb-1.5 block text-xs font-bold text-[#55645F]">${v.label}</label>
        <select id="${v.name}-filter" name="${v.name}" class="field">
          <option value="">ทั้งหมด</option>
          ${(s[v.reference]||[]).map(ie=>`<option value="${c(ie.id)}" ${F===String(ie.id)?"selected":""}>${c(ie.name)}</option>`).join("")}
        </select>
      </div>
    `}).join("");(o||l||d!=="newest"||e.fields.some(v=>v.type==="reference"&&a.get(v.name)))&&ba.add(e.id);const q=ba.has(e.id),U=[];o&&l?U.push(`ช่วงวันที่ ${P(o)} – ${P(l)}`):o?U.push(`ตั้งแต่วันที่ ${P(o)}`):l&&U.push(`ถึงวันที่ ${P(l)}`),i&&U.push(`ค้นหา "${i}"`),e.fields.filter(v=>v.type==="reference").forEach(v=>{const F=a.get(v.name);if(F){const ie=s[v.reference]?.find(pe=>String(pe.id)===String(F));ie&&U.push(`${v.label}: ${ie.name}`)}});const T=U.length>0,Z=T?`
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfe5d6] bg-[#f0f8f3] px-4 py-3 text-xs sm:text-sm text-[#2b4c3c]" role="region" aria-label="สถานะตัวกรองข้อมูล">
      <div class="flex items-center gap-2">
        ${b("filter",16,"shrink-0 text-primary")}
        <div>
          <span class="font-bold">กำลังกรองข้อมูล:</span>
          <span class="text-[#3c594b]">${c(U.join(" · "))}</span>
          <span class="ml-1 text-xs text-muted font-normal">(${m>0?`พบ ${h(m)} รายการ`:"ไม่พบรายการ"})</span>
        </div>
      </div>
      <a href="#/module/${e.id}" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#b2dac0] bg-white px-3.5 py-1.5 text-xs font-bold text-primary shadow-xs hover:bg-[#ebf5ee]">
        ${b("close",14)}แสดงข้อมูลทั้งหมดทุกช่วงเวลา
      </a>
    </div>
  `:"";return`
    ${V(t?.label||"",e.label,`จัดการข้อมูล${e.short} ค้นหาและกรองรายการตามช่วงวันที่`,y(`${e.id}.create`)?Se("เพิ่มข้อมูล",`#/module/${e.id}/new`):"",_e(e.id),Jt(e,t))}
    <section aria-label="ตัวกรองรายการ" class="panel-shadow mb-5 w-full max-w-full min-w-0 rounded-2xl border border-line bg-white p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-muted">ตัวกรองข้อมูล</h2>
        ${$t({from:o,to:l,formId:"filter-form"})}
      </div>
      <form id="filter-form" data-module="${e.id}" class="flex flex-wrap items-end gap-3">
        <div class="w-full min-w-0 sm:min-w-[180px] sm:flex-1">
          <label for="search" class="mb-1.5 block text-xs font-bold text-[#55645F]">ค้นหา</label>
          <div class="relative">
            ${b("search",18,"pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[#9daf9f]")}
            <input id="search" name="q" class="field pl-10" type="search" placeholder="พิมพ์คำค้นหาแล้วกด Enter..." value="${c(i)}" autocomplete="off">
          </div>
        </div>
        <button type="button" data-action="toggle-mobile-filters" data-module="${e.id}" aria-expanded="${q}" aria-controls="advanced-filters-${e.id}" class="inline-flex min-h-11 w-full items-center justify-between rounded-xl border border-line px-4 text-sm font-semibold text-primary-dark md:hidden">
          ตัวกรองเพิ่มเติม ${b("chevronDown",16,q?"rotate-180":"")}
        </button>
        <div id="advanced-filters-${e.id}" class="${q?"flex":"hidden"} w-full flex-wrap items-end gap-3 md:contents">
          <div class="w-full min-w-0 sm:w-[150px]">
            <label for="date-from" class="mb-1.5 block text-xs font-bold text-[#55645F]">ตั้งแต่วันที่</label>
            <input id="date-from" class="field" type="date" name="from" value="${c(o)}">
          </div>
          <div class="w-full min-w-0 sm:w-[150px]">
            <label for="date-to" class="mb-1.5 block text-xs font-bold text-[#55645F]">ถึงวันที่</label>
            <input id="date-to" class="field" type="date" name="to" value="${c(l)}">
          </div>
          ${_}
          <div class="w-full min-w-0 sm:w-[150px]">
            <label for="sort" class="mb-1.5 block text-xs font-bold text-[#55645F]">เรียงตาม</label>
            <select id="sort" name="sort" class="field">
              <option value="newest" ${d==="newest"?"selected":""}>วันที่ล่าสุด</option>
              <option value="oldest" ${d==="oldest"?"selected":""}>วันที่เก่าสุด</option>
            </select>
          </div>
          <div class="w-full sm:w-auto">
            <a href="#/module/${e.id}" data-action="clear-filters" class="inline-flex min-h-11 w-full items-center justify-center rounded-xl border border-line px-4 text-xs font-semibold text-muted hover:bg-canvas sm:w-auto">ล้างตัวกรอง</a>
          </div>
        </div>
        <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark sm:w-auto">ค้นหา</button>
      </form>
    </section>

    ${Z}

    <section aria-labelledby="records-title" class="panel-shadow overflow-hidden w-full max-w-full min-w-0 rounded-2xl border border-line bg-white">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
        <div>
          <h2 id="records-title" class="text-sm font-bold">รายการข้อมูล</h2>
          <p class="mt-0.5 text-xs text-muted">พบ ${h(m)} รายการ</p>
        </div>
      </div>
      ${x.length?`
      <div class="data-table-scroll block overflow-x-auto w-full max-w-full min-w-0">
        <table class="w-full min-w-[650px] text-left text-sm" role="table">
          <thead class="bg-[#f9fbf9] text-xs font-semibold text-muted">
            <tr>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">${e.fields.find(v=>v.name==="service_date").label}</th>
              ${w.map(v=>`<th scope="col" class="px-5 py-3.5 whitespace-nowrap ${["number","integer"].includes(v.type)?"text-right tabular-nums":""}">${c(Kr(v))}</th>`).join("")}
              <th scope="col" class="keep-nowrap px-5 py-3.5 whitespace-nowrap">ผู้บันทึก</th>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap text-right">ดูข้อมูล</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#eef2ee]">
            ${x.map(v=>`
              <tr class="transition hover:bg-[#fafcfa]">
                <td class="whitespace-nowrap px-5 py-3.5 font-semibold text-ink">${P(v.service_date)}</td>
                ${w.map(F=>`<td class="max-w-[240px] ${["number","integer"].includes(F.type)||F.name==="drain_work_type_id"?"whitespace-normal break-words":"truncate"} ${["number","integer"].includes(F.type)?"text-right tabular-nums":""} px-5 py-3.5 text-[#53675e]">${Yr(F,v[F.name],s)}</td>`).join("")}
                <td class="whitespace-nowrap px-5 py-3.5 text-muted">${c(v.created_by)}</td>
                <td class="whitespace-nowrap px-5 py-3.5 text-right">
                  <a href="#/module/${e.id}/${encodeURIComponent(v.id)}" class="inline-flex items-center gap-1 font-bold text-primary hover:underline">
                    รายละเอียด ${b("arrow",15)}
                  </a>
                </td>
              </tr>
            `).join("")}
          </tbody>
          ${n?.sums&&w.some(xt)?`<tfoot class="list-totals">
            <tr>
              <th scope="row" class="whitespace-nowrap px-5 py-3.5 text-left">รวมตามตัวกรอง <span class="font-normal text-muted">(${h(m)} รายการ)</span></th>
              ${w.map(v=>xt(v)&&n.sums[v.name]!==void 0?`<td class="whitespace-nowrap px-5 py-3.5 text-right tabular-nums"><strong>${h(n.sums[v.name])}</strong>${v.unit?` <span class="text-xs font-normal text-muted">${c(v.unit)}</span>`:""}</td>`:'<td class="px-5 py-3.5"></td>').join("")}
              <td class="px-5 py-3.5"></td><td class="px-5 py-3.5"></td>
            </tr>
          </tfoot>`:""}
        </table>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3.5 text-xs text-muted sm:px-6 sm:py-4">
        <span>แสดง ${h((f-1)*u+1)}–${h(Math.min(f*u,m))} จาก ${h(m)} รายการ</span>
        <div class="flex items-center gap-2">
          <a href="${E(Math.max(1,f-1))}" class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 py-1.5 ${f===1?"pointer-events-none opacity-45":"hover:bg-canvas"}" ${f===1?'aria-disabled="true" tabindex="-1"':""}>ก่อนหน้า</a>
          <span class="px-1 font-bold text-ink">${f} / ${p}</span>
          <a href="${E(Math.min(p,f+1))}" class="inline-flex min-h-11 items-center rounded-lg border border-line px-3 py-1.5 ${f===p?"pointer-events-none opacity-45":"hover:bg-canvas"}" ${f===p?'aria-disabled="true" tabindex="-1"':""}>ถัดไป</a>
        </div>
      </div>`:`
      <div class="flex flex-col items-center px-6 py-14 text-center">
        <div class="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl ${T?"bg-[#fef5e7] text-[#c2782b]":"bg-[#f1f7f2] text-primary"}">${b("empty",27)}</div>
        <h3 class="text-base font-bold text-ink">${T?"ไม่พบรายการข้อมูลตามเงื่อนไขที่เลือก":"ยังไม่มีข้อมูลในหมวดนี้"}</h3>
        <p class="mt-2 max-w-md text-sm leading-relaxed text-muted">
          ${T?`ไม่มีการบันทึกงานบริการ${c(e.short)}${o&&l?` ระหว่างวันที่ ${P(o)} ถึง ${P(l)}`:""} คุณสามารถคลิกปุ่มด้านล่างเพื่อดูข้อมูลทั้งหมดในอดีต หรือเลือกช่วงเวลาอื่น`:`เริ่มต้นด้วยการเพิ่มรายการข้อมูลการดำเนินงานในหมวด${c(e.short)}`}
        </p>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
          ${T?`
            <a href="#/module/${e.id}" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white shadow-sm hover:bg-primary-dark">
              ${b("grid",16)}แสดงข้อมูลทั้งหมดทุกช่วงเวลา
            </a>
          `:""}
          ${y(`${e.id}.create`)?`
            <a href="#/module/${e.id}/new" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl ${T?"border border-line bg-white text-ink hover:bg-canvas":"bg-primary text-white hover:bg-primary-dark"} px-5 text-sm font-bold">
              ${b("plus",16)}เพิ่มข้อมูลใหม่
            </a>
          `:""}
        </div>
      </div>`}
    </section>
  `}function Qr({module:e,group:t,record:a,references:r=O}){return`
    ${V(t?.label||"","รายละเอียดข้อมูล",`ข้อมูล${e.short} วันที่ ${P(a.service_date)}`,`
      <div class="flex flex-wrap gap-2">
        ${y(`${e.id}.update`)?ee("แก้ไข",`#/module/${e.id}/${encodeURIComponent(a.id)}/edit`,"edit"):""}
        ${y(`${e.id}.delete`)?`
          <button type="button" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#eed8d5] bg-white px-4 text-sm font-bold text-[#b45148] hover:bg-[#fff7f6]" data-action="delete-activity" data-module="${e.id}" data-id="${c(a.id)}">
            ${b("trash",17)}ลบรายการ
          </button>`:""}
      </div>
    `,_e(e.id),Jt(e,t))}
    <div class="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      <section class="panel-shadow rounded-2xl border border-line bg-white">
        <div class="border-b border-line px-5 py-5 sm:px-7">
          <h2 class="font-bold">ข้อมูลการดำเนินงาน</h2>
        </div>
        <dl class="grid min-w-0 grid-cols-1 gap-x-8 gap-y-0 p-5 sm:grid-cols-2 sm:p-7">
          ${e.fields.filter(s=>!s.wasteTypeCode||Qt(a.waste_type_id,r)).map(s=>`
            <div class="border-b border-[#edf1ed] py-4">
              <dt class="text-xs font-semibold text-muted">${c(s.label)}</dt>
              <dd class="mt-1.5 break-words text-sm font-bold text-ink">${Ra(s,a[s.name],r)}</dd>
            </div>
          `).join("")}
        </dl>
      </section>
      <aside class="h-fit rounded-2xl border border-line bg-white p-5">
        <h2 class="text-sm font-bold">ประวัติรายการ</h2>
        <div class="mt-5 space-y-5 border-l-2 border-[#d8eadf] pl-4">
          <div>
            <p class="text-xs font-bold text-primary">บันทึกข้อมูล</p>
            <p class="mt-1 text-xs text-muted">${c(a.created_by||"ไม่ระบุ")}</p>
            <p class="mt-0.5 text-xs text-muted">${P(a.created_at)}</p>
          </div>
          <div>
            <p class="text-xs font-bold text-primary">แก้ไขล่าสุด</p>
            <p class="mt-1 text-xs text-muted">${c(a.updated_by||"ไม่ระบุ")}</p>
            <p class="mt-0.5 text-xs text-muted">${P(a.updated_at)}</p>
          </div>
        </div>
        <div class="mt-5 rounded-xl bg-[#f4f8f4] p-3 text-[11px] leading-relaxed text-muted">
          การเปลี่ยนแปลงถูกบันทึกใน Audit Log ของระบบ
        </div>
      </aside>
    </div>
  `}function gt({module:e,group:t,record:a=null,errors:r={},values:s=null,references:n=O}){const i=!!a,o={...s||mt||a||{}},l=[...e.fields];if(e.id==="drain-cleanings"){const u=l.findIndex(p=>p.name==="location"),m=l.findIndex(p=>p.name==="drain_work_type_id");[l[u],l[m]]=[l[m],l[u]]}if(!i&&!o.service_date){const u=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date),m=p=>u.find(f=>f.type===p).value;o.service_date=`${m("year")}-${m("month")}-${m("day")}`}const d=`${i?"แก้ไข":"เพิ่ม"}ข้อมูล${e.short}`;return`
    ${V(t?.label||"",d,i?"ตรวจสอบและแก้ไขรายละเอียดรายการนี้":"กรอกข้อมูลการดำเนินงานให้ครบตามช่องที่กำหนด","",_e(e.id),Jt(e,t))}
    <section class="panel-shadow w-full max-w-full min-w-0 rounded-2xl border border-line bg-white">
      <div class="border-b border-line px-5 py-5 sm:px-7">
        <h2 class="font-bold">รายละเอียดการดำเนินงาน</h2>
        <p class="mt-1 text-xs text-muted">ช่องที่มีเครื่องหมาย * จำเป็นต้องกรอก</p>
      </div>
      <form id="record-form" data-module="${e.id}" data-original-drain-type="${c(a?.drain_work_type_id||"")}" data-id="${a?c(a.id):""}" novalidate class="p-5 sm:p-7">
        <div class="grid min-w-0 grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          ${l.map(u=>{const m=ga(u,o[u.name]??"",r[u.name],n);if(u.name==="drain_work_type_id"&&!(n["drain-work-types"]||[]).some(x=>x.is_active||String(x.id)===String(o[u.name])))return m+'<p class="text-sm text-muted sm:col-span-2">ยังไม่มีประเภทงานที่เลือกได้ กรุณาเพิ่มประเภทก่อนบันทึก'+(y("drain-work-types.create")&&y("drain-work-types.view")?' <a class="underline text-primary" href="#/drain-work-types/new">เพิ่มประเภทงานลอกท่อ</a>':" หรือติดต่อผู้ดูแลประเภทงาน")+"</p>";if(!u.wasteTypeCode)return m;const p=Qt(o.waste_type_id,n),f=ga(u,p?o.hazardous_waste_name??"":"",r.hazardous_waste_name,n).replace('name="hazardous_waste_name"',`name="hazardous_waste_name" ${p?"":"disabled"}`);return`<div class="min-w-0" data-hazardous-waste-field ${p?"":"hidden"}>${f}</div>`}).join("")}
        </div>
        <div class="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
          <a href="${a?`#/module/${e.id}/${encodeURIComponent(a.id)}`:`#/module/${e.id}`}" class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-bold text-[#566a60] hover:bg-canvas">
            ยกเลิก
          </a>
          <button type="submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark">
            ${b("check",18)}${i?"บันทึกการแก้ไข":"บันทึกข้อมูล"}
          </button>
        </div>
      </form>
    </section>
  `}async function es(e,t,{navigate:a=A,showToast:r=M}={}){if(await Ne({title:"ยืนยันการลบรายการ",message:"รายการนี้จะถูกลบออกจากฐานข้อมูลอย่างถาวร คุณต้องการดำเนินการต่อหรือไม่?",confirmText:"ลบรายการ",variant:"danger",iconName:"trash"}))try{const n=`${He(e)}/${t}`;await D(n,{method:"DELETE"}),r("ลบรายการเรียบร้อยแล้ว"),a(`/module/${e}`)}catch(n){r(n.message||"ไม่สามารถลบรายการได้","error")}}async function ts(e){const t=e.dataset.module,a=te.find(i=>i.id===t);if(!a)return;const{data:r,errors:s}=Xr(e,a,O),n=e.dataset.id?{id:e.dataset.id,drain_work_type_id:e.dataset.originalDrainType||null}:null;if(Object.keys(s).length){mt=r;const i=ke.find(d=>d.id===a.group),o=gt({module:a,group:i,record:n,errors:s,values:r,references:O}),l=document.querySelector("#main-content");l&&(l.innerHTML=o),jt(document.getElementById("record-form")),document.querySelector('[aria-invalid="true"]')?.focus();return}try{const i=n?`${He(a.id)}/${n.id}`:He(a.id),l=await D(i,{method:n?"PUT":"POST",body:r});mt=null,A(`/module/${a.id}/${l.data.id}`),M("บันทึกข้อมูลแล้ว")}catch(i){mt=r;const o=i.fieldErrors||Object.fromEntries(Object.entries(i.fields||{}).map(([m,p])=>[m,Array.isArray(p)?p[0]:p]));M(i.message||"ไม่สามารถบันทึกข้อมูลได้","error");const l=ke.find(m=>m.id===a.group),d=gt({module:a,group:l,record:n,errors:o,values:r,references:O}),u=document.querySelector("#main-content");u&&(u.innerHTML=d),jt(document.getElementById("record-form")),document.querySelector('[aria-invalid="true"]')?.focus()}}async function as(e){const t=e.parts[1],a=te.find(o=>o.id===t);if(!a)return'<div class="p-8 text-center text-muted">ไม่พบข้อมูลโมดูลงานบริการ</div>';const r=ke.find(o=>o.id===a.group);if(e.parts.length===2){const[o]=await Promise.all([Wr(t,e.params),qt(a)]);if(!e.isCurrent())return null;const l=Math.max(1,Number.parseInt(e.params.get("page"),10)||1),d=Math.max(1,Number(o.meta?.last_page)||1);if(Number(o.meta?.total)>0&&l>d){const u=new URLSearchParams(e.params);return u.set("page",String(d)),A(`/module/${t}?${u}`),null}return Jr({module:a,group:r,params:e.params,records:o.data,references:O,meta:o.meta})}if(e.parts.length===3&&e.parts[2]==="new")return y(`${a.id}.create`)?(await qt(a),gt({module:a,group:r,record:null,references:O})):'<div class="p-8 text-center text-red-600">ไม่มีสิทธิ์สร้างข้อมูลในหมวดนี้</div>';const s=decodeURIComponent(e.parts[2]||"");let n;try{[n]=await Promise.all([D(`${He(t)}/${encodeURIComponent(s)}`),qt(a)])}catch(o){if(o.status===404)return'<div class="p-8 text-center text-muted">ไม่พบรายการข้อมูลที่ต้องการ</div>';throw o}if(!e.isCurrent())return null;const i=n.data;return e.parts.length===4&&e.parts[3]==="edit"?y(`${a.id}.update`)?gt({module:a,group:r,record:i,references:O}):'<div class="p-8 text-center text-red-600">ไม่มีสิทธิ์แก้ไขข้อมูลในหมวดนี้</div>':Qr({module:a,group:r,record:i,references:O})}const ge="#/drain-work-types",Ut=e=>y(`drain-work-types.${e}`);function rs(e,t){const a=(e.get("q")||"").trim(),r=t.filter(o=>`${o.code} ${o.name}`.toLocaleLowerCase("th-TH").includes(a.toLocaleLowerCase("th-TH"))).sort((o,l)=>o.code.localeCompare(l.code,"th",{numeric:!0})),s=Math.max(1,Math.ceil(r.length/10)),n=Math.min(s,Math.max(1,parseInt(e.get("page"),10)||1)),i=o=>`${ge}?${new URLSearchParams({...a?{q:a}:{},page:String(o)})}`;return`${V("ข้อมูลพื้นฐาน","ประเภทงานลอกท่อ","จัดการรหัสและชื่อประเภทงานลอกท่อระบายน้ำ",Ut("create")?Se("เพิ่มประเภท",ge+"/new"):"")}
    <section class="panel-shadow mb-5 rounded-xl border border-line bg-white p-4 sm:p-6">
      <form id="drainType-filter" class="flex min-w-0 flex-wrap items-end gap-3">
        <label class="w-full min-w-0 max-w-[400px] text-sm" for="drainType-search">ค้นหา<input id="drainType-search" class="field mt-1" type="search" name="q" value="${c(a)}" placeholder="ค้นหารหัสหรือชื่อประเภท"></label>
        <button class="min-h-11 rounded-xl bg-primary px-5 text-white">ค้นหา</button>${ee("ล้างตัวกรอง",ge)}
      </form>
    </section>
    <section class="panel-shadow min-w-0 rounded-xl border border-line bg-white p-4 sm:p-6"><h2>รายการประเภท</h2><p class="text-sm text-muted">พบ ${h(r.length)} รายการ</p>
      ${r.length?r.slice((n-1)*10,n*10).map(o=>`<a class="flex min-w-0 flex-wrap items-center gap-3 border-b border-line py-4" href="${ge}/${encodeURIComponent(o.id)}"><span class="max-w-full break-words text-primary">${c(o.code)}</span><span class="min-w-0 flex-1 break-words">${c(o.name)}</span><span class="text-sm text-muted">${o.is_active?"ใช้งาน":"ระงับใช้งาน"} · ใช้ ${h(o.usage_count)} รายการ</span></a>`).join(""):'<p class="py-8 text-muted">ไม่พบประเภทงานลอกท่อ เพิ่มประเภทก่อนบันทึกงานใหม่ หรือเปลี่ยนคำค้นหา</p>'}
      <nav aria-label="แบ่งหน้าประเภทงาน" class="mt-4 flex flex-wrap items-center gap-3">${n>1?ee("ก่อนหน้า",i(n-1)):""}<span>${n} / ${s}</span>${n<s?ee("ถัดไป",i(n+1)):""}</nav>
    </section>`}function Mt(e=null,t={},a=e||{}){return`${V("ข้อมูลพื้นฐาน",e?"แก้ไขประเภทงานลอกท่อ":"เพิ่มประเภทงานลอกท่อ","กำหนดรหัส ชื่อ และสถานะสำหรับเลือกในฟอร์มงานลอกท่อ")}
    <section class="panel-shadow max-w-2xl rounded-xl border border-line bg-white p-4 sm:p-6"><form id="drainType-form" data-id="${c(e?.id||"")}" novalidate>
      <div class="grid min-w-0 gap-4 sm:grid-cols-2">${[["code","รหัสประเภท",50],["name","ชื่อประเภท",255]].map(([r,s,n])=>`<div class="min-w-0"><label for="drainType-${r}" class="text-sm">${s} *</label><input class="field mt-1" id="drainType-${r}" name="${r}" maxlength="${n}" required value="${c(a[r]||"")}" aria-describedby="drainType-${r}-error" ${t[r]?'aria-invalid="true"':""}><p id="drainType-${r}-error" class="text-sm text-red-700">${c(t[r]||"")}</p></div>`).join("")}</div>
      <label class="my-4 flex min-h-11 items-center gap-2"><input type="checkbox" name="is_active" ${a.is_active!==!1?"checked":""}>เปิดใช้งาน</label>
      <div class="flex flex-wrap gap-3">${ee("ยกเลิก",e?`${ge}/${encodeURIComponent(e.id)}`:ge)}<button class="min-h-11 rounded-xl bg-primary px-5 text-white">บันทึกข้อมูล</button></div>
    </form></section>`}function ss(e){return`${V("ข้อมูลพื้นฐาน",e.name,"รายละเอียดประเภทงานลอกท่อ",Ut("update")?ee("แก้ไข",`${ge}/${encodeURIComponent(e.id)}/edit`):"")}
    <section class="panel-shadow min-w-0 rounded-xl border border-line bg-white p-4 sm:p-6"><dl class="grid min-w-0 gap-4 sm:grid-cols-2">${[["รหัสประเภท",e.code],["ชื่อประเภท",e.name],["สถานะ",e.is_active?"ใช้งาน":"ระงับใช้งาน"],["จำนวนงานที่ใช้งาน",h(e.usage_count)+" รายการ"]].map(([t,a])=>`<div class="min-w-0"><dt class="text-sm text-muted">${t}</dt><dd class="break-words">${c(a)}</dd></div>`).join("")}</dl>
      ${e.referenced_count?'<p class="mt-4 text-sm text-muted">มีงานอ้างอิงรวมถึงรายการที่ลบแล้ว จึงลบประเภทไม่ได้ สามารถแก้ไขเป็นระงับใช้งานได้</p>':""}
      <div class="mt-4 flex flex-wrap gap-3">${ee("กลับรายการ",ge)}${Ut("delete")?`<button class="min-h-11 rounded-xl border border-line px-4 text-red-700" data-action="delete-reference" data-type="drain-work-types" data-id="${c(e.id)}" data-name="${c(e.name)}" data-usage="${h(e.referenced_count).replaceAll(",","")}">ลบประเภท</button>`:""}</div>
    </section>`}let ze=[],Oe=[],ht=[];const Pa=new Set;async function kt(e){if(!y(`${e}.view`))return;const t=await Sa(We(e));e==="cleaning-zones"&&(ze=t),e==="waste-types"&&(Oe=t),e==="drain-work-types"&&(ht=t),Pa.add(e)}function Ba(e){return Number(e.usage_count)||0}function Ha(e){return Number(e.usage_count)||0}function ns({params:e,zones:t=ze}){const a=(e.get("q")||"").trim().toLocaleLowerCase("th-TH"),r=e.get("sort")==="name"?"name":"code",s=e.get("status")||"all",n=10,i=t.filter(m=>!a||(m.code+" "+m.name).toLocaleLowerCase("th-TH").includes(a)).filter(m=>s==="all"?!0:s==="active"?m.is_active:!m.is_active).sort((m,p)=>String(m[r]).localeCompare(String(p[r]),"th",{numeric:!0})),o=Math.max(1,Math.ceil(i.length/n)),l=Math.min(o,Math.max(1,Number.parseInt(e.get("page"),10)||1)),d=i.slice((l-1)*n,l*n),u=m=>{const p=new URLSearchParams;return e.get("q")&&p.set("q",e.get("q")),s!=="all"&&p.set("status",s),r!=="code"&&p.set("sort",r),m>1&&p.set("page",String(m)),"#/cleaning-zones"+(p.size?"?"+p:"")};return`
    ${V("ข้อมูลพื้นฐาน","เขตรักษาความสะอาด","จัดการรหัสและชื่อเขตสำหรับรายการล้างทำความสะอาดถนน",Se("เพิ่มเขต","#/cleaning-zones/new"))}
    <section class="panel-shadow mb-5 rounded-2xl border border-line bg-white p-4 sm:p-6">
      <form id="zone-filter" class="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_160px_160px_auto_auto] sm:items-end">
        <div>
          <label for="zone-search" class="mb-1.5 block text-sm font-semibold">ค้นหา</label>
          <input id="zone-search" name="q" type="search" class="field" placeholder="พิมพ์ค้นหาทันที..." value="${c(e.get("q")||"")}" data-action="live-filter" autocomplete="off">
        </div>
        <div>
          <label for="zone-status" class="mb-1.5 block text-sm font-semibold">สถานะ</label>
          <select id="zone-status" name="status" class="field master-native-select" data-action="live-filter">
            <option value="all" ${s==="all"?"selected":""}>ทุกสถานะ</option>
            <option value="active" ${s==="active"?"selected":""}>ใช้งานอยู่</option>
            <option value="inactive" ${s==="inactive"?"selected":""}>ระงับแล้ว</option>
          </select>
        </div>
        <div>
          <label for="zone-sort" class="mb-1.5 block text-sm font-semibold">เรียงตาม</label>
          <select id="zone-sort" name="sort" class="field master-native-select" data-action="live-filter">
            <option value="code" ${r==="code"?"selected":""}>รหัสเขต</option>
            <option value="name" ${r==="name"?"selected":""}>ชื่อเขต</option>
          </select>
        </div>
        <button type="submit" class="min-h-11 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark">ค้นหา</button>
        <a href="#/cleaning-zones" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-4 text-xs font-semibold text-muted hover:bg-canvas">ล้างตัวกรอง</a>
      </form>
    </section>

    <section class="panel-shadow min-w-0 overflow-hidden rounded-2xl border border-line bg-white">
      <div class="border-b border-line px-4 py-4 sm:px-6">
        <h2 class="text-sm font-bold">รายการเขต</h2>
        <p class="mt-1 text-xs text-muted">พบ ${h(i.length)} รายการ</p>
      </div>
      ${d.length?`
      <div class="divide-y divide-[#edf1ed]">
        ${d.map(m=>`
          <a class="flex min-w-0 items-center gap-3 px-4 py-4 hover:bg-[#f8fbf8] sm:px-6" href="#/cleaning-zones/${encodeURIComponent(m.id)}">
            <span class="shrink-0 rounded-lg bg-[#e9f5ef] px-2.5 py-1 text-xs font-bold text-primary-dark">${c(m.code)}</span>
            <span class="min-w-0 flex-1 break-words text-sm font-semibold">${c(m.name)}</span>
            <span class="hidden text-xs text-muted sm:inline">ใช้ในงานล้างถนน ${h(Ba(m))} รายการ</span>
            ${b("chevron",16,"shrink-0 text-muted")}
          </a>
        `).join("")}
      </div>`:`
      <div class="px-5 py-14 text-center">
        <h3 class="font-bold">ไม่พบเขตรักษาความสะอาด</h3>
        <p class="mt-2 text-sm text-muted">${a?"ลองเปลี่ยนคำค้นหา หรือแสดงทั้งหมด":"เริ่มต้นด้วยการเพิ่มเขต"}</p>
        <div class="mt-5">${a?ee("แสดงทั้งหมด","#/cleaning-zones"):Se("เพิ่มเขต","#/cleaning-zones/new")}</div>
      </div>`}
      ${i.length?`
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs text-muted sm:px-6">
        <span>แสดง ${h((l-1)*n+1)}–${h(Math.min(l*n,i.length))} จาก ${h(i.length)} รายการ</span>
        <div class="flex items-center gap-2">
          <a class="min-h-11 rounded-lg border border-line px-3 py-3 ${l===1?"pointer-events-none opacity-45":""}" href="${u(l-1)}" ${l===1?'aria-disabled="true" tabindex="-1"':""}>ก่อนหน้า</a>
          <span class="font-bold text-ink">${l} / ${o}</span>
          <a class="min-h-11 rounded-lg border border-line px-3 py-3 ${l===o?"pointer-events-none opacity-45":""}" href="${u(l+1)}" ${l===o?'aria-disabled="true" tabindex="-1"':""}>ถัดไป</a>
        </div>
      </div>`:""}
    </section>
  `}function is({zone:e}){const t=Ba(e),a=Number(e.referenced_count)||0;return`
    ${V("ข้อมูลพื้นฐาน",e.name,"รายละเอียดเขตรักษาความสะอาด",`
      <div class="flex flex-wrap gap-2">
        ${ee("แก้ไข",`#/cleaning-zones/${encodeURIComponent(e.id)}/edit`,"edit")}
        <button type="button" class="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#eed8d5] bg-white px-4 py-2.5 text-sm font-bold text-[#b45148] hover:bg-[#fff7f6] sm:w-auto" data-action="delete-reference" data-type="cleaning-zones" data-id="${c(e.id)}" data-name="${c(e.name)}" data-usage="${a}">
          ${b("trash",17)}<span>ลบเขต</span>
        </button>
      </div>
    `)}
    <section class="panel-shadow rounded-2xl border border-line bg-white p-5 sm:p-7">
      <h2 class="text-base font-bold">ข้อมูลเขต</h2>
      <dl class="mt-4 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <dt class="text-xs font-semibold text-muted">รหัสเขต</dt>
          <dd class="mt-1 break-words font-bold">${c(e.code)}</dd>
        </div>
        <div>
          <dt class="text-xs font-semibold text-muted">ชื่อเขต</dt>
          <dd class="mt-1 break-words font-bold">${c(e.name)}</dd>
        </div>
        <div>
          <dt class="text-xs font-semibold text-muted">รายการล้างถนนที่ใช้เขตนี้</dt>
          <dd class="mt-1 font-bold">${h(t)} รายการ</dd>
        </div>
      </dl>
      ${a?'<p class="mt-6 rounded-xl border border-[#d7eadd] bg-[#EEF2EF] p-4 text-sm text-primary-dark">เขตนี้ยังมีรายการล้างถนนอ้างอิงอยู่ รวมถึงรายการที่ลบออกจากหน้าจอ จึงไม่สามารถลบเขตได้</p>':""}
    </section>
  `}function Ft(e=null,t={},a=e||{}){const s=!!e?"แก้ไขเขตรักษาความสะอาด":"เพิ่มเขตรักษาความสะอาด",n=(i,o,l)=>`
    <div>
      <label class="mb-1.5 block text-sm font-semibold" for="zone-${i}">
        ${c(o)} <span class="text-[#b4473e]" aria-label="จำเป็น">*</span>
      </label>
      <input class="field" id="zone-${i}" name="${i}" type="text" maxlength="${l}" required value="${c(a[i]||"")}" aria-describedby="zone-${i}-error" ${t[i]?'aria-invalid="true"':""}>
      <p id="zone-${i}-error" class="mt-1.5 min-h-4 text-xs text-[#b4473e]">${c(t[i]||"")}</p>
    </div>
  `;return`
    ${V("ข้อมูลพื้นฐาน",s,"กรอกรหัสและชื่อเขตเพื่อใช้ในฟอร์มล้างทำความสะอาดถนน")}
    <section class="panel-shadow max-w-2xl rounded-2xl border border-line bg-white p-5 sm:p-7">
      <form id="zone-form" data-id="${c(e?.id||"")}" novalidate>
        <div class="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          ${n("code","รหัสเขต",50)}
          ${n("name","ชื่อเขต",255)}
        </div>
        <div class="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
          <a class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-bold" href="${e?`#/cleaning-zones/${encodeURIComponent(e.id)}`:"#/cleaning-zones"}">
            ยกเลิก
          </a>
          <button type="submit" class="min-h-11 rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark">
            บันทึกข้อมูล
          </button>
        </div>
      </form>
    </section>
  `}function os({params:e,wasteTypes:t=Oe}){const a=(e.get("q")||"").trim().toLocaleLowerCase("th-TH"),r=10,s=t.filter(d=>!a||(d.code+" "+d.name).toLocaleLowerCase("th-TH").includes(a)).sort((d,u)=>String(d.code).localeCompare(String(u.code),"th",{numeric:!0})),n=Math.max(1,Math.ceil(s.length/r)),i=Math.min(n,Math.max(1,Number.parseInt(e.get("page"),10)||1)),o=s.slice((i-1)*r,i*r),l=d=>{const u=new URLSearchParams;return e.get("q")&&u.set("q",e.get("q")),d>1&&u.set("page",String(d)),"#/waste-types"+(u.size?"?"+u:"")};return`
    ${V("ข้อมูลพื้นฐาน","ประเภทขยะมูลฝอย","จัดการรหัสและชื่อประเภทสำหรับรายการมูลฝอย",Se("เพิ่มประเภท","#/waste-types/new"))}
    <section class="panel-shadow mb-5 rounded-2xl border border-line bg-white p-4 sm:p-6">
      <form id="wasteType-filter" class="flex min-w-0 flex-wrap items-end justify-start gap-3">
        <div class="w-full min-w-0 max-w-[400px]">
          <label for="wasteType-search" class="mb-1.5 block text-sm font-semibold">ค้นหา</label>
          <input id="wasteType-search" name="q" type="search" class="field" placeholder="พิมพ์ค้นหาทันที..." value="${c(e.get("q")||"")}" data-action="live-filter" autocomplete="off">
        </div>
        <button type="submit" class="min-h-11 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark">ค้นหา</button>
        <a href="#/waste-types" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-4 text-xs font-semibold text-muted hover:bg-canvas">ล้างตัวกรอง</a>
      </form>
    </section>

    <section class="panel-shadow min-w-0 overflow-hidden rounded-2xl border border-line bg-white">
      <div class="border-b border-line px-4 py-4 sm:px-6">
        <h2 class="text-sm font-bold">รายการประเภท</h2>
        <p class="mt-1 text-xs text-muted">พบ ${h(s.length)} รายการ</p>
      </div>
      ${o.length?`
      <div class="divide-y divide-[#edf1ed]">
        ${o.map(d=>`
          <a class="flex min-w-0 items-center gap-3 px-4 py-4 hover:bg-[#f8fbf8] sm:px-6" href="#/waste-types/${encodeURIComponent(d.id)}">
            <span class="shrink-0 rounded-lg bg-[#e9f5ef] px-2.5 py-1 text-xs font-bold text-primary-dark">${c(d.code)}</span>
            <span class="min-w-0 flex-1 break-words text-sm font-semibold">${c(d.name)}</span>
            <span class="hidden text-xs text-muted sm:inline">ใช้ในงานบริหารจัดการมูลฝอย ${h(Ha(d))} รายการ</span>
            ${b("chevron",16,"shrink-0 text-muted")}
          </a>
        `).join("")}
      </div>`:`
      <div class="px-5 py-14 text-center">
        <h3 class="font-bold">ไม่พบประเภทขยะมูลฝอย</h3>
        <p class="mt-2 text-sm text-muted">${a?"ลองเปลี่ยนคำค้นหา หรือแสดงทั้งหมด":"เริ่มต้นด้วยการเพิ่มประเภท"}</p>
        <div class="mt-5">${a?ee("แสดงทั้งหมด","#/waste-types"):Se("เพิ่มประเภท","#/waste-types/new")}</div>
      </div>`}
      ${s.length?`
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3 text-xs text-muted sm:px-6">
        <span>แสดง ${h((i-1)*r+1)}–${h(Math.min(i*r,s.length))} จาก ${h(s.length)} รายการ</span>
        <div class="flex items-center gap-2">
          <a class="min-h-11 rounded-lg border border-line px-3 py-3 ${i===1?"pointer-events-none opacity-45":""}" href="${l(i-1)}" ${i===1?'aria-disabled="true" tabindex="-1"':""}>ก่อนหน้า</a>
          <span class="font-bold text-ink">${i} / ${n}</span>
          <a class="min-h-11 rounded-lg border border-line px-3 py-3 ${i===n?"pointer-events-none opacity-45":""}" href="${l(i+1)}" ${i===n?'aria-disabled="true" tabindex="-1"':""}>ถัดไป</a>
        </div>
      </div>`:""}
    </section>
  `}function ls({wasteType:e}){const t=Ha(e),a=Number(e.referenced_count)||0;return`
    ${V("ข้อมูลพื้นฐาน",e.name,"รายละเอียดประเภทขยะมูลฝอย",`
      <div class="flex flex-wrap gap-2">
        ${ee("แก้ไข",`#/waste-types/${encodeURIComponent(e.id)}/edit`,"edit")}
        <button type="button" class="inline-flex min-h-11 w-full items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#eed8d5] bg-white px-4 py-2.5 text-sm font-bold text-[#b45148] hover:bg-[#fff7f6] sm:w-auto" data-action="delete-reference" data-type="waste-types" data-id="${c(e.id)}" data-name="${c(e.name)}" data-usage="${a}">
          ${b("trash",17)}<span>ลบประเภท</span>
        </button>
      </div>
    `)}
    <section class="panel-shadow rounded-2xl border border-line bg-white p-5 sm:p-7">
      <h2 class="text-base font-bold">ข้อมูลประเภท</h2>
      <dl class="mt-4 grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <dt class="text-xs font-semibold text-muted">รหัสประเภท</dt>
          <dd class="mt-1 break-words font-bold">${c(e.code)}</dd>
        </div>
        <div>
          <dt class="text-xs font-semibold text-muted">ชื่อประเภท</dt>
          <dd class="mt-1 break-words font-bold">${c(e.name)}</dd>
        </div>
        <div>
          <dt class="text-xs font-semibold text-muted">รายการมูลฝอยที่ใช้ประเภทนี้</dt>
          <dd class="mt-1 font-bold">${h(t)} รายการ</dd>
        </div>
      </dl>
      ${a?'<p class="mt-6 rounded-xl border border-[#d7eadd] bg-[#EEF2EF] p-4 text-sm text-primary-dark">ประเภทนี้ยังมีรายการมูลฝอยอ้างอิงอยู่ รวมถึงรายการที่ลบออกจากหน้าจอ จึงไม่สามารถลบประเภทได้</p>':""}
    </section>
  `}function It(e=null,t={},a=e||{}){const s=!!e?"แก้ไขประเภทขยะมูลฝอย":"เพิ่มประเภทขยะมูลฝอย",n=(i,o,l)=>`
    <div>
      <label class="mb-1.5 block text-sm font-semibold" for="wasteType-${i}">
        ${c(o)} <span class="text-[#b4473e]" aria-label="จำเป็น">*</span>
      </label>
      <input class="field" id="wasteType-${i}" name="${i}" type="text" maxlength="${l}" required value="${c(a[i]||"")}" aria-describedby="wasteType-${i}-error" ${t[i]?'aria-invalid="true"':""}>
      <p id="wasteType-${i}-error" class="mt-1.5 min-h-4 text-xs text-[#b4473e]">${c(t[i]||"")}</p>
    </div>
  `;return`
    ${V("ข้อมูลพื้นฐาน",s,"กรอกรหัสและชื่อประเภทเพื่อใช้ในฟอร์มงานบริหารจัดการมูลฝอย")}
    <section class="panel-shadow max-w-2xl rounded-2xl border border-line bg-white p-5 sm:p-7">
      <form id="wasteType-form" data-id="${c(e?.id||"")}" novalidate>
        <div class="grid min-w-0 grid-cols-1 gap-5 sm:grid-cols-2">
          ${n("code","รหัสประเภท",50)}
          ${n("name","ชื่อประเภท",255)}
        </div>
        <div class="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
          <a class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-bold" href="${e?`#/waste-types/${encodeURIComponent(e.id)}`:"#/waste-types"}">
            ยกเลิก
          </a>
          <button type="submit" class="min-h-11 rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark">
            บันทึกข้อมูล
          </button>
        </div>
      </form>
    </section>
  `}async function ds(e,t,a,r,{navigate:s=A,showToast:n=M,refreshData:i=kt}={}){if(r>0){n(`ไม่สามารถลบ "${a}" ได้เนื่องจากมีข้อมูลงานบริการที่อ้างอิงอยู่`,"error");return}const o=e==="cleaning-zones"?"เขต":e==="drain-work-types"?"ประเภทงานลอกท่อ":"ประเภทขยะ";if(await Ne({title:`ยืนยันการลบ${o}`,message:`คุณต้องการลบ "${a}" ออกจากระบบใช่หรือไม่?`,confirmText:`ลบ${o}`,variant:"danger",iconName:"trash"}))try{const d=`${We(e)}/${t}`;await D(d,{method:"DELETE"}),n(`ลบ${o}เรียบร้อยแล้ว`),await i(e),Ia(e),s(`/${e}`)}catch(d){n(d.message||`ไม่สามารถลบ${o}ได้`,"error")}}async function Lt(e,t){const a=e.dataset.id,r=Object.fromEntries(new FormData(e));r.is_active=e.elements.namedItem("is_active")?.checked??!0;try{const s=`${We(t)}${a?`/${a}`:""}`,n=await D(s,{method:a?"PUT":"POST",body:r});await kt(t),Ia(t),A(`/${t}/${n.data.id}`),M("บันทึกข้อมูลแล้ว")}catch(s){M(s.message||"เกิดข้อผิดพลาดในการบันทึกข้อมูล","error");const n=s.fieldErrors||Object.fromEntries(Object.entries(s.fields||{}).map(([u,m])=>[u,Array.isArray(m)?m[0]:m])),o=(t==="drain-work-types"?ht:t==="cleaning-zones"?ze:Oe).find(u=>String(u.id)===a)||null,l=t==="drain-work-types"?Mt(o,n,r):t==="cleaning-zones"?Ft(o,n,r):It(o,n,r),d=document.querySelector("#main-content");d&&(d.innerHTML=l)}}async function At(e,t){if(Pa.has(e)||await kt(e),e==="drain-work-types"){if(t.parts.length===1)return rs(t.params,ht);if(t.parts[1]==="new")return y(e+".create")?Mt():'<p role="alert">คุณไม่มีสิทธิ์เพิ่มประเภทงาน</p>';const i=ht.find(o=>String(o.id)===decodeURIComponent(t.parts[1]));return i?t.parts[2]==="edit"?y(e+".update")?Mt(i):'<p role="alert">คุณไม่มีสิทธิ์แก้ไขประเภทงาน</p>':ss(i):"<p>ไม่พบประเภทงานที่ต้องการ</p>"}const a=e==="cleaning-zones",r=a?ze:Oe;if(t.parts.length===1)return a?ns({params:t.params,zones:ze}):os({params:t.params,wasteTypes:Oe});if(t.parts.length===2&&t.parts[1]==="new")return a?Ft():It();const s=decodeURIComponent(t.parts[1]||""),n=r.find(i=>String(i.id)===s);return n?t.parts.length===3&&t.parts[2]==="edit"?a?Ft(n):It(n):a?is({zone:n}):ls({wasteType:n}):'<div class="p-8 text-center text-muted">ไม่พบข้อมูลอ้างอิงที่ต้องการ</div>'}function cs(){const e=window.serviceHubUser||{},t=qa(e.name||e.username||"U"),a=e.roles||[],r=a[0]||"viewer",s=Ee[r]||{label:r,color:"border-gray-200 bg-gray-50 text-gray-700"};return`
    ${V("โปรไฟล์ส่วนบุคคล","ข้อมูลบัญชีของฉัน","จัดการชื่อที่แสดงและเปลี่ยนรหัสผ่านสำหรับเข้าใช้งานระบบ")}
    <div class="grid gap-6 lg:grid-cols-2">
      <!-- Card 1: ข้อมูลบัญชีและแก้ไขชื่อ -->
      <section class="panel-shadow rounded-2xl border border-line bg-white p-5 sm:p-7 flex flex-col justify-between" aria-labelledby="profile-info-heading">
        <div>
          <div class="flex items-center gap-4 pb-6 border-b border-line">
            <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-md bg-[#0A2A25] text-lg font-bold text-white">
              ${c(t)}
            </div>
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2">
                <h2 id="profile-info-heading" class="text-lg font-bold text-ink truncate">${c(e.name||e.username)}</h2>
                <span class="inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${s.color}">
                  ${c(s.label)}
                </span>
                <span class="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                  ${b("check",12)} ใช้งานอยู่
                </span>
              </div>
              <p class="text-xs text-muted mt-1">ชื่อผู้ใช้: @${c(e.username)}</p>
            </div>
          </div>

          <form id="profile-name-form" class="mt-6 space-y-4" novalidate>
            <div>
              <label for="profile-username" class="mb-1 block text-sm font-semibold text-ink">ชื่อผู้ใช้ (Username)</label>
              <input id="profile-username" type="text" class="field w-full bg-[#f8faf8] text-muted cursor-not-allowed border-dashed" value="${c(e.username)}" readonly disabled>
              <p class="mt-1 text-[11px] text-muted">ชื่อผู้ใช้ถูกกำหนดโดยผู้ดูแลระบบและไม่สามารถเปลี่ยนแปลงได้</p>
            </div>

            <div>
              <label for="profile-name" class="mb-1 block text-sm font-semibold text-ink">ชื่อ-นามสกุลที่แสดง (Display Name) <span class="text-red-500">*</span></label>
              <input id="profile-name" name="name" type="text" required maxlength="255" class="field w-full" value="${c(e.name||"")}" placeholder="กรอกชื่อ-นามสกุลของคุณ">
              <p id="profile-name-error" class="mt-1 text-xs text-red-600 hidden" role="alert"></p>
            </div>

            <div>
              <label class="mb-1 block text-sm font-semibold text-ink">บทบาทหน้าที่ (Roles)</label>
              <div class="flex flex-wrap gap-1.5 pt-1">
                ${a.map(n=>{const i=Ee[n]||{label:n,color:"border-gray-200 bg-gray-50"};return`<span class="rounded-lg border px-2.5 py-1 text-xs font-medium ${i.color}">${c(i.label)}</span>`}).join("")}
              </div>
            </div>

            <div class="pt-2">
              <button type="submit" id="profile-name-submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark disabled:opacity-50">
                ${b("check",17)}
                <span>บันทึกชื่อที่แสดง</span>
              </button>
            </div>
          </form>
        </div>
      </section>

      <!-- Card 2: เปลี่ยนรหัสผ่าน -->
      <section class="panel-shadow rounded-2xl border border-line bg-white p-5 sm:p-7" aria-labelledby="profile-pwd-heading">
        <div class="flex items-center gap-3 pb-4 border-b border-line">
          <div class="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#f0f8f4] text-primary">
            ${b("lock",20)}
          </div>
          <div>
            <h2 id="profile-pwd-heading" class="text-base font-bold text-ink">เปลี่ยนรหัสผ่านส่วนตัว</h2>
            <p class="text-xs text-muted">รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 7 ตัวอักษร</p>
          </div>
        </div>

        <form id="profile-password-form" class="mt-5 space-y-4" novalidate>
          <div>
            <label for="profile-current-pwd" class="mb-1 block text-sm font-semibold text-ink">รหัสผ่านปัจจุบัน <span class="text-red-500">*</span></label>
            <div class="relative">
              <input id="profile-current-pwd" name="current_password" type="password" required autocomplete="current-password" class="field w-full pr-12" placeholder="กรอกรหัสผ่านปัจจุบัน">
              <button type="button" data-action="toggle-pwd" data-target="profile-current-pwd" class="absolute inset-y-0 right-0 flex min-h-11 min-w-11 items-center justify-center rounded-r-xl text-muted transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-primary/20" aria-label="แสดงรหัสผ่าน" aria-pressed="false" aria-controls="profile-current-pwd">
                ${b("eye",18)}
              </button>
            </div>
            <p id="profile-current-pwd-error" class="mt-1 text-xs text-red-600 hidden" role="alert"></p>
          </div>

          <div>
            <div class="mb-1 flex items-center justify-between">
              <label for="profile-new-pwd" class="text-sm font-semibold text-ink">รหัสผ่านใหม่ <span class="text-red-500">*</span></label>
              <button type="button" id="profile-gen-pwd" class="text-xs font-semibold text-primary hover:underline flex items-center gap-1">
                ${b("sparkles",13)} สุ่มรหัสผ่านปลอดภัย
              </button>
            </div>
            <div class="relative">
              <input id="profile-new-pwd" name="password" type="password" required minlength="7" autocomplete="new-password" class="field w-full pr-12" placeholder="รหัสผ่านใหม่ไม่น้อยกว่า 7 ตัวอักษร">
              <button type="button" data-action="toggle-pwd" data-target="profile-new-pwd" class="absolute inset-y-0 right-0 flex min-h-11 min-w-11 items-center justify-center rounded-r-xl text-muted transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-primary/20" aria-label="แสดงรหัสผ่าน" aria-pressed="false" aria-controls="profile-new-pwd">
                ${b("eye",18)}
              </button>
            </div>
            <p id="profile-new-pwd-error" class="mt-1 text-xs text-red-600 hidden" role="alert"></p>
          </div>

          <div>
            <label for="profile-confirm-pwd" class="mb-1 block text-sm font-semibold text-ink">ยืนยันรหัสผ่านใหม่ <span class="text-red-500">*</span></label>
            <div class="relative">
              <input id="profile-confirm-pwd" name="password_confirmation" type="password" required minlength="7" autocomplete="new-password" class="field w-full pr-12" placeholder="กรอกรหัสผ่านใหม่อีกครั้ง">
              <button type="button" data-action="toggle-pwd" data-target="profile-confirm-pwd" class="absolute inset-y-0 right-0 flex min-h-11 min-w-11 items-center justify-center rounded-r-xl text-muted transition hover:text-ink focus:outline-none focus:ring-2 focus:ring-primary/20" aria-label="แสดงรหัสผ่าน" aria-pressed="false" aria-controls="profile-confirm-pwd">
                ${b("eye",18)}
              </button>
            </div>
            <p id="profile-confirm-pwd-error" class="mt-1 text-xs text-red-600 hidden" role="alert"></p>
          </div>

          <div class="rounded-xl bg-[#f4f8f5] p-3 text-xs text-[#486358] leading-relaxed">
            <span class="font-bold text-primary-dark">ข้อกำหนดความปลอดภัย:</span> เมื่อเปลี่ยนรหัสผ่านเรียบร้อย ระบบจะตัดเซสชันในอุปกรณ์อื่นทั้งหมดทันที แต่เครื่องนี้จะยังคงใช้งานต่อได้ตามปกติ
          </div>

          <div class="pt-2">
            <button type="submit" id="profile-pwd-submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-primary-dark disabled:opacity-50">
              ${b("lock",17)}
              <span>บันทึกรหัสผ่านใหม่</span>
            </button>
          </div>
        </form>
      </section>
    </div>
  `}function us({toastFn:e=M,onNameUpdated:t}={}){const a=document.getElementById("profile-name-form"),r=document.getElementById("profile-password-form");document.querySelectorAll('[data-action="toggle-pwd"]').forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.target,i=document.getElementById(n);if(!i)return;const o=i.type==="password";i.type=o?"text":"password",s.innerHTML=b(o?"eyeOff":"eye",18),s.setAttribute("aria-label",o?"ซ่อนรหัสผ่าน":"แสดงรหัสผ่าน"),s.setAttribute("aria-pressed",String(o))})}),document.getElementById("profile-gen-pwd")?.addEventListener("click",()=>{const s="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!",n=new Uint8Array(16);crypto.getRandomValues(n);const i=Array.from(n).map(d=>s[d%s.length]).join(""),o=document.getElementById("profile-new-pwd"),l=document.getElementById("profile-confirm-pwd");if(o){o.value=i,o.type="text";const d=document.querySelector('[data-target="profile-new-pwd"]');d&&(d.innerHTML=b("eyeOff",18),d.setAttribute("aria-label","ซ่อนรหัสผ่าน"),d.setAttribute("aria-pressed","true"))}if(l){l.value=i,l.type="text";const d=document.querySelector('[data-target="profile-confirm-pwd"]');d&&(d.innerHTML=b("eyeOff",18),d.setAttribute("aria-label","ซ่อนรหัสผ่าน"),d.setAttribute("aria-pressed","true"))}}),a?.addEventListener("submit",async s=>{s.preventDefault();const n=document.getElementById("profile-name"),i=document.getElementById("profile-name-error"),o=document.getElementById("profile-name-submit"),l=n.value.trim();if(!l){i&&(i.textContent="กรุณาระบุชื่อ-นามสกุล",i.classList.remove("hidden")),n.focus();return}i&&i.classList.add("hidden"),o&&(o.disabled=!0,o.classList.add("opacity-50"));try{const d=window.serviceHubUrls?.apiProfile||"/api/profile",u=await D(d,{method:"PUT",body:{name:l}});window.serviceHubUser&&(window.serviceHubUser.name=u.data?.name||l),e("บันทึกข้อมูลชื่อเรียบร้อยแล้ว"),typeof t=="function"&&t(l)}catch(d){const u=d.errors?.name?.[0]||d.message||"ไม่สามารถบันทึกชื่อได้";i&&(i.textContent=u,i.classList.remove("hidden")),e(u,"error")}finally{o&&(o.disabled=!1,o.classList.remove("opacity-50"))}}),r?.addEventListener("submit",async s=>{s.preventDefault();const n=document.getElementById("profile-current-pwd"),i=document.getElementById("profile-new-pwd"),o=document.getElementById("profile-confirm-pwd"),l=document.getElementById("profile-current-pwd-error"),d=document.getElementById("profile-new-pwd-error"),u=document.getElementById("profile-confirm-pwd-error"),m=document.getElementById("profile-pwd-submit");l.classList.add("hidden"),d.classList.add("hidden"),u.classList.add("hidden");let p=!1;if(n.value||(l.textContent="กรุณาระบุรหัสผ่านปัจจุบัน",l.classList.remove("hidden"),p=!0),(!i.value||i.value.length<7)&&(d.textContent="รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 7 ตัวอักษร",d.classList.remove("hidden"),p=!0),i.value!==o.value&&(u.textContent="รหัสผ่านยืนยันไม่ตรงกับรหัสผ่านใหม่",u.classList.remove("hidden"),p=!0),i.value&&n.value&&i.value===n.value&&(d.textContent="รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านปัจจุบัน",d.classList.remove("hidden"),p=!0),!p){m&&(m.disabled=!0,m.classList.add("opacity-50"));try{const f=window.serviceHubUrls?.apiProfilePassword||"/api/profile/password";await D(f,{method:"PUT",body:{current_password:n.value,password:i.value,password_confirmation:o.value}}),n.value="",i.value="",o.value="",e("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว เซสชันในอุปกรณ์อื่นถูกยกเลิกแล้ว")}catch(f){f.errors?.current_password&&(l.textContent=f.errors.current_password[0],l.classList.remove("hidden")),f.errors?.password&&(d.textContent=f.errors.password[0],d.classList.remove("hidden")),!f.errors?.current_password&&!f.errors?.password&&e(f.message||"เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน","error")}finally{m&&(m.disabled=!1,m.classList.remove("opacity-50"))}}})}function ms(e){return setTimeout(()=>{us()},0),cs()}let yt=[],vt={current_page:1,last_page:1};function ps({params:e,auditRows:t=yt,auditMeta:a=vt}){if(!y("audit-logs.view"))return`
      <div class="panel-shadow mx-auto mt-10 max-w-lg rounded-2xl border border-line bg-white p-10 text-center">
        <h1 class="text-xl font-bold">ไม่มีสิทธิ์เข้าถึง</h1>
        <p class="mt-2 text-sm text-muted">คุณไม่มีสิทธิ์ในการดูประวัติการแก้ไขข้อมูลของระบบ</p>
      </div>
    `;const r=e.get("q")||"",s=e.get("action")||"all",n=e.get("from")||"",i=e.get("to")||"",o=d=>{const u=new URLSearchParams;return r&&u.set("q",r),s!=="all"&&u.set("action",s),n&&u.set("from",n),i&&u.set("to",i),u.set("page",String(d)),`#/audit-logs?${u}`},l=!!(r||s!=="all"||n||i);return`
    ${V("การจัดการระบบ","ประวัติการแก้ไข","บันทึกการเพิ่ม แก้ไข และลบข้อมูลการปฏิบัติงานในระบบ")}
    <section class="panel-shadow rounded-2xl border border-line bg-white p-5 mb-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-muted">ตัวกรองประวัติ</h2>
        ${$t({from:n,to:i,formId:"audit-filter"})}
      </div>
      <form id="audit-filter" class="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1.2fr)_150px_140px_140px_auto_auto] sm:items-end">
        <div>
          <label for="audit-q" class="mb-1.5 block text-xs font-bold text-[#55645F]">ค้นหา</label>
          <input id="audit-q" class="field" name="q" value="${c(r)}" placeholder="พิมพ์ค้นหาคำ หรือชื่อผู้ใช้..." data-action="live-filter" autocomplete="off">
        </div>
        <div>
          <label for="audit-action" class="mb-1.5 block text-xs font-bold text-[#55645F]">การกระทำ</label>
          <select id="audit-action" name="action" class="field master-native-select" data-action="live-filter">
            <option value="all" ${s==="all"?"selected":""}>ทุกการกระทำ</option>
            <option value="created" ${s==="created"?"selected":""}>สร้างข้อมูล (create)</option>
            <option value="updated" ${s==="updated"?"selected":""}>แก้ไขข้อมูล (update)</option>
            <option value="deleted" ${s==="deleted"?"selected":""}>ลบข้อมูล (delete)</option>
            <option value="auth" ${s==="auth"?"selected":""}>เข้าสู่ระบบ (auth)</option>
          </select>
        </div>
        <div>
          <label for="audit-from" class="mb-1.5 block text-xs font-bold text-[#55645F]">ตั้งแต่วันที่</label>
          <input id="audit-from" class="field" type="date" name="from" value="${c(n)}" data-action="live-filter">
        </div>
        <div>
          <label for="audit-to" class="mb-1.5 block text-xs font-bold text-[#55645F]">ถึงวันที่</label>
          <input id="audit-to" class="field" type="date" name="to" value="${c(i)}" data-action="live-filter">
        </div>
        <button type="submit" class="min-h-11 rounded-xl bg-primary px-5 text-sm font-bold text-white hover:bg-primary-dark">ค้นหา</button>
        ${l?'<a href="#/audit-logs" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-4 text-xs font-semibold text-muted hover:bg-canvas">ล้างตัวกรอง</a>':""}
      </form>
      <div class="mt-4 divide-y divide-line">
        ${t.length?t.map(d=>`
          <div class="grid gap-2 py-3.5 text-sm sm:grid-cols-4 items-center">
            <strong class="font-bold text-primary-dark">${c(d.action)}</strong>
            <span class="text-muted font-mono text-xs">${c(d.subject_type||"")} #${c(d.subject_id||"")}</span>
            <span class="text-ink font-medium">${c(d.actor_username||"ระบบ")}</span>
            <time class="text-xs text-muted" datetime="${c(d.created_at)}">${P(d.created_at)}</time>
          </div>
        `).join(""):'<p class="py-8 text-center text-sm text-muted">ไม่มีประวัติการแก้ไขที่ตรงกับเงื่อนไข</p>'}
      </div>
      ${a.last_page>1?`
      <div class="mt-4 flex items-center justify-between border-t border-line pt-4 text-xs text-muted">
        <span>หน้า ${a.current_page} / ${a.last_page}</span>
        <div class="flex gap-2">
          ${a.current_page>1?ee("ก่อนหน้า",o(a.current_page-1)):""}
          ${a.current_page<a.last_page?ee("ถัดไป",o(a.current_page+1)):""}
        </div>
      </div>`:""}
    </section>
  `}async function fs(e=new URLSearchParams){if(!y("audit-logs.view"))return{data:[],meta:{current_page:1,last_page:1}};try{const t=window.serviceHubUrls?.apiAudit||"/api/audit-logs",a=await D(`${t}?${e.toString()}`);return yt=a.data??[],vt=a.meta??{current_page:1,last_page:1},{data:yt,meta:vt}}catch(t){throw t}}async function bs(e){try{await fs(e.params)}catch(t){console.error("Error fetching audit logs:",t)}return ps({params:e.params,auditRows:yt,auditMeta:vt})}const xs="modulepreload",gs=function(e,t){return new URL(e,t).href},ha={},hs=function(t,a,r){let s=Promise.resolve();if(a&&a.length>0){let d=function(u){return Promise.all(u.map(m=>Promise.resolve(m).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const i=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=d(a.map(u=>{if(u=gs(u,r),u in ha)return;ha[u]=!0;const m=u.endsWith(".css"),p=m?'[rel="stylesheet"]':"";if(r)for(let x=i.length-1;x>=0;x--){const w=i[x];if(w.href===u&&(!m||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${p}`))return;const f=document.createElement("link");if(f.rel=m?"stylesheet":xs,m||(f.as="script"),f.crossOrigin="",f.href=u,l&&f.setAttribute("nonce",l),document.head.appendChild(f),m)return new Promise((x,w)=>{f.addEventListener("load",x),f.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${u}`)))})}))}function n(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return s.then(i=>{for(const o of i||[])o.status==="rejected"&&n(o.reason);return t().catch(n)})},ea=28,Le=[[0,"#A8E0B8"],[.35,"#B9CF5A"],[.7,"#D99A3A"],[1,"#9C5A1E"]],ys="#5A3A1A",Is="#E4E7E2",Rt=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),vs=e=>`#${e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("")}`.toUpperCase();function Na(e,t=ea){return!e||e.status==="empty"?0:e.status==="ready"?t:Math.min(t,Math.max(0,t-Number(e.days_left??t)))}function ws(e){const t=Math.min(1,Math.max(0,e));for(let a=1;a<Le.length;a++){const[r,s]=Le[a],[n,i]=Le[a-1];if(t<=r){const o=(t-n)/(r-n),l=Rt(i),d=Rt(s);return vs(l.map((u,m)=>u+(d[m]-u)*o))}}return Le[Le.length-1][1]}function $s(e,t=ea){return!e||e.status==="empty"?null:e.status==="ready"?ys:ws(Na(e,t)/t)}const ya=e=>{const[t,a,r]=Rt(e).map(s=>{const n=s/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});return .2126*t+.7152*a+.0722*r},va=(e,t)=>{const[a,r]=[ya(e),ya(t)].sort((s,n)=>n-s);return(a+.05)/(r+.05)};function ks(e){return va(e,"#FFFFFF")>=va(e,"#000000")?"#FFFFFF":"#000000"}function Ce(e,t=ea){return!e||e.status==="empty"?null:e.cycle_day?Math.max(0,Number(e.cycle_day)-1):e.status==="ready"?t:Na(e,t)}const wt=e=>e?.status==="ready"&&e.cycle_day?`หมักแล้ว ${Ce(e)} วัน${e.days_overdue?` เกินกำหนด ${e.days_overdue} วัน`:""}`:"",Rs=e=>e.status==="empty"||!e.status?"ว่าง":`${Ce(e)} วัน`,_s=`linear-gradient(90deg, ${Le.map(([e,t])=>`${t} ${Math.round(e*100)}%`).join(", ")})`,za=()=>H.meta.ferment_days||28,Oa=e=>{const t=$s(e,za());return t?` style="background-color:${t};border-color:${t};color:${ks(t)}"`:""},wa={empty:{label:"ว่าง",note:"พร้อมรับสิ่งปฏิกูล"},fermenting:{label:"กำลังหมัก",note:"อยู่ในรอบหมัก 28 วัน"},ready:{label:"หมักครบ 28 วัน",note:"พร้อมปล่อยลงลานทราย"}};let H={ponds:[],meta:{},selected:null},ve=null;async function Pt(){const e=await D(Ie());return H={...H,ponds:e.data||[],meta:e.meta||{}},H.ponds.some(t=>t.id===H.selected)||(H.selected=null),H}const ta=e=>wa[e.status]||wa.empty,Ve=e=>e.bed||{status:"empty"},Be=e=>Ve(e).status==="drying",Ss=()=>H.meta.today||new Date().toISOString().slice(0,10),Es=e=>e.status==="fermenting"?`เหลือ ${h(e.days_left)} วัน`:e.status==="ready"?e.cycle_day?`หมัก ${h(Ce(e))} วัน`:"ครบแล้ว":"ว่าง";function qs(e,t){const a=e.id===t;return`
    <li class="pond-cell">
      <button type="button" class="pond-tile pond-${c(e.status)}"${Oa(e)} data-action="select-pond" data-pond-id="${c(String(e.id))}"
        aria-pressed="${a}" aria-label="${c(e.name)}: ${c(ta(e).label)}${e.status==="fermenting"?` เหลือ ${c(String(e.days_left))} วัน`:""}${wt(e)?` ${c(wt(e))}`:""}${Be(e)?` ลานทรายกำลังตากตะกอน ${c(String(Ve(e).drying_days))} วัน`:""}">
        <span class="pond-tile-number">${c(String(e.number))}</span>
        <span class="pond-tile-state">${c(Es(e))}</span>
      </button>
      <span class="pond-sand${Be(e)?" pond-sand-drying":""}" aria-hidden="true">${Be(e)?`ตาก ${h(Ve(e).drying_days)} วัน`:""}</span>
    </li>`}function $a(e,t,a){const r=t.filter(i=>i.row===e).sort((i,o)=>i.position-o.position);if(!r.length)return"";const s=r[0].number,n=r[r.length-1].number;return`
    <div class="pond-row">
      <h3 class="pond-row-title">แถวที่ ${e} <span>บ่อ ${s}–${n}</span></h3>
      <ol class="pond-row-grid pond-row-grid-r${e}" style="--pond-count:${r.length}">${r.map(i=>qs(i,a)).join("")}</ol>
    </div>`}function Ls(e){if(!e)return'<p class="text-sm text-muted">เลือกบ่อจากแผนผังเพื่อดูรอบหมัก วันครบกำหนด และปริมาณที่ใส่</p>';const t=ta(e),a=(r,s)=>`<div class="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-b-0"><dt class="text-sm text-muted">${r}</dt><dd class="m-0 text-right text-sm font-bold tabular-nums text-ink">${s}</dd></div>`;return`
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-lg font-bold text-ink">${c(e.name)}</h3>
        <p class="mt-0.5 text-xs text-muted">แถวที่ ${c(String(e.row))} · ตำแหน่งที่ ${c(String(e.position))}</p>
      </div>
      <span class="pond-badge pond-${c(e.status)}"${Oa(e)}>${c(t.label)}${e.status==="fermenting"?` ${h(Ce(e,za()))} วัน`:""}${e.status==="ready"&&e.cycle_day?` · หมักแล้ว ${h(Ce(e))} วัน`:""}</span>
    </div>
    ${e.status==="fermenting"?`
      <div class="mt-4">
        <p class="type-kpi tabular-nums text-ink">${h(e.days_left)} <span class="text-sm font-normal text-muted">วันจะครบกำหนด</span></p>
        <div class="pond-progress mt-2" role="progressbar" aria-label="ความคืบหน้ารอบหมัก" aria-valuemin="0" aria-valuemax="${c(String(H.meta.ferment_days||28))}" aria-valuenow="${c(String((H.meta.ferment_days||28)-e.days_left))}"><span style="width:${Math.min(100,Math.max(0,((H.meta.ferment_days||28)-e.days_left)/(H.meta.ferment_days||28)*100))}%"></span></div>
      </div>`:e.status==="ready"&&e.cycle_day?`
      <div class="mt-4">
        <p class="type-kpi tabular-nums text-ink">${h(Ce(e))} <span class="text-sm font-normal text-muted">วันที่หมักแล้ว</span></p>
        <p class="mt-1 text-sm font-semibold text-[#8A4B0B]">${e.days_overdue?`เกินกำหนด ${h(e.days_overdue)} วัน · `:""}${c(t.note)}</p>
      </div>`:`<p class="mt-4 text-sm text-muted">${c(t.note)}</p>`}
    <dl class="m-0 mt-4">
      ${a("เริ่มรอบหมัก",e.cycle_start?P(e.cycle_start):"—")}
      ${a("ครบ 28 วัน",e.ready_on?P(e.ready_on):"—")}
      ${a("ใส่ล่าสุด",e.last_fill?P(e.last_fill):"—")}
      ${a("จำนวนครั้งที่ใส่ในรอบนี้",`${h(e.fills)} ครั้ง`)}
      ${a("ปริมาณในรอบนี้",`${h(e.volume)} <span class="text-xs font-normal text-muted">ลบ.ม.</span>`)}
    </dl>
    ${As(e)}`}const Me=(e,t)=>`<label class="block text-xs font-bold text-ink">${e}${t}</label>`;function As(e){const t=Ve(e),a=y("fermentation-ponds.update"),r=Ss(),s='<p class="pond-form-error mt-2 hidden text-xs text-red-700" role="alert"></p>',n=a&&t.last_batch_id?`<button type="button" data-action="cancel-release" data-batch-id="${c(String(t.last_batch_id))}" class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-[#E5B8B5] bg-white px-4 text-sm text-[#991B1B] hover:bg-[#FDF3F2]">ยกเลิกการปล่อยตะกอนครั้งล่าสุด</button>`:"";return t.status==="drying"?`
      <section class="pond-bed mt-4 border-t border-line pt-3" aria-label="ลานทรายตากตะกอน">
        <h4 class="text-sm font-bold text-ink">ลานทรายตากตะกอน</h4>
        <p class="mt-1 type-kpi tabular-nums text-ink">${h(t.drying_days)} <span class="text-sm font-normal text-muted">วันที่ตากแล้ว</span></p>
        <p class="text-xs text-muted">ปล่อยตะกอนเมื่อ ${P(t.released_on)} · ${h(t.released_volume)} ลบ.ม.</p>
        ${a?`
          <details class="pond-action mt-3">
            <summary class="pond-action-toggle">เก็บตะกอนแห้ง</summary>
            <form class="mt-3 space-y-3" data-pond-form="collect" data-batch-id="${c(String(t.batch_id))}" novalidate>
              ${Me("วันที่เก็บ",`<input class="field mt-1" type="date" name="collected_on" value="${c(r)}" min="${c(t.released_on)}" max="${c(r)}" required>`)}
              ${Me("น้ำหนักตะกอนแห้ง (กก.)",'<input class="field mt-1" type="number" name="dried_weight" min="0" step="0.001" inputmode="decimal" required>')}
              ${s}
              <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-white hover:bg-primary-dark">บันทึกการเก็บตะกอนแห้ง</button>            </form>
          </details>`:""}
        ${n}
      </section>`:`
    <section class="pond-bed mt-4 border-t border-line pt-3" aria-label="ลานทรายตากตะกอน">
      <h4 class="text-sm font-bold text-ink">ลานทรายตากตะกอน</h4>
      <p class="mt-1 text-xs text-muted">ลานว่าง${t.last_collected_on?` · เก็บล่าสุด ${P(t.last_collected_on)} (ตาก ${h(t.last_drying_days)} วัน · ${h(t.last_dried_weight)} กก.)`:""}</p>
      ${a&&e.status!=="empty"?`
        <details class="pond-action mt-3">
          <summary class="pond-action-toggle">ปล่อยตะกอนลงลานทราย</summary>
          <form class="mt-3 space-y-3" data-pond-form="release" data-pond-id="${c(String(e.id))}" novalidate>
            ${e.status==="fermenting"?`<p class="text-xs text-[#8A4B0B]">บ่อนี้หมักยังไม่ครบ 28 วัน (เหลือ ${h(e.days_left)} วัน)</p>`:""}
            ${Me("วันที่ปล่อยตะกอน",`<input class="field mt-1" type="date" name="released_on" value="${c(r)}" min="${c(e.cycle_start||"")}" max="${c(r)}" required>`)}
            ${Me("ปริมาณที่ปล่อย (ลบ.ม.)",`<input class="field mt-1" type="number" name="released_volume" value="${c(String(e.volume??""))}" min="0" step="0.001" inputmode="decimal" required>`)}
            ${Me("หมายเหตุ",'<input class="field mt-1" type="text" name="remark" maxlength="1000" placeholder="ไม่บังคับ">')}
            ${s}
            <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-white hover:bg-primary-dark">บันทึกการปล่อยตะกอน</button>
            <p class="text-[11px] text-muted">บันทึกแล้วบ่อจะกลับเป็นว่าง และเริ่มนับวันตากบนลานทราย</p>
          </form>
        </details>`:""}
      ${n}
    </section>`}function Bt({ponds:e=H.ponds,meta:t=H.meta,selected:a=H.selected}={}){const r=l=>e.filter(d=>d.status===l).length,s=e.filter(l=>l.status==="fermenting").reduce((l,d)=>l+Number(d.volume||0),0),n=e.find(l=>l.id===a)||null,i=y("septic-pumpings.create")?Se("บันทึกการสูบ","#/module/septic-pumpings/new"):"",o=(l,d,u,m="")=>`<div class="bg-white px-5 py-4"><p class="flex items-center gap-2 text-sm text-muted">${m?`<span class="pond-swatch pond-${m}" aria-hidden="true"></span>`:""}${l}</p><p class="dashboard-kpi-number type-kpi mt-1 text-ink">${d} <span class="text-sm font-normal text-muted">${u}</span></p></div>`;return`
    ${V("","แผนผังบ่อหมักสิ่งปฏิกูล","สถานะบ่อหมักทั้ง 31 บ่อ นับรอบหมัก 28 วันจากวันแรกที่ใส่ ข้อมูลจากรายการงานสูบสิ่งปฏิกูล",i,_e("septic-pumpings"),`สาย 3 · งานสูบสิ่งปฏิกูล · ${h(e.length)} บ่อ · หมักบ่อละ ${h(t.ferment_days||28)} วัน`)}
    <section aria-label="สรุปสถานะบ่อ" class="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-[#D8DDD8] lg:grid-cols-5">
      ${o("ว่าง",h(r("empty")),"บ่อ","empty")}
      ${o("กำลังหมัก",h(r("fermenting")),"บ่อ","fermenting")}
      ${o("หมักครบ 28 วัน",h(r("ready")),"บ่อ","ready")}
      ${o("ปริมาณที่กำลังหมัก",h(s),"ลบ.ม.")}
      ${o("ลานทรายที่กำลังตาก",h(e.filter(Be).length),"ลาน","sand-drying")}
    </section>
    <section aria-labelledby="pond-3d-title" class="min-w-0 overflow-hidden rounded-md border border-line bg-white">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3 sm:px-5">
          <div>
            <h2 id="pond-3d-title" class="text-base font-bold text-ink">ภาพจำลองบ่อหมัก 3 มิติ</h2>
            <p class="mt-0.5 text-xs text-muted">มุมมองจากด้านบน ไม่ตามมาตราส่วน · คลิกบ่อเพื่อซูมดูรายละเอียด กดปิดเพื่อกลับมุมบน</p>
          </div>
        </div>
        <div class="pond-stage">
        <div id="pond-scene" class="pond-scene" role="img" aria-label="ภาพจำลองสามมิติของบ่อหมัก ${c(String(e.length))} บ่อ ว่าง ${r("empty")} บ่อ กำลังหมัก ${r("fermenting")} บ่อ หมักครบแล้ว ${r("ready")} บ่อ">
          <p class="pond-scene-status" data-pond-scene-status>กำลังเตรียมภาพจำลอง…</p>
          <div class="pond-tooltip" data-pond-tooltip hidden></div>
        </div>
        <div id="pond-detail" class="pond-detail-card" role="region" aria-label="รายละเอียดบ่อที่เลือก" aria-live="polite" ${n?"":"hidden"}>${n?Va(n):""}</div>
        </div>
        <ul class="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line px-4 py-3 text-xs text-muted sm:px-5" aria-label="คำอธิบายสี">
          <li class="flex items-center gap-2"><span class="pond-swatch pond-empty" aria-hidden="true"></span>ว่าง</li>
          <li class="flex items-center gap-2">กำลังหมัก<span class="text-[11px]">วันแรก</span><span class="pond-scale" style="background:${_s}" aria-hidden="true"></span><span class="text-[11px]">วันที่ 28</span></li>
          <li class="flex items-center gap-2"><span class="pond-swatch pond-ready" aria-hidden="true"></span>หมักครบ 28 วัน</li>
          <li class="flex items-center gap-2"><span class="pond-swatch pond-sand-swatch" aria-hidden="true"></span>ลานทรายว่าง</li>
          <li class="flex items-center gap-2"><span class="pond-swatch pond-sand-drying" aria-hidden="true"></span>ลานทรายกำลังตากตะกอน</li>
        </ul>
      </section>
    <section aria-labelledby="pond-map-title" class="mt-6 rounded-md border border-line bg-white">
      <div class="border-b border-line bg-[#F3F5F2] px-4 py-3 sm:px-5">
        <h2 id="pond-map-title" class="text-base font-bold text-ink">ผังบ่อ</h2>
        <p class="mt-0.5 text-xs text-muted">ตัวเลขคือเลขบ่อ ลานทรายตากตะกอนอยู่ด้านนอกของแต่ละแถว ท่อรวมอยู่ตรงกลาง</p>
      </div>
      <div class="pond-map px-4 py-5 sm:px-5">
        ${$a(1,e,a)}
        <div class="pond-pipe" aria-hidden="true"><span>ท่อรวม</span></div>
        ${$a(2,e,a)}
      </div>
    </section>`}const Va=e=>`<button type="button" data-action="close-pond-detail" class="pond-detail-close" aria-label="ปิดรายละเอียดบ่อ">${b("close",16)}</button>${Ls(e)}`;function Ht(e=document){const t=(s,{fromScene:n=!1}={})=>{H.selected=s;const i=H.ponds.find(l=>l.id===s)||null,o=e.querySelector("#pond-detail");o&&(o.innerHTML=i?Va(i):"",o.hidden=!i),e.querySelectorAll('[data-action="select-pond"]').forEach(l=>l.setAttribute("aria-pressed",String(Number(l.dataset.pondId)===s))),n||ve?.select(s,{focus:!0})};e.querySelectorAll('[data-action="select-pond"]').forEach(s=>{s.addEventListener("click",()=>t(Number(s.dataset.pondId)))}),e.querySelector("#pond-detail")?.addEventListener("click",async s=>{const n=s.target.closest('[data-action="cancel-release"]');if(n){if(!await Ne({title:"ยกเลิกการปล่อยตะกอน",message:"ลบการปล่อยตะกอนครั้งล่าสุดของบ่อนี้ (รวมข้อมูลการเก็บตะกอนแห้งของครั้งนั้น) บ่อจะกลับไปเป็นรอบหมักเดิม ใช้เมื่อบันทึกผิดหรือบันทึกทดสอบ",confirmText:"ยกเลิกการปล่อย",variant:"danger",iconName:"trash"}))return;n.disabled=!0;try{const o=await D(`${Ie()}/batches/${encodeURIComponent(n.dataset.batchId)}`,{method:"DELETE"});M(o?.message||"ยกเลิกการปล่อยตะกอนแล้ว"),await Pt(),e.innerHTML=Bt(),Ht(e)}catch(o){M(o?.errors?.batch?.[0]||o?.message||"ยกเลิกไม่สำเร็จ","error"),n.disabled=!1}return}s.target.closest('[data-action="close-pond-detail"]')&&(t(null,{fromScene:!0}),ve?.select(null))}),e.querySelector("#pond-detail")?.addEventListener("submit",async s=>{const n=s.target.closest("form[data-pond-form]");if(!n)return;s.preventDefault();const i=n.dataset.pondForm,o=n.querySelector(".pond-form-error"),l=n.querySelector('button[type="submit"]'),d=Object.fromEntries(new FormData(n)),u=i==="release"?`${Ie()}/${encodeURIComponent(n.dataset.pondId)}/release`:`${Ie()}/batches/${encodeURIComponent(n.dataset.batchId)}/collect`;l&&(l.disabled=!0);try{const m=await D(u,{method:"POST",body:d});M(m?.message||(i==="release"?"บันทึกการปล่อยตะกอนแล้ว":"บันทึกการเก็บตะกอนแห้งแล้ว")),await Pt(),e.innerHTML=Bt(),Ht(e)}catch(m){const p=m?.errors?Object.values(m.errors).flat():[m?.message||"บันทึกไม่สำเร็จ"];o&&(o.textContent=p.join(" "),o.classList.remove("hidden")),l&&(l.disabled=!1)}});const a=e.querySelector("#pond-scene");if(!a)return;ve?.dispose(),ve=null;const r=a.querySelector("[data-pond-scene-status]");hs(async()=>{const{createPondScene:s}=await import("./pondScene-BxsM0q88.js");return{createPondScene:s}},[],import.meta.url).then(({createPondScene:s})=>{a.isConnected&&(ve=s(a,H.ponds,{selected:H.selected,onSelect:n=>t(n,{fromScene:!0}),occluder:()=>e.querySelector("#pond-detail"),tooltip:a.querySelector("[data-pond-tooltip]"),describe:n=>`${n.name} · ${ta(n).label}${n.status==="fermenting"?` · เหลือ ${n.days_left} วัน`:""}${wt(n)?` · ${wt(n)}`:""}${Be(n)?` · ลานทรายตาก ${Ve(n).drying_days} วัน`:""}`}),r?.remove())}).catch(()=>{r&&(r.textContent="เครื่องนี้แสดงภาพ 3 มิติไม่ได้ ใช้ผังบ่อด้านล่างแทน"),a.classList.add("pond-scene-unavailable")})}function Cs(){ve?.dispose(),ve=null}const Ts=[{id:"road-washings",label:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",short:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",group:"cleaning",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"cleaning_zone_id",label:"เขตรักษาความสะอาด",type:"reference",reference:"cleaning-zones",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"waterway-cleanings",label:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",short:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",group:"cleaning",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"waterway_name",label:"ชื่อแหล่งน้ำ",type:"text",required:!0},{name:"distance_km",label:"ระยะทางปฏิบัติงาน",type:"number",unit:"เมตร",required:!0},{name:"quantity",label:"ปริมาณที่กำจัดได้",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"road-sweepings",label:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",short:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",group:"cleaning",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"road",label:"ถนน",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"outsourced-cleanings",label:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",short:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",group:"cleaning",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0},{name:"community",label:"ชุมชน",type:"text",required:!0}]},{id:"waste-collections",label:"งานบริหารจัดการมูลฝอย",short:"งานบริหารจัดการมูลฝอย",group:"waste",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"source",label:"แหล่งที่เก็บ",type:"text",required:!0},{name:"waste_type_id",label:"ประเภทขยะมูลฝอย",type:"reference",reference:"waste-types",required:!0},{name:"weight",label:"น้ำหนัก",type:"number",unit:"กิโลกรัม",required:!0},{name:"hazardous_waste_name",label:"ชื่อขยะอันตราย",type:"text",required:!1,wasteTypeCode:"WASTE-004"}]},{id:"drain-cleanings",label:"งานลอกท่อระบายน้ำ",short:"ลอกท่อระบายน้ำ",group:"sanitation",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"drain_work_type_id",label:"ประเภทงาน",type:"reference",required:!0,reference:"drain-work-types"},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"เมตร",required:!0},{name:"sediment_quantity",label:"ปริมาณตะกอน",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"septic-pumpings",label:"งานสูบสิ่งปฏิกูล",short:"สูบสิ่งปฏิกูล",group:"sanitation",fields:[{name:"service_date",label:"วันที่",type:"date",required:!0},{name:"service_users_count",label:"จำนวนผู้ใช้บริการ",type:"integer",unit:"คน",min:1,required:!0},{name:"volume",label:"ปริมาณสิ่งปฏิกูล (ลบ.ม.)",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"fee_amount",label:"จำนวนเงิน (บาท)",type:"number",unit:"บาท",required:!0},{name:"pond_id",label:"บ่อหมักที่ใส่",type:"reference",reference:"fermentation-ponds",required:!1},{name:"remark",label:"หมายเหตุ",type:"text",required:!1}]},{id:"septic-treatments",label:"การบำบัดสิ่งปฏิกูล",short:"บำบัดสิ่งปฏิกูล",group:"sanitation",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"treated_volume",label:"บำบัดสิ่งปฏิกูลรวม",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"sludge_quantity",label:"ปริมาณตะกอนสำหรับทำปุ๋ย",type:"number",unit:"กิโลกรัม",required:!0},{name:"fertilizer_remaining",label:"ปุ๋ยอินทรีย์สูตร 2 คงเหลือ",type:"number",unit:"กิโลกรัม",required:!0},{name:"microbial_note",label:"ข้อมูลการใส่น้ำจุลินทรีย์ชีวภาพ",type:"textarea",required:!0}]},{id:"waste-management-projects",label:"โครงการพัฒนาระบบจัดการมูลฝอย",short:"โครงการพัฒนา",group:"projects",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"project_name",label:"ชื่อโครงการ",type:"text",required:!0},{name:"communities_count",label:"จำนวนชุมชนที่เข้าร่วม",type:"integer",unit:"ชุมชน",required:!0},{name:"participants_count",label:"ผู้เข้าร่วมโครงการ",type:"integer",unit:"คน",required:!0}]}],js={modules:Ts};function Ds({module:e,params:t,data:a,meta:r,loading:s,error:n,modules:i,groups:o,can:l,esc:d,number:u,thaiDate:m,moduleHref:p}){const f=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}).slice(0,7),x=t.has("from")||t.has("to")?"custom":"month",w=t.get("month")||f,E=new URLSearchParams;x==="custom"?(E.set("from",t.get("from")||""),E.set("to",t.get("to")||"")):t.has("month")&&E.set("month",w);const _=E.size?`?${E}`:"",B=$=>`#/reports/${encodeURIComponent($)}${_}`,q=e?window.serviceHubUrls.apiReportDetailExport.replace("__MODULE__",encodeURIComponent(e.id))+_:window.serviceHubUrls.apiReportsExport+_,U=q+(_?"&":"?")+"format=xlsx",T=!e&&i.some($=>l(`${$.id}.view`)&&!l(`${$.id}.export`)),Z=e?l(`${e.id}.export`):i.some($=>l(`${$.id}.export`)),v=e?e.short:"ภาพรวมงานบริการ",F=r?.period,ie=r?.comparison,pe=$=>$?`${m($.from)} – ${m($.to)}`:"—",Te=e?a?.count:r?.total,he=e?a?.previous_count:r?.previous_total,je=he===0||he==null?null:Math.round((Te-he)*1e3/he)/10,Ye=$=>js.modules.find(N=>N.id===$),Ge=$=>Object.entries($?.quantities||{}).flatMap(([N,K])=>K.map(Y=>({field:N,...Y}))),Xe=($,N)=>Ye($)?.fields.find(K=>K.name===N)?.label||N,g=$=>$.total==null?$.field==="service_users_count"?"ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ":"—":u($.total),k=$=>$.note?`<span class="block text-xs text-muted">${d($.note)}</span>`:"",W=($,N,K)=>`<div class="report-table-wrap min-w-0 max-w-full overflow-x-auto rounded-xl border border-line bg-white" role="region" aria-label="${d(K)}" tabindex="0"><table class="report-table w-full min-w-[680px] border-collapse text-sm"><thead><tr>${$.map(Y=>`<th scope="col" class="border-b border-line bg-[#eaf5ef] px-4 py-3 text-left font-bold">${Y}</th>`).join("")}</tr></thead><tbody>${N}</tbody></table></div>`,L=($,N=!1,K="")=>`<td class="border-b border-line px-4 py-3 align-top ${N?"text-right tabular-nums":"break-words"}" ${K}>${$}</td>`,fe=`
    <section class="report-controls no-print panel-shadow rounded-2xl border border-line bg-white p-4 sm:p-5">
      <form id="report-filter" data-report-module="${d(e?.id||"")}" class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-4">
            <label class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="radio" name="period_mode" value="month" ${x==="month"?"checked":""}>รายเดือน</label>
            <label class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="radio" name="period_mode" value="custom" ${x==="custom"?"checked":""}>กำหนดช่วงวันที่</label>
          </div>
          <div data-report-custom ${x==="month"?"hidden":""}>
            ${$t({from:t.get("from")||"",to:t.get("to")||"",formId:"report-filter"})}
          </div>
        </div>
        <div data-report-month ${x==="custom"?"hidden":""}>
          <label for="report-month" class="mb-1 block text-sm font-semibold">เดือนที่ดำเนินงาน</label>
          <input id="report-month" class="field max-w-sm" type="month" name="month" value="${d(w)}" ${x==="custom"?"disabled":""} required>
        </div>
        <div data-report-custom class="grid gap-3 sm:grid-cols-2" ${x==="month"?"hidden":""}>
          <div>
            <label for="report-from" class="mb-1 block text-sm font-semibold">ตั้งแต่วันที่</label>
            <input id="report-from" class="field" type="date" name="from" value="${d(t.get("from")||"")}" ${x==="month"?"disabled":""} required>
          </div>
          <div>
            <label for="report-to" class="mb-1 block text-sm font-semibold">ถึงวันที่</label>
            <input id="report-to" class="field" type="date" name="to" value="${d(t.get("to")||"")}" ${x==="month"?"disabled":""} required>
          </div>
        </div>
        <p id="report-filter-error" class="text-sm text-red-700" role="alert"></p>
        <div class="flex flex-wrap gap-2">
          <button class="min-h-11 rounded-xl bg-primary px-5 font-bold text-white hover:bg-primary-dark" type="submit">แสดงรายงาน</button>
          <a href="#/reports${e?`/${encodeURIComponent(e.id)}`:""}" data-action="clear-filters" class="inline-flex min-h-11 items-center rounded-xl border border-line px-4 text-sm font-semibold text-muted hover:bg-[#f6faf7]">ล้างตัวกรอง</a>
          <button class="min-h-11 rounded-xl border border-line px-4 font-semibold" type="button" data-action="print-report">พิมพ์ / บันทึก PDF</button>
          ${Z?`<a class="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 font-bold text-white" data-action="download-report" href="${d(U)}">ดาวน์โหลด Excel</a><details class="self-center"><summary class="cursor-pointer text-sm text-muted">ตัวเลือกไฟล์อื่น</summary><a class="inline-flex min-h-11 items-center px-3 text-sm text-primary" href="${d(q)}">ส่งออกสรุป CSV</a></details>`:""}
        </div>
        ${T?'<p class="text-sm text-muted">ไฟล์ส่งออกมีเฉพาะหมวดที่คุณมีสิทธิ์ส่งออก จึงอาจน้อยกว่าข้อมูลบนหน้าจอ</p>':""}
        <p class="text-xs text-muted">Excel รวมสรุปและรายการจริง สูงสุด 5,000 รายการต่อครั้ง · PDF พิมพ์เฉพาะสรุป</p>
      </form>
    </section>
  `;let I="";if(s)I='<section class="panel-shadow rounded-2xl border border-line bg-white p-6 text-sm text-muted" role="status">กำลังโหลดรายงาน…</section>';else if(n)I=`<section class="panel-shadow rounded-2xl border border-red-200 bg-red-50 p-6" role="alert"><p class="font-semibold text-red-700">${d(n)}</p><button type="button" data-action="retry-report" class="no-print mt-3 min-h-11 rounded-xl border border-red-200 bg-white px-4 font-semibold">ลองอีกครั้ง</button></section>`;else if(!r||!a)I='<section class="panel-shadow rounded-2xl border border-line bg-white p-6 text-sm text-muted" role="status">กำลังเตรียมรายงาน…</section>';else{const $=e?[e]:i.filter(Y=>l(`${Y.id}.view`)),N=e?a.count?1:0:$.filter(Y=>a[Y.id]?.count>0).length,K=`<section class="grid min-w-0 divide-y divide-line overflow-hidden rounded-md border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0"><div class="p-4"><p class="text-xs text-muted">ช่วงวันที่รายงาน</p><strong class="mt-1.5 block text-base">${pe(F)}</strong></div><div class="p-4"><p class="text-xs text-muted">จำนวนงานทั้งหมด</p><strong class="mt-1.5 block text-2xl tabular-nums">${u(Te)} รายการ</strong></div><div class="p-4"><p class="text-xs text-muted">หมวดที่มีข้อมูล</p><strong class="mt-1.5 block text-2xl tabular-nums">${N} หมวด</strong></div></section><details class="report-comparison rounded-md border border-line bg-white p-4"><summary class="cursor-pointer font-semibold">เปรียบเทียบช่วงก่อนหน้า</summary><p class="mt-2 text-sm">${pe(ie)} · ${u(he)} รายการ · ${je==null?"เปรียบเทียบเป็นร้อยละไม่ได้":`เปลี่ยนแปลง ${je>0?"+":""}${u(je)}%`}</p></details>`;if(e){const Y=Ge(a).map(R=>`<tr>${L(d(Xe(e.id,R.field)))}${L(g(R)+k(R),!0)}${L(d(R.unit))}${L(R.kind==="latest"?"ค่าล่าสุด":"ผลรวม")}${L(R.as_of?m(R.as_of):"—")}</tr>`).join(""),ce=a.breakdown?.length?`<section class="min-w-0"><h2 class="mb-3 text-lg font-bold">แยกตาม${e.id==="road-washings"?"เขตรักษาความสะอาด":"ประเภทขยะมูลฝอย"}</h2>${W(["ชื่อ","จำนวนรายการ","ปริมาณ","หน่วย"],a.breakdown.map(R=>`<tr>${L(d(R.name))}${L(u(R.count),!0)}${L(u(R.total),!0)}${L(d(R.unit))}</tr>`).join(""),"ข้อมูลแยกตามกลุ่ม")}</section>`:"",be=p(e.id)+"?"+new URLSearchParams({from:F.from,to:F.to});I=K+`<section class="min-w-0"><h2 class="mb-3 text-lg font-bold">ตัวชี้วัดงานบริการ</h2>${W(["ตัวชี้วัด","ปริมาณ","หน่วย","ความหมาย","วันที่อ้างอิง"],Y,"ตัวชี้วัดงานบริการ")}</section>`+ce+`<a class="no-print inline-flex min-h-11 items-center font-semibold text-primary underline" href="${d(be)}">ดูรายการทั้งหมดในช่วงนี้</a>`}else{const Y=o.filter(ce=>$.some(be=>be.group===ce.id)).map(ce=>{const be=$.filter(R=>R.group===ce.id).map(R=>{const aa=a[R.id],De=Ge(aa);return(De.length?De:[{field:"",total:null,unit:""}]).map((ye,ra)=>`<tr class="even:bg-[#f8faf8]">${ra===0?L(d(Ye(R.id).label),!1,`rowspan="${Math.max(1,De.length)}"`)+L(u(aa?.count||0),!0,`rowspan="${Math.max(1,De.length)}"`):""}${L(d(Xe(R.id,ye.field))+(ye.kind==="latest"?`<span class="block text-xs text-muted">ค่าล่าสุด${ye.as_of?" ณ "+m(ye.as_of):""}</span>`:""))}${L(g(ye)+k(ye),!0)}${L(d(ye.unit||""))}${ra===0?L(`<a class="no-print inline-flex min-h-11 items-center font-semibold text-primary underline" href="${d(B(R.id))}">ดูรายละเอียด</a>`,!1,`rowspan="${Math.max(1,De.length)}"`):""}</tr>`).join("")}).join("");return`<section class="min-w-0"><h2 class="mb-3 text-lg font-bold">${d(ce.label)}</h2>${W(["หมวดงาน","จำนวนรายการ","ตัวชี้วัด","ปริมาณ","หน่วย",'<span class="no-print">ดูรายละเอียด</span>'],be,ce.label)}</section>`}).join("");I=K+(Te===0?'<p class="rounded-xl border border-line bg-white p-4 text-muted">ไม่มีรายการในช่วงที่เลือก</p>':"")+(Y||"<p>ไม่มีหมวดที่ได้รับสิทธิ์ดู</p>")}}return`<div class="report-page space-y-5"><div class="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4"><div><h1 class="type-page-title">${d(v)}</h1><p class="mt-1 text-sm text-muted">ข้อมูลจริงจากวันที่ดำเนินงาน ตามสิทธิ์ของคุณ</p></div>${e?`<a class="no-print inline-flex min-h-11 items-center font-semibold text-primary underline" href="#/reports${_}">กลับภาพรวม</a>`:""}</div>${fe}${I}</div>`}const z=document.querySelector("#app");let Za=null,Nt=!1,zt="",nt=0,Wa={},Ka=null,Ya=null,Ot=!1,Vt="",it=0,Zt=0;async function Ga(e=null){const t=++nt,{params:a}=se(),r=()=>e?e.isCurrent():se().parts[0]==="dashboard";Nt=!0,zt="",r()&&ka();try{const s=new URLSearchParams;a.get("from")&&s.set("from",a.get("from")),a.get("to")&&s.set("to",a.get("to"));const n=(window.serviceHubUrls?.apiDashboard||"/api/dashboard")+(s.size?`?${s}`:""),i=await D(n);if(t!==nt||!r())return;Za=i.data}catch(s){if(t!==nt||!r())return;zt=s.message||"ไม่สามารถโหลดภาพรวมได้"}finally{t===nt&&r()&&(Nt=!1,ka())}}function ka(){if(se().parts[0]!=="dashboard")return;const{params:e}=se(),t=Tr({data:Za,loading:Nt,error:zt,params:e,groups:ke,modules:te,icon:b,esc:c,number:h,moduleHref:me});G(z,t,null,[{label:"แดชบอร์ดฝ่ายบริการ",current:!0}],!0),we()}async function Xa(e,t,a=null){const r=e[1]?te.find(o=>o.id===e[1]):null,s=++it,n=se().hash,i=()=>a?a.isCurrent():se().hash===n;Ot=!0,Vt="",i()&&await _a(e,t);try{const o=window.serviceHubUrls?.apiReportDetail||"/api/reports/__MODULE__",l=window.serviceHubUrls?.apiReports||"/api/reports",d=(r?o.replace("__MODULE__",encodeURIComponent(r.id)):l)+(t.size?`?${t}`:""),u=await D(d);if(s!==it||!i())return;Ya=u.meta,r?Ka=u.data:Wa=u.data}catch(o){if(s!==it||!i())return;Vt=o.fields?.to?.[0]||o.fields?.from?.[0]||o.fields?.month?.[0]||o.message||"โหลดรายงานไม่สำเร็จ"}finally{s===it&&i()&&(Ot=!1,await _a(e,t))}}async function _a(e,t){if(se().parts[0]!=="reports"||se().parts[1]!==e[1])return;const a=e[1]?te.find(n=>n.id===e[1]):null,r=Ds({module:a,params:t,data:a?Ka:Wa,meta:Ya,loading:Ot,error:Vt,modules:te,groups:ke,can:y,esc:c,number:h,thaiDate:P,moduleHref:me}),s=a?[{label:"รายงาน",href:"#/reports"},{label:a.short,current:!0}]:[{label:"รายงาน",current:!0}];G(z,r,"reports",s),we()}const Us={dashboard:async e=>{le("dashboard"),await Ga(e)},users:async e=>{if(!Ze()){A("#/dashboard"),M("คุณไม่มีสิทธิ์เข้าถึงหน้านี้","error");return}le("users"),G(z,Hr(),"users",[{label:"จัดการผู้ใช้งาน",current:!0}]),we()},module:async e=>{const t=e.parts[1];if(t&&!y(`${t}.view`)){A("#/dashboard"),M("คุณไม่มีสิทธิ์เข้าถึงหมวดงานบริการนี้","error");return}le(t);const a=te.find(n=>n.id===t),r=a?[{label:a.short,current:!0,code:_e(a.id)}]:[];(document.querySelector("#filter-form")?.dataset.module!==t||e.parts.length>2)&&G(z,'<section class="panel-shadow rounded-2xl border border-line bg-white p-6" role="status">กำลังโหลดข้อมูล...</section>',t,r);const s=await as(e);e.isCurrent()&&(G(z,s,t,r),we())},"cleaning-zones":async e=>{if(!y("cleaning-zones.view")){A("#/dashboard");return}le("cleaning-zones");const t=await At("cleaning-zones",e);e.isCurrent()&&(G(z,t,"cleaning-zones",[{label:"เขตรักษาความสะอาด",current:!0}]),we())},"drain-work-types":async e=>{if(!y("drain-work-types.view")){G(z,'<p role="alert">คุณไม่มีสิทธิ์ดูประเภทงานลอกท่อ</p>',"drain-work-types");return}le("drain-work-types");const t=await At("drain-work-types",e);e.isCurrent()&&G(z,t,"drain-work-types",[{label:"ประเภทงานลอกท่อ",current:!0}])},"waste-types":async e=>{if(!y("waste-types.view")){A("#/dashboard");return}le("waste-types");const t=await At("waste-types",e);e.isCurrent()&&(G(z,t,"waste-types",[{label:"ประเภทขยะมูลฝอย",current:!0}]),we())},ponds:async e=>{if(!y("fermentation-ponds.view")){A("#/dashboard");return}Cs(),le("fermentation-ponds");const t=[{label:"งานสูบสิ่งปฏิกูล",href:"#/module/septic-pumpings",code:_e("septic-pumpings")},{label:"แผนผังบ่อหมัก",current:!0}];G(z,'<section class="rounded-md border border-line bg-white p-6" role="status">กำลังโหลดสถานะบ่อหมัก…</section>',"fermentation-ponds",t);try{await Pt()}catch(a){if(!e.isCurrent())return;G(z,`<section role="alert" class="rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700"><p class="font-semibold">โหลดสถานะบ่อหมักไม่สำเร็จ</p><p class="mt-1">${c(a.message||"")}</p></section>`,"fermentation-ponds",t);return}e.isCurrent()&&(G(z,Bt(),"fermentation-ponds",t),Ht(document.getElementById("main-content")))},profile:async e=>{le("profile"),G(z,ms(),"profile",[{label:"โปรไฟล์ของฉัน",current:!0}])},"audit-logs":async e=>{if(!y("audit-logs.view")){A("#/dashboard");return}le("audit-logs");const t=await bs(e);e.isCurrent()&&G(z,t,"audit-logs",[{label:"ประวัติการแก้ไข",current:!0}])},reports:async e=>{le("reports"),await Xa(e.parts,e.params,e)},"*":()=>{A("#/dashboard")}};function Ms(){document.addEventListener("click",async t=>{const a=t.target.closest("[data-action]");if(t.target.closest("#user-menu-container")||bt(),t.target.closest(".relative")||document.querySelectorAll(".custom-select-menu").forEach(s=>s.classList.add("hidden")),!a)return;const r=a.dataset.action;if(r==="open-menu"){ft(!0),document.querySelector('#sidebar [data-action="close-menu"]')?.focus();return}if(r==="close-menu"){ft(!1),document.querySelector('[data-action="open-menu"]')?.focus();return}if(r==="toggle-user-menu"){xr();return}if(r==="close-user-menu"){bt();return}if(r==="delete-activity"){const s=a.dataset.module,n=a.dataset.id;await es(s,n,{navigate:A,showToast:M});return}if(r==="delete-reference"){const s=a.dataset.type,n=a.dataset.id,i=a.dataset.name,o=Number(a.dataset.usage)||0;await ds(s,n,i,o,{navigate:A,showToast:M,refreshData:kt});return}if(r==="print-report"){window.print();return}if(r==="download-report"){if(t.preventDefault(),a.dataset.downloading)return;a.dataset.downloading="true",a.setAttribute("aria-busy","true");try{const s=await fetch(a.href,{credentials:"same-origin",headers:{Accept:"application/json"}});if(!s.ok){const o=await s.json().catch(()=>({})),l=Object.values(o.errors||{}).flat()[0];throw new Error(s.status===422?l||"กรุณาตรวจช่วงวันที่":s.status===429?`คำขอมากเกินไป กรุณารอ ${s.headers.get("Retry-After")||60} วินาทีแล้วลองใหม่`:s.status===403?"คุณไม่มีสิทธิ์ส่งออกรายงานนี้":"ดาวน์โหลดรายงานไม่สำเร็จ กรุณาลองอีกครั้ง")}const n=URL.createObjectURL(await s.blob()),i=document.createElement("a");i.href=n,i.download="รายงานงานบริการ.xlsx",i.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}catch(s){M(s.message||"ดาวน์โหลดรายงานไม่สำเร็จ","error")}finally{delete a.dataset.downloading,a.removeAttribute("aria-busy")}return}if(r==="retry-dashboard"){Ga();return}if(r==="retry-report"){const{parts:s,params:n}=se();Xa(s,n);return}if(r==="retry-route"){if(Date.now()<Zt){M(`กรุณารออีก ${Math.ceil((Zt-Date.now())/1e3)} วินาทีก่อนลองใหม่`,"error");return}A(se().hash);return}if(r==="toggle-mobile-filters"){const s=a.getAttribute("aria-expanded")==="true",n=document.getElementById(a.getAttribute("aria-controls"));a.setAttribute("aria-expanded",String(!s)),a.querySelector("svg")?.classList.toggle("rotate-180",!s),n?.classList.toggle("hidden",s),n?.classList.toggle("flex",!s);return}if(r==="set-date-preset"){const s=a.dataset.from,n=a.dataset.to,i=a.dataset.form,o=i?document.getElementById(i):a.closest("form");if(o){if(o.elements.period_mode){const l=o.querySelector('input[name="period_mode"][value="custom"]');l&&(l.checked=!0,l.dispatchEvent(new Event("change",{bubbles:!0})))}o.elements.from&&(o.elements.from.value=s),o.elements.to&&(o.elements.to.value=n),Tt(o),o.requestSubmit?o.requestSubmit():o.dispatchEvent(new Event("submit",{bubbles:!0,cancelable:!0}))}return}}),document.addEventListener("submit",async t=>{if(t.target.id==="record-form"){t.preventDefault(),ts(t.target);return}if(t.target.id==="drainType-form"){t.preventDefault(),Lt(t.target,"drain-work-types");return}if(t.target.id==="drainType-filter"){t.preventDefault();const a=new FormData(t.target).get("q")?.trim();A("/drain-work-types"+(a?"?"+new URLSearchParams({q:a}):""));return}if(t.target.id==="zone-form"){t.preventDefault(),Lt(t.target,"cleaning-zones");return}if(t.target.id==="wasteType-form"){t.preventDefault(),Lt(t.target,"waste-types");return}if(t.target.id==="dashboard-filter"){t.preventDefault();const a=t.target,r=a.elements.from.value,s=a.elements.to.value,n=a.parentElement.querySelector("#dashboard-filter-error");if(!r&&!s){n&&n.classList.add("hidden"),A("/dashboard");return}if(!r||!s||r>s){n&&(n.textContent=!r||!s?"กรุณาระบุวันที่เริ่มต้นและสิ้นสุด":"วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น",n.classList.remove("hidden"));return}n&&n.classList.add("hidden"),A(`/dashboard?${new URLSearchParams({from:r,to:s})}`);return}if(t.target.id==="report-filter"){t.preventDefault();const a=t.target,r=a.elements.period_mode?.value,s=new URLSearchParams;if(r==="month"){if(!a.elements.month?.value)return;s.set("month",a.elements.month.value)}else{const i=a.elements.from?.value,o=a.elements.to?.value,l=a.querySelector("#report-filter-error");if(!i||!o||i>o){l&&(l.textContent=!i||!o?"กรุณาระบุวันที่เริ่มต้นและสิ้นสุด":"วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น");return}l&&(l.textContent=""),s.set("from",i),s.set("to",o)}const n=`#/reports${a.dataset.reportModule?`/${a.dataset.reportModule}`:""}?${s}`;A(n.replace("#",""));return}if(t.target.id==="filter-form"){t.preventDefault();const a=t.target,r=new URLSearchParams;new FormData(a).forEach((n,i)=>{const o=String(n).trim();o&&!(i==="sort"&&o==="newest")&&r.set(i,o)});const s=`#/module/${a.dataset.module}${r.size?`?${r}`:""}`;s!==se().hash&&A(s);return}if(t.target.id==="zone-filter"){t.preventDefault();const a=new FormData(t.target),r=new URLSearchParams;String(a.get("q")||"").trim()&&r.set("q",String(a.get("q")).trim()),a.get("status")&&a.get("status")!=="all"&&r.set("status",a.get("status")),a.get("sort")==="name"&&r.set("sort","name"),A(`/cleaning-zones${r.size?`?${r}`:""}`);return}if(t.target.id==="wasteType-filter"){t.preventDefault();const a=new FormData(t.target),r=new URLSearchParams;String(a.get("q")||"").trim()&&r.set("q",String(a.get("q")).trim()),A(`/waste-types${r.size?`?${r}`:""}`);return}if(t.target.id==="audit-filter"){t.preventDefault();const a=new FormData(t.target),r=new URLSearchParams;String(a.get("q")||"").trim()&&r.set("q",String(a.get("q")).trim()),a.get("action")&&a.get("action")!=="all"&&r.set("action",a.get("action")),a.get("from")&&r.set("from",a.get("from")),a.get("to")&&r.set("to",a.get("to")),A(`/audit-logs${r.size?`?${r}`:""}`);return}});const e=pr(t=>{t&&t.isConnected&&(t.requestSubmit?t.requestSubmit():t.dispatchEvent(new Event("submit",{bubbles:!0,cancelable:!0})))},500);document.addEventListener("input",t=>{if(t.target.dataset.action==="live-filter"&&t.target.type!=="date"){const a=t.target.form;a&&e(a)}}),document.addEventListener("change",t=>{if(t.target.name==="waste_type_id"&&t.target.closest("#record-form")&&Gr(t.target.form),t.target.dataset.action==="live-filter"){const a=t.target.form;a&&(a.requestSubmit?a.requestSubmit():a.dispatchEvent(new Event("submit",{bubbles:!0,cancelable:!0})))}if(t.target.name==="period_mode"&&t.target.closest("#report-filter")){const a=t.target.form,r=t.target.value==="custom",s=a.querySelector("[data-report-month]"),n=a.querySelector("[data-report-custom]");s&&(s.hidden=r),n&&(n.hidden=!r),a.elements.month&&(a.elements.month.disabled=r),a.elements.from&&(a.elements.from.disabled=!r),a.elements.to&&(a.elements.to.disabled=!r),Tt(a)}})}function Fs(){La(),wr(),cr(z),Ms(),rr(Us,{onDenied:e=>{if(!e.isCurrent())return;G(z,'<section class="panel-shadow mx-auto max-w-lg rounded-2xl border border-line bg-white p-6 text-center" role="alert"><h1 class="text-xl font-bold">ไม่มีสิทธิ์เข้าถึงหน้านี้</h1><p class="mt-2 text-sm text-muted">บัญชีนี้ยังไม่ได้รับสิทธิ์ดูข้อมูลในหมวดที่เลือก</p><a href="#/dashboard" class="mt-5 inline-flex min-h-11 items-center font-bold text-primary underline">กลับแดชบอร์ด</a></section>',null,[{label:"ไม่มีสิทธิ์เข้าถึง",current:!0}])},onError:(e,t)=>{if(!t.isCurrent())return;const a=e.status===429,r=Number(e.retryAfterSeconds)||0;Zt=a&&r>0?Date.now()+r*1e3:0;const s=a?"คำขอถี่เกินกำหนด":e.status===403?"ไม่มีสิทธิ์เข้าถึงข้อมูล":"โหลดหน้าไม่สำเร็จ",n=a?`กรุณารอ${r>0?` ${r} วินาที`:"สักครู่"}ก่อนลองใหม่`:e.status===403?"บัญชีนี้ยังไม่ได้รับสิทธิ์ดูข้อมูลในส่วนที่เลือก":"กรุณาลองใหม่อีกครั้ง หากยังพบปัญหาให้ติดต่อผู้ดูแลระบบ",i=`<section class="panel-shadow mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-6 text-center" role="alert"><h1 class="text-xl font-bold">${s}</h1><p class="mt-2 text-sm text-muted">${n}</p><button type="button" data-action="retry-route" class="mt-5 min-h-11 rounded-xl border border-line px-4 font-bold text-primary">ลองอีกครั้ง</button></section>`;G(z,i,null,[{label:"โหลดหน้าไม่สำเร็จ",current:!0}])},afterRender:()=>{we(),jt(document.getElementById("record-form"))}})}Fs();export{Is as E,Rs as a,$s as p,ks as t};
