const ke=[{id:"cleaning",label:"งานบริการรักษาความสะอาด",short:"รักษาความสะอาด",icon:"sparkles",tone:"mint"},{id:"waste",label:"งานบริการมูลฝอย",short:"บริการมูลฝอย",icon:"recycle",tone:"sky"},{id:"sanitation",label:"งานบริหารจัดการสิ่งปฏิกูล",short:"จัดการสิ่งปฏิกูล",icon:"droplet",tone:"amber"},{id:"projects",label:"งานพัฒนาระบบจัดการมูลฝอย",short:"พัฒนาระบบ",icon:"chart",tone:"violet"}],ue={name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},te=[{id:"road-washings",group:"cleaning",label:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",short:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",icon:"road",titleField:"location",fields:[ue,{name:"cleaning_zone_id",label:"เขตรักษาความสะอาด",type:"reference",reference:"cleaning-zones",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"waterway-cleanings",group:"cleaning",label:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",short:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",icon:"waves",titleField:"waterway_name",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"waterway_name",label:"ชื่อแหล่งน้ำ",type:"text",required:!0},{name:"distance_km",label:"ระยะทางปฏิบัติงาน",type:"number",unit:"เมตร",required:!0},{name:"quantity",label:"ปริมาณที่กำจัดได้",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"road-sweepings",group:"cleaning",label:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",short:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",icon:"sparkles",titleField:"road",fields:[ue,{name:"road",label:"ถนน",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"outsourced-cleanings",group:"cleaning",label:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",short:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",icon:"users",titleField:"location",fields:[ue,{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0},{name:"community",label:"ชุมชน",type:"text",required:!0}]},{id:"waste-collections",group:"waste",label:"งานบริหารจัดการมูลฝอย",short:"งานบริหารจัดการมูลฝอย",icon:"recycle",titleField:"source",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"source",label:"แหล่งที่เก็บ",type:"text",required:!0},{name:"waste_type_id",label:"ประเภทขยะมูลฝอย",type:"reference",reference:"waste-types",required:!0},{name:"weight",label:"น้ำหนัก",type:"number",unit:"กิโลกรัม",required:!0},{name:"hazardous_waste_name",label:"ชื่อขยะอันตราย",type:"text",required:!1,wasteTypeCode:"WASTE-004"}]},{id:"drain-cleanings",group:"sanitation",label:"งานลอกท่อระบายน้ำ",short:"ลอกท่อระบายน้ำ",icon:"droplet",titleField:"location",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"drain_work_type_id",label:"ประเภทงาน",type:"reference",reference:"drain-work-types",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"เมตร",required:!0},{name:"sediment_quantity",label:"ปริมาณตะกอน",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"septic-pumpings",group:"sanitation",label:"งานสูบสิ่งปฏิกูล",short:"สูบสิ่งปฏิกูล",icon:"truck",titleField:"service_date",fields:[{...ue,label:"วันที่"},{name:"service_users_count",label:"จำนวนผู้ใช้บริการ",type:"integer",unit:"คน",min:1,required:!0},{name:"volume",label:"ปริมาณสิ่งปฏิกูล (ลบ.ม.)",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"fee_amount",label:"จำนวนเงิน (บาท)",type:"number",unit:"บาท",required:!0},{name:"pond_id",label:"บ่อหมักที่ใส่",type:"reference",reference:"fermentation-ponds",required:!1},{name:"remark",label:"หมายเหตุ",type:"text",required:!1}]},{id:"septic-treatments",group:"sanitation",label:"การบำบัดสิ่งปฏิกูล",short:"บำบัดสิ่งปฏิกูล",icon:"flask",titleField:"service_date",fields:[{...ue,label:"วันเริ่ม"},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"treated_volume",label:"บำบัดสิ่งปฏิกูลรวม",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"sludge_quantity",label:"ปริมาณตะกอนสำหรับทำปุ๋ย",type:"number",unit:"กิโลกรัม",required:!0},{name:"fertilizer_remaining",label:"ปุ๋ยอินทรีย์สูตร 2 คงเหลือ",type:"number",unit:"กิโลกรัม",required:!0},{name:"microbial_note",label:"ข้อมูลการใส่น้ำจุลินทรีย์ชีวภาพ",type:"textarea",required:!0}]},{id:"waste-management-projects",group:"projects",label:"โครงการพัฒนาระบบจัดการมูลฝอย",short:"โครงการพัฒนา",icon:"chart",titleField:"project_name",fields:[ue,{name:"project_name",label:"ชื่อโครงการ",type:"text",required:!0},{name:"communities_count",label:"จำนวนชุมชนที่เข้าร่วม",type:"integer",unit:"ชุมชน",required:!0},{name:"participants_count",label:"ผู้เข้าร่วมโครงการ",type:"integer",unit:"คน",required:!0}]}];function _e(e){const t=te.find(s=>s.id===e);if(!t)return"";const a=ke.findIndex(s=>s.id===t.group)+1,r=te.filter(s=>s.group===t.group).findIndex(s=>s.id===e)+1;return a&&r?`${a}.${r}`:""}function mt(e){const t=ke.findIndex(a=>a.id===e);return t<0?"":String(t+1)}class Ge extends Error{constructor(t,a=0,r=null){super(t),this.name="ApiError",this.status=a,this.data=r,this.errors=r&&typeof r=="object"&&r.errors?r.errors:{}}get fieldErrors(){const t={};if(!this.errors||typeof this.errors!="object")return t;for(const[a,r]of Object.entries(this.errors))t[a]=Array.isArray(r)?r[0]||"":String(r||"");return t}get isValidationError(){return this.status===422}get isRateLimited(){return this.status===429}get isUnauthorized(){return this.status===401||this.status===419}get isForbidden(){return this.status===403}}function Ga(){return document.querySelector('meta[name="csrf-token"]')?.content||""}function Xa(){return window.serviceHubUrls?.login||"/login"}function v(e){const t=window.serviceHubUser;return t?(Array.isArray(t.roles)?t.roles:[]).includes("super-admin")?!0:(Array.isArray(t.permissions)?t.permissions:[]).includes(e):!1}const Ja=["super-admin","admin"];function Oe(){const e=window.serviceHubUser?.roles??[];return Array.isArray(e)&&e.some(t=>Ja.includes(t))}function nt(e){if(!Oe())return!1;if((window.serviceHubUser?.roles??[]).includes("super-admin"))return!0;const a=window.serviceHubUser?.permissions??[];return Array.isArray(a)&&a.includes(e)}function Pe(e){return(window.serviceHubUrls?.apiActivities||"/api/activities/__MODULE__").replace("__MODULE__",encodeURIComponent(e))}function Ve(e){return(window.serviceHubUrls?.apiReferences||"/api/references/__TYPE__").replace("__TYPE__",encodeURIComponent(e))}async function M(e,t={}){const a=Ga(),r={Accept:"application/json","X-Requested-With":"XMLHttpRequest",...a?{"X-CSRF-TOKEN":a}:{},...t.headers||{}};let s=t.body;const n=typeof FormData<"u"&&s instanceof FormData,i=typeof Blob<"u"&&s instanceof Blob,o=typeof URLSearchParams<"u"&&s instanceof URLSearchParams;s&&typeof s=="object"&&!n&&!i&&!o&&(s=JSON.stringify(s),r["Content-Type"]||(r["Content-Type"]="application/json"));let l;try{l=await fetch(e,{credentials:"same-origin",...t,headers:r,body:s})}catch(m){throw m instanceof Ge?m:new Ge(m.message||"ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้ กรุณาลองใหม่อีกครั้ง",0)}if(l.status===401||l.status===419){const m=Xa();throw window.location.assign(m),new Ge("เซสชันของคุณหมดอายุ กรุณาเข้าสู่ระบบใหม่",l.status)}const d=await l.json().catch(()=>({}));if(!l.ok){let m=d.message,u=0;if(l.status===429){const f=l.headers?.get?.("Retry-After"),x=Number(f);u=Number.isFinite(x)&&x>0?Math.ceil(x):Math.max(0,Math.ceil((Date.parse(f||"")-Date.now())/1e3)||0),m=u?`คำขอส่งมาถี่เกินไป กรุณารอ ${u} วินาทีแล้วลองใหม่อีกครั้ง`:"คำขอส่งมาถี่เกินไป กรุณารอสักครู่แล้วลองใหม่อีกครั้ง (Too Many Attempts)"}else l.status===403?m=m||"คุณไม่มีสิทธิ์ดำเนินการในส่วนนี้":l.status===422?m=m||"ข้อมูลที่ส่งไม่ถูกต้อง กรุณาตรวจสอบข้อมูลอีกครั้ง":m=m||`เกิดข้อผิดพลาด (${l.status})`;const p=new Ge(m,l.status,d);throw p.fields=d.errors||{},p.retryAfterSeconds=u,p}return d}async function $a(e,t={}){let a=1;const r=[];for(;;){const s=e.includes("?")?"&":"?",n=`${e}${s}per_page=100&page=${a}`,i=await M(n,t);Array.isArray(i.data)&&r.push(...i.data);const o=i.meta?.last_page||1;if(a>=o)break;a++}return r}function it(){return window.serviceHubUrls?.apiPonds||"/api/ponds"}const ka=" — เทศบาลนครนนทบุรี",At="/dashboard";function ot(e=window.location.hash){let t=e||"";if(t.startsWith("#")&&(t=t.slice(1)),t.startsWith("figmacapture="))return{hash:"#/dashboard",path:"/dashboard",parts:["dashboard"],params:new URLSearchParams,query:{}};const[a,r=""]=(t||At).split("?"),s=a.startsWith("/")?a:`/${a}`,n=s.split("/").filter(Boolean),i=new URLSearchParams(r),o=Object.fromEntries(i.entries());return{hash:`#${s}${r?`?${r}`:""}`,path:s,parts:n.length?n:["dashboard"],params:i,query:o}}function se(){return ot()}function ta(e,t=ka){const a=(e||"แดชบอร์ดฝ่ายบริการ").trim();a.endsWith(t.trim())?document.title=a:document.title=`${a}${t}`}function Qa(e){const[t,a]=e.parts;return t==="dashboard"||!e.parts.length?"แดชบอร์ดฝ่ายบริการ":t==="login"?"เข้าสู่ระบบ":t==="users"?"จัดการผู้ใช้งาน":t==="profile"?"โปรไฟล์ส่วนบุคคล":t==="audit-logs"?"ประวัติการแก้ไข":t==="cleaning-zones"?"เขตรักษาความสะอาด":t==="drain-work-types"?"ประเภทงานลอกท่อ":t==="waste-types"?"ประเภทขยะมูลฝอย":t==="ponds"?"แผนผังบ่อหมักสิ่งปฏิกูล":t==="reports"?te.find(s=>s.id===a)?.short||"รายงาน":t==="module"?te.find(s=>s.id===a)?.short||"งานบริการ":"แดชบอร์ดฝ่ายบริการ"}class er{constructor(t={},a={}){let r={};t&&typeof t=="object"&&!t.defaultRoute&&!t.routes?r={routes:t,...a}:r=t||{},this.routes={},this.options={defaultRoute:At,titleSuffix:ka,...r},this.current=ot(),this.beforeHooks=[],this.afterHooks=[],this.notFoundHandler=null,this.navigationSequence=0,this.options.routes&&this.registerRoutes(this.options.routes)}registerRoutes(t){for(const[a,r]of Object.entries(t))typeof r=="function"?this.routes[a]={handler:r}:this.routes[a]=r}setNotFound(t){this.notFoundHandler=t}beforeEach(t){this.beforeHooks.push(t)}afterEach(t){this.afterHooks.push(t)}navigate(t,a={}){let r=t||At;r.startsWith("#")&&(r=r.slice(1)),r.startsWith("/")||(r=`/${r}`);const s=`#${r}`;window.location.hash===s?this.resolve():a.replace?window.location.replace(s):window.location.hash=s,a.noScroll||window.scrollTo({top:0,behavior:"smooth"})}async checkGuards(t,a){if(t.parts[0]==="login"){const s=window.serviceHubUrls?.login||"/login";return window.location.replace(s),!1}for(const s of this.beforeHooks){const n=await s(t);if(n===!1)return!1;if(typeof n=="string")return n}if(a?.guard){const s=await a.guard(t);if(s===!1)return!1;if(typeof s=="string")return s}const r=t.parts[0];if(r==="users"&&!Oe()||r==="audit-logs"&&!v("audit-logs.view")||r==="cleaning-zones"&&!v("cleaning-zones.view")||r==="drain-work-types"&&!v("drain-work-types.view")||r==="waste-types"&&!v("waste-types.view"))return!1;if(r==="module"&&t.parts[1]){const s=t.parts[1];if(!v(`${s}.view`))return!1}return!0}async resolve(){const t=++this.navigationSequence,a=ot();a.isCurrent=()=>t===this.navigationSequence&&ot().hash===a.hash,this.current=a;const r=a.parts[0]||"dashboard",s=this.routes[r]||this.routes["*"],n=await this.checkGuards(a,s);if(!a.isCurrent())return;if(n===!1){typeof this.options.onDenied=="function"?await this.options.onDenied(a):this.notFoundHandler&&await this.notFoundHandler(a),ta("ไม่พบหน้าหรือไม่มีสิทธิ์เข้าถึง",this.options.titleSuffix);return}if(typeof n=="string"){this.navigate(n);return}let i="";s?.title?i=typeof s.title=="function"?s.title(a):s.title:i=Qa(a),ta(i,this.options.titleSuffix);try{s?.handler?await s.handler(a):this.notFoundHandler&&await this.notFoundHandler(a)}catch(o){if(!a.isCurrent())return;if(typeof this.options.onError=="function")await this.options.onError(o,a);else throw o;return}if(a.isCurrent()){for(const o of this.afterHooks)o(a);typeof this.options.afterRender=="function"&&this.options.afterRender(a)}}init(){window.addEventListener("hashchange",()=>this.resolve()),this.resolve()}}let Fe=null;function tr(e={},t={}){return Fe=new er(e,t),Fe.init(),Fe}function A(e,t={}){Fe?Fe.navigate(e,t):(window.location.hash=e.startsWith("#")?e:`#${e}`,window.scrollTo({top:0,behavior:"smooth"}))}const c=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),h=(e,t={})=>new Intl.NumberFormat("th-TH",{maximumFractionDigits:2,...t}).format(Number(e)||0);function H(e){if(!e)return"—";const t=String(e).slice(0,10);return new Intl.DateTimeFormat("th-TH",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Bangkok"}).format(new Date(`${t}T12:00:00+07:00`))}const ar={"super-admin":"ผู้แก้ไขข้อมูล",viewer:"ผู้ดูข้อมูล"},rr={"super-admin":"border-red-200 bg-red-50 text-red-700",viewer:"border-gray-200 bg-gray-50 text-gray-700"};function _a(e){const t=String(e||"").trim().split(/\s+/);return t.length>=2?(t[0][0]+t[1][0]).toUpperCase():String(e||"?")[0].toUpperCase()}const me=e=>`#/module/${e}`,aa={grid:'<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',sparkles:'<path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z"/><path d="m19 17 .7 1.3L21 19l-1.3.7L19 21l-.7-1.3L17 19l1.3-.7L19 17ZM4 17l.5 1L6 18.5 4.5 19 4 20l-.5-1L2 18.5l1.5-.5L4 17Z"/>',recycle:'<path d="m7 19-2-3.4a2 2 0 0 1 0-2l1-1.7M9 5h5.2a2 2 0 0 1 1.7 1l1.4 2.4M19 11l2 3.5a2 2 0 0 1 0 2l-1.4 2.4a2 2 0 0 1-1.7 1H13"/><path d="m4 12 2.8-.8L7.5 14M17 7.5l.5 3 2.8-.9M11 21l2-2-2-2"/>',droplet:'<path d="M12 22a8 8 0 0 0 8-8c0-4.4-8-12-8-12S4 9.6 4 14a8 8 0 0 0 8 8Z"/>',chart:'<path d="M3 3v18h18"/><path d="m7 16 4-5 3 2 5-7"/>',road:'<path d="M7 3 4 21M17 3l3 18M12 3v3m0 4v4m0 4v3"/>',waves:'<path d="M2 8c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2M2 14c2.5 0 2.5 2 5 2s2.5-2 5-2 2.5 2 5 2 2.5-2 5-2"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',truck:'<path d="M2 5h12v12H2zM14 9h4l4 4v4h-8z"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/>',flask:'<path d="M9 3h6M10 3v7l-5.5 9a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 10V3M8 16h8"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',plus:'<path d="M12 5v14M5 12h14"/>',arrow:'<path d="m5 12 14 0m-6-6 6 6-6 6"/>',chevron:'<path d="m9 18 6-6-6-6"/>',chevronDown:'<path d="m6 9 6 6 6-6"/>',menu:'<path d="M4 6h16M4 12h16M4 18h16"/>',close:'<path d="M18 6 6 18M6 6l12 12"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4M17 3v4M3 10h18"/>',filter:'<path d="M4 7h16M7 12h10M10 17h4"/>',ellipsis:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',edit:'<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L10 16l-4 1 1-4 9.5-9.5Z"/>',trash:'<path d="M3 6h18M8 6V4h8v2M5 6l1 15h12l1-15M10 10v7M14 10v7"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 11v6M12 7h.01"/>',check:'<path d="m5 12 4 4L19 6"/>',empty:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 10h8M8 14h5"/>',logout:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',login:'<path d="M10 17l5-5-5-5M15 12H3M13 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6"/>',lock:'<rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',eye:'<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',eyeOff:'<path d="M9.88 9.88a3 3 0 1 0 4.24 4.24"/><path d="M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68"/><path d="M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61"/><line x1="2" x2="22" y1="2" y2="22"/>',layers:'<path d="m12 2 10 6.5-10 6.5L2 8.5 12 2Z"/><path d="m2 15.5 10 6.5 10-6.5"/><path d="m2 12 10 6.5 10-6.5"/>',box:'<path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"/><path d="m3.3 7 8.7 5 8.7-5M12 22V12"/>',bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>',leaf:'<path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z"/><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12"/>',fileText:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/>',bars:'<path d="M18 20V10M12 20V4M6 20v-6"/>'};function b(e,t=20,a="",r={}){const s=aa[e];s||typeof process>"u"&&console.warn(`[icons] ไม่พบ icon ชื่อ "${e}" — ใช้ "grid" แทน`);const n=s||aa.grid,o=!!(r["aria-label"]||r.title||r.role==="img")?'role="img"':'aria-hidden="true"',l=Object.entries(r).filter(([d])=>d!=="aria-hidden"&&d!=="role").map(([d,m])=>`${d}="${c(m)}"`).join(" ");return`<svg class="${a}" width="${t}" height="${t}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${o} ${l}>${n}</svg>`}function V(e,t,a,r="",s="",n=""){return`<div class="mb-5 flex min-w-0 max-w-full flex-col justify-between gap-3 border-b border-line pb-4 sm:mb-6 sm:flex-row sm:items-end">
    <div class="flex min-w-0 max-w-full flex-1 items-start gap-3.5">
      ${s?`<span class="stop-tag stop-tag-lg" aria-label="หมวดงาน ${c(s)}">${c(s)}</span>`:""}
      <div class="min-w-0 flex-1">
        <h1 class="type-page-title break-words text-ink">${c(t)}</h1>
        ${n?`<p class="mt-1 text-sm text-ink">${c(n)}</p>`:""}
        <p class="mt-1 break-words text-xs leading-relaxed text-muted sm:text-sm">${c(a)}</p>
      </div>
    </div>
    ${r?`<div class="w-full shrink-0 sm:w-auto">${r}</div>`:""}
  </div>`}const Se=(e,t,a="plus")=>`<a href="${t}" class="inline-flex min-h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm type-primary-action text-white transition hover:bg-primary-dark">${b(a,18)}${c(e)}</a>`,ee=(e,t,a="arrow")=>`<a href="${t}" class="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-md border border-line bg-white px-4 py-2.5 text-sm type-body text-ink transition hover:border-[#9eb3ab] hover:bg-[#f2f4f0]">${c(e)}${b(a,17)}</a>`;let ra=null,oe=null;function Sa(){return oe&&document.body.contains(oe)||(oe=document.getElementById("toast-container"),oe||(oe=document.createElement("div"),oe.id="toast-container",oe.className="fixed inset-x-4 bottom-4 z-[70] flex flex-col gap-2 sm:inset-x-auto sm:bottom-5 sm:right-5 pointer-events-none",document.body.appendChild(oe))),oe}function U(e,t="success"){const a=Sa();a.innerHTML="",clearTimeout(ra);const r=t==="error",s=r?"border-red-200 bg-white text-red-700":"border-[#c6e9d8] bg-white text-primary-dark",n=r?"info":"check",i=document.createElement("div");i.role="status",i.setAttribute("aria-live","polite"),i.className=`app-toast pointer-events-auto flex max-w-sm items-center gap-3 rounded-2xl border px-4 py-3.5 text-sm font-semibold shadow-xl transition-all duration-200 ${s}`,i.innerHTML=`
    ${b(n,19,"shrink-0")}
    <span class="flex-1">${c(e)}</span>
    <button type="button" class="ml-2 rounded-lg p-1 text-muted hover:bg-canvas transition" aria-label="ปิดข้อความ">
      ${b("close",17)}
    </button>
  `,i.querySelector("button")?.addEventListener("click",()=>{i.remove()}),a.appendChild(i),ra=setTimeout(()=>{i.remove()},4200)}function we(){document.querySelectorAll("select.field:not(.custom-select-applied):not(.master-native-select)").forEach(e=>{e.classList.add("custom-select-applied"),e.style.display="none";const t=document.createElement("div");t.className="relative w-full";const a=document.createElement("button");a.type="button",a.className=e.className.replace("custom-select-applied","").replace("hidden","")+" flex items-center justify-between text-left";const r=()=>'<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-muted" aria-hidden="true"><polyline points="6 9 12 15 18 9"></polyline></svg>';a.innerHTML=`<span class="truncate">${e.options[e.selectedIndex]?.text||""}</span>${r()}`,e.getAttribute("aria-invalid")==="true"&&a.setAttribute("aria-invalid","true");const s=document.createElement("div");s.className="absolute left-0 top-[calc(100%+6px)] z-20 hidden w-full overflow-y-auto max-h-60 rounded-xl border border-line bg-white shadow-xl custom-select-menu py-1";const n=()=>{a.innerHTML=`<span class="truncate">${e.options[e.selectedIndex]?.text||""}</span>${r()}`},i=Array.from(e.options).filter(o=>!o.disabled);i.forEach(o=>{const l=document.createElement("div");l.className=`cursor-pointer px-4 py-2.5 text-sm transition hover:bg-[#e9f5ee] ${o.selected?"bg-[#EEF2EF] font-bold text-primary":""}`,l.textContent=o.text,l.onclick=()=>{e.value=o.value,e.dispatchEvent(new Event("change",{bubbles:!0})),e.dispatchEvent(new Event("input",{bubbles:!0})),s.classList.add("hidden"),n(),Array.from(s.children).forEach((d,m)=>{d.className=`cursor-pointer px-4 py-2.5 text-sm transition hover:bg-[#e9f5ee] ${i[m].selected?"bg-[#EEF2EF] font-bold text-primary":""}`})},s.appendChild(l)}),a.onclick=o=>{o.preventDefault();const l=!s.classList.contains("hidden");document.querySelectorAll(".custom-select-menu").forEach(d=>d.classList.add("hidden")),l||s.classList.remove("hidden")},e.parentNode.insertBefore(t,e),t.appendChild(a),t.appendChild(s),t.appendChild(e)})}const Xe=["มกราคม","กุมภาพันธ์","มีนาคม","เมษายน","พฤษภาคม","มิถุนายน","กรกฎาคม","สิงหาคม","กันยายน","ตุลาคม","พฤศจิกายน","ธันวาคม"],sr=["อา.","จ.","อ.","พ.","พฤ.","ศ.","ส."],Q=e=>String(e).padStart(2,"0"),Ea=e=>`${String(e.getUTCFullYear()).padStart(4,"0")}-${Q(e.getUTCMonth()+1)}-${Q(e.getUTCDate())}`,$e=(e,t,a)=>{const r=new Date(0);return r.setUTCFullYear(e,t-1,a),r.setUTCHours(0,0,0,0),r};function Vt(e,t="date"){const a=String(e).match(t==="month"?/^(\d{4})-(\d{2})$/:/^(\d{4})-(\d{2})-(\d{2})$/);if(!a)return!1;const[,r,s,n="1"]=a,i=$e(+r,+s,+n);return+r>=1&&+r<=9999&&i.getUTCFullYear()===+r&&i.getUTCMonth()+1===+s&&i.getUTCDate()===+n}function qa(e,t="date"){if(!String(e).trim())return"";const a=String(e).trim().match(t==="month"?/^(\d{1,2})\/(\d{4,5})$/:/^(\d{1,2})\/(\d{1,2})\/(\d{4,5})$/);if(!a)return null;const r=a.slice(1).map(Number),s=r.at(-1)-543,n=t==="month"?r[0]:r[1],i=`${String(s).padStart(4,"0")}-${Q(n)}${t==="month"?"":`-${Q(r[0])}`}`;return Vt(i,t)?i:null}function nr(e,t="date"){if(!Vt(e,t))return"";const[a,r,s]=e.split("-").map(Number);return`${t==="month"?"":`${Q(s)}/`}${Q(r)}/${a+543}`}function Me(){const e=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date);return["year","month","day"].map(t=>e.find(a=>a.type===t).value).join("-")}function ir(e,t,a=!1){const[r,s,n]=e.split("-").map(Number),i=$e(r,s,n),o={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7,Home:-i.getUTCDay(),End:6-i.getUTCDay()};if(t in o)i.setUTCDate(n+o[t]);else if(t==="PageUp"||t==="PageDown"){const l=(t==="PageUp"?-1:1)*(a?12:1);i.setUTCDate(1),i.setUTCMonth(i.getUTCMonth()+l);const d=$e(i.getUTCFullYear(),i.getUTCMonth()+2,0).getUTCDate();i.setUTCDate(Math.min(n,d))}return Ea(i)}const Re=new WeakMap;let j=null,sa=!1,or=0;function Wt(e){const{canonical:t,text:a,button:r}=e;a.value=nr(t.value,e.mode),a.disabled=r.disabled=t.disabled,e.committed=t.value,a.setCustomValidity(!t.value&&a.required?"กรุณาระบุวันที่ พ.ศ.":""),a.removeAttribute("aria-invalid")}function Ct(e=document){e.querySelectorAll("[data-thai-canonical]").forEach(t=>Wt(Re.get(t)))}function lt(e,t,a=!0){const r=e.committed!==t;e.canonical.value=t,Wt(e),r&&a&&e.canonical.dispatchEvent(new Event("change",{bubbles:!0}))}function La(e,t){const a=qa(e.text.value,e.mode);let r=a===null?`กรุณากรอก${e.mode==="month"?"เดือน/ปี":"วัน/เดือน/ปี"} พ.ศ. ที่ถูกต้อง`:"";return a===""&&e.text.required&&(r="กรุณาระบุวันที่ พ.ศ."),a&&(e.min&&a<e.min||e.max&&a>e.max)&&(r="วันที่อยู่นอกช่วงที่กำหนด"),e.text.setCustomValidity(r),r?(e.canonical.value="",e.text.setAttribute("aria-invalid","true"),!1):(lt(e,a,t),!0)}function xe(e=!0){if(!j)return;const{dialog:t,binding:a}=j;j=null,t.remove(),a.button.setAttribute("aria-expanded","false"),e&&a.text.isConnected&&a.text.focus()}function Je(e=null){const t=j,{binding:a,dialog:r,year:s,month:n}=t,i=a.canonical.value,o=Me(),l=`พ.ศ. ${s+543}`,d=u=>a.min&&u<a.min||a.max&&u>a.max;let m;if(a.mode==="month")m=`<div class="grid grid-cols-3 gap-1">${Xe.map((u,p)=>{const f=`${String(s).padStart(4,"0")}-${Q(p+1)}`;return`<button type="button" data-value="${f}" class="rounded-lg border border-line px-1 py-3 text-xs ${i===f?"bg-primary text-white":""}" ${d(f)?"disabled":""} aria-label="${u} ${l}">${u}</button>`}).join("")}</div>`;else{const u=$e(s,n,1),p=$e(s,n+1,0).getUTCDate(),f=Array.from({length:p},(B,q)=>`${String(s).padStart(4,"0")}-${Q(n)}-${Q(q+1)}`).filter(B=>!d(B)),x=e||t.focusDate,w=f.includes(x)?x:f[0],E=Array.from({length:Math.ceil((u.getUTCDay()+p)/7)*7},(B,q)=>{const D=q-u.getUTCDay()+1;if(D<1||D>p)return"<td></td>";const T=`${String(s).padStart(4,"0")}-${Q(n)}-${Q(D)}`,W=T===i,y=new Intl.DateTimeFormat("th-TH-u-ca-buddhist",{dateStyle:"full",timeZone:"UTC"}).format($e(s,n,D));return`<td role="gridcell" aria-selected="${W}"><button type="button" data-value="${T}" tabindex="${T===w?0:-1}" aria-label="${c(y)}" ${T===o?'aria-current="date"':""} ${d(T)?"disabled":""} class="h-9 w-full rounded-lg text-sm ${W?"bg-primary text-white":T===o?"border border-primary":"hover:bg-canvas"}">${D}</button></td>`}),_=Array.from({length:E.length/7},(B,q)=>`<tr>${E.slice(q*7,q*7+7).join("")}</tr>`).join("");m=`<table role="grid" aria-label="${Xe[n-1]} ${l}" class="w-full table-fixed"><thead><tr>${sr.map(B=>`<th scope="col" class="py-2 text-xs text-muted">${B}</th>`).join("")}</tr></thead><tbody>${_}</tbody></table>`}r.innerHTML=`<div class="flex items-center justify-between gap-2"><h2 id="thai-calendar-title" class="font-bold" aria-live="polite">${a.mode==="month"?"เลือกเดือน":Xe[n-1]} ${l}</h2><button type="button" data-calendar="close" class="min-h-11 px-2 text-sm text-primary">ปิด</button></div>
    <div class="my-2 flex items-center gap-2"><button type="button" data-calendar="previous" aria-label="${a.mode==="month"?"ปีก่อนหน้า":"เดือนก่อนหน้า"}" class="min-h-11 px-2">‹</button>${a.mode==="date"?`<label class="min-w-0 flex-1"><span class="sr-only">เดือน</span><select data-calendar="month" class="field text-sm">${Xe.map((u,p)=>`<option value="${p+1}" ${n===p+1?"selected":""}>${u}</option>`).join("")}</select></label>`:""}<label class="min-w-0 flex-1"><span class="sr-only">ปี พ.ศ.</span><input data-calendar="year" type="number" class="field text-sm" min="544" max="10542" value="${s+543}"></label><button type="button" data-calendar="next" aria-label="${a.mode==="month"?"ปีถัดไป":"เดือนถัดไป"}" class="min-h-11 px-2">›</button></div>${m}<p class="mt-2 text-xs text-muted">ใช้ลูกศรเลือกวัน Enter เพื่อยืนยัน และ Escape เพื่อปิด</p><div class="mt-3 flex justify-between gap-2"><button type="button" data-calendar="clear" class="min-h-11 px-3 text-primary">ล้างค่า</button><button type="button" data-calendar="today" class="min-h-11 px-3 text-primary">${a.mode==="month"?"เดือนนี้":"วันนี้"}</button></div>`,e&&r.querySelector(`[data-value="${e}"]`)?.focus()}function na(e){xe(!1);let t=e.canonical.value||(e.mode==="month"?Me().slice(0,7):Me());e.min&&t<e.min&&(t=e.min),e.max&&t>e.max&&(t=e.max);const[a,r,s=1]=t.split("-").map(Number),n=document.createElement("dialog");n.id="thai-calendar",n.className="thai-calendar rounded-2xl border border-line bg-white p-3 text-ink shadow-xl",n.setAttribute("aria-labelledby","thai-calendar-title"),document.body.append(n),j={binding:e,dialog:n,year:a,month:r,focusDate:`${String(a).padStart(4,"0")}-${Q(r)}-${Q(s)}`},e.button.setAttribute("aria-expanded","true"),Je(),n.addEventListener("cancel",i=>{i.preventDefault(),xe()}),n.addEventListener("click",i=>{const o=i.target.closest("button");if(!o||!j)return;if(o.dataset.value){lt(e,o.dataset.value),xe();return}const l=o.dataset.calendar;if(l==="close")xe();else if(l==="clear")lt(e,""),xe();else if(l==="today"){const d=e.mode==="month"?Me().slice(0,7):Me();e.min&&d<e.min||e.max&&d>e.max||(lt(e,d),xe())}else if(l==="previous"||l==="next"){const d=$e(j.year,j.month,1);if(d.setUTCMonth(d.getUTCMonth()+(l==="previous"?-1:1)*(e.mode==="month"?12:1)),d.getUTCFullYear()<1||d.getUTCFullYear()>9999)return;j.year=d.getUTCFullYear(),j.month=d.getUTCMonth()+1,j.focusDate=Ea(d),Je(),n.querySelector(`[data-calendar="${l}"]`)?.focus()}}),n.addEventListener("change",i=>{const o=i.target.dataset.calendar;if(o==="month")j.month=Number(i.target.value);else if(o==="year"){const l=Number(i.target.value)-543;if(!Number.isInteger(l)||l<1||l>9999){i.target.value=j.year+543;return}j.year=l}else return;j.focusDate=`${String(j.year).padStart(4,"0")}-${Q(j.month)}-01`,Je(),n.querySelector(`[data-calendar="${o}"]`)?.focus()}),n.addEventListener("keydown",i=>{if(i.key==="Escape"){i.preventDefault(),xe();return}if(i.key==="Tab"){const m=[...n.querySelectorAll('button:not([disabled]):not([tabindex="-1"]), input, select')],u=m[0],p=m.at(-1);i.shiftKey&&document.activeElement===u?(i.preventDefault(),p.focus()):!i.shiftKey&&document.activeElement===p&&(i.preventDefault(),u.focus())}if(e.mode!=="date"||!i.target.dataset.value||!["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(i.key))return;i.preventDefault();const o=ir(i.target.dataset.value,i.key,i.shiftKey);if(!Vt(o)||e.min&&o<e.min||e.max&&o>e.max)return;const[l,d]=o.split("-").map(Number);j.year=l,j.month=d,j.focusDate=o,Je(o)}),n.showModal(),(n.querySelector('[data-value][tabindex="0"]:not([disabled])')||n.querySelector('[data-calendar="close"]')).focus()}function ia(e=document){e.querySelectorAll('input[type="date"], input[type="month"]').forEach(t=>{const a=t.type,r=document.createElement("input"),s=t.id,n=s===t.name&&s?`${s}-display`:s||`thai-date-${++or}`;if(n!==s&&s)for(const m of t.labels||[])m.htmlFor===s&&(m.htmlFor=n);r.type="text",r.id=n,r.className=t.className,r.inputMode="numeric",r.autocomplete="off",r.required=t.required,r.placeholder=a==="month"?"เดือน/ปี พ.ศ.":"วัน/เดือน/ปี พ.ศ.",r.setAttribute("aria-describedby",`${t.getAttribute("aria-describedby")||""} ${n}-format`.trim()),t.hasAttribute("aria-invalid")&&r.setAttribute("aria-invalid",t.getAttribute("aria-invalid")),r.setAttribute("data-thai-display","");const i=document.createElement("span");i.className="thai-date-field";const o=document.createElement("button");o.type="button",o.className="thai-date-open",o.textContent="▦",o.setAttribute("aria-label",a==="month"?"เปิดตัวเลือกเดือนภาษาไทย":"เปิดปฏิทินภาษาไทย"),o.setAttribute("aria-haspopup","dialog"),o.setAttribute("aria-expanded","false"),o.setAttribute("aria-controls","thai-calendar");const l=document.createElement("span");l.id=`${n}-format`,l.className="sr-only",l.textContent=a==="month"?"กรอกเดือน/ปี พ.ศ. เช่น 10/2569":"กรอกวัน/เดือน/ปี พ.ศ. เช่น 09/10/2569",t.before(i),i.append(t,r,o,l),t.type="hidden",t.id=`${n}-iso`,t.required=!1,t.dataset.thaiCanonical=a;const d={canonical:t,text:r,button:o,mode:a,min:t.min,max:t.max,initialValue:t.value};Re.set(t,d),Wt(d),t.getAttribute("aria-invalid")==="true"&&r.setAttribute("aria-invalid","true"),r.addEventListener("input",()=>{const m=qa(r.value,a);r.setCustomValidity(m===null?"กรุณากรอกวันที่ พ.ศ. ให้ครบและถูกต้อง":m===""&&r.required?"กรุณาระบุวันที่ พ.ศ.":""),m===null&&(t.value="")}),r.addEventListener("change",()=>La(d,!0)),r.addEventListener("keydown",m=>{m.key==="ArrowDown"&&m.altKey&&(m.preventDefault(),na(d))}),o.addEventListener("click",()=>na(d))})}function lr(e){sa||(sa=!0,ia(e),new MutationObserver(()=>{j&&!j.binding.text.isConnected&&xe(!1),ia(e),e.querySelectorAll("[data-thai-canonical]").forEach(t=>{const a=Re.get(t);a.text.disabled!==t.disabled&&(a.text.disabled=t.disabled),a.button.disabled!==t.disabled&&(a.button.disabled=t.disabled)})}).observe(e,{childList:!0,subtree:!0,attributes:!0,attributeFilter:["disabled"]}),document.addEventListener("submit",t=>{const r=[...t.target.querySelectorAll("[data-thai-canonical]")].filter(s=>!s.disabled);for(const s of r){const n=Re.get(s);if(!La(n,!1)||!n.text.checkValidity()){t.preventDefault(),t.stopImmediatePropagation(),n.text.reportValidity(),n.text.focus();return}}},!0),document.addEventListener("reset",t=>setTimeout(()=>{t.target.querySelectorAll("[data-thai-canonical]").forEach(a=>{a.value=Re.get(a).initialValue}),Ct(t.target)},0)))}function Qe(e){const t=e.getFullYear(),a=String(e.getMonth()+1).padStart(2,"0"),r=String(e.getDate()).padStart(2,"0");return`${t}-${a}-${r}`}function dr(e){const t=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date),a=n=>Number(t.find(i=>i.type===n).value),r=new Date(a("year"),a("month")-1,a("day")),s=Qe(r);switch(e){case"all":return{from:"",to:""};case"today":return{from:s,to:s};case"7d":{const n=new Date(r);return n.setDate(n.getDate()-6),{from:Qe(n),to:s}}case"month":{const n=new Date(r.getFullYear(),r.getMonth(),1);return{from:Qe(n),to:s}}case"30d":{const n=new Date(r);return n.setDate(n.getDate()-29),{from:Qe(n),to:s}}default:return{from:s,to:s}}}const cr=[{id:"all",label:"ทั้งหมด"},{id:"today",label:"วันนี้"},{id:"7d",label:"7 วันล่าสุด"},{id:"month",label:"เดือนนี้"},{id:"30d",label:"30 วันล่าสุด"}];function wt({from:e="",to:t="",formId:a="",cls:r=""}={}){return`
    <div class="flex flex-wrap items-center gap-1.5 ${r}" role="group" aria-label="ช่วงเวลาด่วน">
      <span class="text-xs font-semibold text-muted mr-1">ช่วงด่วน:</span>
      ${cr.map(s=>{const n=dr(s.id),i=s.id==="all"?!e&&!t:!!e&&e===n.from&&t===n.to;return`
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
  `}function ur(e,t=300){let a=null;return function(...r){clearTimeout(a),a=setTimeout(()=>{e.apply(this,r)},t)}}const mr=new URL(""+new URL("nonthaburi-logo-BUg5neRh.png",import.meta.url).href,import.meta.url).href,et=(e,t)=>{const a=mt(e);return a?`<span class="line-tag" aria-hidden="true">${a}</span>`:b(t,18,"shrink-0")},kt=e=>te.find(t=>t.id===e)?.group,Zt="#/cleaning-zones",Kt="#/waste-types",Yt=[{type:"group",id:"cleaning",label:"งานบริการรักษาความสะอาด",icon:"sparkles",children:[{module:"road-washings",label:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",children:[{module:"cleaning-zones",href:Zt,label:"เขตรักษาความสะอาด"}]},{module:"waterway-cleanings",label:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ"},{module:"road-sweepings",label:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ"},{module:"outsourced-cleanings",label:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม"}]},{type:"link",module:"waste-collections",label:"งานบริหารจัดการมูลฝอย",icon:"recycle",children:[{module:"waste-types",href:Kt,label:"ประเภทขยะมูลฝอย"}]},{type:"group",id:"sanitation",label:"งานบริหารจัดการสิ่งปฏิกูล",icon:"droplet",children:[{module:"drain-cleanings",label:"งานลอกท่อระบายน้ำ",children:[{module:"drain-work-types",href:"#/drain-work-types",label:"ประเภทงานลอกท่อ"}]},{module:"septic-pumpings",label:"งานสูบสิ่งปฏิกูล",children:[{module:"fermentation-ponds",href:"#/ponds",label:"แผนผังบ่อหมัก"}]},{module:"septic-treatments",label:"การบำบัดสิ่งปฏิกูล"}]},{type:"link",module:"waste-management-projects",label:"โครงการต่าง ๆ",icon:"chart"}];let S=!1,X=!1,ae=!1,oa=!1;try{ae=localStorage.getItem("servicehub.sidebar-collapsed")==="true"}catch{}const ne=new Set;function Aa(e=!ae){ae=e;try{localStorage.setItem("servicehub.sidebar-collapsed",String(e))}catch{}We()}function pr(e){Aa(!1),ne.add(e);const t=document.getElementById(`sidebar-group-${e}`)||document.getElementById(`sidebar-subgroup-${e}`);t&&(t.hidden=!1),document.querySelectorAll(`[data-group="${e}"][aria-expanded]`).forEach(a=>a.setAttribute("aria-expanded","true")),document.querySelector(`[data-group="${e}"][aria-expanded] svg:last-child`)?.classList.add("rotate-180"),document.querySelector(`[data-group="${e}"][aria-expanded]`)?.focus()}function pt(e){const t=S;S=typeof e=="boolean"?e:!S,We(),!t&&S&&document.querySelector('#sidebar [data-action="close-menu"]')?.focus(),t&&!S&&window.innerWidth<1024&&document.querySelector('[data-action="open-menu"]')?.focus()}function ft(){X=!1;const e=document.getElementById("user-menu-dropdown"),t=document.getElementById("user-menu-button");e&&(e.classList.add("opacity-0","invisible","-translate-y-1","pointer-events-none"),e.classList.remove("opacity-100","visible","translate-y-0","pointer-events-auto"),e.hidden=!0),t&&(t.setAttribute("aria-expanded","false"),t.classList.remove("border-primary","bg-[#EEF2EF]"),t.querySelector("svg:last-child")?.classList.remove("rotate-180"))}function fr(){X=!X;const e=document.getElementById("user-menu-dropdown"),t=document.getElementById("user-menu-button");e&&(X?(e.classList.remove("opacity-0","invisible","-translate-y-1","pointer-events-none"),e.classList.add("opacity-100","visible","translate-y-0","pointer-events-auto"),e.hidden=!1,e.querySelector("a, button")?.focus()):(e.classList.add("opacity-0","invisible","-translate-y-1","pointer-events-none"),e.classList.remove("opacity-100","visible","translate-y-0","pointer-events-auto"),e.hidden=!0,t?.focus())),t&&(t.setAttribute("aria-expanded",String(X)),t.classList.toggle("border-primary",X),t.classList.toggle("bg-[#EEF2EF]",X),t.querySelector("svg:last-child")?.classList.toggle("rotate-180",X))}function le(e){const t=Yt.find(a=>a.type==="group"&&a.children.some(r=>r.module===e||r.children?.some(s=>s.module===e)));if((e==="waste-collections"||e==="waste-types")&&ne.add("waste-collections"),t){ne.add(t.id);const a=t.children.find(r=>r.children?.some(s=>s.module===e)||r.module===e&&r.children);a&&ne.add(a.module)}}function br(e){ne.has(e)?ne.delete(e):ne.add(e)}function We(){const e=window.innerWidth<1024;document.documentElement.classList.toggle("sidebar-collapsed",ae),document.querySelectorAll('[data-action="toggle-desktop-sidebar"]').forEach(s=>{s.setAttribute("aria-expanded",String(!ae)),s.setAttribute("aria-label",ae?"ขยายเมนู":"ย่อเมนู")}),document.querySelectorAll(".sidebar-expanded").forEach(s=>{s.inert=!e&&ae}),document.querySelectorAll(".sidebar-rail").forEach(s=>{s.inert=e||!ae}),document.body.style.overflow=e&&S?"hidden":"",document.querySelectorAll(".app-shell").forEach(s=>{s.inert=e&&S});const t=document.getElementById("sidebar"),a=document.getElementById("mobile-backdrop");a&&(a.classList.toggle("opacity-100",e&&S),a.classList.toggle("pointer-events-auto",e&&S),a.classList.toggle("visible",e&&S),a.classList.toggle("opacity-0",!e||!S),a.classList.toggle("pointer-events-none",!e||!S),a.classList.toggle("invisible",!e||!S)),t&&(t.inert=e&&!S,t.setAttribute("aria-hidden",String(!S&&e)),e?(t.classList.toggle("-translate-x-full",!S),t.classList.toggle("translate-x-0",S),t.classList.toggle("invisible",!S),t.classList.toggle("pointer-events-none",!S),t.classList.toggle("visible",S),t.classList.toggle("pointer-events-auto",S)):(t.classList.remove("-translate-x-full","invisible","pointer-events-none"),t.classList.add("translate-x-0","visible","pointer-events-auto")));const r=document.querySelector('[data-action="open-menu"]');r&&r.setAttribute("aria-expanded",String(S))}const re="text-[#C9D8D2] hover:bg-[#123A33] hover:text-white",tt="text-[#AFC4BC] hover:bg-[#123A33] hover:text-white",_t="bg-[#123A33] text-white";function xr(e,t){if(e.type==="link"){if(!v(`${e.module}.view`))return"";const n=t===e.module;if(!e.children)return`<a href="${me(e.module)}" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm leading-5 ${n?"nav-active":re}" ${n?'aria-current="page"':""}>${et(kt(e.module),e.icon)}<span class="min-w-0 whitespace-normal break-words">${c(e.label)}</span></a>`;const i=e.children.filter(d=>v(`${d.module}.view`));if(!i.length)return`<a href="${me(e.module)}" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm leading-5 ${n?"nav-active":re}" ${n?'aria-current="page"':""}>${et(kt(e.module),e.icon)}<span class="min-w-0 whitespace-normal break-words">${c(e.label)}</span></a>`;const o=i.some(d=>d.module===t),l=ne.has(e.module);return`<div class="mb-0.5 min-w-0"><div class="flex min-w-0 items-stretch rounded-md ${n?"nav-active":o?_t:"text-[#C9D8D2]"}"><a href="${me(e.module)}" class="flex min-h-11 min-w-0 flex-1 items-center gap-3 rounded-l-md px-3 py-2 text-sm leading-5 hover:bg-[#123A33] hover:text-white" ${n?'aria-current="page"':""}>${et(kt(e.module),e.icon)}<span class="min-w-0 whitespace-normal break-words">${c(e.label)}</span></a><button type="button" data-action="toggle-sidebar-subgroup" data-group="${e.module}" aria-expanded="${l}" aria-controls="sidebar-subgroup-${e.module}" aria-label="${l?"ปิด":"เปิด"}เมนูย่อยของ${c(e.label)}" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-r-md hover:bg-[#123A33] hover:text-white">${b("chevronDown",16,`transition-transform ${l?"rotate-180":""}`)}</button></div><div id="sidebar-subgroup-${e.module}" class="route-line" ${l?"":"hidden"}>${i.map(d=>{const m=t===d.module;return`<a href="${d.href||me(d.module)}" class="my-0.5 flex min-h-11 min-w-0 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${m?"nav-active":tt}" ${m?'aria-current="page"':""}><span class="min-w-0 whitespace-normal break-words">${c(d.label)}</span></a>`}).join("")}</div></div>`}const a=e.children.filter(n=>v(`${n.module}.view`));if(!a.length)return"";const r=ne.has(e.id),s=a.some(n=>n.module===t||n.children?.some(i=>i.module===t&&v(`${i.module}.view`)));return`<div class="mb-0.5">
    <button type="button" data-action="toggle-sidebar-group" data-group="${e.id}" aria-expanded="${r}" aria-controls="sidebar-group-${e.id}" class="flex min-h-11 w-full items-center gap-3 rounded-md px-3 py-2 text-left text-sm leading-5 ${s?_t:re}">
      ${et(e.id,e.icon)}<span class="min-w-0 flex-1 whitespace-normal break-words">${c(e.label)}</span>${b("chevronDown",16,`shrink-0 transition-transform ${r?"rotate-180":""}`)}
    </button>
    <div id="sidebar-group-${e.id}" class="route-line" ${r?"":"hidden"}>
      ${a.map(n=>{const i=t===n.module,o=n.href||me(n.module);if(!n.children)return`<a href="${o}" class="my-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${i?"nav-active":tt}" ${i?'aria-current="page"':""}><span class="whitespace-normal break-words">${c(n.label)}</span></a>`;const l=n.children.filter(u=>v(`${u.module}.view`));if(!l.length)return`<a href="${o}" class="my-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${i?"nav-active":tt}" ${i?'aria-current="page"':""}><span class="whitespace-normal break-words">${c(n.label)}</span></a>`;const d=ne.has(n.module),m=n.children.some(u=>u.module===t);return`<div class="my-0.5 min-w-0"><div class="flex min-w-0 items-stretch rounded-md ${i?"nav-active":m?_t:"text-[#AFC4BC]"}"><a href="${o}" class="flex min-h-11 min-w-0 flex-1 items-center rounded-l-md px-3 py-2 text-[13px] leading-5 hover:bg-[#123A33] hover:text-white" ${i?'aria-current="page"':""}><span class="min-w-0 whitespace-normal break-words">${c(n.label)}</span></a><button type="button" data-action="toggle-sidebar-subgroup" data-group="${n.module}" aria-expanded="${d}" aria-controls="sidebar-subgroup-${n.module}" aria-label="${d?"ปิด":"เปิด"}เมนูย่อยของ${c(n.label)}" class="flex min-h-11 min-w-11 shrink-0 items-center justify-center rounded-r-md hover:bg-[#123A33] hover:text-white">${b("chevronDown",16,`transition-transform ${d?"rotate-180":""}`)}</button></div><div id="sidebar-subgroup-${n.module}" class="route-line route-line-nested" ${d?"":"hidden"}>${l.map(u=>{const p=t===u.module;return`<a href="${u.href||me(u.module)}" class="my-0.5 flex min-h-11 min-w-0 items-center rounded-md px-3 py-2 text-[13px] leading-5 ${p?"nav-active":tt}" ${p?'aria-current="page"':""}><span class="min-w-0 whitespace-normal break-words">${c(u.label)}</span></a>`}).join("")}</div></div>`}).join("")}
    </div>
  </div>`}function gr(e,t){const a=window.serviceHubUrls?.logo||mr;return`
    <div id="mobile-backdrop" class="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs transition-opacity duration-200 motion-reduce:transition-none lg:hidden ${S?"opacity-100 pointer-events-auto visible":"opacity-0 pointer-events-none invisible"}" data-action="close-menu" aria-hidden="true"></div>
    <aside id="sidebar" role="complementary" aria-label="แถบเมนูหลัก" class="fixed inset-y-0 left-0 z-50 flex w-[296px] max-w-[calc(100vw-24px)] flex-col border-r border-[#1E463E] bg-[#0A2A25] text-[#E6F0EE] transition-transform duration-200 motion-reduce:transition-none lg:translate-x-0 lg:visible lg:pointer-events-auto ${S?"translate-x-0 visible pointer-events-auto":"-translate-x-full invisible pointer-events-none"}" ${S?'aria-hidden="false"':'aria-hidden="true"'}>
      <div class="sidebar-brand flex h-[68px] items-center gap-3 border-b-2 border-[#A8873A] px-4">
        <img src="${a}" alt="ตราเทศบาลนครนนทบุรี" class="h-10 w-10 shrink-0 rounded-full bg-white p-0.5 object-contain">
        <div class="sidebar-brand-text min-w-0 flex-1"><div class="text-[15px] font-bold text-white leading-snug">เทศบาลนครนนทบุรี</div><div class="text-[12px] leading-snug text-[#C9D8D2]">สำนักสาธารณสุขและสิ่งแวดล้อม</div></div>
        <button type="button" class="ml-auto flex min-h-11 min-w-11 items-center justify-center rounded-md p-2 text-[#AFC4BC] hover:bg-[#123A33] hover:text-white lg:hidden" data-action="close-menu" aria-label="ปิดเมนู">${b("close",20)}</button>
      </div>
      ${yr(e,t)}
      <nav aria-label="เมนูหลัก" role="navigation" class="sidebar-expanded scrollbar-thin flex-1 overflow-y-auto px-3 pb-6 pt-3">
        <a href="#/dashboard" class="mb-1 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${t?"nav-active":re}" ${t?'aria-current="page"':""}>${b("grid",18)}<span>แดชบอร์ดฝ่ายบริการ</span></a>
        ${Yt.map(r=>xr(r,e)).join("")}
        ${!v("road-washings.view")&&v("cleaning-zones.view")?`<a href="${Zt}" class="mb-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${e==="cleaning-zones"?"nav-active":re}">เขตรักษาความสะอาด</a>`:""}
        ${!v("drain-cleanings.view")&&v("drain-work-types.view")?`<a href="#/drain-work-types" class="flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${e==="drain-work-types"?"nav-active":re}">ประเภทงานลอกท่อ</a>`:""}
        ${!v("waste-collections.view")&&v("waste-types.view")?`<a href="${Kt}" class="mb-0.5 flex min-h-11 items-center rounded-md px-3 py-2 text-sm ${e==="waste-types"?"nav-active":re}">ประเภทขยะมูลฝอย</a>`:""}
        <div class="my-2 border-t border-[#1E463E] pt-2">
          <a href="#/reports" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="reports"?"nav-active":re}" ${e==="reports"?'aria-current="page"':""}>${b("chart",18)}รายงาน</a>
          ${v("audit-logs.view")?`<a href="#/audit-logs" class="mb-0.5 flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="audit-logs"?"nav-active":re}">${b("info",18)}ประวัติการแก้ไข</a>`:""}
        </div>
        ${Oe()?`<div class="my-2 border-t border-[#1E463E] pt-2"><a href="#/users" class="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="users"?"nav-active":re}" ${e==="users"?'aria-current="page"':""}>${b("users",18)}<span>จัดการผู้ใช้งาน</span></a></div>`:""}
        <div class="mt-2 border-t border-[#1E463E] pt-2">
          <a href="#/profile" class="flex min-h-11 items-center gap-3 rounded-md px-3 py-2 text-sm ${e==="profile"?"nav-active":re}" ${e==="profile"?'aria-current="page"':""}>
            ${b("users",18)}<span>โปรไฟล์ของฉัน</span>
          </a>
        </div>
      </nav>
    </aside>
  `}function hr(e=[]){const t=window.serviceHubUser||{},a=(t.name||t.username||"U").slice(0,1).toUpperCase(),r=(t.name||t.username||"U").slice(0,2).toUpperCase(),s=(t.roles||[])[0]||"viewer";return`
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
                    <span class="inline-flex items-center rounded-xs border px-1.5 py-0.5 text-[10px] ${rr[s]||"border-gray-200 bg-gray-50 text-gray-700"}">
                      ${c(ar[s]||s)}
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
  `}function la(e,t=null,a=[],r=!1){return document.documentElement.classList.toggle("sidebar-collapsed",ae),queueMicrotask(We),`
    ${gr(t,r)}
    <div class="app-shell min-h-screen w-full max-w-full min-w-0 lg:pl-[296px]">
      ${hr(a)}
      <main id="main-content" role="main" tabindex="-1" class="app-content mx-auto w-full min-w-0 max-w-[1510px] px-3.5 pb-16 pt-5 sm:px-7 sm:pt-7 lg:px-9">
        ${e}
      </main>
      <footer class="app-footer border-t border-line bg-white px-4 py-4 text-xs text-muted sm:px-7 lg:px-9"><div class="mx-auto flex max-w-[1510px] flex-wrap items-center justify-between gap-x-6 gap-y-1"><span>ระบบฐานข้อมูลงานบริการ สำนักสาธารณสุขและสิ่งแวดล้อม เทศบาลนครนนทบุรี</span><span>© 2569 เทศบาลนครนนทบุรี</span></div></footer>
      <div id="shell-live-status" role="status" aria-live="polite" class="sr-only"></div>
    </div>
  `}function G(e,t,a=null,r=[],s=!1){const n=JSON.stringify([a,s,window.serviceHubUser?.roles,window.serviceHubUser?.permissions]),i=JSON.stringify([r,window.serviceHubUser]),o=e.querySelector("#sidebar"),l=e.querySelector("#main-content");if(!o||!l||!e.querySelector(".app-shell"))e.innerHTML=la(t,a,r,s);else{if(e.dataset.navigationKey!==n||e.dataset.headerKey!==i){const d=document.createElement("template");d.innerHTML=la("",a,r,s),e.dataset.navigationKey!==n&&Ca(o,d.content.querySelector("#sidebar"),!0),e.dataset.headerKey!==i&&e.querySelector(".app-header").replaceWith(d.content.querySelector(".app-header"))}l.innerHTML=t}e.dataset.navigationKey=n,e.dataset.headerKey=i,We()}function Ca(e,t,a=!1){if(e.isEqualNode(t))return;if(e.nodeType!==1){e.nodeValue!==t.nodeValue&&(e.nodeValue=t.nodeValue);return}const r=i=>a&&["class","aria-hidden","inert"].includes(i);for(const i of[...e.attributes])!r(i.name)&&!t.hasAttribute(i.name)&&e.removeAttribute(i.name);for(const i of t.attributes)!r(i.name)&&e.getAttribute(i.name)!==i.value&&e.setAttribute(i.name,i.value);const s=[...e.childNodes],n=[...t.childNodes];for(let i=0;i<Math.max(s.length,n.length);i++){const o=s[i],l=n[i];l?o?o.nodeType!==l.nodeType||o.nodeName!==l.nodeName?o.replaceWith(l.cloneNode(!0)):Ca(o,l):e.append(l.cloneNode(!0)):o.remove()}}function vr(){oa||(oa=!0,window.addEventListener("resize",We),document.addEventListener("keydown",wr),document.addEventListener("mouseover",da),document.addEventListener("focusin",e=>{da(e),X&&!e.target.closest("#user-menu-container")&&ft()}),document.addEventListener("mouseout",Ae),document.addEventListener("focusout",Ae),document.addEventListener("click",e=>{S&&e.target.closest("#sidebar a[href]")&&pt(!1);const t=e.target.closest("[data-action]"),a=t?.dataset.action;if(a==="toggle-desktop-sidebar"&&(Ae(),Aa()),a==="expand-sidebar-group"&&(Ae(),pr(t.dataset.group)),a==="toggle-sidebar-group"||a==="toggle-sidebar-subgroup"){br(t.dataset.group);const r=ne.has(t.dataset.group);t.setAttribute("aria-expanded",String(r)),t.setAttribute("aria-label",`${r?"ปิด":"เปิด"}เมนูย่อย`);const s=document.getElementById(t.getAttribute("aria-controls"));s&&(s.hidden=!r),t.querySelector("svg:last-child")?.classList.toggle("rotate-180",r)}}))}function yr(e,t){const a=[{label:"แดชบอร์ดฝ่ายบริการ",icon:"grid",href:"#/dashboard",active:t}];for(const r of Yt)(r.type==="group"?!r.children.some(s=>v(`${s.module}.view`)):!v(`${r.module}.view`))||a.push({label:r.label,icon:r.icon,group:r.type==="group"?r.id:r.children?.some(s=>v(`${s.module}.view`))?r.module:null,href:r.module?me(r.module):null,active:e===r.module||r.children?.some(s=>s.module===e||s.children?.some(n=>n.module===e))});return!v("road-washings.view")&&v("cleaning-zones.view")&&a.push({label:"เขตรักษาความสะอาด",icon:"road",href:Zt,active:e==="cleaning-zones"}),!v("drain-cleanings.view")&&v("drain-work-types.view")&&a.push({label:"ประเภทงานลอกท่อ",icon:"droplet",href:"#/drain-work-types",active:e==="drain-work-types"}),!v("waste-collections.view")&&v("waste-types.view")&&a.push({label:"ประเภทขยะมูลฝอย",icon:"recycle",href:Kt,active:e==="waste-types"}),a.push({label:"รายงาน",icon:"chart",href:"#/reports",active:e==="reports"}),v("audit-logs.view")&&a.push({label:"ประวัติการแก้ไข",icon:"info",href:"#/audit-logs",active:e==="audit-logs"}),Oe()&&a.push({label:"จัดการผู้ใช้งาน",icon:"users",href:"#/users",active:e==="users"}),a.push({label:"โปรไฟล์ของฉัน",icon:"users",href:"#/profile",active:e==="profile"}),`<nav class="sidebar-rail" aria-label="เมนูแบบย่อ">${a.map(r=>{const s=`data-nav-label="${c(r.label)}" aria-label="${c(r.label)}" class="rail-item ${r.active?"nav-active":""}"`;return r.group?`<button type="button" data-action="expand-sidebar-group" data-group="${r.group}" ${s}>${b(r.icon,20)}</button>`:`<a href="${r.href}" ${s} ${r.active?'aria-current="page"':""}>${b(r.icon,20)}</a>`}).join("")}</nav>`}function Ae(){document.getElementById("nav-tooltip")?.remove(),document.querySelectorAll('[aria-describedby="nav-tooltip"]').forEach(e=>e.removeAttribute("aria-describedby"))}function da(e){const t=e.target.closest?.("[data-nav-label]");if(!t||window.innerWidth<1024||!ae)return;Ae();const a=document.createElement("div");a.id="nav-tooltip",a.role="tooltip",a.textContent=t.dataset.navLabel,a.className="nav-tooltip";const r=t.getBoundingClientRect();a.style.top=`${Math.min(window.innerHeight-80,Math.max(8,r.top))}px`,t.setAttribute("aria-describedby","nav-tooltip"),document.body.append(a)}function wr(e){e.key==="Escape"&&(Ae(),X&&(ft(),document.getElementById("user-menu-button")?.focus()),pt(!1));const t=document.getElementById("user-menu-dropdown");if(X&&["ArrowDown","ArrowUp","Home","End"].includes(e.key)){const a=[...t.querySelectorAll('[role="menuitem"]')],r=a.indexOf(document.activeElement),s=e.key==="Home"?0:e.key==="End"?a.length-1:(r+(e.key==="ArrowDown"?1:-1)+a.length)%a.length;e.preventDefault(),a[s]?.focus()}if(e.key==="Tab"&&S&&window.innerWidth<1024){const a=[...document.querySelectorAll("#sidebar a[href], #sidebar button")].filter(r=>!r.closest("[hidden],.sidebar-rail"));e.shiftKey&&document.activeElement===a[0]?(e.preventDefault(),a.at(-1)?.focus()):!e.shiftKey&&document.activeElement===a.at(-1)&&(e.preventDefault(),a[0]?.focus())}}const $r=(e,t,a)=>{if(t<=0||e<=0)return"0%";const r=e/t*100;return r<.1?"<0.1%":`${a(Math.round(r*10)/10)}%`};function kr({breakdown:e,esc:t,number:a,icon:r}){const s=Array.isArray(e)?e:[];if(!s.length)return'<p class="col-span-full mt-1 text-xs text-muted">ยังไม่มีข้อมูลประเภทขยะ</p>';const n=s.reduce((o,l)=>o+(Number(l.weight)||0),0),i=["fileText","recycle","leaf","flask","box"];return s.map((o,l)=>{const d=Number(o.weight)||0,m=$r(d,n,a);return`<div class="flex min-w-0 items-start gap-2 text-left"><span class="mt-0.5 shrink-0 text-[#0B4D45]">${r?r(i[l%i.length],16):""}</span><div class="min-w-0 flex-1 text-left"><dt class="text-xs leading-snug text-muted">${t(o.name||"ไม่ระบุประเภท")}</dt><dd class="m-0 mt-0.5 text-left text-sm font-bold tabular-nums text-ink"><strong>${a(d)}</strong> <span class="block text-xs font-normal text-muted">กิโลกรัม (${m})</span></dd></div></div>`}).join("")}function _r({groups:e,summary:t,esc:a,number:r,icon:s}){const n=e.reduce((o,l)=>o+(t[l.id]||0),0);if(!n)return'<p class="mt-4 text-sm text-muted">ไม่มีรายการสำหรับแสดงสัดส่วนในช่วงนี้</p>';const i="#0B4D45";return`<dl class="m-0 flex flex-col gap-3">${e.map(o=>{const l=t[o.id]||0,d=l/n*100,m=Math.round(d*10)/10;return`<div class="distribution-row border-b border-line pb-3 last:border-b-0 last:pb-0"><div class="min-w-0"><dt class="truncate text-sm text-ink">${a(o.label)}</dt><dd class="m-0 mt-1 flex items-center gap-3"><span class="w-24 shrink-0 text-xs tabular-nums text-muted"><strong class="text-sm font-bold text-ink">${r(l)}</strong> รายการ</span><div class="distribution-track h-2 flex-1 overflow-hidden rounded-sm bg-[#E5EAE7]" aria-hidden="true"><div class="distribution-fill h-full rounded-sm" style="width:${d}%;background-color:${i}"></div></div><strong class="w-12 shrink-0 text-right text-xs font-bold tabular-nums text-ink">${r(m)}%</strong></dd></div></div>`}).join("")}</dl>`}const Sr={distance_km:"กิโลเมตร",quantity:"ลูกบาศก์เมตร",weight:"กิโลกรัม",sediment_quantity:"ลูกบาศก์เมตร",volume:"ลูกบาศก์เมตร",treated_volume:"ลูกบาศก์เมตร",fee_amount:"บาท",sludge_quantity:"กิโลกรัม",fertilizer_remaining_latest:"กิโลกรัม",communities_count:"ชุมชน",participants_count:"คน"},Er={fertilizer_remaining_latest:"ปุ๋ยคงเหลือล่าสุด"},at={top:"",headerBg:"bg-[#F3F5F2] border-b border-line",softIcon:"bg-[#EEF2EF] text-ink",band:"bg-[#F3F5F2] text-ink",iconText:"text-muted"},qe={cleaning:{...at,groupIcon:"truck",subtitle:"ดูแลความสะอาดถนน คลองสาธารณะ และพื้นที่สาธารณะ"},waste:{...at,groupIcon:"recycle",subtitle:"จัดเก็บ ขนส่ง และกำจัดขยะมูลฝอยอย่างถูกต้อง"},sanitation:{...at,groupIcon:"truck",subtitle:"สูบ ขนส่ง และบำบัดสิ่งปฏิกูลตามมาตรฐาน"},projects:{...at,groupIcon:"bars",subtitle:"โครงการและการพัฒนาระบบจัดการมูลฝอย"}},qr='<p class="text-xs text-muted">ยังไม่มีข้อมูลในช่วงเวลาที่เลือก</p>',De=e=>new Intl.DateTimeFormat("th-TH",{day:"numeric",month:"short",year:"numeric",timeZone:"Asia/Bangkok"}).format(new Date(`${String(e).slice(0,10)}T12:00:00+07:00`)),Lr=e=>e?new Intl.DateTimeFormat("th-TH",{day:"numeric",month:"short",year:"numeric",hour:"2-digit",minute:"2-digit",timeZone:"Asia/Bangkok"}).format(new Date(String(e).replace(" ","T")+(String(e).includes("Z")||/[+-]\d\d:\d\d$/.test(String(e))?"":"+00:00"))):"—";function Ar({data:e,loading:t,error:a,params:r,groups:s,modules:n,icon:i,esc:o,number:l,moduleHref:d}){const m=r.get("from")||e?.period?.from||"",u=r.get("to")||e?.period?.to||"",p=!!(m||u),f=`
    ${V("","แดชบอร์ดฝ่ายบริการ","ภาพรวมงานบริการทุกหมวดจากฐานข้อมูลจริง ตามสิทธิ์การเข้าถึงของคุณ")}
    <div class="mb-5 rounded-md border border-line bg-white">
      <section aria-labelledby="dashboard-filter-title" class="p-4 sm:px-5 sm:py-3.5">
        <h2 id="dashboard-filter-title" class="sr-only">${p?"ช่วงวันที่ดำเนินงาน":"ข้อมูลสะสมทั้งหมดตั้งแต่เริ่มระบบ"}</h2>
        <div class="flex flex-wrap items-end justify-between gap-3">
          <form id="dashboard-filter" class="grid min-w-0 flex-1 basis-[440px] gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto_auto] sm:items-end">
            <label class="min-w-0 text-xs font-bold text-ink">ตั้งแต่วันที่<input class="field mt-1" type="date" name="from" value="${o(m)}" placeholder="ทั้งหมด"></label>
            <label class="min-w-0 text-xs font-bold text-ink">ถึงวันที่<input class="field mt-1" type="date" name="to" value="${o(u)}" placeholder="ทั้งหมด"></label>
            <button type="submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#0D4A44] px-4 text-sm font-bold text-white hover:bg-[#0B4D45]">${i("filter",16)}<span>กรองข้อมูล</span></button>
            ${p?'<a href="#/dashboard" class="flex min-h-11 items-center justify-center rounded-md border border-line bg-white px-3 text-sm text-muted hover:bg-canvas" title="คืนค่าเป็นทั้งหมดทุกช่วงเวลา">ดูทั้งหมด</a>':""}
          </form>
          ${wt({from:m,to:u,formId:"dashboard-filter"})}
          <p id="dashboard-filter-error" role="alert" class="hidden w-full mt-2 text-sm text-red-700"></p>
        </div>
      </section>
    </div>
  `;if(t||!e&&!a)return`${f}<div role="status" aria-live="polite" class="rounded-md border border-line bg-white p-6 text-sm text-muted">กำลังโหลดข้อมูลภาพรวม…</div>`;if(a)return`${f}<div role="alert" class="rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700"><p class="font-semibold">โหลดข้อมูลภาพรวมไม่สำเร็จ</p><p class="mt-1">${o(a)}</p><button type="button" data-action="retry-dashboard" class="mt-3 min-h-11 rounded-md border border-red-300 bg-white px-4 font-semibold">ลองอีกครั้ง</button></div>`;const x=n.filter(g=>Object.hasOwn(e.module_summary,g.id)),w=g=>x.some(k=>k.id===g),E=g=>e.period?.from&&e.period?.to?`${d(g)}?${new URLSearchParams({from:e.period.from,to:e.period.to})}`:d(g),_=e.period.total,B=x.filter(g=>e.module_summary[g.id].count>0).length,q=(g,k,Z,L)=>`
    <div class="dashboard-card bg-white px-5 py-4">
      <p class="text-sm text-muted">${g}</p>
      <p class="dashboard-kpi-number type-kpi mt-1 text-ink">${l(k)} <span class="text-sm font-normal text-muted">${Z}</span></p>
      <p class="mt-1 text-xs text-muted">${L}</p>
    </div>
  `,D=g=>g?.missing?`ยังไม่ระบุจำนวน ${l(g.missing)} รายการ`:"",T=(g,k,Z)=>{const L=Er[k]||g.fields.find(R=>R.name===k)?.label||k,fe=k==="service_users_count"?D(e.module_summary[g.id]?.service_users_coverage):"";return`<div class="border-l border-line pl-3 text-left"><span class="block text-xs text-muted">${o(L)}:</span><strong class="mt-0.5 block break-words text-sm font-bold tabular-nums text-ink">${Z===null?k==="service_users_count"?"ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ":"ไม่มีข้อมูล":`${l(Z)} ${g.fields.find(R=>R.name===k)?.unit||Sr[k]||""}`}</strong>${fe?`<span class="mt-0.5 block text-xs text-muted">${fe}</span>`:""}</div>`},W=(g,k)=>e.module_summary[g]?.metrics[k]??0,F=e.module_summary["waste-collections"]?.waste_overview,ie={cleaning:[["ระยะทางงานอื่นรวม",x.filter(g=>g.group==="cleaning"&&g.id!=="waterway-cleanings").reduce((g,k)=>g+W(k.id,"distance_km"),0),"กิโลเมตร","","road"],...w("waterway-cleanings")?[["ระยะทางงานคลอง",W("waterway-cleanings","distance_km"),"เมตร","","waves"],["ผักตบชวาและมูลฝอยที่กำจัด",W("waterway-cleanings","quantity"),"ลูกบาศก์เมตร","","box"]]:[]],waste:[["น้ำหนักมูลฝอย",W("waste-collections","weight"),"กิโลกรัม","","bag"]],sanitation:[...w("drain-cleanings")?[["ตะกอนจากงานลอกท่อ",W("drain-cleanings","sediment_quantity"),"ลูกบาศก์เมตร","","box"]]:[],...w("septic-pumpings")?[["สิ่งปฏิกูลที่สูบ",W("septic-pumpings","volume"),"ลูกบาศก์เมตร","","droplet"],["ผู้ใช้บริการงานสูบสิ่งปฏิกูล",e.module_summary["septic-pumpings"].metrics.service_users_count??null,"คน",D(e.module_summary["septic-pumpings"].service_users_coverage),"users"]]:[],...w("septic-treatments")?[["บำบัดสิ่งปฏิกูลรวม",W("septic-treatments","treated_volume"),"ลูกบาศก์เมตร","","flask"],["ตะกอนสำหรับทำปุ๋ย",W("septic-treatments","sludge_quantity"),"กิโลกรัม","","leaf"]]:[]],projects:[["ผู้เข้าร่วมโครงการ",W("waste-management-projects","participants_count"),"คน","","users"]]},pe=s.filter(g=>x.some(k=>k.group===g.id)),Ce=pe.map(g=>{const k=qe[g.id]||qe.cleaning,Z=x.find(K=>K.group===g.id),L=e.group_summary[g.id]||0,fe=g.id==="waste"?"sm:grid-cols-2 lg:grid-cols-3":g.id==="cleaning"?"sm:grid-cols-3":g.id==="sanitation"?"sm:grid-cols-2 lg:grid-cols-3":"sm:grid-cols-2",R=ie[g.id].map(([K,Y,ce,be,I])=>`
      <div class="flex min-w-0 items-start gap-2 text-left">
        <div class="min-w-0 flex-1 text-left">
          <dt class="text-xs leading-snug text-muted">${K}</dt><dd class="m-0 mt-0.5 text-left text-sm font-bold tabular-nums text-ink">${Y===null?"ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ":`${l(Y)} ${ce}`}${be?`<span class="block text-xs font-normal text-muted">${be}</span>`:""}</dd>
        </div>
      </div>
    `).join(""),$=g.id==="waste"?kr({breakdown:F?.breakdown,esc:o,number:l,icon:i}):"",N=g.id==="projects"&&L===0?qr:"";return`
      <section class="dashboard-card department-card flex min-w-0 flex-col justify-between rounded-md border border-line bg-white p-5 ${k.top}">
        <div>
          <div class="flex items-start justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <div class="min-w-0">
                <h3 class="flex items-center gap-2.5 break-words text-base font-bold text-ink"><span class="stop-tag" aria-hidden="true">${mt(g.id)}</span>${o(g.label)}</h3>
                <p class="mt-0.5 text-xs text-muted">${k.subtitle}</p>
              </div>
            </div>
            ${Z?`<a href="${E(Z.id)}" class="inline-flex min-h-11 shrink-0 items-center gap-1 text-sm text-primary underline-offset-4 hover:underline"><span>ดูรายละเอียด</span>${i("chevron",14)}</a>`:""}
          </div>
          <div class="mt-3">
            <p class="type-kpi tabular-nums text-ink">${l(L)} <span class="text-xs font-normal text-muted">${p?"รายการในช่วงที่เลือก":"รายการสะสม"}</span></p>
          </div>
          <dl class="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 border-t border-[#EAEEEC] pt-3.5 ${fe}">${R}${$}${N?`<div class="flex items-center justify-end">${N}</div>`:""}</dl>
        </div>
      </section>
    `}).join(""),ve=pe.map(g=>{const k=x.filter(R=>R.group===g.id),Z=qe[g.id]||qe.cleaning,L=e.group_summary[g.id]||0,fe=k.map(R=>{const $=e.module_summary[R.id],N=Object.entries($.metrics).map(([K,Y])=>T(R,K,Y)).join("");return`
        <a href="${E(R.id)}" class="dash-stop grid min-w-0 grid-cols-1 items-center gap-3 border-t border-[#EAEEEC] bg-white px-4 py-3.5 transition hover:bg-[#F9FAF7] focus-visible:outline sm:px-5 lg:grid-cols-[minmax(280px,380px)_minmax(0,1fr)_auto]">
          <div class="flex min-w-0 items-center justify-between gap-3">
            <div class="flex min-w-0 items-center gap-3">
              <span class="stop-tag stop-tag-quiet" aria-hidden="true">${_e(R.id)}</span><span class="min-w-0 break-words text-sm font-bold leading-snug text-ink">${o(R.short)}</span>
            </div>
            <strong class="shrink-0 text-sm font-bold tabular-nums text-ink">${l($.count)} <span class="text-xs font-normal text-muted">รายการ</span></strong>
          </div>
          <div class="grid min-w-0 grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">${N||'<span class="text-xs text-muted">ไม่มีค่าปริมาณ</span>'}</div>
          <span class="hidden text-muted lg:inline-flex">${i("chevron",16)}</span>
        </a>
      `}).join("");return`
      <div class="overflow-hidden rounded-md border border-line bg-white">
        <div class="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-5 ${Z.headerBg}">
          <div class="flex min-w-0 items-center gap-3">
            <div class="min-w-0">
              <h3 class="flex items-center gap-2.5 text-sm font-bold text-ink"><span class="stop-tag" aria-hidden="true">${mt(g.id)}</span>${o(g.label)}</h3>
              <p class="mt-0.5 text-xs text-muted">${Z.subtitle}</p>
            </div>
          </div>
          <span class="inline-flex items-baseline gap-1.5 text-xs text-muted"><strong class="text-base font-bold tabular-nums text-ink">${l(L)}</strong> รายการรวม</span>
        </div>
        ${fe}
      </div>
    `}).join(""),Te=e.recent.slice(0,6).map(g=>{const k=n.find(Z=>Z.id===g.module);return k?(qe[k.group]||qe.cleaning,`
      <a href="${d(k.id)}/${encodeURIComponent(g.id)}" class="flex min-w-0 flex-col gap-2 border-t border-[#EAEEEC] px-4 py-3 transition hover:bg-[#F9FAF7] first:border-t-0 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5">
        <div class="flex min-w-0 flex-1 items-center gap-3">
          <div class="min-w-0 flex-1">
            <strong class="block break-words text-sm font-bold text-ink">${o(g.title||k.short)}</strong>
            <span class="block break-words text-xs text-muted">${o(k.short)}</span>
          </div>
        </div>
        <div class="flex flex-wrap items-center justify-between gap-x-4 gap-y-0.5 text-xs sm:flex-col sm:items-end">
          <span class="inline-flex items-center gap-1 font-bold tabular-nums text-ink"><span class="font-normal text-muted">ดำเนินงาน:</span> ${De(g.service_date)}</span>
          <time class="text-xs tabular-nums text-muted" datetime="${o(g.created_at)}">บันทึกเมื่อ ${Lr(g.created_at)}</time>
        </div>
      </a>
    `):""}).join(""),Ze=p?"รายการในช่วงที่เลือก":"รายการสะสมทั้งหมด",Ke=e.period?.from&&e.period?.to?`${De(e.period.from)} – ${De(e.period.to)}`:m?`ตั้งแต่ ${De(m)} เป็นต้นไป`:u?`ถึง ${De(u)}`:"ข้อมูลสะสมตั้งแต่เริ่มระบบ",Ye=`
    <div class="dashboard-panels mb-6 grid min-w-0 grid-cols-1 gap-4 lg:grid-cols-2">
      <section class="flex min-w-0 flex-col overflow-hidden rounded-md border border-line bg-white" aria-labelledby="distribution-heading">
        <div class="flex items-start gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3.5 sm:px-5">
          <div class="min-w-0">
            <h2 id="distribution-heading" class="text-base font-bold text-ink">สัดส่วนจำนวนรายการตามกลุ่มงาน</h2>
            <p class="mt-0.5 text-xs text-muted">${p?"ใช้ช่วงวันที่ที่เลือก":"ข้อมูลสะสมทั้งหมด"} · เฉพาะกลุ่มที่คุณมีสิทธิ์ดู</p>
          </div>
        </div>
        <div class="flex-1 p-4 sm:p-5">
          ${_r({groups:pe,summary:e.group_summary,esc:o,number:l,icon:i})}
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
        <div class="flex-1">${Te||'<p class="p-4 text-sm text-muted">ยังไม่มีรายการบันทึก</p>'}</div>
      </section>
    </div>
  `;return`
    ${f}
    <section aria-label="ยอดรวม" class="dashboard-summary mb-6 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-line bg-[#D8DDD8] sm:grid-cols-3">${q(Ze,_,"รายการ",Ke+(p?` · จากยอดสะสมทั้งหมด ${l(e.total)} รายการ`:""))}${q("หมวดงานที่มีข้อมูล",B,"หมวด",p?"มีรายการในช่วงวันที่ที่เลือก":"มีรายการสะสม เฉพาะหมวดที่คุณมีสิทธิ์ดู")}${q("ดำเนินงานวันนี้",e.today,"รายการ","วันนี้ตามเวลาไทย ไม่ขึ้นกับช่วงที่เลือก")}</section>
    <section aria-labelledby="group-heading" class="mb-6"><div class="mb-3.5 flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-line pb-2"><h2 id="group-heading" class="text-lg font-bold text-ink">ดัชนีภาพรวม 4 กลุ่มงาน</h2><span class="text-xs text-muted">สรุปจำนวนรายการและปริมาณงานหลักตามสายงาน</span></div>${x.length?`<div class="dashboard-summary grid grid-cols-1 gap-4 lg:grid-cols-2">${Ce}</div>`:'<p class="rounded-md border border-line bg-white p-4 text-sm text-muted">ไม่มีหมวดงานที่คุณมีสิทธิ์ดู</p>'}</section>
    ${Ye}
    <section aria-labelledby="module-heading" class="mb-6"><div class="mb-3.5 flex flex-wrap items-baseline justify-between gap-2 border-b border-line pb-2"><div class="flex items-center gap-2.5"><h2 id="module-heading" class="text-lg font-bold text-ink">ทะเบียนงานบริการรายหมวด (9 หมวดงาน)</h2></div><p class="text-xs text-muted">${p?"จำนวนและปริมาณในช่วงวันที่ที่เลือก":"จำนวนและปริมาณสะสมทั้งหมด"}; คลิกที่หมวดงานเพื่อดูรายละเอียดหรือบันทึกข้อมูล</p></div>${p&&_===0?'<p class="mb-4 rounded-md border border-line bg-white p-4 text-sm text-muted">ยังไม่มีรายการดำเนินงานในช่วงวันที่นี้ ลองเลือกช่วงอื่นเพื่อดูข้อมูล</p>':""}<div class="space-y-4">${ve}</div></section>
`}let dt=null;function Ta(e,t){if(e.key!=="Tab")return;const a=[...t.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])')].filter(n=>!n.closest("[hidden]")&&n.offsetParent!==null);if(!a.length){e.preventDefault();return}const r=a[0],s=a[a.length-1];e.shiftKey&&document.activeElement===r?(e.preventDefault(),s.focus()):!e.shiftKey&&document.activeElement===s&&(e.preventDefault(),r.focus())}function Cr({title:e="",content:t="",footer:a="",trigger:r=null,onClose:s=null,initialFocusSelector:n="input:not([disabled]), select:not([disabled]), button:not([disabled])",maxWidth:i="max-w-[440px]"}={}){ct();const o=r||document.activeElement,l=document.createElement("div");l.id="accessible-drawer-root",l.className="drawer-container",l.innerHTML=`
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
  `,t instanceof HTMLElement&&l.querySelector(".flex-1").appendChild(t),document.body.appendChild(l),document.body.style.overflow="hidden";const d=u=>{if(u.key==="Escape")u.preventDefault(),ct();else if(u.key==="Tab"){const p=document.getElementById("drawer-panel");p&&Ta(u,p)}},m=u=>{u.target.closest('[data-action="drawer-close"]')&&(u.preventDefault(),ct())};return document.addEventListener("keydown",d),l.addEventListener("click",m),dt={root:l,triggerElement:o,onKeydown:d,onClick:m,onClose:s},requestAnimationFrame(()=>{requestAnimationFrame(()=>{const u=document.getElementById("drawer-panel");if(!u)return;const p=n?u.querySelector(n):null;p&&typeof p.focus=="function"?p.focus():u.querySelector('button[data-action="drawer-close"]')?.focus()})}),l}function ct(){if(!dt)return;const{root:e,triggerElement:t,onKeydown:a,onClick:r,onClose:s}=dt;document.removeEventListener("keydown",a),e.removeEventListener("click",r),e.remove(),document.body.style.overflow="",dt=null,t&&typeof t.focus=="function"&&t.focus(),typeof s=="function"&&s()}function Be({title:e="ยืนยันการดำเนินการ",message:t="คุณต้องการดำเนินการต่อหรือไม่",confirmText:a="ยืนยัน",cancelText:r="ยกเลิก",variant:s="danger",iconName:n="trash"}={}){return new Promise(i=>{const o=document.activeElement,l=document.createElement("div");l.id="accessible-modal-root",l.className="modal-container fixed inset-0 z-[80] flex items-center justify-center overflow-y-auto bg-[#0d241e]/55 p-4 backdrop-blur-xs";const d={danger:{iconBg:"bg-[#fff0ed] text-[#b64b43]",btnConfirm:"bg-[#b84d45] hover:bg-[#a43e37] text-white"},warning:{iconBg:"bg-[#fff8eb] text-[#b2721a]",btnConfirm:"bg-[#b2721a] hover:bg-[#9a6214] text-white"},primary:{iconBg:"bg-[#eaf5ef] text-primary",btnConfirm:"bg-primary hover:bg-primary-dark text-white"}}[s]||{iconBg:"bg-[#fff0ed] text-[#b64b43]",btnConfirm:"bg-[#b84d45] hover:bg-[#a43e37] text-white"};l.innerHTML=`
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
    `,document.body.appendChild(l);const m=document.body.style.overflow;document.body.style.overflow="hidden";const u=l.querySelector("#confirm-modal-cancel"),p=l.querySelector("#confirm-modal-confirm"),f=w=>{document.removeEventListener("keydown",x),l.remove(),document.body.style.overflow=m,o&&typeof o.focus=="function"&&o.focus(),i(w)},x=w=>{if(w.key==="Escape")w.preventDefault(),f(!1);else if(w.key==="Tab"){const E=l.querySelector('[role="alertdialog"]');E&&Ta(w,E)}};l.addEventListener("click",w=>{w.target===l&&f(!1)}),u?.addEventListener("click",()=>f(!1)),p?.addEventListener("click",()=>f(!0)),document.addEventListener("keydown",x),setTimeout(()=>{u?.focus()},50)})}const Ee={"super-admin":{label:"ผู้แก้ไขข้อมูล",color:"bg-[#fef2e8] text-[#b25d1a] border-[#f9d4b4]"},viewer:{label:"ผู้ดูข้อมูล",color:"bg-[#f3f0fb] text-[#5a469b] border-[#cdc5ef]"}};function Tr(e){const t=Ee[e]||{label:e,color:"bg-[#f2f4f3] text-[#52665e] border-[#d8e3de]"};return`<span class="inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${t.color}">${c(t.label)}</span>`}let J={loading:!1,error:null,users:[],summary:{},meta:{},roles:[]},C={q:"",role:"all",status:"all",sort:"created_at",direction:"desc",page:1},ca=null;function jr(){return`
    <div id="user-directory-root" class="w-full min-w-0 max-w-full">
      ${ja()}
    </div>
  `}function ja(){const{loading:e,error:t,users:a,summary:r,meta:s}=J,i=nt("users.create")?`<button type="button" data-action="um-open-create" class="inline-flex min-h-11 w-full sm:w-auto shrink-0 items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-white shadow-[0_5px_16px_rgba(23,122,103,.16)] transition hover:bg-primary-dark">${b("plus",18)}เพิ่มผู้ใช้งาน</button>`:"";return`
    ${V("การจัดการระบบ","จัดการผู้ใช้งาน","บริหารบัญชีผู้ใช้ สิทธิ์การเข้าถึง และความปลอดภัยของระบบ",i)}
    ${Dr(r)}
    ${Ur()}
    ${e?`<div role="status" aria-live="polite" class="flex items-center justify-center py-16 text-muted text-sm">${b("filter",20,"animate-spin mr-2")} กำลังโหลดข้อมูลผู้ใช้งาน...</div>`:t?`<div role="alert" class="rounded-2xl border border-red-200 bg-red-50 px-5 py-4 text-sm text-red-700">${c(t)}</div>`:Mr(a,s)}
  `}function Dr(e){return`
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
  `}function Ur(){const{q:e,role:t,status:a,sort:r,direction:s}=C,n=[{value:"all",label:"ทุกบทบาท"},...Object.entries(Ee).map(([o,l])=>({value:o,label:l.label}))],i=[{value:"all",label:"ทุกสถานะ"},{value:"active",label:"ใช้งานอยู่"},{value:"inactive",label:"ระงับแล้ว"}];return`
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
  `}function Mr(e,t){const a=nt("users.update"),r=nt("users.disable"),s=nt("users.update");if(!e.length)return`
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
            ${e.map(d=>{const m=d.role??d.roles?.[0]?.name??d.roles?.[0]??"",u=!!d.is_active,p=String(d.id)===String(window.serviceHubUser?.id);return`
                <tr class="transition hover:bg-[#fafcfa]" data-user-id="${c(String(d.id))}">
                  <td class="px-5 py-3.5">
                    <div class="flex items-center gap-3">
                      <span aria-hidden="true" class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#e0f0e8] text-[13px] font-bold text-primary-dark">
                        ${c(_a(d.name))}
                      </span>
                      <span class="font-semibold text-ink break-words max-w-[160px]">${c(d.name)}</span>
                    </div>
                  </td>
                  <td class="px-5 py-3.5 text-muted font-mono text-xs">${c(d.username)}</td>
                  <td class="px-5 py-3.5">${m?Tr(m):'<span class="text-muted">—</span>'}</td>
                  <td class="px-5 py-3.5">
                    <span class="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${u?"bg-[#eef7f2] text-[#156e3a]":"bg-[#fef2f2] text-[#b91c1c]"}">
                      <span class="h-1.5 w-1.5 rounded-full ${u?"bg-[#22c55e]":"bg-[#ef4444]"}"></span>
                      ${u?"ใช้งานอยู่":"ระงับแล้ว"}
                    </span>
                  </td>
                  <td class="px-5 py-3.5 text-xs text-muted whitespace-nowrap">${H(d.created_at)}</td>
                  ${a||r||s?`
                  <td class="px-5 py-3.5 text-right">
                    <div class="flex items-center justify-end gap-1.5">
                      ${a?`<button type="button" data-action="um-edit-user" data-id="${c(String(d.id))}" class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-semibold text-ink hover:bg-canvas" aria-label="แก้ไข ${c(d.name)}">${b("edit",15)}แก้ไข</button>`:""}
                      ${r&&!p?`<button type="button" data-action="um-toggle-status" data-id="${c(String(d.id))}" data-active="${u?"1":"0"}" data-name="${c(d.name)}" class="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-line px-2.5 text-xs font-semibold ${u?"text-[#b91c1c] hover:bg-red-50":"text-[#156e3a] hover:bg-[#eef7f2]"}" aria-label="${u?"ระงับ":"เปิดใช้"} ${c(d.name)}">${b(u?"close":"check",15)}${u?"ระงับ":"เปิดใช้"}</button>`:""}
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
  `}function Fr(){const e="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!",t=new Uint8Array(16);return crypto.getRandomValues(t),Array.from(t).map(a=>e[a%e.length]).join("")}async function de(e=U){J.loading=!0,J.error=null,ua(e);const t=new URLSearchParams;C.q&&t.set("q",C.q),C.role&&C.role!=="all"&&t.set("role",C.role),C.status&&C.status!=="all"&&t.set("status",C.status),t.set("sort",C.sort),t.set("direction",C.direction),t.set("page",String(C.page)),t.set("per_page","10");try{const a=window.serviceHubUrls?.apiUsers||"/api/users",r=await M(`${a}?${t}`);J.users=r.data??[],J.summary=r.summary??{},J.meta=r.meta??{}}catch(a){J.error=a.message||"ไม่สามารถโหลดข้อมูลผู้ใช้งานได้"}finally{J.loading=!1,ua(e)}}async function Rr(){try{const e=window.serviceHubUrls?.apiRoles||"/api/roles",t=await M(e);J.roles=t.data??[]}catch{J.roles=Object.keys(Ee).map(e=>({name:e}))}}function ua(e=U){const t=document.getElementById("user-directory-root");t&&(t.innerHTML=ja(),Ir(t,e))}function Ir(e,t=U){e.querySelector('[data-action="um-search"]')?.addEventListener("input",a=>{clearTimeout(ca),ca=setTimeout(()=>{C.q=a.target.value.trim(),C.page=1,de(t)},300)}),e.querySelector('[data-action="um-filter-role"]')?.addEventListener("change",a=>{C.role=a.target.value,C.page=1,de(t)}),e.querySelector('[data-action="um-filter-status"]')?.addEventListener("change",a=>{C.status=a.target.value,C.page=1,de(t)}),e.querySelector('[data-action="um-filter-sort"]')?.addEventListener("change",a=>{const[r,s]=a.target.value.split(":");C.sort=r,C.direction=s,C.page=1,de(t)}),e.querySelector('[data-action="um-clear-filters"]')?.addEventListener("click",()=>{Object.assign(C,{q:"",role:"all",status:"all",sort:"created_at",direction:"desc",page:1}),de(t)}),e.querySelectorAll('[data-action="um-page"]').forEach(a=>{a.addEventListener("click",()=>{C.page=Number(a.dataset.page),de(t)})}),e.querySelector('[data-action="um-open-create"]')?.addEventListener("click",a=>{St({mode:"create",trigger:a.currentTarget,toastFn:t})}),e.querySelectorAll('[data-action="um-edit-user"]').forEach(a=>{a.addEventListener("click",r=>{const s=J.users.find(o=>String(o.id)===a.dataset.id);if(!s)return;const n=s.role??s.roles?.[0]?.name??s.roles?.[0]??"",i={...s,role:n};St({mode:"edit",user:i,trigger:r.currentTarget,toastFn:t})})}),e.querySelectorAll('[data-action="um-reset-password"]').forEach(a=>{a.addEventListener("click",r=>{const s={id:a.dataset.id,name:a.dataset.name};St({mode:"reset",user:s,trigger:r.currentTarget,toastFn:t})})}),e.querySelectorAll('[data-action="um-toggle-status"]').forEach(a=>{a.addEventListener("click",async()=>{const r=a.dataset.id,s=a.dataset.active==="1",n=a.dataset.name;if(await Be({title:s?"ยืนยันการระงับการใช้งาน":"ยืนยันการเปิดใช้งาน",message:`คุณต้องการ${s?"ระงับการใช้งาน":"เปิดใช้งาน"}บัญชี "${n}" ใช่หรือไม่? ${s?"ผู้ใช้จะถูกตัดเซสชันการเข้าใช้งานทันที":""}`,confirmText:s?"ระงับการใช้งาน":"เปิดใช้งาน",variant:s?"danger":"primary",iconName:s?"close":"check"})){a.disabled=!0;try{const o=window.serviceHubUrls?.apiUsers||"/api/users";await M(`${o}/${encodeURIComponent(r)}/status`,{method:"PATCH",body:{is_active:!s}}),t(s?"ระงับการใช้งานบัญชีแล้ว":"เปิดใช้งานบัญชีแล้ว"),await de(t)}catch(o){t(o.message||"ไม่สามารถเปลี่ยนสถานะผู้ใช้ได้","error"),a.disabled=!1}}})}),e.querySelectorAll('[data-action="um-delete-user"]').forEach(a=>{a.addEventListener("click",async()=>{if(await Be({title:"ยืนยันการลบบัญชีถาวร",message:`ลบบัญชี "${a.dataset.name}" ถาวรใช่หรือไม่? งานที่บัญชีนี้บันทึกไว้จะไม่แสดงชื่อผู้บันทึก และไม่สามารถย้อนกลับได้`,confirmText:"ลบบัญชี",variant:"danger",iconName:"trash"})){a.disabled=!0;try{const s=window.serviceHubUrls?.apiUsers||"/api/users",n=await M(`${s}/${encodeURIComponent(a.dataset.id)}`,{method:"DELETE"});t(n?.message||"ลบบัญชีผู้ใช้เรียบร้อยแล้ว"),await de(t)}catch(s){t(s.errors?.user?.[0]||s.message||"ไม่สามารถลบบัญชีผู้ใช้ได้","error"),a.disabled=!1}}})})}function St({mode:e,user:t=null,trigger:a=null,toastFn:r=U}){const s=e==="reset",n=e==="edit",i=s?`รีเซ็ตรหัสผ่าน — ${c(t?.name)}`:n?"แก้ไขข้อมูลผู้ใช้":"เพิ่มผู้ใช้งานใหม่",o=J.roles.length?J.roles:Object.keys(Ee).map(p=>({name:p})),l=document.createElement("div");l.innerHTML=`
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
  `;l.querySelectorAll('[data-action="toggle-pwd-visibility"]').forEach(p=>{p.addEventListener("click",()=>{const f=l.querySelector(`#${p.dataset.target}`);if(!f)return;const x=f.type==="password";f.type=x?"text":"password",p.innerHTML=b(x?"eyeOff":"eye",18),p.setAttribute("aria-label",x?"ซ่อนรหัสผ่าน":"แสดงรหัสผ่าน"),p.setAttribute("aria-pressed",String(x))})});const m=()=>{const p=Fr(),f=l.querySelector("#um-password")||l.querySelector("#um-new-password");if(f){f.value=p,f.type="text";const x=l.querySelector(`[data-target="${f.id}"]`);x&&(x.innerHTML=b("eyeOff",18),x.setAttribute("aria-label","ซ่อนรหัสผ่าน"),x.setAttribute("aria-pressed","true"))}};l.querySelector("#um-gen-pw-btn")?.addEventListener("click",m),l.querySelector("#um-gen-init-pw-btn")?.addEventListener("click",m);const u=l.querySelector("#um-drawer-form");u.addEventListener("submit",async p=>{p.preventDefault();const f=document.getElementById("um-drawer-submit"),x=l.querySelector("#drawer-server-error");x.classList.add("hidden"),x.textContent="",l.querySelectorAll('[aria-invalid="true"]').forEach(_=>_.removeAttribute("aria-invalid")),l.querySelectorAll("#um-password-error").forEach(_=>{_.textContent="ความยาวอย่างน้อย 7 ตัวอักษร",_.classList.remove("text-red-600"),_.classList.add("text-muted")}),l.querySelectorAll("#um-name-error, #um-username-error").forEach(_=>{_.textContent="",_.classList.add("hidden")});const w=new FormData(u),E={};e==="create"?(E.name=String(w.get("name")||"").trim(),E.username=String(w.get("username")||"").trim(),E.password=String(w.get("password")||""),E.role=String(w.get("role")||"")):e==="edit"?(E.name=String(w.get("name")||"").trim(),E.role=String(w.get("role")||"")):e==="reset"&&(E.password=String(w.get("password")||"")),f&&(f.disabled=!0,f.classList.add("opacity-60"));try{const _=window.serviceHubUrls?.apiUsers||"/api/users";let B,q;e==="create"?(B=_,q="POST"):e==="edit"?(B=`${_}/${encodeURIComponent(t.id)}`,q="PUT"):(B=`${_}/${encodeURIComponent(t.id)}/reset-password`,q="POST"),await M(B,{method:q,body:E}),ct(),r(e==="create"?"สร้างผู้ใช้งานเรียบร้อยแล้ว":e==="edit"?"บันทึกการแก้ไขแล้ว":"รีเซ็ตรหัสผ่านเรียบร้อยแล้ว"),await de(r)}catch(_){f&&(f.disabled=!1,f.classList.remove("opacity-60")),_.status===422&&_.errors?(Object.entries(_.errors).forEach(([B,q])=>{const D=u.querySelector(`[name="${B}"]`),T=u.querySelector(`#um-${B}-error`);D&&D.setAttribute("aria-invalid","true"),T&&(T.textContent=q[0],T.classList.remove("hidden","text-muted"),T.classList.add("text-red-600"))}),u.querySelector('[aria-invalid="true"]')?.focus()):(x.textContent=_.message||"เกิดข้อผิดพลาดในการบันทึกข้อมูล",x.classList.remove("hidden"))}}),Cr({title:i,content:l,footer:d,trigger:a,initialFocusSelector:e==="reset"?"#um-new-password":"#um-name"})}function Pr(e){return setTimeout(()=>{de(U),J.roles.length||Rr()},0),jr()}const Gt=(e,t)=>{const a=[...new Set(e.fields.map(r=>r.unit).filter(Boolean))];return[`สาย ${mt(e.group)}`,t?.label,a.length?`หน่วย ${a.join(" / ")}`:""].filter(Boolean).join(" · ")};let Da=[],O={"cleaning-zones":[],"waste-types":[],"drain-work-types":[]};const Tt=new Set,ma=new Set;let ut=null;function Ua(e){Tt.delete(e),O[e]=[]}const pa=e=>Number(String(e.name).replace(/\D/g,""))||0,Br=e=>e.status==="fermenting"?`หมักอยู่ เหลือ ${h(e.days_left)} วัน`:e.status==="ready"?"หมักครบ 28 วันแล้ว":"ว่าง";async function Hr(e){const t=[...e].sort((a,r)=>pa(a)-pa(r));try{const a=Ve("fermentation-ponds").replace(/references\/fermentation-ponds.*$/,"ponds"),{data:r=[]}=await M(a),s=new Map(r.map(n=>[String(n.id),n]));return t.map(n=>s.has(String(n.id))?{...n,option_label:`${n.name} · ${Br(s.get(String(n.id)))}`}:n)}catch{return t}}async function Et(e){const t=[...new Set(e.fields.filter(a=>a.type==="reference").map(a=>a.reference))];for(const a of t)Tt.has(a)||!v(`${a}.view`)||(O[a]=await $a(Ve(a)),a==="fermentation-ponds"&&(O[a]=await Hr(O[a])),Tt.add(a))}async function Nr(e,t=new URLSearchParams){const a=te.find(n=>n.id===e);if(!a)throw new Error("Unknown activity module");const r=new URLSearchParams({per_page:"6",page:String(Math.max(1,Number.parseInt(t.get("page"),10)||1))});for(const n of["q","from","to","sort",...a.fields.filter(i=>i.type==="reference").map(i=>i.name)])t.get(n)&&r.set(n,t.get(n));const s=await M(`${Pe(e)}?${r}`);return Da=Array.isArray(s.data)?s.data:[],s}function Ma(e,t,a=O){return e?t==null||t===""?e.name==="drain_work_type_id"?"ยังไม่ระบุประเภทงาน":e.name==="service_users_count"?"ไม่ระบุ":"—":e.type==="reference"?c(a[e.reference]?.find(r=>String(r.id)===String(t))?.name||"ไม่พบข้อมูลอ้างอิง"):e.type==="number"||e.type==="integer"?`${h(t)}${e.unit?` ${c(e.unit)}`:""}`:e.type==="date"?H(t):c(t):"—"}const bt=e=>e.type==="number"||e.type==="integer",zr=e=>bt(e)&&e.unit&&!String(e.label).includes("(")?`${e.label} (${e.unit})`:e.label;function Or(e,t,a){return bt(e)&&t!==void 0&&t!==null&&t!==""?h(t):Ma(e,t,a)}function Xt(e,t){return t["waste-types"]?.some(a=>String(a.id)===String(e)&&a.code==="WASTE-004")||!1}function Vr(e){if(e?.dataset.module!=="waste-collections")return;const t=e.elements.waste_type_id,a=e.querySelector("[data-hazardous-waste-field]"),r=e.elements.hazardous_waste_name;if(!a||!r)return;const s=t?.selectedOptions[0]?.dataset.code==="WASTE-004";a.hidden=!s,r.disabled=!s,s||(r.value="",r.removeAttribute("aria-invalid"),e.querySelector("#field-hazardous_waste_name-help").textContent="")}function fa(e,t="",a="",r=O){const s=`field-${e.name}`,n=`id="${s}" name="${e.name}" class="field" ${e.required?"required":""} ${a?'aria-invalid="true"':""} aria-describedby="${s}-help"`;let i;if(e.type==="textarea")i=`<textarea ${n} rows="4" maxlength="10000">${c(t)}</textarea>`;else if(e.type==="reference")i=`
      <select ${n}>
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
  `}function Wr(e,t,a=O){const r=Object.fromEntries(new FormData(e)),s={};return t.fields.forEach(n=>{if(n.wasteTypeCode&&!Xt(r.waste_type_id,a)){r[n.name]=null;return}const i=String(r[n.name]??"").trim();if(r[n.name]=i,n.required&&!i)s[n.name]=`กรุณาระบุ${n.label}`;else if(n.wasteTypeCode&&[...i].length>255)s[n.name]="ชื่อขยะอันตรายต้องไม่เกิน 255 ตัวอักษร";else if(i&&(n.type==="number"||n.type==="integer")){const o=Number(i);(!Number.isFinite(o)||o<(n.min??0)||n.name==="service_users_count"&&o>4294967295||n.type==="integer"&&!Number.isInteger(o))&&(s[n.name]=`กรุณาระบุ${n.label}เป็นจำนวนที่ถูกต้อง`)}else i&&n.type==="date"&&(!/^\d{4}-\d{2}-\d{2}$/.test(i)||Number.isNaN(new Date(`${i}T00:00:00Z`).getTime())||new Date(`${i}T00:00:00Z`).toISOString().slice(0,10)!==i)?s[n.name]="กรุณาระบุวันที่ที่ถูกต้อง":n.type==="reference"&&i&&!a[n.reference]?.some(o=>String(o.id)===i&&(o.is_active||n.name==="drain_work_type_id"&&e.dataset.originalDrainType===i))&&(s[n.name]=`กรุณาเลือก${n.label}จากรายการ`)}),t.fields.some(n=>n.name==="end_date")&&r.end_date&&r.service_date&&r.end_date<r.service_date&&(s.end_date="วันที่สิ้นสุดต้องไม่ก่อนวันเริ่ม"),{data:r,errors:s}}function Zr({module:e,group:t,params:a,records:r=Da,references:s=O,meta:n=null}){const i=a.get("q")||"",o=a.get("from")||"",l=a.get("to")||"",d=a.get("sort")||"newest",m=6,u=Math.max(0,Number(n?.total??r.length)||0),p=Math.max(1,Number(n?.last_page)||Math.ceil(u/m)||1),f=Math.min(p,Math.max(1,Number(n?.current_page??a.get("page"))||1)),x=r,w=["septic-pumpings","septic-treatments","drain-cleanings"].includes(e.id)?e.fields.filter(y=>y.name!=="service_date"):e.fields.filter(y=>y.name!=="service_date").slice(0,["waste-collections","waterway-cleanings"].includes(e.id)?4:3),E=y=>{const F=new URLSearchParams(a);return F.set("page",String(y)),`#/module/${e.id}?${F}`},_=e.fields.filter(y=>y.type==="reference"&&y.name!=="drain_work_type_id").map(y=>{const F=a.get(y.name)||"";return`
      <div class="w-full min-w-0 sm:w-[170px]">
        <label for="${y.name}-filter" class="mb-1.5 block text-xs font-bold text-[#55645F]">${y.label}</label>
        <select id="${y.name}-filter" name="${y.name}" class="field">
          <option value="">ทั้งหมด</option>
          ${(s[y.reference]||[]).map(ie=>`<option value="${c(ie.id)}" ${F===String(ie.id)?"selected":""}>${c(ie.name)}</option>`).join("")}
        </select>
      </div>
    `}).join("");(o||l||d!=="newest"||e.fields.some(y=>y.type==="reference"&&a.get(y.name)))&&ma.add(e.id);const q=ma.has(e.id),D=[];o&&l?D.push(`ช่วงวันที่ ${H(o)} – ${H(l)}`):o?D.push(`ตั้งแต่วันที่ ${H(o)}`):l&&D.push(`ถึงวันที่ ${H(l)}`),i&&D.push(`ค้นหา "${i}"`),e.fields.filter(y=>y.type==="reference").forEach(y=>{const F=a.get(y.name);if(F){const ie=s[y.reference]?.find(pe=>String(pe.id)===String(F));ie&&D.push(`${y.label}: ${ie.name}`)}});const T=D.length>0,W=T?`
    <div class="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#cfe5d6] bg-[#f0f8f3] px-4 py-3 text-xs sm:text-sm text-[#2b4c3c]" role="region" aria-label="สถานะตัวกรองข้อมูล">
      <div class="flex items-center gap-2">
        ${b("filter",16,"shrink-0 text-primary")}
        <div>
          <span class="font-bold">กำลังกรองข้อมูล:</span>
          <span class="text-[#3c594b]">${c(D.join(" · "))}</span>
          <span class="ml-1 text-xs text-muted font-normal">(${u>0?`พบ ${h(u)} รายการ`:"ไม่พบรายการ"})</span>
        </div>
      </div>
      <a href="#/module/${e.id}" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-[#b2dac0] bg-white px-3.5 py-1.5 text-xs font-bold text-primary shadow-xs hover:bg-[#ebf5ee]">
        ${b("close",14)}แสดงข้อมูลทั้งหมดทุกช่วงเวลา
      </a>
    </div>
  `:"";return`
    ${V(t?.label||"",e.label,`จัดการข้อมูล${e.short} ค้นหาและกรองรายการตามช่วงวันที่`,v(`${e.id}.create`)?Se("เพิ่มข้อมูล",`#/module/${e.id}/new`):"",_e(e.id),Gt(e,t))}
    <section aria-label="ตัวกรองรายการ" class="panel-shadow mb-5 w-full max-w-full min-w-0 rounded-2xl border border-line bg-white p-4 sm:p-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-muted">ตัวกรองข้อมูล</h2>
        ${wt({from:o,to:l,formId:"filter-form"})}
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

    ${W}

    <section aria-labelledby="records-title" class="panel-shadow overflow-hidden w-full max-w-full min-w-0 rounded-2xl border border-line bg-white">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-3.5 sm:px-6 sm:py-4">
        <div>
          <h2 id="records-title" class="text-sm font-bold">รายการข้อมูล</h2>
          <p class="mt-0.5 text-xs text-muted">พบ ${h(u)} รายการ</p>
        </div>
      </div>
      ${x.length?`
      <div class="data-table-scroll block overflow-x-auto w-full max-w-full min-w-0">
        <table class="w-full min-w-[650px] text-left text-sm" role="table">
          <thead class="bg-[#f9fbf9] text-xs font-semibold text-muted">
            <tr>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap">${e.fields.find(y=>y.name==="service_date").label}</th>
              ${w.map(y=>`<th scope="col" class="px-5 py-3.5 whitespace-nowrap ${["number","integer"].includes(y.type)?"text-right tabular-nums":""}">${c(zr(y))}</th>`).join("")}
              <th scope="col" class="keep-nowrap px-5 py-3.5 whitespace-nowrap">ผู้บันทึก</th>
              <th scope="col" class="px-5 py-3.5 whitespace-nowrap text-right">ดูข้อมูล</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-[#eef2ee]">
            ${x.map(y=>`
              <tr class="transition hover:bg-[#fafcfa]">
                <td class="whitespace-nowrap px-5 py-3.5 font-semibold text-ink">${H(y.service_date)}</td>
                ${w.map(F=>`<td class="max-w-[240px] ${["number","integer"].includes(F.type)||F.name==="drain_work_type_id"?"whitespace-normal break-words":"truncate"} ${["number","integer"].includes(F.type)?"text-right tabular-nums":""} px-5 py-3.5 text-[#53675e]">${Or(F,y[F.name],s)}</td>`).join("")}
                <td class="whitespace-nowrap px-5 py-3.5 text-muted">${c(y.created_by)}</td>
                <td class="whitespace-nowrap px-5 py-3.5 text-right">
                  <a href="#/module/${e.id}/${encodeURIComponent(y.id)}" class="inline-flex items-center gap-1 font-bold text-primary hover:underline">
                    รายละเอียด ${b("arrow",15)}
                  </a>
                </td>
              </tr>
            `).join("")}
          </tbody>
          ${n?.sums&&w.some(bt)?`<tfoot class="list-totals">
            <tr>
              <th scope="row" class="whitespace-nowrap px-5 py-3.5 text-left">รวมตามตัวกรอง <span class="font-normal text-muted">(${h(u)} รายการ)</span></th>
              ${w.map(y=>bt(y)&&n.sums[y.name]!==void 0?`<td class="whitespace-nowrap px-5 py-3.5 text-right tabular-nums"><strong>${h(n.sums[y.name])}</strong>${y.unit?` <span class="text-xs font-normal text-muted">${c(y.unit)}</span>`:""}</td>`:'<td class="px-5 py-3.5"></td>').join("")}
              <td class="px-5 py-3.5"></td><td class="px-5 py-3.5"></td>
            </tr>
          </tfoot>`:""}
        </table>
      </div>
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3.5 text-xs text-muted sm:px-6 sm:py-4">
        <span>แสดง ${h((f-1)*m+1)}–${h(Math.min(f*m,u))} จาก ${h(u)} รายการ</span>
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
          ${T?`ไม่มีการบันทึกงานบริการ${c(e.short)}${o&&l?` ระหว่างวันที่ ${H(o)} ถึง ${H(l)}`:""} คุณสามารถคลิกปุ่มด้านล่างเพื่อดูข้อมูลทั้งหมดในอดีต หรือเลือกช่วงเวลาอื่น`:`เริ่มต้นด้วยการเพิ่มรายการข้อมูลการดำเนินงานในหมวด${c(e.short)}`}
        </p>
        <div class="mt-6 flex flex-wrap items-center justify-center gap-3">
          ${T?`
            <a href="#/module/${e.id}" data-action="clear-filters" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-bold text-white shadow-sm hover:bg-primary-dark">
              ${b("grid",16)}แสดงข้อมูลทั้งหมดทุกช่วงเวลา
            </a>
          `:""}
          ${v(`${e.id}.create`)?`
            <a href="#/module/${e.id}/new" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl ${T?"border border-line bg-white text-ink hover:bg-canvas":"bg-primary text-white hover:bg-primary-dark"} px-5 text-sm font-bold">
              ${b("plus",16)}เพิ่มข้อมูลใหม่
            </a>
          `:""}
        </div>
      </div>`}
    </section>
  `}function Kr({module:e,group:t,record:a,references:r=O}){return`
    ${V(t?.label||"","รายละเอียดข้อมูล",`ข้อมูล${e.short} วันที่ ${H(a.service_date)}`,`
      <div class="flex flex-wrap gap-2">
        ${v(`${e.id}.update`)?ee("แก้ไข",`#/module/${e.id}/${encodeURIComponent(a.id)}/edit`,"edit"):""}
        ${v(`${e.id}.delete`)?`
          <button type="button" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-[#eed8d5] bg-white px-4 text-sm font-bold text-[#b45148] hover:bg-[#fff7f6]" data-action="delete-activity" data-module="${e.id}" data-id="${c(a.id)}">
            ${b("trash",17)}ลบรายการ
          </button>`:""}
      </div>
    `,_e(e.id),Gt(e,t))}
    <div class="grid min-w-0 grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_300px]">
      <section class="panel-shadow rounded-2xl border border-line bg-white">
        <div class="border-b border-line px-5 py-5 sm:px-7">
          <h2 class="font-bold">ข้อมูลการดำเนินงาน</h2>
        </div>
        <dl class="grid min-w-0 grid-cols-1 gap-x-8 gap-y-0 p-5 sm:grid-cols-2 sm:p-7">
          ${e.fields.filter(s=>!s.wasteTypeCode||Xt(a.waste_type_id,r)).map(s=>`
            <div class="border-b border-[#edf1ed] py-4">
              <dt class="text-xs font-semibold text-muted">${c(s.label)}</dt>
              <dd class="mt-1.5 break-words text-sm font-bold text-ink">${Ma(s,a[s.name],r)}</dd>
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
            <p class="mt-0.5 text-xs text-muted">${H(a.created_at)}</p>
          </div>
          <div>
            <p class="text-xs font-bold text-primary">แก้ไขล่าสุด</p>
            <p class="mt-1 text-xs text-muted">${c(a.updated_by||"ไม่ระบุ")}</p>
            <p class="mt-0.5 text-xs text-muted">${H(a.updated_at)}</p>
          </div>
        </div>
        <div class="mt-5 rounded-xl bg-[#f4f8f4] p-3 text-[11px] leading-relaxed text-muted">
          การเปลี่ยนแปลงถูกบันทึกใน Audit Log ของระบบ
        </div>
      </aside>
    </div>
  `}function xt({module:e,group:t,record:a=null,errors:r={},values:s=null,references:n=O,notice:i=""}){const o=!!a,l={...s||ut||a||{}},d=[...e.fields];if(e.id==="drain-cleanings"){const u=d.findIndex(f=>f.name==="location"),p=d.findIndex(f=>f.name==="drain_work_type_id");[d[u],d[p]]=[d[p],d[u]]}if(!o&&!l.service_date){const u=new Intl.DateTimeFormat("en-CA",{timeZone:"Asia/Bangkok",year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(new Date),p=f=>u.find(x=>x.type===f).value;l.service_date=`${p("year")}-${p("month")}-${p("day")}`}const m=`${o?"แก้ไข":"เพิ่ม"}ข้อมูล${e.short}`;return`
    ${V(t?.label||"",m,o?"ตรวจสอบและแก้ไขรายละเอียดรายการนี้":"กรอกข้อมูลการดำเนินงานให้ครบตามช่องที่กำหนด","",_e(e.id),Gt(e,t))}
    ${i?`<div role="status" class="mb-5 rounded-md border border-[#C9A04A] bg-[#FBF3DF] px-4 py-3 text-sm text-ink">${c(i)}</div>`:""}
    <section class="panel-shadow w-full max-w-full min-w-0 rounded-2xl border border-line bg-white">
      <div class="border-b border-line px-5 py-5 sm:px-7">
        <h2 class="font-bold">รายละเอียดการดำเนินงาน</h2>
        <p class="mt-1 text-xs text-muted">ช่องที่มีเครื่องหมาย * จำเป็นต้องกรอก</p>
      </div>
      <form id="record-form" data-module="${e.id}" data-original-drain-type="${c(a?.drain_work_type_id||"")}" data-id="${a?c(a.id):""}" novalidate class="p-5 sm:p-7">
        <div class="grid min-w-0 grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
          ${d.map(u=>{const p=fa(u,l[u.name]??"",r[u.name],n);if(u.name==="drain_work_type_id"&&!(n["drain-work-types"]||[]).some(w=>w.is_active||String(w.id)===String(l[u.name])))return p+'<p class="text-sm text-muted sm:col-span-2">ยังไม่มีประเภทงานที่เลือกได้ กรุณาเพิ่มประเภทก่อนบันทึก'+(v("drain-work-types.create")&&v("drain-work-types.view")?' <a class="underline text-primary" href="#/drain-work-types/new">เพิ่มประเภทงานลอกท่อ</a>':" หรือติดต่อผู้ดูแลประเภทงาน")+"</p>";if(!u.wasteTypeCode)return p;const f=Xt(l.waste_type_id,n),x=fa(u,f?l.hazardous_waste_name??"":"",r.hazardous_waste_name,n).replace('name="hazardous_waste_name"',`name="hazardous_waste_name" ${f?"":"disabled"}`);return`<div class="min-w-0" data-hazardous-waste-field ${f?"":"hidden"}>${x}</div>`}).join("")}
        </div>
        <div class="mt-7 flex flex-col-reverse gap-3 border-t border-line pt-6 sm:flex-row sm:justify-end">
          <a href="${a?`#/module/${e.id}/${encodeURIComponent(a.id)}`:`#/module/${e.id}`}" class="inline-flex min-h-11 items-center justify-center rounded-xl border border-line px-5 text-sm font-bold text-[#566a60] hover:bg-canvas">
            ยกเลิก
          </a>
          <button type="submit" class="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold text-white hover:bg-primary-dark">
            ${b("check",18)}${o?"บันทึกการแก้ไข":"บันทึกข้อมูล"}
          </button>
        </div>
      </form>
    </section>
  `}async function Yr(e,t,{navigate:a=A,showToast:r=U}={}){if(await Be({title:"ยืนยันการลบรายการ",message:"รายการนี้จะถูกลบออกจากฐานข้อมูลอย่างถาวร คุณต้องการดำเนินการต่อหรือไม่?",confirmText:"ลบรายการ",variant:"danger",iconName:"trash"}))try{const n=`${Pe(e)}/${t}`;await M(n,{method:"DELETE"}),r("ลบรายการเรียบร้อยแล้ว"),a(`/module/${e}`)}catch(n){r(n.message||"ไม่สามารถลบรายการได้","error")}}async function Gr(e){const t=e.dataset.module,a=te.find(i=>i.id===t);if(!a)return;const{data:r,errors:s}=Wr(e,a,O),n=e.dataset.id?{id:e.dataset.id,drain_work_type_id:e.dataset.originalDrainType||null}:null;if(Object.keys(s).length){ut=r;const i=ke.find(d=>d.id===a.group),o=xt({module:a,group:i,record:n,errors:s,values:r,references:O}),l=document.querySelector("#main-content");l&&(l.innerHTML=o),document.querySelector('[aria-invalid="true"]')?.focus();return}try{const i=n?`${Pe(a.id)}/${n.id}`:Pe(a.id),l=await M(i,{method:n?"PUT":"POST",body:r});ut=null,A(`/module/${a.id}/${l.data.id}`),U("บันทึกข้อมูลแล้ว")}catch(i){ut=r;const o=i.fieldErrors||Object.fromEntries(Object.entries(i.fields||{}).map(([u,p])=>[u,Array.isArray(p)?p[0]:p]));U(i.message||"ไม่สามารถบันทึกข้อมูลได้","error");const l=ke.find(u=>u.id===a.group),d=xt({module:a,group:l,record:n,errors:o,values:r,references:O}),m=document.querySelector("#main-content");m&&(m.innerHTML=d),document.querySelector('[aria-invalid="true"]')?.focus()}}async function Xr(e){const t=e.parts[1],a=te.find(o=>o.id===t);if(!a)return'<div class="p-8 text-center text-muted">ไม่พบข้อมูลโมดูลงานบริการ</div>';const r=ke.find(o=>o.id===a.group);if(e.parts.length===2){const[o]=await Promise.all([Nr(t,e.params),Et(a)]);if(!e.isCurrent())return null;const l=Math.max(1,Number.parseInt(e.params.get("page"),10)||1),d=Math.max(1,Number(o.meta?.last_page)||1);if(Number(o.meta?.total)>0&&l>d){const m=new URLSearchParams(e.params);return m.set("page",String(d)),A(`/module/${t}?${m}`),null}return Zr({module:a,group:r,params:e.params,records:o.data,references:O,meta:o.meta})}if(e.parts.length===3&&e.parts[2]==="new"){if(!v(`${a.id}.create`))return'<div class="p-8 text-center text-red-600">ไม่มีสิทธิ์สร้างข้อมูลในหมวดนี้</div>';await Et(a);const o={};for(const m of[{name:"service_date"},...a.fields]){const u=e.params.get(m.name);u!==null&&u!==""&&(o[m.name]=u)}const l=e.params.get("from_pond"),d=l?`ข้อมูลจากการเก็บตะกอนแห้งของ${l} ตรวจสอบและกรอกช่องที่เหลือ แล้วกดบันทึก`:"";return xt({module:a,group:r,record:null,values:Object.keys(o).length?o:null,notice:d,references:O})}const s=decodeURIComponent(e.parts[2]||"");let n;try{[n]=await Promise.all([M(`${Pe(t)}/${encodeURIComponent(s)}`),Et(a)])}catch(o){if(o.status===404)return'<div class="p-8 text-center text-muted">ไม่พบรายการข้อมูลที่ต้องการ</div>';throw o}if(!e.isCurrent())return null;const i=n.data;return e.parts.length===4&&e.parts[3]==="edit"?v(`${a.id}.update`)?xt({module:a,group:r,record:i,references:O}):'<div class="p-8 text-center text-red-600">ไม่มีสิทธิ์แก้ไขข้อมูลในหมวดนี้</div>':Kr({module:a,group:r,record:i,references:O})}const he="#/drain-work-types",jt=e=>v(`drain-work-types.${e}`);function Jr(e,t){const a=(e.get("q")||"").trim(),r=t.filter(o=>`${o.code} ${o.name}`.toLocaleLowerCase("th-TH").includes(a.toLocaleLowerCase("th-TH"))).sort((o,l)=>o.code.localeCompare(l.code,"th",{numeric:!0})),s=Math.max(1,Math.ceil(r.length/10)),n=Math.min(s,Math.max(1,parseInt(e.get("page"),10)||1)),i=o=>`${he}?${new URLSearchParams({...a?{q:a}:{},page:String(o)})}`;return`${V("ข้อมูลพื้นฐาน","ประเภทงานลอกท่อ","จัดการรหัสและชื่อประเภทงานลอกท่อระบายน้ำ",jt("create")?Se("เพิ่มประเภท",he+"/new"):"")}
    <section class="panel-shadow mb-5 rounded-xl border border-line bg-white p-4 sm:p-6">
      <form id="drainType-filter" class="flex min-w-0 flex-wrap items-end gap-3">
        <label class="w-full min-w-0 max-w-[400px] text-sm" for="drainType-search">ค้นหา<input id="drainType-search" class="field mt-1" type="search" name="q" value="${c(a)}" placeholder="ค้นหารหัสหรือชื่อประเภท"></label>
        <button class="min-h-11 rounded-xl bg-primary px-5 text-white">ค้นหา</button>${ee("ล้างตัวกรอง",he)}
      </form>
    </section>
    <section class="panel-shadow min-w-0 rounded-xl border border-line bg-white p-4 sm:p-6"><h2>รายการประเภท</h2><p class="text-sm text-muted">พบ ${h(r.length)} รายการ</p>
      ${r.length?r.slice((n-1)*10,n*10).map(o=>`<a class="flex min-w-0 flex-wrap items-center gap-3 border-b border-line py-4" href="${he}/${encodeURIComponent(o.id)}"><span class="max-w-full break-words text-primary">${c(o.code)}</span><span class="min-w-0 flex-1 break-words">${c(o.name)}</span><span class="text-sm text-muted">${o.is_active?"ใช้งาน":"ระงับใช้งาน"} · ใช้ ${h(o.usage_count)} รายการ</span></a>`).join(""):'<p class="py-8 text-muted">ไม่พบประเภทงานลอกท่อ เพิ่มประเภทก่อนบันทึกงานใหม่ หรือเปลี่ยนคำค้นหา</p>'}
      <nav aria-label="แบ่งหน้าประเภทงาน" class="mt-4 flex flex-wrap items-center gap-3">${n>1?ee("ก่อนหน้า",i(n-1)):""}<span>${n} / ${s}</span>${n<s?ee("ถัดไป",i(n+1)):""}</nav>
    </section>`}function Dt(e=null,t={},a=e||{}){return`${V("ข้อมูลพื้นฐาน",e?"แก้ไขประเภทงานลอกท่อ":"เพิ่มประเภทงานลอกท่อ","กำหนดรหัส ชื่อ และสถานะสำหรับเลือกในฟอร์มงานลอกท่อ")}
    <section class="panel-shadow max-w-2xl rounded-xl border border-line bg-white p-4 sm:p-6"><form id="drainType-form" data-id="${c(e?.id||"")}" novalidate>
      <div class="grid min-w-0 gap-4 sm:grid-cols-2">${[["code","รหัสประเภท",50],["name","ชื่อประเภท",255]].map(([r,s,n])=>`<div class="min-w-0"><label for="drainType-${r}" class="text-sm">${s} *</label><input class="field mt-1" id="drainType-${r}" name="${r}" maxlength="${n}" required value="${c(a[r]||"")}" aria-describedby="drainType-${r}-error" ${t[r]?'aria-invalid="true"':""}><p id="drainType-${r}-error" class="text-sm text-red-700">${c(t[r]||"")}</p></div>`).join("")}</div>
      <label class="my-4 flex min-h-11 items-center gap-2"><input type="checkbox" name="is_active" ${a.is_active!==!1?"checked":""}>เปิดใช้งาน</label>
      <div class="flex flex-wrap gap-3">${ee("ยกเลิก",e?`${he}/${encodeURIComponent(e.id)}`:he)}<button class="min-h-11 rounded-xl bg-primary px-5 text-white">บันทึกข้อมูล</button></div>
    </form></section>`}function Qr(e){return`${V("ข้อมูลพื้นฐาน",e.name,"รายละเอียดประเภทงานลอกท่อ",jt("update")?ee("แก้ไข",`${he}/${encodeURIComponent(e.id)}/edit`):"")}
    <section class="panel-shadow min-w-0 rounded-xl border border-line bg-white p-4 sm:p-6"><dl class="grid min-w-0 gap-4 sm:grid-cols-2">${[["รหัสประเภท",e.code],["ชื่อประเภท",e.name],["สถานะ",e.is_active?"ใช้งาน":"ระงับใช้งาน"],["จำนวนงานที่ใช้งาน",h(e.usage_count)+" รายการ"]].map(([t,a])=>`<div class="min-w-0"><dt class="text-sm text-muted">${t}</dt><dd class="break-words">${c(a)}</dd></div>`).join("")}</dl>
      ${e.referenced_count?'<p class="mt-4 text-sm text-muted">มีงานอ้างอิงรวมถึงรายการที่ลบแล้ว จึงลบประเภทไม่ได้ สามารถแก้ไขเป็นระงับใช้งานได้</p>':""}
      <div class="mt-4 flex flex-wrap gap-3">${ee("กลับรายการ",he)}${jt("delete")?`<button class="min-h-11 rounded-xl border border-line px-4 text-red-700" data-action="delete-reference" data-type="drain-work-types" data-id="${c(e.id)}" data-name="${c(e.name)}" data-usage="${h(e.referenced_count).replaceAll(",","")}">ลบประเภท</button>`:""}</div>
    </section>`}let He=[],Ne=[],gt=[];const Fa=new Set;async function $t(e){if(!v(`${e}.view`))return;const t=await $a(Ve(e));e==="cleaning-zones"&&(He=t),e==="waste-types"&&(Ne=t),e==="drain-work-types"&&(gt=t),Fa.add(e)}function Ra(e){return Number(e.usage_count)||0}function Ia(e){return Number(e.usage_count)||0}function es({params:e,zones:t=He}){const a=(e.get("q")||"").trim().toLocaleLowerCase("th-TH"),r=e.get("sort")==="name"?"name":"code",s=e.get("status")||"all",n=10,i=t.filter(u=>!a||(u.code+" "+u.name).toLocaleLowerCase("th-TH").includes(a)).filter(u=>s==="all"?!0:s==="active"?u.is_active:!u.is_active).sort((u,p)=>String(u[r]).localeCompare(String(p[r]),"th",{numeric:!0})),o=Math.max(1,Math.ceil(i.length/n)),l=Math.min(o,Math.max(1,Number.parseInt(e.get("page"),10)||1)),d=i.slice((l-1)*n,l*n),m=u=>{const p=new URLSearchParams;return e.get("q")&&p.set("q",e.get("q")),s!=="all"&&p.set("status",s),r!=="code"&&p.set("sort",r),u>1&&p.set("page",String(u)),"#/cleaning-zones"+(p.size?"?"+p:"")};return`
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
        ${d.map(u=>`
          <a class="flex min-w-0 items-center gap-3 px-4 py-4 hover:bg-[#f8fbf8] sm:px-6" href="#/cleaning-zones/${encodeURIComponent(u.id)}">
            <span class="shrink-0 rounded-lg bg-[#e9f5ef] px-2.5 py-1 text-xs font-bold text-primary-dark">${c(u.code)}</span>
            <span class="min-w-0 flex-1 break-words text-sm font-semibold">${c(u.name)}</span>
            <span class="hidden text-xs text-muted sm:inline">ใช้ในงานล้างถนน ${h(Ra(u))} รายการ</span>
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
          <a class="min-h-11 rounded-lg border border-line px-3 py-3 ${l===1?"pointer-events-none opacity-45":""}" href="${m(l-1)}" ${l===1?'aria-disabled="true" tabindex="-1"':""}>ก่อนหน้า</a>
          <span class="font-bold text-ink">${l} / ${o}</span>
          <a class="min-h-11 rounded-lg border border-line px-3 py-3 ${l===o?"pointer-events-none opacity-45":""}" href="${m(l+1)}" ${l===o?'aria-disabled="true" tabindex="-1"':""}>ถัดไป</a>
        </div>
      </div>`:""}
    </section>
  `}function ts({zone:e}){const t=Ra(e),a=Number(e.referenced_count)||0;return`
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
  `}function Ut(e=null,t={},a=e||{}){const s=!!e?"แก้ไขเขตรักษาความสะอาด":"เพิ่มเขตรักษาความสะอาด",n=(i,o,l)=>`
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
  `}function as({params:e,wasteTypes:t=Ne}){const a=(e.get("q")||"").trim().toLocaleLowerCase("th-TH"),r=10,s=t.filter(d=>!a||(d.code+" "+d.name).toLocaleLowerCase("th-TH").includes(a)).sort((d,m)=>String(d.code).localeCompare(String(m.code),"th",{numeric:!0})),n=Math.max(1,Math.ceil(s.length/r)),i=Math.min(n,Math.max(1,Number.parseInt(e.get("page"),10)||1)),o=s.slice((i-1)*r,i*r),l=d=>{const m=new URLSearchParams;return e.get("q")&&m.set("q",e.get("q")),d>1&&m.set("page",String(d)),"#/waste-types"+(m.size?"?"+m:"")};return`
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
            <span class="hidden text-xs text-muted sm:inline">ใช้ในงานบริหารจัดการมูลฝอย ${h(Ia(d))} รายการ</span>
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
  `}function rs({wasteType:e}){const t=Ia(e),a=Number(e.referenced_count)||0;return`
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
  `}function Mt(e=null,t={},a=e||{}){const s=!!e?"แก้ไขประเภทขยะมูลฝอย":"เพิ่มประเภทขยะมูลฝอย",n=(i,o,l)=>`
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
  `}async function ss(e,t,a,r,{navigate:s=A,showToast:n=U,refreshData:i=$t}={}){if(r>0){n(`ไม่สามารถลบ "${a}" ได้เนื่องจากมีข้อมูลงานบริการที่อ้างอิงอยู่`,"error");return}const o=e==="cleaning-zones"?"เขต":e==="drain-work-types"?"ประเภทงานลอกท่อ":"ประเภทขยะ";if(await Be({title:`ยืนยันการลบ${o}`,message:`คุณต้องการลบ "${a}" ออกจากระบบใช่หรือไม่?`,confirmText:`ลบ${o}`,variant:"danger",iconName:"trash"}))try{const d=`${Ve(e)}/${t}`;await M(d,{method:"DELETE"}),n(`ลบ${o}เรียบร้อยแล้ว`),await i(e),Ua(e),s(`/${e}`)}catch(d){n(d.message||`ไม่สามารถลบ${o}ได้`,"error")}}async function qt(e,t){const a=e.dataset.id,r=Object.fromEntries(new FormData(e));r.is_active=e.elements.namedItem("is_active")?.checked??!0;try{const s=`${Ve(t)}${a?`/${a}`:""}`,n=await M(s,{method:a?"PUT":"POST",body:r});await $t(t),Ua(t),A(`/${t}/${n.data.id}`),U("บันทึกข้อมูลแล้ว")}catch(s){U(s.message||"เกิดข้อผิดพลาดในการบันทึกข้อมูล","error");const n=s.fieldErrors||Object.fromEntries(Object.entries(s.fields||{}).map(([m,u])=>[m,Array.isArray(u)?u[0]:u])),o=(t==="drain-work-types"?gt:t==="cleaning-zones"?He:Ne).find(m=>String(m.id)===a)||null,l=t==="drain-work-types"?Dt(o,n,r):t==="cleaning-zones"?Ut(o,n,r):Mt(o,n,r),d=document.querySelector("#main-content");d&&(d.innerHTML=l)}}async function Lt(e,t){if(Fa.has(e)||await $t(e),e==="drain-work-types"){if(t.parts.length===1)return Jr(t.params,gt);if(t.parts[1]==="new")return v(e+".create")?Dt():'<p role="alert">คุณไม่มีสิทธิ์เพิ่มประเภทงาน</p>';const i=gt.find(o=>String(o.id)===decodeURIComponent(t.parts[1]));return i?t.parts[2]==="edit"?v(e+".update")?Dt(i):'<p role="alert">คุณไม่มีสิทธิ์แก้ไขประเภทงาน</p>':Qr(i):"<p>ไม่พบประเภทงานที่ต้องการ</p>"}const a=e==="cleaning-zones",r=a?He:Ne;if(t.parts.length===1)return a?es({params:t.params,zones:He}):as({params:t.params,wasteTypes:Ne});if(t.parts.length===2&&t.parts[1]==="new")return a?Ut():Mt();const s=decodeURIComponent(t.parts[1]||""),n=r.find(i=>String(i.id)===s);return n?t.parts.length===3&&t.parts[2]==="edit"?a?Ut(n):Mt(n):a?ts({zone:n}):rs({wasteType:n}):'<div class="p-8 text-center text-muted">ไม่พบข้อมูลอ้างอิงที่ต้องการ</div>'}function ns(){const e=window.serviceHubUser||{},t=_a(e.name||e.username||"U"),a=e.roles||[],r=a[0]||"viewer",s=Ee[r]||{label:r,color:"border-gray-200 bg-gray-50 text-gray-700"};return`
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
  `}function is({toastFn:e=U,onNameUpdated:t}={}){const a=document.getElementById("profile-name-form"),r=document.getElementById("profile-password-form");document.querySelectorAll('[data-action="toggle-pwd"]').forEach(s=>{s.addEventListener("click",()=>{const n=s.dataset.target,i=document.getElementById(n);if(!i)return;const o=i.type==="password";i.type=o?"text":"password",s.innerHTML=b(o?"eyeOff":"eye",18),s.setAttribute("aria-label",o?"ซ่อนรหัสผ่าน":"แสดงรหัสผ่าน"),s.setAttribute("aria-pressed",String(o))})}),document.getElementById("profile-gen-pwd")?.addEventListener("click",()=>{const s="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!",n=new Uint8Array(16);crypto.getRandomValues(n);const i=Array.from(n).map(d=>s[d%s.length]).join(""),o=document.getElementById("profile-new-pwd"),l=document.getElementById("profile-confirm-pwd");if(o){o.value=i,o.type="text";const d=document.querySelector('[data-target="profile-new-pwd"]');d&&(d.innerHTML=b("eyeOff",18),d.setAttribute("aria-label","ซ่อนรหัสผ่าน"),d.setAttribute("aria-pressed","true"))}if(l){l.value=i,l.type="text";const d=document.querySelector('[data-target="profile-confirm-pwd"]');d&&(d.innerHTML=b("eyeOff",18),d.setAttribute("aria-label","ซ่อนรหัสผ่าน"),d.setAttribute("aria-pressed","true"))}}),a?.addEventListener("submit",async s=>{s.preventDefault();const n=document.getElementById("profile-name"),i=document.getElementById("profile-name-error"),o=document.getElementById("profile-name-submit"),l=n.value.trim();if(!l){i&&(i.textContent="กรุณาระบุชื่อ-นามสกุล",i.classList.remove("hidden")),n.focus();return}i&&i.classList.add("hidden"),o&&(o.disabled=!0,o.classList.add("opacity-50"));try{const d=window.serviceHubUrls?.apiProfile||"/api/profile",m=await M(d,{method:"PUT",body:{name:l}});window.serviceHubUser&&(window.serviceHubUser.name=m.data?.name||l),e("บันทึกข้อมูลชื่อเรียบร้อยแล้ว"),typeof t=="function"&&t(l)}catch(d){const m=d.errors?.name?.[0]||d.message||"ไม่สามารถบันทึกชื่อได้";i&&(i.textContent=m,i.classList.remove("hidden")),e(m,"error")}finally{o&&(o.disabled=!1,o.classList.remove("opacity-50"))}}),r?.addEventListener("submit",async s=>{s.preventDefault();const n=document.getElementById("profile-current-pwd"),i=document.getElementById("profile-new-pwd"),o=document.getElementById("profile-confirm-pwd"),l=document.getElementById("profile-current-pwd-error"),d=document.getElementById("profile-new-pwd-error"),m=document.getElementById("profile-confirm-pwd-error"),u=document.getElementById("profile-pwd-submit");l.classList.add("hidden"),d.classList.add("hidden"),m.classList.add("hidden");let p=!1;if(n.value||(l.textContent="กรุณาระบุรหัสผ่านปัจจุบัน",l.classList.remove("hidden"),p=!0),(!i.value||i.value.length<7)&&(d.textContent="รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 7 ตัวอักษร",d.classList.remove("hidden"),p=!0),i.value!==o.value&&(m.textContent="รหัสผ่านยืนยันไม่ตรงกับรหัสผ่านใหม่",m.classList.remove("hidden"),p=!0),i.value&&n.value&&i.value===n.value&&(d.textContent="รหัสผ่านใหม่ต้องไม่ซ้ำกับรหัสผ่านปัจจุบัน",d.classList.remove("hidden"),p=!0),!p){u&&(u.disabled=!0,u.classList.add("opacity-50"));try{const f=window.serviceHubUrls?.apiProfilePassword||"/api/profile/password";await M(f,{method:"PUT",body:{current_password:n.value,password:i.value,password_confirmation:o.value}}),n.value="",i.value="",o.value="",e("เปลี่ยนรหัสผ่านเรียบร้อยแล้ว เซสชันในอุปกรณ์อื่นถูกยกเลิกแล้ว")}catch(f){f.errors?.current_password&&(l.textContent=f.errors.current_password[0],l.classList.remove("hidden")),f.errors?.password&&(d.textContent=f.errors.password[0],d.classList.remove("hidden")),!f.errors?.current_password&&!f.errors?.password&&e(f.message||"เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน","error")}finally{u&&(u.disabled=!1,u.classList.remove("opacity-50"))}}})}function os(e){return setTimeout(()=>{is()},0),ns()}let ht=[],vt={current_page:1,last_page:1};function ls({params:e,auditRows:t=ht,auditMeta:a=vt}){if(!v("audit-logs.view"))return`
      <div class="panel-shadow mx-auto mt-10 max-w-lg rounded-2xl border border-line bg-white p-10 text-center">
        <h1 class="text-xl font-bold">ไม่มีสิทธิ์เข้าถึง</h1>
        <p class="mt-2 text-sm text-muted">คุณไม่มีสิทธิ์ในการดูประวัติการแก้ไขข้อมูลของระบบ</p>
      </div>
    `;const r=e.get("q")||"",s=e.get("action")||"all",n=e.get("from")||"",i=e.get("to")||"",o=d=>{const m=new URLSearchParams;return r&&m.set("q",r),s!=="all"&&m.set("action",s),n&&m.set("from",n),i&&m.set("to",i),m.set("page",String(d)),`#/audit-logs?${m}`},l=!!(r||s!=="all"||n||i);return`
    ${V("การจัดการระบบ","ประวัติการแก้ไข","บันทึกการเพิ่ม แก้ไข และลบข้อมูลการปฏิบัติงานในระบบ")}
    <section class="panel-shadow rounded-2xl border border-line bg-white p-5 mb-5">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 class="text-xs font-bold uppercase tracking-wider text-muted">ตัวกรองประวัติ</h2>
        ${wt({from:n,to:i,formId:"audit-filter"})}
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
            <time class="text-xs text-muted" datetime="${c(d.created_at)}">${H(d.created_at)}</time>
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
  `}async function ds(e=new URLSearchParams){if(!v("audit-logs.view"))return{data:[],meta:{current_page:1,last_page:1}};try{const t=window.serviceHubUrls?.apiAudit||"/api/audit-logs",a=await M(`${t}?${e.toString()}`);return ht=a.data??[],vt=a.meta??{current_page:1,last_page:1},{data:ht,meta:vt}}catch(t){throw t}}async function cs(e){try{await ds(e.params)}catch(t){console.error("Error fetching audit logs:",t)}return ls({params:e.params,auditRows:ht,auditMeta:vt})}const us="modulepreload",ms=function(e,t){return new URL(e,t).href},ba={},ps=function(t,a,r){let s=Promise.resolve();if(a&&a.length>0){let d=function(m){return Promise.all(m.map(u=>Promise.resolve(u).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};const i=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");s=d(a.map(m=>{if(m=ms(m,r),m in ba)return;ba[m]=!0;const u=m.endsWith(".css"),p=u?'[rel="stylesheet"]':"";if(r)for(let x=i.length-1;x>=0;x--){const w=i[x];if(w.href===m&&(!u||w.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${m}"]${p}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":us,u||(f.as="script"),f.crossOrigin="",f.href=m,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((x,w)=>{f.addEventListener("load",x),f.addEventListener("error",()=>w(new Error(`Unable to preload CSS for ${m}`)))})}))}function n(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return s.then(i=>{for(const o of i||[])o.status==="rejected"&&n(o.reason);return t().catch(n)})},Pa=28,Le=[[0,"#A8E0B8"],[.35,"#B9CF5A"],[.7,"#D99A3A"],[1,"#9C5A1E"]],fs="#5A3A1A",Ft=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)),bs=e=>`#${e.map(t=>Math.round(t).toString(16).padStart(2,"0")).join("")}`.toUpperCase();function Ba(e,t=Pa){return!e||e.status==="empty"?0:e.status==="ready"?t:Math.min(t,Math.max(0,t-Number(e.days_left??t)))}function xs(e){const t=Math.min(1,Math.max(0,e));for(let a=1;a<Le.length;a++){const[r,s]=Le[a],[n,i]=Le[a-1];if(t<=r){const o=(t-n)/(r-n),l=Ft(i),d=Ft(s);return bs(l.map((m,u)=>m+(d[u]-m)*o))}}return Le[Le.length-1][1]}function gs(e,t=Pa){return!e||e.status==="empty"?null:e.status==="ready"?fs:xs(Ba(e,t)/t)}const xa=e=>{const[t,a,r]=Ft(e).map(s=>{const n=s/255;return n<=.04045?n/12.92:((n+.055)/1.055)**2.4});return .2126*t+.7152*a+.0722*r},ga=(e,t)=>{const[a,r]=[xa(e),xa(t)].sort((s,n)=>n-s);return(a+.05)/(r+.05)};function hs(e){return ga(e,"#FFFFFF")>=ga(e,"#000000")?"#FFFFFF":"#000000"}const yt=e=>e?.status==="ready"&&e.cycle_day?`วันที่ ${e.cycle_day}${e.days_overdue?` เกินกำหนด ${e.days_overdue} วัน`:""}`:"",Ds=e=>e.status==="fermenting"?`${e.days_left} วัน`:e.status==="ready"?e.cycle_day?`${e.cycle_day} วัน`:"ครบ":"ว่าง",vs=`linear-gradient(90deg, ${Le.map(([e,t])=>`${t} ${Math.round(e*100)}%`).join(", ")})`,Ha=()=>P.meta.ferment_days||28,Na=e=>{const t=gs(e,Ha());return t?` style="background-color:${t};border-color:${t};color:${hs(t)}"`:""},ha={empty:{label:"ว่าง",note:"พร้อมรับสิ่งปฏิกูล"},fermenting:{label:"กำลังหมัก",note:"อยู่ในรอบหมัก 28 วัน"},ready:{label:"หมักครบ 28 วัน",note:"พร้อมปล่อยลงลานทราย"}};let P={ponds:[],meta:{},selected:null},ge=null;async function Rt(){const e=await M(it());return P={...P,ponds:e.data||[],meta:e.meta||{}},P.ponds.some(t=>t.id===P.selected)||(P.selected=null),P}const Jt=e=>ha[e.status]||ha.empty,ze=e=>e.bed||{status:"empty"},Ie=e=>ze(e).status==="drying",ys=()=>P.meta.today||new Date().toISOString().slice(0,10),ws=e=>e.status==="fermenting"?`เหลือ ${h(e.days_left)} วัน`:e.status==="ready"?e.cycle_day?`หมัก ${h(e.cycle_day)} วัน`:"ครบแล้ว":"ว่าง";function $s(e,t){const a=e.id===t;return`
    <li class="pond-cell">
      <button type="button" class="pond-tile pond-${c(e.status)}"${Na(e)} data-action="select-pond" data-pond-id="${c(String(e.id))}"
        aria-pressed="${a}" aria-label="${c(e.name)}: ${c(Jt(e).label)}${e.status==="fermenting"?` เหลือ ${c(String(e.days_left))} วัน`:""}${yt(e)?` ${c(yt(e))}`:""}${Ie(e)?` ลานทรายกำลังตากตะกอน ${c(String(ze(e).drying_days))} วัน`:""}">
        <span class="pond-tile-number">${c(String(e.number))}</span>
        <span class="pond-tile-state">${c(ws(e))}</span>
      </button>
      <span class="pond-sand${Ie(e)?" pond-sand-drying":""}" aria-hidden="true">${Ie(e)?`ตาก ${h(ze(e).drying_days)} วัน`:""}</span>
    </li>`}function va(e,t,a){const r=t.filter(i=>i.row===e).sort((i,o)=>i.position-o.position);if(!r.length)return"";const s=r[0].number,n=r[r.length-1].number;return`
    <div class="pond-row">
      <h3 class="pond-row-title">แถวที่ ${e} <span>บ่อ ${s}–${n}</span></h3>
      <ol class="pond-row-grid pond-row-grid-r${e}" style="--pond-count:${r.length}">${r.map(i=>$s(i,a)).join("")}</ol>
    </div>`}function ks(e){if(!e)return'<p class="text-sm text-muted">เลือกบ่อจากแผนผังเพื่อดูรอบหมัก วันครบกำหนด และปริมาณที่ใส่</p>';const t=Jt(e),a=(r,s)=>`<div class="flex items-baseline justify-between gap-4 border-b border-line py-2.5 last:border-b-0"><dt class="text-sm text-muted">${r}</dt><dd class="m-0 text-right text-sm font-bold tabular-nums text-ink">${s}</dd></div>`;return`
    <div class="flex items-start justify-between gap-3">
      <div>
        <h3 class="text-lg font-bold text-ink">${c(e.name)}</h3>
        <p class="mt-0.5 text-xs text-muted">แถวที่ ${c(String(e.row))} · ตำแหน่งที่ ${c(String(e.position))}</p>
      </div>
      <span class="pond-badge pond-${c(e.status)}"${Na(e)}>${c(t.label)}${e.status==="fermenting"?` วันที่ ${h(Ba(e,Ha())+1)}`:""}${e.status==="ready"&&e.cycle_day?` · วันที่ ${h(e.cycle_day)}`:""}</span>
    </div>
    ${e.status==="fermenting"?`
      <div class="mt-4">
        <p class="type-kpi tabular-nums text-ink">${h(e.days_left)} <span class="text-sm font-normal text-muted">วันจะครบกำหนด</span></p>
        <div class="pond-progress mt-2" role="progressbar" aria-label="ความคืบหน้ารอบหมัก" aria-valuemin="0" aria-valuemax="${c(String(P.meta.ferment_days||28))}" aria-valuenow="${c(String((P.meta.ferment_days||28)-e.days_left))}"><span style="width:${Math.min(100,Math.max(0,((P.meta.ferment_days||28)-e.days_left)/(P.meta.ferment_days||28)*100))}%"></span></div>
      </div>`:e.status==="ready"&&e.cycle_day?`
      <div class="mt-4">
        <p class="type-kpi tabular-nums text-ink">${h(e.cycle_day)} <span class="text-sm font-normal text-muted">วันที่หมักแล้ว</span></p>
        <p class="mt-1 text-sm font-semibold text-[#8A4B0B]">${e.days_overdue?`เกินกำหนด ${h(e.days_overdue)} วัน · `:""}${c(t.note)}</p>
      </div>`:`<p class="mt-4 text-sm text-muted">${c(t.note)}</p>`}
    <dl class="m-0 mt-4">
      ${a("เริ่มรอบหมัก",e.cycle_start?H(e.cycle_start):"—")}
      ${a("ครบ 28 วัน",e.ready_on?H(e.ready_on):"—")}
      ${a("ใส่ล่าสุด",e.last_fill?H(e.last_fill):"—")}
      ${a("จำนวนครั้งที่ใส่ในรอบนี้",`${h(e.fills)} ครั้ง`)}
      ${a("ปริมาณในรอบนี้",`${h(e.volume)} <span class="text-xs font-normal text-muted">ลบ.ม.</span>`)}
    </dl>
    ${Ss(e)}`}function _s(e,t){return e?new URLSearchParams({service_date:String(e.released_on||""),end_date:String(e.collected_on||""),treated_volume:String(Number(e.released_volume??"")||""),sludge_quantity:String(Number(e.dried_weight??"")||""),from_pond:t?.name||""}).toString():""}const Ue=(e,t)=>`<label class="block text-xs font-bold text-ink">${e}${t}</label>`;function Ss(e){const t=ze(e),a=v("fermentation-ponds.update"),r=ys(),s='<p class="pond-form-error mt-2 hidden text-xs text-red-700" role="alert"></p>',n=a&&t.last_batch_id?`<button type="button" data-action="cancel-release" data-batch-id="${c(String(t.last_batch_id))}" class="mt-3 inline-flex min-h-11 w-full items-center justify-center rounded-md border border-[#E5B8B5] bg-white px-4 text-sm text-[#991B1B] hover:bg-[#FDF3F2]">ยกเลิกการปล่อยตะกอนครั้งล่าสุด</button>`:"";return t.status==="drying"?`
      <section class="pond-bed mt-4 border-t border-line pt-3" aria-label="ลานทรายตากตะกอน">
        <h4 class="text-sm font-bold text-ink">ลานทรายตากตะกอน</h4>
        <p class="mt-1 type-kpi tabular-nums text-ink">${h(t.drying_days)} <span class="text-sm font-normal text-muted">วันที่ตากแล้ว</span></p>
        <p class="text-xs text-muted">ปล่อยตะกอนเมื่อ ${H(t.released_on)} · ${h(t.released_volume)} ลบ.ม.</p>
        ${a?`
          <details class="pond-action mt-3">
            <summary class="pond-action-toggle">เก็บตะกอนแห้ง</summary>
            <form class="mt-3 space-y-3" data-pond-form="collect" data-batch-id="${c(String(t.batch_id))}" novalidate>
              ${Ue("วันที่เก็บ",`<input class="field mt-1" type="date" name="collected_on" value="${c(r)}" min="${c(t.released_on)}" max="${c(r)}" required>`)}
              ${Ue("น้ำหนักตะกอนแห้ง (กก.)",'<input class="field mt-1" type="number" name="dried_weight" min="0" step="0.001" inputmode="decimal" required>')}
              ${s}
              <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-white hover:bg-primary-dark">บันทึกการเก็บตะกอนแห้ง</button>
              <p class="text-[11px] text-muted">บันทึกแล้วจะเปิดหน้าเพิ่มข้อมูล "การบำบัดสิ่งปฏิกูล" ให้ โดยกรอกวันที่และปริมาณไว้แล้ว</p>
            </form>
          </details>`:""}
        ${n}
      </section>`:`
    <section class="pond-bed mt-4 border-t border-line pt-3" aria-label="ลานทรายตากตะกอน">
      <h4 class="text-sm font-bold text-ink">ลานทรายตากตะกอน</h4>
      <p class="mt-1 text-xs text-muted">ลานว่าง${t.last_collected_on?` · เก็บล่าสุด ${H(t.last_collected_on)} (ตาก ${h(t.last_drying_days)} วัน · ${h(t.last_dried_weight)} กก.)`:""}</p>
      ${a&&e.status!=="empty"?`
        <details class="pond-action mt-3">
          <summary class="pond-action-toggle">ปล่อยตะกอนลงลานทราย</summary>
          <form class="mt-3 space-y-3" data-pond-form="release" data-pond-id="${c(String(e.id))}" novalidate>
            ${e.status==="fermenting"?`<p class="text-xs text-[#8A4B0B]">บ่อนี้หมักยังไม่ครบ 28 วัน (เหลือ ${h(e.days_left)} วัน)</p>`:""}
            ${Ue("วันที่ปล่อยตะกอน",`<input class="field mt-1" type="date" name="released_on" value="${c(r)}" min="${c(e.cycle_start||"")}" max="${c(r)}" required>`)}
            ${Ue("ปริมาณที่ปล่อย (ลบ.ม.)",`<input class="field mt-1" type="number" name="released_volume" value="${c(String(e.volume??""))}" min="0" step="0.001" inputmode="decimal" required>`)}
            ${Ue("หมายเหตุ",'<input class="field mt-1" type="text" name="remark" maxlength="1000" placeholder="ไม่บังคับ">')}
            ${s}
            <button type="submit" class="inline-flex min-h-11 w-full items-center justify-center rounded-md bg-primary px-4 text-sm font-bold text-white hover:bg-primary-dark">บันทึกการปล่อยตะกอน</button>
            <p class="text-[11px] text-muted">บันทึกแล้วบ่อจะกลับเป็นว่าง และเริ่มนับวันตากบนลานทราย</p>
          </form>
        </details>`:""}
      ${n}
    </section>`}function It({ponds:e=P.ponds,meta:t=P.meta,selected:a=P.selected}={}){const r=l=>e.filter(d=>d.status===l).length,s=e.filter(l=>l.status==="fermenting").reduce((l,d)=>l+Number(d.volume||0),0),n=e.find(l=>l.id===a)||null,i=v("septic-pumpings.create")?Se("บันทึกการสูบ","#/module/septic-pumpings/new"):"",o=(l,d,m,u="")=>`<div class="bg-white px-5 py-4"><p class="flex items-center gap-2 text-sm text-muted">${u?`<span class="pond-swatch pond-${u}" aria-hidden="true"></span>`:""}${l}</p><p class="dashboard-kpi-number type-kpi mt-1 text-ink">${d} <span class="text-sm font-normal text-muted">${m}</span></p></div>`;return`
    ${V("","แผนผังบ่อหมักสิ่งปฏิกูล","สถานะบ่อหมักทั้ง 31 บ่อ นับรอบหมัก 28 วันจากวันแรกที่ใส่ ข้อมูลจากรายการงานสูบสิ่งปฏิกูล",i,_e("septic-pumpings"),`สาย 3 · งานสูบสิ่งปฏิกูล · ${h(e.length)} บ่อ · หมักบ่อละ ${h(t.ferment_days||28)} วัน`)}
    <section aria-label="สรุปสถานะบ่อ" class="mb-6 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-line bg-[#D8DDD8] lg:grid-cols-5">
      ${o("ว่าง",h(r("empty")),"บ่อ","empty")}
      ${o("กำลังหมัก",h(r("fermenting")),"บ่อ","fermenting")}
      ${o("หมักครบ 28 วัน",h(r("ready")),"บ่อ","ready")}
      ${o("ปริมาณที่กำลังหมัก",h(s),"ลบ.ม.")}
      ${o("ลานทรายที่กำลังตาก",h(e.filter(Ie).length),"ลาน","sand-drying")}
    </section>
    <section aria-labelledby="pond-3d-title" class="min-w-0 overflow-hidden rounded-md border border-line bg-white">
        <div class="flex flex-wrap items-center justify-between gap-3 border-b border-line bg-[#F3F5F2] px-4 py-3 sm:px-5">
          <div>
            <h2 id="pond-3d-title" class="text-base font-bold text-ink">ภาพจำลองบ่อหมัก 3 มิติ</h2>
            <p class="mt-0.5 text-xs text-muted">ผังจำลอง ไม่ตามมาตราส่วน · เลือกมุมมองด้วยปุ่มด้านขวา คลิกบ่อเพื่อดูรายละเอียด</p>
          </div>
          <div class="flex items-center gap-2">
            <div class="pond-views" role="group" aria-label="มุมมองภาพ">
              <button type="button" data-action="pond-view-reset" aria-pressed="true">มุมเฉียง</button>
              <button type="button" data-action="pond-view-top" aria-pressed="false">มุมบน</button>
              <button type="button" data-action="pond-view-front" aria-pressed="false">มุมหน้า</button>
            </div>
          </div>
        </div>
        <div class="pond-stage">
        <div id="pond-scene" class="pond-scene" role="img" aria-label="ภาพจำลองสามมิติของบ่อหมัก ${c(String(e.length))} บ่อ ว่าง ${r("empty")} บ่อ กำลังหมัก ${r("fermenting")} บ่อ หมักครบแล้ว ${r("ready")} บ่อ">
          <p class="pond-scene-status" data-pond-scene-status>กำลังเตรียมภาพจำลอง…</p>
          <div class="pond-tooltip" data-pond-tooltip hidden></div>
        </div>
        <div id="pond-detail" class="pond-detail-card" role="region" aria-label="รายละเอียดบ่อที่เลือก" aria-live="polite" ${n?"":"hidden"}>${n?za(n):""}</div>
        </div>
        <ul class="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line px-4 py-3 text-xs text-muted sm:px-5" aria-label="คำอธิบายสี">
          <li class="flex items-center gap-2"><span class="pond-swatch pond-empty" aria-hidden="true"></span>ว่าง</li>
          <li class="flex items-center gap-2">กำลังหมัก<span class="text-[11px]">วันแรก</span><span class="pond-scale" style="background:${vs}" aria-hidden="true"></span><span class="text-[11px]">วันที่ 28</span></li>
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
        ${va(1,e,a)}
        <div class="pond-pipe" aria-hidden="true"><span>ท่อรวม</span></div>
        ${va(2,e,a)}
      </div>
    </section>`}const za=e=>`<button type="button" data-action="close-pond-detail" class="pond-detail-close" aria-label="ปิดรายละเอียดบ่อ">${b("close",16)}</button>${ks(e)}`;function Pt(e=document){const t=(n,{fromScene:i=!1}={})=>{P.selected=n;const o=P.ponds.find(d=>d.id===n)||null,l=e.querySelector("#pond-detail");l&&(l.innerHTML=o?za(o):"",l.hidden=!o),e.querySelectorAll('[data-action="select-pond"]').forEach(d=>d.setAttribute("aria-pressed",String(Number(d.dataset.pondId)===n))),i||ge?.select(n,{focus:!0})};e.querySelectorAll('[data-action="select-pond"]').forEach(n=>{n.addEventListener("click",()=>t(Number(n.dataset.pondId)))}),e.querySelector("#pond-detail")?.addEventListener("click",async n=>{const i=n.target.closest('[data-action="cancel-release"]');if(i){if(!await Be({title:"ยกเลิกการปล่อยตะกอน",message:"ลบการปล่อยตะกอนครั้งล่าสุดของบ่อนี้ (รวมข้อมูลการเก็บตะกอนแห้งของครั้งนั้น) บ่อจะกลับไปเป็นรอบหมักเดิม ใช้เมื่อบันทึกผิดหรือบันทึกทดสอบ",confirmText:"ยกเลิกการปล่อย",variant:"danger",iconName:"trash"}))return;i.disabled=!0;try{const l=await M(`${it()}/batches/${encodeURIComponent(i.dataset.batchId)}`,{method:"DELETE"});U(l?.message||"ยกเลิกการปล่อยตะกอนแล้ว"),await Rt(),e.innerHTML=It(),Pt(e)}catch(l){U(l?.errors?.batch?.[0]||l?.message||"ยกเลิกไม่สำเร็จ","error"),i.disabled=!1}return}n.target.closest('[data-action="close-pond-detail"]')&&(t(null,{fromScene:!0}),ge?.select(null))}),e.querySelector("#pond-detail")?.addEventListener("submit",async n=>{const i=n.target.closest("form[data-pond-form]");if(!i)return;n.preventDefault();const o=i.dataset.pondForm,l=i.querySelector(".pond-form-error"),d=i.querySelector('button[type="submit"]'),m=Object.fromEntries(new FormData(i)),u=o==="release"?`${it()}/${encodeURIComponent(i.dataset.pondId)}/release`:`${it()}/batches/${encodeURIComponent(i.dataset.batchId)}/collect`;d&&(d.disabled=!0);try{const p=await M(u,{method:"POST",body:m});if(U(p?.message||(o==="release"?"บันทึกการปล่อยตะกอนแล้ว":"บันทึกการเก็บตะกอนแห้งแล้ว")),o==="collect"&&v("septic-treatments.create")){A(`#/module/septic-treatments/new?${_s(p?.data,P.ponds.find(f=>f.bed?.batch_id===Number(i.dataset.batchId)))}`);return}await Rt(),e.innerHTML=It(),Pt(e)}catch(p){const f=p?.errors?Object.values(p.errors).flat():[p?.message||"บันทึกไม่สำเร็จ"];l&&(l.textContent=f.join(" "),l.classList.remove("hidden")),d&&(d.disabled=!1)}});const a={"pond-view-reset":"resetView","pond-view-top":"topView","pond-view-front":"frontView"};e.querySelectorAll(".pond-views [data-action]").forEach(n=>n.addEventListener("click",()=>{ge?.[a[n.dataset.action]]?.(),e.querySelectorAll(".pond-views [data-action]").forEach(i=>i.setAttribute("aria-pressed",String(i===n)))}));const r=e.querySelector("#pond-scene");if(!r)return;ge?.dispose(),ge=null;const s=r.querySelector("[data-pond-scene-status]");ps(async()=>{const{createPondScene:n}=await import("./pondScene-BMhYzunp.js");return{createPondScene:n}},[],import.meta.url).then(({createPondScene:n})=>{r.isConnected&&(ge=n(r,P.ponds,{selected:P.selected,onSelect:i=>t(i,{fromScene:!0}),tooltip:r.querySelector("[data-pond-tooltip]"),describe:i=>`${i.name} · ${Jt(i).label}${i.status==="fermenting"?` · เหลือ ${i.days_left} วัน`:""}${yt(i)?` · ${yt(i)}`:""}${Ie(i)?` · ลานทรายตาก ${ze(i).drying_days} วัน`:""}`}),s?.remove())}).catch(()=>{s&&(s.textContent="เครื่องนี้แสดงภาพ 3 มิติไม่ได้ ใช้ผังบ่อด้านล่างแทน"),r.classList.add("pond-scene-unavailable")})}function Es(){ge?.dispose(),ge=null}const qs=[{id:"road-washings",label:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",short:"การล้างทำความสะอาดถนน ลดฝุ่น และพัฒนาเขตรักษาความสะอาด",group:"cleaning",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"cleaning_zone_id",label:"เขตรักษาความสะอาด",type:"reference",reference:"cleaning-zones",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"waterway-cleanings",label:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",short:"การกำจัดผักตบชวาและมูลฝอยในคลองสาธารณะ",group:"cleaning",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"waterway_name",label:"ชื่อแหล่งน้ำ",type:"text",required:!0},{name:"distance_km",label:"ระยะทางปฏิบัติงาน",type:"number",unit:"เมตร",required:!0},{name:"quantity",label:"ปริมาณที่กำจัดได้",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"road-sweepings",label:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",short:"การกวาดทำความสะอาดฝุ่นถนนสาธารณะ",group:"cleaning",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"road",label:"ถนน",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0}]},{id:"outsourced-cleanings",label:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",short:"กิจกรรมจ้างเหมาบุคคลภายนอกรักษาความสะอาดและพัฒนาสิ่งแวดล้อม",group:"cleaning",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"กิโลเมตร",required:!0},{name:"community",label:"ชุมชน",type:"text",required:!0}]},{id:"waste-collections",label:"งานบริหารจัดการมูลฝอย",short:"งานบริหารจัดการมูลฝอย",group:"waste",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"source",label:"แหล่งที่เก็บ",type:"text",required:!0},{name:"waste_type_id",label:"ประเภทขยะมูลฝอย",type:"reference",reference:"waste-types",required:!0},{name:"weight",label:"น้ำหนัก",type:"number",unit:"กิโลกรัม",required:!0},{name:"hazardous_waste_name",label:"ชื่อขยะอันตราย",type:"text",required:!1,wasteTypeCode:"WASTE-004"}]},{id:"drain-cleanings",label:"งานลอกท่อระบายน้ำ",short:"ลอกท่อระบายน้ำ",group:"sanitation",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"location",label:"สถานที่",type:"text",required:!0},{name:"drain_work_type_id",label:"ประเภทงาน",type:"reference",required:!0,reference:"drain-work-types"},{name:"distance_km",label:"ระยะทาง",type:"number",unit:"เมตร",required:!0},{name:"sediment_quantity",label:"ปริมาณตะกอน",type:"number",unit:"ลูกบาศก์เมตร",required:!0}]},{id:"septic-pumpings",label:"งานสูบสิ่งปฏิกูล",short:"สูบสิ่งปฏิกูล",group:"sanitation",fields:[{name:"service_date",label:"วันที่",type:"date",required:!0},{name:"service_users_count",label:"จำนวนผู้ใช้บริการ",type:"integer",unit:"คน",min:1,required:!0},{name:"volume",label:"ปริมาณสิ่งปฏิกูล (ลบ.ม.)",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"fee_amount",label:"จำนวนเงิน (บาท)",type:"number",unit:"บาท",required:!0},{name:"pond_id",label:"บ่อหมักที่ใส่",type:"reference",reference:"fermentation-ponds",required:!1},{name:"remark",label:"หมายเหตุ",type:"text",required:!1}]},{id:"septic-treatments",label:"การบำบัดสิ่งปฏิกูล",short:"บำบัดสิ่งปฏิกูล",group:"sanitation",fields:[{name:"service_date",label:"วันเริ่ม",type:"date",required:!0},{name:"end_date",label:"วันที่สิ้นสุด",type:"date",required:!0},{name:"treated_volume",label:"บำบัดสิ่งปฏิกูลรวม",type:"number",unit:"ลูกบาศก์เมตร",required:!0},{name:"sludge_quantity",label:"ปริมาณตะกอนสำหรับทำปุ๋ย",type:"number",unit:"กิโลกรัม",required:!0},{name:"fertilizer_remaining",label:"ปุ๋ยอินทรีย์สูตร 2 คงเหลือ",type:"number",unit:"กิโลกรัม",required:!0},{name:"microbial_note",label:"ข้อมูลการใส่น้ำจุลินทรีย์ชีวภาพ",type:"textarea",required:!0}]},{id:"waste-management-projects",label:"โครงการพัฒนาระบบจัดการมูลฝอย",short:"โครงการพัฒนา",group:"projects",fields:[{name:"service_date",label:"วันที่ดำเนินงาน",type:"date",required:!0},{name:"project_name",label:"ชื่อโครงการ",type:"text",required:!0},{name:"communities_count",label:"จำนวนชุมชนที่เข้าร่วม",type:"integer",unit:"ชุมชน",required:!0},{name:"participants_count",label:"ผู้เข้าร่วมโครงการ",type:"integer",unit:"คน",required:!0}]}],Ls={modules:qs};function As({module:e,params:t,data:a,meta:r,loading:s,error:n,modules:i,groups:o,can:l,esc:d,number:m,thaiDate:u,moduleHref:p}){const f=new Date().toLocaleDateString("en-CA",{timeZone:"Asia/Bangkok"}).slice(0,7),x=t.has("from")||t.has("to")?"custom":"month",w=t.get("month")||f,E=new URLSearchParams;x==="custom"?(E.set("from",t.get("from")||""),E.set("to",t.get("to")||"")):t.has("month")&&E.set("month",w);const _=E.size?`?${E}`:"",B=$=>`#/reports/${encodeURIComponent($)}${_}`,q=e?window.serviceHubUrls.apiReportDetailExport.replace("__MODULE__",encodeURIComponent(e.id))+_:window.serviceHubUrls.apiReportsExport+_,D=q+(_?"&":"?")+"format=xlsx",T=!e&&i.some($=>l(`${$.id}.view`)&&!l(`${$.id}.export`)),W=e?l(`${e.id}.export`):i.some($=>l(`${$.id}.export`)),y=e?e.short:"ภาพรวมงานบริการ",F=r?.period,ie=r?.comparison,pe=$=>$?`${u($.from)} – ${u($.to)}`:"—",Ce=e?a?.count:r?.total,ve=e?a?.previous_count:r?.previous_total,Te=ve===0||ve==null?null:Math.round((Ce-ve)*1e3/ve)/10,Ze=$=>Ls.modules.find(N=>N.id===$),Ke=$=>Object.entries($?.quantities||{}).flatMap(([N,K])=>K.map(Y=>({field:N,...Y}))),Ye=($,N)=>Ze($)?.fields.find(K=>K.name===N)?.label||N,g=$=>$.total==null?$.field==="service_users_count"?"ยังไม่มีข้อมูลจำนวนผู้ใช้บริการ":"—":m($.total),k=$=>$.note?`<span class="block text-xs text-muted">${d($.note)}</span>`:"",Z=($,N,K)=>`<div class="report-table-wrap min-w-0 max-w-full overflow-x-auto rounded-xl border border-line bg-white" role="region" aria-label="${d(K)}" tabindex="0"><table class="report-table w-full min-w-[680px] border-collapse text-sm"><thead><tr>${$.map(Y=>`<th scope="col" class="border-b border-line bg-[#eaf5ef] px-4 py-3 text-left font-bold">${Y}</th>`).join("")}</tr></thead><tbody>${N}</tbody></table></div>`,L=($,N=!1,K="")=>`<td class="border-b border-line px-4 py-3 align-top ${N?"text-right tabular-nums":"break-words"}" ${K}>${$}</td>`,fe=`
    <section class="report-controls no-print panel-shadow rounded-2xl border border-line bg-white p-4 sm:p-5">
      <form id="report-filter" data-report-module="${d(e?.id||"")}" class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-3">
          <div class="flex flex-wrap gap-4">
            <label class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="radio" name="period_mode" value="month" ${x==="month"?"checked":""}>รายเดือน</label>
            <label class="inline-flex min-h-11 items-center gap-2 text-sm font-semibold"><input type="radio" name="period_mode" value="custom" ${x==="custom"?"checked":""}>กำหนดช่วงวันที่</label>
          </div>
          <div data-report-custom ${x==="month"?"hidden":""}>
            ${wt({from:t.get("from")||"",to:t.get("to")||"",formId:"report-filter"})}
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
          ${W?`<a class="inline-flex min-h-11 items-center rounded-xl bg-primary px-4 font-bold text-white" data-action="download-report" href="${d(D)}">ดาวน์โหลด Excel</a><details class="self-center"><summary class="cursor-pointer text-sm text-muted">ตัวเลือกไฟล์อื่น</summary><a class="inline-flex min-h-11 items-center px-3 text-sm text-primary" href="${d(q)}">ส่งออกสรุป CSV</a></details>`:""}
        </div>
        ${T?'<p class="text-sm text-muted">ไฟล์ส่งออกมีเฉพาะหมวดที่คุณมีสิทธิ์ส่งออก จึงอาจน้อยกว่าข้อมูลบนหน้าจอ</p>':""}
        <p class="text-xs text-muted">Excel รวมสรุปและรายการจริง สูงสุด 5,000 รายการต่อครั้ง · PDF พิมพ์เฉพาะสรุป</p>
      </form>
    </section>
  `;let R="";if(s)R='<section class="panel-shadow rounded-2xl border border-line bg-white p-6 text-sm text-muted" role="status">กำลังโหลดรายงาน…</section>';else if(n)R=`<section class="panel-shadow rounded-2xl border border-red-200 bg-red-50 p-6" role="alert"><p class="font-semibold text-red-700">${d(n)}</p><button type="button" data-action="retry-report" class="no-print mt-3 min-h-11 rounded-xl border border-red-200 bg-white px-4 font-semibold">ลองอีกครั้ง</button></section>`;else if(!r||!a)R='<section class="panel-shadow rounded-2xl border border-line bg-white p-6 text-sm text-muted" role="status">กำลังเตรียมรายงาน…</section>';else{const $=e?[e]:i.filter(Y=>l(`${Y.id}.view`)),N=e?a.count?1:0:$.filter(Y=>a[Y.id]?.count>0).length,K=`<section class="grid min-w-0 divide-y divide-line overflow-hidden rounded-md border border-line bg-white sm:grid-cols-3 sm:divide-x sm:divide-y-0"><div class="p-4"><p class="text-xs text-muted">ช่วงวันที่รายงาน</p><strong class="mt-1.5 block text-base">${pe(F)}</strong></div><div class="p-4"><p class="text-xs text-muted">จำนวนงานทั้งหมด</p><strong class="mt-1.5 block text-2xl tabular-nums">${m(Ce)} รายการ</strong></div><div class="p-4"><p class="text-xs text-muted">หมวดที่มีข้อมูล</p><strong class="mt-1.5 block text-2xl tabular-nums">${N} หมวด</strong></div></section><details class="report-comparison rounded-md border border-line bg-white p-4"><summary class="cursor-pointer font-semibold">เปรียบเทียบช่วงก่อนหน้า</summary><p class="mt-2 text-sm">${pe(ie)} · ${m(ve)} รายการ · ${Te==null?"เปรียบเทียบเป็นร้อยละไม่ได้":`เปลี่ยนแปลง ${Te>0?"+":""}${m(Te)}%`}</p></details>`;if(e){const Y=Ke(a).map(I=>`<tr>${L(d(Ye(e.id,I.field)))}${L(g(I)+k(I),!0)}${L(d(I.unit))}${L(I.kind==="latest"?"ค่าล่าสุด":"ผลรวม")}${L(I.as_of?u(I.as_of):"—")}</tr>`).join(""),ce=a.breakdown?.length?`<section class="min-w-0"><h2 class="mb-3 text-lg font-bold">แยกตาม${e.id==="road-washings"?"เขตรักษาความสะอาด":"ประเภทขยะมูลฝอย"}</h2>${Z(["ชื่อ","จำนวนรายการ","ปริมาณ","หน่วย"],a.breakdown.map(I=>`<tr>${L(d(I.name))}${L(m(I.count),!0)}${L(m(I.total),!0)}${L(d(I.unit))}</tr>`).join(""),"ข้อมูลแยกตามกลุ่ม")}</section>`:"",be=p(e.id)+"?"+new URLSearchParams({from:F.from,to:F.to});R=K+`<section class="min-w-0"><h2 class="mb-3 text-lg font-bold">ตัวชี้วัดงานบริการ</h2>${Z(["ตัวชี้วัด","ปริมาณ","หน่วย","ความหมาย","วันที่อ้างอิง"],Y,"ตัวชี้วัดงานบริการ")}</section>`+ce+`<a class="no-print inline-flex min-h-11 items-center font-semibold text-primary underline" href="${d(be)}">ดูรายการทั้งหมดในช่วงนี้</a>`}else{const Y=o.filter(ce=>$.some(be=>be.group===ce.id)).map(ce=>{const be=$.filter(I=>I.group===ce.id).map(I=>{const Qt=a[I.id],je=Ke(Qt);return(je.length?je:[{field:"",total:null,unit:""}]).map((ye,ea)=>`<tr class="even:bg-[#f8faf8]">${ea===0?L(d(Ze(I.id).label),!1,`rowspan="${Math.max(1,je.length)}"`)+L(m(Qt?.count||0),!0,`rowspan="${Math.max(1,je.length)}"`):""}${L(d(Ye(I.id,ye.field))+(ye.kind==="latest"?`<span class="block text-xs text-muted">ค่าล่าสุด${ye.as_of?" ณ "+u(ye.as_of):""}</span>`:""))}${L(g(ye)+k(ye),!0)}${L(d(ye.unit||""))}${ea===0?L(`<a class="no-print inline-flex min-h-11 items-center font-semibold text-primary underline" href="${d(B(I.id))}">ดูรายละเอียด</a>`,!1,`rowspan="${Math.max(1,je.length)}"`):""}</tr>`).join("")}).join("");return`<section class="min-w-0"><h2 class="mb-3 text-lg font-bold">${d(ce.label)}</h2>${Z(["หมวดงาน","จำนวนรายการ","ตัวชี้วัด","ปริมาณ","หน่วย",'<span class="no-print">ดูรายละเอียด</span>'],be,ce.label)}</section>`}).join("");R=K+(Ce===0?'<p class="rounded-xl border border-line bg-white p-4 text-muted">ไม่มีรายการในช่วงที่เลือก</p>':"")+(Y||"<p>ไม่มีหมวดที่ได้รับสิทธิ์ดู</p>")}}return`<div class="report-page space-y-5"><div class="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4"><div><h1 class="type-page-title">${d(y)}</h1><p class="mt-1 text-sm text-muted">ข้อมูลจริงจากวันที่ดำเนินงาน ตามสิทธิ์ของคุณ</p></div>${e?`<a class="no-print inline-flex min-h-11 items-center font-semibold text-primary underline" href="#/reports${_}">กลับภาพรวม</a>`:""}</div>${fe}${R}</div>`}const z=document.querySelector("#app");let Oa=null,Bt=!1,Ht="",rt=0,Va={},Wa=null,Za=null,Nt=!1,zt="",st=0,Ot=0;async function Ka(e=null){const t=++rt,{params:a}=se(),r=()=>e?e.isCurrent():se().parts[0]==="dashboard";Bt=!0,Ht="",r()&&ya();try{const s=new URLSearchParams;a.get("from")&&s.set("from",a.get("from")),a.get("to")&&s.set("to",a.get("to"));const n=(window.serviceHubUrls?.apiDashboard||"/api/dashboard")+(s.size?`?${s}`:""),i=await M(n);if(t!==rt||!r())return;Oa=i.data}catch(s){if(t!==rt||!r())return;Ht=s.message||"ไม่สามารถโหลดภาพรวมได้"}finally{t===rt&&r()&&(Bt=!1,ya())}}function ya(){if(se().parts[0]!=="dashboard")return;const{params:e}=se(),t=Ar({data:Oa,loading:Bt,error:Ht,params:e,groups:ke,modules:te,icon:b,esc:c,number:h,moduleHref:me});G(z,t,null,[{label:"แดชบอร์ดฝ่ายบริการ",current:!0}],!0),we()}async function Ya(e,t,a=null){const r=e[1]?te.find(o=>o.id===e[1]):null,s=++st,n=se().hash,i=()=>a?a.isCurrent():se().hash===n;Nt=!0,zt="",i()&&await wa(e,t);try{const o=window.serviceHubUrls?.apiReportDetail||"/api/reports/__MODULE__",l=window.serviceHubUrls?.apiReports||"/api/reports",d=(r?o.replace("__MODULE__",encodeURIComponent(r.id)):l)+(t.size?`?${t}`:""),m=await M(d);if(s!==st||!i())return;Za=m.meta,r?Wa=m.data:Va=m.data}catch(o){if(s!==st||!i())return;zt=o.fields?.to?.[0]||o.fields?.from?.[0]||o.fields?.month?.[0]||o.message||"โหลดรายงานไม่สำเร็จ"}finally{s===st&&i()&&(Nt=!1,await wa(e,t))}}async function wa(e,t){if(se().parts[0]!=="reports"||se().parts[1]!==e[1])return;const a=e[1]?te.find(n=>n.id===e[1]):null,r=As({module:a,params:t,data:a?Wa:Va,meta:Za,loading:Nt,error:zt,modules:te,groups:ke,can:v,esc:c,number:h,thaiDate:H,moduleHref:me}),s=a?[{label:"รายงาน",href:"#/reports"},{label:a.short,current:!0}]:[{label:"รายงาน",current:!0}];G(z,r,"reports",s),we()}const Cs={dashboard:async e=>{le("dashboard"),await Ka(e)},users:async e=>{if(!Oe()){A("#/dashboard"),U("คุณไม่มีสิทธิ์เข้าถึงหน้านี้","error");return}le("users"),G(z,Pr(),"users",[{label:"จัดการผู้ใช้งาน",current:!0}]),we()},module:async e=>{const t=e.parts[1];if(t&&!v(`${t}.view`)){A("#/dashboard"),U("คุณไม่มีสิทธิ์เข้าถึงหมวดงานบริการนี้","error");return}le(t);const a=te.find(n=>n.id===t),r=a?[{label:a.short,current:!0,code:_e(a.id)}]:[];(document.querySelector("#filter-form")?.dataset.module!==t||e.parts.length>2)&&G(z,'<section class="panel-shadow rounded-2xl border border-line bg-white p-6" role="status">กำลังโหลดข้อมูล...</section>',t,r);const s=await Xr(e);e.isCurrent()&&(G(z,s,t,r),we())},"cleaning-zones":async e=>{if(!v("cleaning-zones.view")){A("#/dashboard");return}le("cleaning-zones");const t=await Lt("cleaning-zones",e);e.isCurrent()&&(G(z,t,"cleaning-zones",[{label:"เขตรักษาความสะอาด",current:!0}]),we())},"drain-work-types":async e=>{if(!v("drain-work-types.view")){G(z,'<p role="alert">คุณไม่มีสิทธิ์ดูประเภทงานลอกท่อ</p>',"drain-work-types");return}le("drain-work-types");const t=await Lt("drain-work-types",e);e.isCurrent()&&G(z,t,"drain-work-types",[{label:"ประเภทงานลอกท่อ",current:!0}])},"waste-types":async e=>{if(!v("waste-types.view")){A("#/dashboard");return}le("waste-types");const t=await Lt("waste-types",e);e.isCurrent()&&(G(z,t,"waste-types",[{label:"ประเภทขยะมูลฝอย",current:!0}]),we())},ponds:async e=>{if(!v("fermentation-ponds.view")){A("#/dashboard");return}Es(),le("fermentation-ponds");const t=[{label:"งานสูบสิ่งปฏิกูล",href:"#/module/septic-pumpings",code:_e("septic-pumpings")},{label:"แผนผังบ่อหมัก",current:!0}];G(z,'<section class="rounded-md border border-line bg-white p-6" role="status">กำลังโหลดสถานะบ่อหมัก…</section>',"fermentation-ponds",t);try{await Rt()}catch(a){if(!e.isCurrent())return;G(z,`<section role="alert" class="rounded-md border border-red-200 bg-red-50 p-5 text-sm text-red-700"><p class="font-semibold">โหลดสถานะบ่อหมักไม่สำเร็จ</p><p class="mt-1">${c(a.message||"")}</p></section>`,"fermentation-ponds",t);return}e.isCurrent()&&(G(z,It(),"fermentation-ponds",t),Pt(document.getElementById("main-content")))},profile:async e=>{le("profile"),G(z,os(),"profile",[{label:"โปรไฟล์ของฉัน",current:!0}])},"audit-logs":async e=>{if(!v("audit-logs.view")){A("#/dashboard");return}le("audit-logs");const t=await cs(e);e.isCurrent()&&G(z,t,"audit-logs",[{label:"ประวัติการแก้ไข",current:!0}])},reports:async e=>{le("reports"),await Ya(e.parts,e.params,e)},"*":()=>{A("#/dashboard")}};function Ts(){document.addEventListener("click",async t=>{const a=t.target.closest("[data-action]");if(t.target.closest("#user-menu-container")||ft(),t.target.closest(".relative")||document.querySelectorAll(".custom-select-menu").forEach(s=>s.classList.add("hidden")),!a)return;const r=a.dataset.action;if(r==="open-menu"){pt(!0),document.querySelector('#sidebar [data-action="close-menu"]')?.focus();return}if(r==="close-menu"){pt(!1),document.querySelector('[data-action="open-menu"]')?.focus();return}if(r==="toggle-user-menu"){fr();return}if(r==="close-user-menu"){ft();return}if(r==="delete-activity"){const s=a.dataset.module,n=a.dataset.id;await Yr(s,n,{navigate:A,showToast:U});return}if(r==="delete-reference"){const s=a.dataset.type,n=a.dataset.id,i=a.dataset.name,o=Number(a.dataset.usage)||0;await ss(s,n,i,o,{navigate:A,showToast:U,refreshData:$t});return}if(r==="print-report"){window.print();return}if(r==="download-report"){if(t.preventDefault(),a.dataset.downloading)return;a.dataset.downloading="true",a.setAttribute("aria-busy","true");try{const s=await fetch(a.href,{credentials:"same-origin",headers:{Accept:"application/json"}});if(!s.ok){const o=await s.json().catch(()=>({})),l=Object.values(o.errors||{}).flat()[0];throw new Error(s.status===422?l||"กรุณาตรวจช่วงวันที่":s.status===429?`คำขอมากเกินไป กรุณารอ ${s.headers.get("Retry-After")||60} วินาทีแล้วลองใหม่`:s.status===403?"คุณไม่มีสิทธิ์ส่งออกรายงานนี้":"ดาวน์โหลดรายงานไม่สำเร็จ กรุณาลองอีกครั้ง")}const n=URL.createObjectURL(await s.blob()),i=document.createElement("a");i.href=n,i.download="รายงานงานบริการ.xlsx",i.click(),setTimeout(()=>URL.revokeObjectURL(n),1e3)}catch(s){U(s.message||"ดาวน์โหลดรายงานไม่สำเร็จ","error")}finally{delete a.dataset.downloading,a.removeAttribute("aria-busy")}return}if(r==="retry-dashboard"){Ka();return}if(r==="retry-report"){const{parts:s,params:n}=se();Ya(s,n);return}if(r==="retry-route"){if(Date.now()<Ot){U(`กรุณารออีก ${Math.ceil((Ot-Date.now())/1e3)} วินาทีก่อนลองใหม่`,"error");return}A(se().hash);return}if(r==="toggle-mobile-filters"){const s=a.getAttribute("aria-expanded")==="true",n=document.getElementById(a.getAttribute("aria-controls"));a.setAttribute("aria-expanded",String(!s)),a.querySelector("svg")?.classList.toggle("rotate-180",!s),n?.classList.toggle("hidden",s),n?.classList.toggle("flex",!s);return}if(r==="set-date-preset"){const s=a.dataset.from,n=a.dataset.to,i=a.dataset.form,o=i?document.getElementById(i):a.closest("form");if(o){if(o.elements.period_mode){const l=o.querySelector('input[name="period_mode"][value="custom"]');l&&(l.checked=!0,l.dispatchEvent(new Event("change",{bubbles:!0})))}o.elements.from&&(o.elements.from.value=s),o.elements.to&&(o.elements.to.value=n),Ct(o),o.requestSubmit?o.requestSubmit():o.dispatchEvent(new Event("submit",{bubbles:!0,cancelable:!0}))}return}}),document.addEventListener("submit",async t=>{if(t.target.id==="record-form"){t.preventDefault(),Gr(t.target);return}if(t.target.id==="drainType-form"){t.preventDefault(),qt(t.target,"drain-work-types");return}if(t.target.id==="drainType-filter"){t.preventDefault();const a=new FormData(t.target).get("q")?.trim();A("/drain-work-types"+(a?"?"+new URLSearchParams({q:a}):""));return}if(t.target.id==="zone-form"){t.preventDefault(),qt(t.target,"cleaning-zones");return}if(t.target.id==="wasteType-form"){t.preventDefault(),qt(t.target,"waste-types");return}if(t.target.id==="dashboard-filter"){t.preventDefault();const a=t.target,r=a.elements.from.value,s=a.elements.to.value,n=a.parentElement.querySelector("#dashboard-filter-error");if(!r&&!s){n&&n.classList.add("hidden"),A("/dashboard");return}if(!r||!s||r>s){n&&(n.textContent=!r||!s?"กรุณาระบุวันที่เริ่มต้นและสิ้นสุด":"วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น",n.classList.remove("hidden"));return}n&&n.classList.add("hidden"),A(`/dashboard?${new URLSearchParams({from:r,to:s})}`);return}if(t.target.id==="report-filter"){t.preventDefault();const a=t.target,r=a.elements.period_mode?.value,s=new URLSearchParams;if(r==="month"){if(!a.elements.month?.value)return;s.set("month",a.elements.month.value)}else{const i=a.elements.from?.value,o=a.elements.to?.value,l=a.querySelector("#report-filter-error");if(!i||!o||i>o){l&&(l.textContent=!i||!o?"กรุณาระบุวันที่เริ่มต้นและสิ้นสุด":"วันสิ้นสุดต้องไม่ก่อนวันเริ่มต้น");return}l&&(l.textContent=""),s.set("from",i),s.set("to",o)}const n=`#/reports${a.dataset.reportModule?`/${a.dataset.reportModule}`:""}?${s}`;A(n.replace("#",""));return}if(t.target.id==="filter-form"){t.preventDefault();const a=t.target,r=new URLSearchParams;new FormData(a).forEach((n,i)=>{const o=String(n).trim();o&&!(i==="sort"&&o==="newest")&&r.set(i,o)});const s=`#/module/${a.dataset.module}${r.size?`?${r}`:""}`;s!==se().hash&&A(s);return}if(t.target.id==="zone-filter"){t.preventDefault();const a=new FormData(t.target),r=new URLSearchParams;String(a.get("q")||"").trim()&&r.set("q",String(a.get("q")).trim()),a.get("status")&&a.get("status")!=="all"&&r.set("status",a.get("status")),a.get("sort")==="name"&&r.set("sort","name"),A(`/cleaning-zones${r.size?`?${r}`:""}`);return}if(t.target.id==="wasteType-filter"){t.preventDefault();const a=new FormData(t.target),r=new URLSearchParams;String(a.get("q")||"").trim()&&r.set("q",String(a.get("q")).trim()),A(`/waste-types${r.size?`?${r}`:""}`);return}if(t.target.id==="audit-filter"){t.preventDefault();const a=new FormData(t.target),r=new URLSearchParams;String(a.get("q")||"").trim()&&r.set("q",String(a.get("q")).trim()),a.get("action")&&a.get("action")!=="all"&&r.set("action",a.get("action")),a.get("from")&&r.set("from",a.get("from")),a.get("to")&&r.set("to",a.get("to")),A(`/audit-logs${r.size?`?${r}`:""}`);return}});const e=ur(t=>{t&&t.isConnected&&(t.requestSubmit?t.requestSubmit():t.dispatchEvent(new Event("submit",{bubbles:!0,cancelable:!0})))},500);document.addEventListener("input",t=>{if(t.target.dataset.action==="live-filter"&&t.target.type!=="date"){const a=t.target.form;a&&e(a)}}),document.addEventListener("change",t=>{if(t.target.name==="waste_type_id"&&t.target.closest("#record-form")&&Vr(t.target.form),t.target.dataset.action==="live-filter"){const a=t.target.form;a&&(a.requestSubmit?a.requestSubmit():a.dispatchEvent(new Event("submit",{bubbles:!0,cancelable:!0})))}if(t.target.name==="period_mode"&&t.target.closest("#report-filter")){const a=t.target.form,r=t.target.value==="custom",s=a.querySelector("[data-report-month]"),n=a.querySelector("[data-report-custom]");s&&(s.hidden=r),n&&(n.hidden=!r),a.elements.month&&(a.elements.month.disabled=r),a.elements.from&&(a.elements.from.disabled=!r),a.elements.to&&(a.elements.to.disabled=!r),Ct(a)}})}function js(){Sa(),vr(),lr(z),Ts(),tr(Cs,{onDenied:e=>{if(!e.isCurrent())return;G(z,'<section class="panel-shadow mx-auto max-w-lg rounded-2xl border border-line bg-white p-6 text-center" role="alert"><h1 class="text-xl font-bold">ไม่มีสิทธิ์เข้าถึงหน้านี้</h1><p class="mt-2 text-sm text-muted">บัญชีนี้ยังไม่ได้รับสิทธิ์ดูข้อมูลในหมวดที่เลือก</p><a href="#/dashboard" class="mt-5 inline-flex min-h-11 items-center font-bold text-primary underline">กลับแดชบอร์ด</a></section>',null,[{label:"ไม่มีสิทธิ์เข้าถึง",current:!0}])},onError:(e,t)=>{if(!t.isCurrent())return;const a=e.status===429,r=Number(e.retryAfterSeconds)||0;Ot=a&&r>0?Date.now()+r*1e3:0;const s=a?"คำขอถี่เกินกำหนด":e.status===403?"ไม่มีสิทธิ์เข้าถึงข้อมูล":"โหลดหน้าไม่สำเร็จ",n=a?`กรุณารอ${r>0?` ${r} วินาที`:"สักครู่"}ก่อนลองใหม่`:e.status===403?"บัญชีนี้ยังไม่ได้รับสิทธิ์ดูข้อมูลในส่วนที่เลือก":"กรุณาลองใหม่อีกครั้ง หากยังพบปัญหาให้ติดต่อผู้ดูแลระบบ",i=`<section class="panel-shadow mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-6 text-center" role="alert"><h1 class="text-xl font-bold">${s}</h1><p class="mt-2 text-sm text-muted">${n}</p><button type="button" data-action="retry-route" class="mt-5 min-h-11 rounded-xl border border-line px-4 font-bold text-primary">ลองอีกครั้ง</button></section>`;G(z,i,null,[{label:"โหลดหน้าไม่สำเร็จ",current:!0}])},afterRender:()=>{we()}})}js();export{Ds as a,gs as p};
