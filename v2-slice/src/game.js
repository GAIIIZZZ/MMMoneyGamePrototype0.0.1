{
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)], stage=$('#stage');
const esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Math.round(n).toLocaleString('en-US');
const rnd=a=>a[Math.floor(Math.random()*a.length)];
function fit(){const k=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*k)/2}px,${(innerHeight-1080*k)/2}px) scale(${k})`}
addEventListener('resize',fit);fit();

/* ---------- data (careers + habits from v1) ---------- */
const CAREERS={
 hs:{n:'นักเรียนมัธยม',age:[12,18],inc:'none',work:null,lv:[['น้อย',1500,3000],['กลาง',3000,5000],['มาก',5000,10000]],unit:'ค่าขนม',def:3000},
 uni:{n:'นักศึกษา',age:[18,24],inc:'402',work:'พาร์ทไทม์',lv:[['น้อย',4000,7000],['กลาง',7000,12000],['มาก',12000,20000]],unit:'ค่าขนม + พาร์ทไทม์',def:8000,rate:60},
 office:{n:'พนักงานออฟฟิศ',age:[22,60],inc:'401',ss:1,work:'OT',lv:[['Junior',15000,30000],['Mid',30000,60000],['Senior',60000,100000],['Manager',100000,200000]],def:18000,rate:120},
 rider:{n:'ไรเดอร์',age:[18,60],inc:'402',work:'รับงานเพิ่ม',lv:[['พาร์ทไทม์',6000,12000],['เต็มเวลา',12000,25000],['ตัวท็อป',25000,40000]],def:15000,rate:90},
 lecturer:{n:'อาจารย์มหาลัย',age:[28,60],inc:'401',ss:1,work:'สอนพิเศษ',lv:[['อาจารย์',25000,40000],['ผศ.',35000,55000],['รศ.',50000,75000],['ศ.',70000,100000]],def:30000,rate:400},
 freelance:{n:'ฟรีแลนซ์',age:[18,60],inc:'402',work:'รับงานเพิ่ม',lv:[['มือใหม่',5000,20000],['มีลูกค้าประจำ',20000,50000],['ระดับโปร',50000,150000]],def:20000,rate:250},
 merchant:{n:'พ่อค้าแม่ค้า',age:[18,60],inc:'408',work:'ขายเพิ่ม',lv:[['แผงตลาดนัด',15000,40000],['ร้านออนไลน์',40000,150000],['มีหน้าร้าน',150000,500000]],unit:'ยอดขาย',def:25000,rate:150},
 investor:{n:'นักลงทุนเต็มตัว',age:[25,60],inc:'404',work:null,lv:[['0.5-2 ล้าน',500000,2000000],['2-10 ล้าน',2000000,10000000],['10-50 ล้าน',10000000,50000000]],unit:'ขนาดพอร์ต',def:1000000}};
const HABITS={
 gacha:['ติดเกมกาชา','บางครั้งมีคนขอซื้อไอดีเกม ได้เงินก้อน','เติมเกมเดือนละ 500-1,500 บาท'],
 saver:['เก็บเงินเก่ง','ตั้งออมอัตโนมัติ 15% ตั้งแต่เริ่ม','ปฏิเสธนัดเพื่อนบ่อย พลาดงานเสริมที่เพื่อนชวน'],
 travel:['สายเที่ยว','เที่ยวแล้วสุขภาพฟื้น +6 ถึง +10','เพื่อนชวนเที่ยวทุก 3 เดือน ทริปละ 10-18% ของรายได้'],
 hustle:['ขยันหางานเสริม','รายได้จากงานเพิ่มมากกว่าคนอื่น 30%','ทำงานเพิ่มแล้วสุขภาพลดเร็วกว่า 30%'],
 shop:['สายช้อป','รู้โค้ดส่วนลด ของใช้จำเป็นถูกลง 5%','ซื้อของจุกจิกเดือนละ 1,000-2,000 บาท'],
 food:['สายกิน','รับรีวิวร้านอาหาร ได้เงินเสริม (ต้องยื่นภาษี)','ค่ากินเกินงบเดือนละ 1,000-1,500 บาท'],
 lucky:['สายมู เสี่ยงโชค','ทำบุญผ่าน e-Donation ลดหย่อนภาษีได้','ซื้อหวยงวดละ 2 ใบเป็นค่าเริ่มต้น'],
 healthy:['สายเฮลท์ตี้','เริ่มเกมสุขภาพ 90 ป่วยน้อยกว่าคนอื่น','ค่าอาหารคลีนเดือนละ 1,000-1,500 บาท'],
 tech:['สายเทคโนโลยี','ขายเครื่องเก่าได้คืน 30-50%','อยากได้มือถือใหม่ทุกปี 15,000-35,000 บาท'],
 news:['สายอ่านข่าว','เห็นข่าวมากกว่า มีป้ายเตือนข่าวลือ','ตลาดร่วงทีไร การ์ดชวนขายหุ้นโผล่บ่อย'],
 guru:['สายเชื่อกูรู','บางครั้งได้ข่าววงในที่เป็นเรื่องจริง','เจอข่าวปลอมและเพจปั่นหุ้นบ่อยกว่า'],
 grateful:['สายกตัญญู','ลดหย่อนภาษีค่าเลี้ยงดูพ่อแม่ได้','ส่งเงินให้พ่อแม่อย่างน้อยเดือนละ 2,000'],
 idol:['สายติ่ง','รับหิ้วของ ได้เงินเสริม (ต้องยื่นภาษี)','ซื้อบัตรคอนเสิร์ตและของสะสม'],
 brand:['สายแบรนด์เนม','ของบางชิ้นราคาขึ้น ขายต่อได้กำไร','ซื้อของแบรนด์เนมราคาสูง มักต้องผ่อน'],
 loan:['สายสินเชื่อออนไลน์','เงินไม่พอเมื่อไหร่ กู้แอปได้ทันที','ดอกเบี้ยแพงราว 25% ต่อปี หนี้พอกง่าย'],
 haggle:['สายต่อรองเก่ง','ของในการ์ดเหตุการณ์ถูกลง 10-25%','รายได้จากงานเพิ่มน้อยกว่าคนอื่น 20%'],
 pet:['สายรักสัตว์','รับฝากเลี้ยงสัตว์ ได้เงินเสริม','ค่าเลี้ยงสัตว์เดือนละ 800']};
const WEALTH={poor:['ลำบาก',3000],mid:['ปานกลาง',12000],rich:['มีอันจะกิน',40000],vrich:['รวย',150000]};
const RELS={single:'โสด',dating:'มีแฟน',living:'อยู่ด้วยกัน',married:'แต่งงานแล้ว'};
const NAMES={f:['มายด์','ฝน','แพรว','มิ้นท์','ปอ','น้ำ'],m:['ต้น','บอส','ภูมิ','กัน','เจ','ฟิว'],x:['ปลื้ม','จูน','ซัน','บีม']};
const LOOKS=[
 {hair:'bob',hc:'#3B2A2A',skin:'#F2C29B',shirt:'#7FC7A6',sh:'#5FA886',pants:'#3A3F6B'},
 {hair:'short',hc:'#1A1426',skin:'#E0A979',shirt:'#5B8BD8',sh:'#476FB3',pants:'#2B2340'},
 {hair:'long',hc:'#6B3A2A',skin:'#F6D2B4',shirt:'#FF8FA3',sh:'#E06F86',pants:'#3A3F6B'},
 {hair:'spiky',hc:'#2A1E3A',skin:'#C98B63',shirt:'#FFB547',sh:'#E0952A',pants:'#2E4A3F'},
 {hair:'bun',hc:'#4A4A55',skin:'#F2C29B',shirt:'#B48CFF',sh:'#9370E0',pants:'#2B2340'},
 {hair:'pony',hc:'#8A4B2A',skin:'#E8B48E',shirt:'#E5484D',sh:'#C0373C',pants:'#3A3F6B'}];
// starting-life pool (from the GDD idea: draw 2, reroll allowed). house = housing card (max one)
const START=[
 {id:'kys',tag:'หนี้ติดตัว',c:'#FFD9CF',t:'หนี้ กยศ.',p:'เรียนจบมาพร้อมหนี้ กยศ. ต้องผ่อนทุกเดือน',fx:'บิล +1,500 / เดือน',bill:1500},
 {id:'inherit',tag:'เงินก้อน',c:'#CDEFD8',t:'ได้มรดกจากยาย',p:'ยายทิ้งเงินไว้ให้ก้อนหนึ่ง จะเก็บหรือจะใช้ก็ได้',fx:'เงินสด +50,000',cash:50000},
 {id:'home',tag:'ที่อยู่',c:'#DCE7FF',t:'อยู่บ้านพ่อแม่',p:'ไม่ต้องจ่ายค่าห้อง แต่ช่วยค่าบ้าน',fx:'ไม่มีค่าห้อง · ช่วยบ้าน 3,000 / เดือน',house:1,bills:4200},
 {id:'dorm',tag:'ที่อยู่',c:'#DCE7FF',t:'เช่าหอใกล้ที่ทำงาน',p:'ห้องเล็กแต่เดินทางสะดวก',fx:'ค่าห้อง 4,032 + น้ำไฟ 1,260',house:1,bills:5292},
 {id:'move',tag:'ที่อยู่',c:'#DCE7FF',t:'เพิ่งย้ายเข้ากรุงเทพ',p:'ต้องจ่ายค่ามัดจำห้องล่วงหน้า 2 เดือน',fx:'เงินสด −8,064 · ค่าห้อง 5,292 / เดือน',house:1,bills:5292,cash:-8064},
 {id:'phone',tag:'หนี้ติดตัว',c:'#FFD9CF',t:'ผ่อนมือถือค้าง 8 งวด',p:'ผ่อน 0% แต่ยังเหลืออีกหลายงวด',fx:'บิล +1,290 / เดือน',bill:1290},
 {id:'kid',tag:'เงินก้อน',c:'#CDEFD8',t:'เงินเก็บจากตอนเด็ก',p:'กระปุกตั้งแต่ประถม รวมแล้วไม่น้อย',fx:'เงินสด +15,000',cash:15000},
 {id:'eldest',tag:'ครอบครัว',c:'#FFF1C9',t:'เป็นลูกคนโต',p:'ต้องช่วยส่งน้องเรียนทุกเดือน',fx:'บิล +2,000 / เดือน',bill:2000},
 {id:'app',tag:'หนี้ติดตัว',c:'#FFD9CF',t:'เคยกู้แอปเงินด่วน',p:'หนี้ 12,000 ดอกเบี้ยราว 25% ต่อปี',fx:'บิล +1,100 / เดือน',bill:1100},
 {id:'bike',tag:'ของติดตัว',c:'#E6DDFF',t:'มีมอเตอร์ไซค์แล้ว',p:'ไม่ต้องจ่ายวิน ค่าเดินทางลดลง',fx:'ค่ากินอยู่ −800 / เดือน',daily:-800},
 {id:'zero',tag:'เงินก้อน',c:'#EFE3CF',t:'ไม่มีอะไรเลย',p:'เริ่มจากศูนย์จริงๆ ไม่มีเงินสำรองติดตัว',fx:'เงินตั้งต้น = 0',zero:1},
 {id:'pdebt',tag:'ครอบครัว',c:'#FFF1C9',t:'พ่อแม่มีหนี้',p:'แม่จะทักมาขอให้ช่วยบ่อยขึ้น',fx:'แม่ทักมาขอเงินบ่อยขึ้น',momx:1},
 {id:'ins',tag:'ของติดตัว',c:'#E6DDFF',t:'ที่ทำงานมีประกันสุขภาพ',p:'ป่วยเมื่อไหร่ ค่ารักษาถูกลงมาก',fx:'ค่ารักษาลด 70%'},
 {id:'bond',tag:'เงินก้อน',c:'#CDEFD8',t:'มีสลากออมสินจากญาติ',p:'ญาติซื้อเก็บไว้ให้ตั้งแต่เด็ก',fx:'เงินฝาก +10,000',dep:10000}];

/* ---------- character drawing ---------- */
function mindSVG(L,mood){
 const hairFront={
  bob:`<path d="M497 534 Q492 474 545 472 Q600 474 594 534 Q588 506 560 500 Q530 516 504 512Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/><path d="M498 532 q-6 24 6 34 M592 532 q6 24 -6 34" fill="none" stroke="${L.hc}" stroke-width="10" stroke-linecap="round"/>`,
  short:`<path d="M499 528 Q494 476 545 474 Q596 476 591 528 Q584 498 545 494 Q506 498 499 528Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>`,
  long:`<path d="M500 522 Q498 478 545 476 Q592 478 590 522 Q560 498 530 504 Q512 508 500 522Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>`,
  spiky:`<path d="M497 526 L498 488 L514 498 L522 470 L538 490 L550 464 L562 488 L578 470 L584 496 L594 490 L593 526 Q568 500 545 500 Q520 500 497 526Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>`,
  bun:`<circle cx="545" cy="468" r="20" fill="${L.hc}" stroke="#1A1426" stroke-width="4"/><path d="M499 528 Q494 476 545 474 Q596 476 591 528 Q584 498 545 494 Q506 498 499 528Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>`,
  pony:`<path d="M499 528 Q494 476 545 474 Q596 476 591 528 Q584 498 545 494 Q506 498 499 528Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>`};
 const back={long:`<path d="M492 520 Q486 468 545 466 Q604 468 598 520 L606 612 Q575 604 545 606 Q515 604 484 612Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>`,
  pony:`<path d="M588 500 Q636 516 616 596 Q604 566 586 532Z" fill="${L.hc}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>`}[L.hair]||'';
 const mouth={happy:'M536 550 Q545 558 554 550',ok:'M537 552 H553',worry:'M536 557 Q545 549 554 557'}[mood||'happy'];
 const arm=(d)=>`<path d="${d}" fill="none" stroke="#1A1426" stroke-width="18" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${L.shirt}" stroke-width="11" stroke-linecap="round"/>`;
 return `<ellipse cx="545" cy="770" rx="56" ry="10" fill="#1A1426" opacity=".25"/>
 <path d="M515 690 l-6 74 h28 l4 -60 l6 60 h28 l-6 -74Z" fill="${L.pants}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>
 <path d="M505 764h34M551 764h34" stroke="#1A1426" stroke-width="8" stroke-linecap="round"/>
 ${back}
 <path d="M490 600 Q545 560 600 600 L606 700 H484Z" fill="${L.shirt}" stroke="#1A1426" stroke-width="4" stroke-linejoin="round"/>
 <path d="M580 610 Q596 660 590 700 H606 L600 600Z" fill="${L.sh}"/>
 ${arm('M492 606 Q470 650 486 690')}<circle cx="486" cy="694" r="9" fill="${L.skin}" stroke="#1A1426" stroke-width="3"/>
 ${arm('M598 606 Q624 646 610 686')}<circle cx="610" cy="690" r="9" fill="${L.skin}" stroke="#1A1426" stroke-width="3"/>
 <rect x="532" y="566" width="26" height="24" fill="${L.skin}" stroke="#1A1426" stroke-width="3"/>
 <circle cx="545" cy="526" r="46" fill="${L.skin}" stroke="#1A1426" stroke-width="4"/>
 ${hairFront[L.hair]}
 <ellipse cx="528" cy="530" rx="4" ry="6" fill="#1A1426"/><ellipse cx="562" cy="530" rx="4" ry="6" fill="#1A1426"/>
 ${mood==='worry'?'<path d="M518 514 l14 -4 M572 514 l-14 -4" stroke="#1A1426" stroke-width="3.5" stroke-linecap="round"/>':''}
 <circle cx="518" cy="546" r="7" fill="#F49A8C" opacity=".6"/><circle cx="572" cy="546" r="7" fill="#F49A8C" opacity=".6"/>
 <path d="${mouth}" fill="none" stroke="#1A1426" stroke-width="3.5" stroke-linecap="round"/>`;
}
function globeSVG(world){const real=world==='real';
 const land=real?`<path d="M18 92 q22 -30 52 -18 q18 14 4 40 q-20 10 -16 36 q14 30 2 62 q-10 22 -24 6 q-6 -38 -22 -58 q-10 -40 4 -68Z" fill="#7FC77A"/><path d="M128 78 q26 -14 44 4 q6 18 -12 26 q24 20 20 58 q-8 40 -30 52 q-16 -30 -22 -66 q-14 -20 0 -74Z" fill="#D9B76A"/><path d="M178 70 q60 -24 104 6 q14 24 -12 44 q-30 6 -36 30 q-14 20 -34 8 q-14 -20 -28 -30 q-20 -30 6 -58Z" fill="#7FC77A"/><path d="M246 214 q24 -10 40 6 q2 18 -18 22 q-22 -2 -22 -28Z" fill="#D9B76A"/><g transform="translate(222 150)"><circle r="9" fill="#FFB547" stroke="#1A1426" stroke-width="3"/><text y="-14" text-anchor="middle" font-family="Mitr" font-size="15" font-weight="600" fill="#FFF4E2" stroke="#1A1426" stroke-width="3" paint-order="stroke">ไทย</text></g>`
  :`<path d="M30 90 q30 -26 60 0 q10 30 -18 40 q-30 6 -42 -40Z" fill="#FF8FA3"/><path d="M120 150 q40 -30 80 6 q20 40 -20 60 q-50 10 -60 -66Z" fill="#FFE066"/><circle cx="240" cy="96" r="26" fill="#7EE0C3"/><circle cx="268" cy="214" r="18" fill="#FF8FA3"/><path d="M60 220 q30 -14 46 10 q-4 30 -46 -10Z" fill="#B7E4C7"/><path d="M196 250 l14 -28 l14 28Z" fill="#FFF4E2"/>`;
 return `<defs><clipPath id="gclip"><circle cx="165" cy="175" r="130"/></clipPath><radialGradient id="gsh" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#0d0819" stop-opacity=".55"/></radialGradient></defs>
 <circle cx="165" cy="175" r="150" fill="${real?'#5B8BD855':'#B48CFF55'}"/>
 <circle cx="165" cy="175" r="130" fill="${real?'#3A6EA5':'#6B4BFF'}"/>
 <g clip-path="url(#gclip)"><g class="globe-spin" id="gspin">${land}<g transform="translate(300 0)">${land}</g></g></g>
 <circle cx="165" cy="175" r="130" fill="url(#gsh)" stroke="#1A1426" stroke-width="5"/>
 <text x="165" y="352" text-anchor="middle" font-family="Mitr" font-size="24" font-weight="600" fill="#FFF4E2">${real?'โลกจริง 2563-2565':'โลกสมมติ'}</text>`}
const prevBg=`<rect x="380" y="400" width="330" height="380" fill="#F3C9A7"/><rect x="380" y="690" width="330" height="90" fill="#B97A55"/><path d="M380 690h330" stroke="#9A6143" stroke-width="5"/><rect x="620" y="440" width="80" height="250" rx="5" fill="#9A6143" stroke="#1A1426" stroke-width="4"/><circle cx="688" cy="570" r="6" fill="#FFB547" stroke="#1A1426" stroke-width="3"/>`;

/* ---------- creation state ---------- */
const CF={months:12,world:'real',hints:true,spoil:false,name:'มายด์',gender:'f',age:24,wealth:'mid',career:'office',lv:0,income:18000,rel:'single',look:0,habits:['shop'],start:['dorm','kys'],rerolls:2,habFocus:'shop'};
let step=0;
const okCareer=k=>CF.age>=CAREERS[k].age[0]&&CF.age<=CAREERS[k].age[1];
function fixCF(){if(!okCareer(CF.career))CF.career=Object.keys(CAREERS).find(okCareer);const c=CAREERS[CF.career];if(CF.lv>=c.lv.length)CF.lv=0;if(CF.age<18&&!['single','dating'].includes(CF.rel))CF.rel='single'}
function drawStart(){const pool=[...START].sort(()=>Math.random()-.5),out=[];for(const c of pool){if(out.length===2)break;if(c.house&&out.some(o=>o.house))continue;out.push(c)}CF.start=out.map(c=>c.id)}
function randomAll(){CF.gender=rnd(['f','m','x']);CF.name=rnd(NAMES[CF.gender]);CF.age=12+Math.floor(Math.random()*49);CF.wealth=rnd(Object.keys(WEALTH));
 CF.career=rnd(Object.keys(CAREERS).filter(okCareer));const c=CAREERS[CF.career];CF.lv=Math.floor(Math.random()*Math.min(2,c.lv.length));const l=c.lv[CF.lv];CF.income=Math.round((l[1]+Math.random()*(l[2]-l[1]))/500)*500;
 CF.rel=rnd(CF.age<18?['single','dating']:Object.keys(RELS));CF.look=Math.floor(Math.random()*LOOKS.length);
 CF.habits=Object.keys(HABITS).sort(()=>Math.random()-.5).slice(0,2+Math.floor(Math.random()*2));CF.habFocus=CF.habits[0];fixCF()}
const seg=(k,opts,cur)=>`<div class="seg">${opts.map(([v,t,dis])=>`<button data-k="${k}" data-v="${v}" aria-pressed="${String(v)===String(cur)}" ${dis?'disabled':''}>${t}</button>`).join('')}</div>`;
function idcard(){const c=CAREERS[CF.career];
 return `<b>${esc(CF.name)}</b>${CF.age} ปี · ${c.n} · ${RELS[CF.rel]}<br>ฐานะทางบ้าน${WEALTH[CF.wealth][0]}<br>${c.unit||'รายได้'} ${fmt(CF.income)} / เดือน<br><span style="color:#6A5E78">${CF.habits.map(h=>HABITS[h][0]).join(' · ')||'ยังไม่เลือกนิสัย'}</span>`}
function renderSetup(){fixCF();
 $$('.stp').forEach(e=>{const i=+e.dataset.s;e.className='stp'+(i===step?' on':i<step?' done':'')});
 const pv=$('#prevsvg'),pc=$('#prevcard');
 if(step===0){pc.classList.add('globe');pv.setAttribute('viewBox','0 0 330 380');pv.innerHTML=globeSVG(CF.world);
  $('#idcard').innerHTML=`<b>${CF.world==='real'?'โลกจริง':'โลกสมมติ'}</b>เล่น ${CF.months} เดือน<br>${CF.world==='real'?'เหตุการณ์และราคาตามที่เกิดขึ้นจริง':'ราคาสุ่ม ไม่รู้อนาคตล่วงหน้า'}<br><span style="color:#6A5E78">ตัวช่วย: ${CF.hints?'ลูกศรบอกผล':'ไม่มีลูกศร'}${CF.spoil?' · สปอยล์ปฏิทิน':''}</span>`}
 else{pc.classList.remove('globe');pv.setAttribute('viewBox','380 400 330 380');pv.innerHTML=prevBg+mindSVG(LOOKS[CF.look],'happy');$('#idcard').innerHTML=idcard()}
 $('#back').style.visibility=step?'visible':'hidden';$('#next').textContent=step===2?'เริ่มใช้ชีวิต':'ต่อไป';
 $('#rndall').style.visibility=step===1?'visible':'hidden';
 const f=$('#form');$('#hint2').innerHTML='';
 if(step===0){$('#shint').textContent='ตั้งค่าครั้งเดียว เปลี่ยนไม่ได้ระหว่างเล่น';
  f.innerHTML=`<div class="lab">เล่นนานแค่ไหน</div><div class="opt">${[[12,'12 เดือน','ประมาณ 20-30 นาที · แนะนำสำหรับครั้งแรก'],[24,'24 เดือน','เห็นผลการออมและลงทุนชัดขึ้น'],[36,'36 เดือน','ครบ 3 ปีจริง 2563-2565']].map(([v,t,d])=>`<button data-k="months" data-v="${v}" aria-pressed="${CF.months===v}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
  <div class="lab" style="margin-top:10px">โลกแบบไหน</div><div class="opt" style="grid-template-columns:repeat(2,minmax(0,1fr))">${[['real','โลกจริง 2563-2565','โควิด ทองพุ่ง คริปโตขึ้นลง ตามที่เกิดขึ้นจริง'],['fake','โลกสมมติ','ราคาสุ่มจากความผันผวนจริง ไม่รู้อนาคตล่วงหน้า']].map(([v,t,d])=>`<button data-k="world" data-v="${v}" aria-pressed="${CF.world===v}"><b>${t}</b><span>${d}</span></button>`).join('')}</div>
  <div class="lab" style="margin-top:10px">ตัวช่วย</div>
  <label class="dd"><input type="checkbox" data-c="hints" ${CF.hints?'checked':''} style="width:22px;height:22px"> แสดงลูกศรบอกผลใต้ตัวเลือก (เงิน ↑ สุขภาพ ↓)</label>
  <label class="dd"><input type="checkbox" data-c="spoil" ${CF.spoil?'checked':''} style="width:22px;height:22px"> สปอยล์เหตุการณ์สำคัญบนปฏิทิน</label>`}
 if(step===1){const c=CAREERS[CF.career];$('#shint').textContent='ทุกช่องมีผลกับเงินในเกม';
  f.innerHTML=`<div class="row"><span class="lab">ชื่อเล่น</span><input class="tx" id="fname" maxlength="16" value="${esc(CF.name)}"><button class="dice" data-r="name">สุ่ม</button><span class="lab" style="min-width:0;margin-left:16px">เพศ</span>${seg('gender',[['f','หญิง'],['m','ชาย'],['x','ไม่ระบุ']],CF.gender)}</div>
  <div class="row"><span class="lab">อายุ</span><input class="tx num" id="fage" type="number" min="12" max="60" value="${CF.age}"><button class="dice" data-r="age">สุ่ม</button><span class="lab" style="min-width:0;margin-left:16px">ฐานะทางบ้าน</span>${seg('wealth',Object.entries(WEALTH).map(([k,v])=>[k,v[0]]),CF.wealth)}</div>
  <div class="row"><span class="lab">หน้าตา</span><div class="looks">${LOOKS.map((L,i)=>`<button data-k="look" data-v="${i}" aria-pressed="${CF.look===i}" aria-label="หน้าตาแบบที่ ${i+1}"><svg width="50" height="50" viewBox="485 455 120 120">${mindSVG(L,'happy')}</svg></button>`).join('')}</div></div>
  <div class="row"><span class="lab">สถานะ</span>${seg('rel',Object.entries(RELS).map(([k,v])=>[k,v,CF.age<18&&!['single','dating'].includes(k)]),CF.rel)}</div>
  <div class="row" style="justify-content:space-between"><span class="lab">อาชีพ</span><button class="dice" data-r="career" style="padding:3px 12px">สุ่มอาชีพ</button></div>
  <div class="cards" style="grid-template-columns:repeat(4,minmax(0,1fr))">${Object.entries(CAREERS).map(([k,v])=>`<button class="cc" data-k="career" data-v="${k}" aria-pressed="${CF.career===k}" ${okCareer(k)?'':'disabled'}><b>${v.n}</b><span>อายุ ${v.age[0]}-${v.age[1]}</span></button>`).join('')}</div>
  <div class="row"><span class="lab">${c.unit||'รายได้'}/เดือน</span><input class="tx num" id="finc" type="number" step="500" min="0" value="${CF.income}">${seg('lv',c.lv.map((l,i)=>[i,l[0]]),CF.lv)}</div>
  <div class="row" style="justify-content:space-between"><span class="lab">นิสัย <span style="font:400 17px Anuphan">(เลือกได้ 3)</span></span><button class="dice" data-r="habits" style="padding:3px 12px">สุ่มนิสัย</button></div>
  <div class="habs" style="grid-template-columns:repeat(6,minmax(0,1fr))">${Object.entries(HABITS).map(([k,h])=>`<button data-h="${k}" aria-pressed="${CF.habits.includes(k)}">${h[0]}</button>`).join('')}</div>
`;
  $('#hint2').innerHTML=`<div id="habinfo">${CF.habFocus?`<b style="font:600 18px Mitr">${HABITS[CF.habFocus][0]}</b> · <span style="color:#1F6B43">ข้อดี: ${HABITS[CF.habFocus][1]}</span> · <span style="color:#B23A3E">ข้อเสีย: ${HABITS[CF.habFocus][2]}</span>`:'เอาเมาส์ชี้นิสัยเพื่อดูข้อดีข้อเสีย'}</div>`;
  $('#fname').oninput=e=>{CF.name=e.target.value||'ไม่มีชื่อ';$('#idcard').innerHTML=idcard()};
  $('#fage').onchange=e=>{CF.age=Math.max(12,Math.min(60,+e.target.value||24));renderSetup()};
  $('#finc').onchange=e=>{CF.income=Math.max(0,+e.target.value||0);$('#idcard').innerHTML=idcard()};
  $$('.habs button').forEach(b=>{b.onmouseenter=b.onfocus=()=>{CF.habFocus=b.dataset.h;$('#habinfo').innerHTML=`<b style="font:600 18px Mitr">${HABITS[b.dataset.h][0]}</b> · <span style="color:#1F6B43">ข้อดี: ${HABITS[b.dataset.h][1]}</span> · <span style="color:#B23A3E">ข้อเสีย: ${HABITS[b.dataset.h][2]}</span>`};
   b.onclick=()=>{const h=b.dataset.h,i=CF.habits.indexOf(h);if(i>=0)CF.habits.splice(i,1);else if(CF.habits.length<3)CF.habits.push(h);else{toast('เลือกได้สูงสุด 3 นิสัย');return}CF.habFocus=h;renderSetup()}});
 }
 if(step===2){$('#shint').textContent=`สุ่มใหม่ได้อีก ${CF.rerolls} ครั้ง`;
  const cards=CF.start.map(id=>START.find(c=>c.id===id));
  f.innerHTML=`<div style="font:600 40px Mitr;line-height:1.15">ชีวิตคุณเริ่มต้นแบบนี้</div><div style="font-size:19px;color:#5A5066">ชีวิตจริงเลือกจุดเริ่มไม่ได้ แต่เลือกทางเดินต่อได้</div>
  <div class="startc">${cards.map(c=>`<div class="sc" style="background:${c.c}"><span class="tag">${c.tag}</span><h3>${c.t}</h3><p>${c.p}</p><div class="fx">${c.fx}</div></div>`).join('')}</div>
  <div class="row"><button class="dice" id="reroll" ${CF.rerolls?'':'disabled'} style="font-size:22px;padding:10px 20px">สุ่มจุดเริ่มใหม่ (เหลือ ${CF.rerolls})</button><span style="font-size:18px;color:#5A5066">ถ้าไม่มีการ์ดที่อยู่ จะถือว่าเช่าหอ ค่าห้อง 5,292 / เดือน</span></div>
  <div class="note">เงินตั้งต้นของคุณ: <b style="font:600 22px Mitr">${fmt(startCash())} บาท</b> (ฐานะทางบ้าน + เงินเดือน ม.ค. + การ์ด)</div>`;
  setTimeout(()=>$$('.sc').forEach((e,i)=>setTimeout(()=>e.classList.add('in'),i*220)),30);
  $('#reroll').onclick=()=>{if(!CF.rerolls)return;CF.rerolls--;drawStart();renderSetup()};
 }
 $$('#form [data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;let v=b.dataset.v;if(k==='world')setTimeout(()=>{const s=$('#gspin');if(s){s.classList.add('fast');setTimeout(()=>s.classList.remove('fast'),1200)}},0);if(['months','look','lv'].includes(k))v=+v;CF[k]=v;
  if(k==='career'||k==='lv'){const c=CAREERS[CF.career];if(k==='career')CF.lv=0;const l=c.lv[CF.lv];CF.income=k==='career'?c.def:Math.round((l[1]+l[2])/2/500)*500}
  if(k==='gender'&&!NAMES.f.concat(NAMES.m,NAMES.x).includes(CF.name)){}renderSetup()});
 $$('#form [data-c]').forEach(b=>b.onchange=()=>{CF[b.dataset.c]=b.checked;renderSetup()});
 $$('#form [data-r]').forEach(b=>b.onclick=()=>{const r=b.dataset.r;
  if(r==='name')CF.name=rnd(NAMES[CF.gender]);if(r==='age')CF.age=12+Math.floor(Math.random()*49);
  if(r==='career'){CF.career=rnd(Object.keys(CAREERS).filter(okCareer));CF.lv=0;CF.income=CAREERS[CF.career].def}
  if(r==='habits'){CF.habits=Object.keys(HABITS).sort(()=>Math.random()-.5).slice(0,3);CF.habFocus=CF.habits[0]}renderSetup()});
}
function startCash(){const cs=CF.start.map(id=>START.find(c=>c.id===id));if(cs.some(c=>c.zero))return incomeM();return WEALTH[CF.wealth][1]+incomeM()+cs.reduce((a,c)=>a+(c.cash||0),0)}
function incomeM(){return CF.career==='investor'?Math.round(CF.income*.04/12):CF.income}
$('#rndall').onclick=()=>{randomAll();renderSetup()};
$('#back').onclick=()=>{if(step){step--;renderSetup()}};
$('#next').onclick=()=>{if(step<2){step++;renderSetup();$('#form').scrollTop=0}else beginLife()};
$('#newlife').onclick=()=>{stage.classList.remove('cover');stage.classList.add('setup');step=0;renderSetup()};
$('#quick').onclick=()=>{randomAll();drawStart();stage.classList.remove('cover');beginLife()};

/* ---------- game state ---------- */
const S={month:1,answered:{},tips:{},plan:{life:.35,save:0,work:0,recov:'walk',lot:[0,0],bill:'auto'},health:80,dep:0,mom:0};
let people=[];
function econ(){const cs=CF.start.map(id=>START.find(c=>c.id===id));const house=cs.find(c=>c.house);
 const bills=(house?house.bills:5292)+cs.reduce((a,c)=>a+(c.bill||0),0);
 const inc=incomeM(), c=CAREERS[CF.career];
 const daily=Math.max(2500,Math.round(Math.min(inc,60000)*.35/10)*10)+cs.reduce((a,c)=>a+(c.daily||0),0);
 const extra=c.work?Math.round(S.plan.work*c.rate*(CF.habits.includes('hustle')?1.3:1)):0;
 const personal=Math.round(inc*S.plan.life*.25/10)*10;
 const other=S.plan.lot[0]*80+S.plan.lot[1]*80+({walk:0,physio:900,gym:2000}[S.plan.recov]);
 const save=Math.round(inc*S.plan.save/10000)*100;
 const left=inc+extra-daily-bills-personal-other-save-S.mom;
 return{inc,extra,daily,bills,personal,other,save,left,house:house?house.id:'dorm'}}
function beginLife(){stage.classList.remove('setup','cover');stage.classList.add('firstmonth');
 const e0=econ();S.cash=startCash();S.dep=CF.start.includes('bond')?10000:0;S.health=CF.habits.includes('healthy')?90:80;
 if(CF.habits.includes('saver'))S.plan.save=15;if(CF.habits.includes('lucky'))S.plan.lot=[1,1];
 $('#mind').innerHTML=mindSVG(LOOKS[CF.look],'happy');
 const home=econ().house==='home';
 people=[];
 if(!home)people.push({id:'land',name:'ป้าแดง · เจ้าของหอ',txt:'บิลเดือนนี้ จะจ่ายแบบไหน?',col:'#3A6EA5',body:'#E5484D',hair:'#4A4A55'});
 people.push({id:'mom',name:'แม่',txt:CF.start.includes('pdebt')?'ทักมา ขอให้ช่วยค่าบ้านอีกแล้ว':'ทักแชทมาเรื่องส่งเงินบ้าน',col:'#7FC7A6',body:'#FFB547',hair:'#6B4A3A'});
 const c=CAREERS[CF.career];
 people.push({id:'boss',name:CF.career==='hs'||CF.career==='uni'?'ครูที่ปรึกษา':'พี่หน่อง · หัวหน้า',txt:CF.career==='hs'||CF.career==='uni'?'ชวนสมัครทุนเรียนดี · รับแล้ว':'ชวนทำ OT เสาร์นี้ · รับแล้ว',col:'#8C5A9E',body:'#2B1E4A',hair:'#1A1426'});
 S.answered={boss:true};
 $('#mlabel').textContent=`มกราคม 2563 · เดือน 1/${CF.months}`;
 $('#healthv').textContent=S.health;$('#healthbar').style.width=S.health+'%';
 render();
 setTimeout(()=>tip('start',`ห้องของ${CF.name}`,`เดือนนี้มี ${people.filter(p=>!S.answered[p.id]).length} เรื่องรอคุณอยู่ ใครมาหาดูได้ที่สมุดโน้ตด้านขวา ของในห้องกดได้ ลองเอาเมาส์ชี้ดู`,1380,560,()=>{if(!home)setTimeout(()=>open('land'),500)}),700);
}

/* ---------- UI helpers ---------- */
function portrait(p){return `<svg width="58" height="58" viewBox="0 0 48 48" aria-hidden="true"><rect width="48" height="48" rx="12" fill="${p.col}"/><circle cx="24" cy="56" r="20" fill="${p.body}"/><circle cx="24" cy="23" r="11" fill="#F2C29B" stroke="#1A1426" stroke-width="2"/><path d="M12 23 Q12 9 24 9 Q36 9 36 23 Q32 15 24 15 Q16 15 12 23Z" fill="${p.hair}"/></svg>`}
function show(ov){ov.classList.add('show');requestAnimationFrame(()=>requestAnimationFrame(()=>ov.classList.add('vis')));const f=ov.querySelector('button');f&&setTimeout(()=>f.focus(),300)}
function hide(ov){ov.classList.remove('vis');setTimeout(()=>ov.classList.remove('show'),300)}
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('on'),2600)}
function pop(t,x,y){const e=document.createElement('div');e.className='pop';e.textContent=t;e.style.left=x+'px';e.style.top=y+'px';stage.appendChild(e);setTimeout(()=>e.remove(),1400)}
function tip(id,h,b,x,y,then){if(S.tips[id]||!SET.tips){then&&then();return}S.tips[id]=1;const t=$('#tip');$('#tiph').textContent=h;$('#tipb').textContent=b;t.style.left=x+'px';t.style.top=y+'px';t.style.display='block';$('#tipok').focus();$('#tipok').onclick=()=>{t.style.display='none';then&&then()}}

let tab='who';
function render(){
 const todo=people.filter(p=>!S.answered[p.id]).length, E=econ();
 $('#list').innerHTML=people.map(p=>`<button class="who" data-p="${p.id}" style="margin-bottom:12px${S.answered[p.id]?';opacity:.7':''}">${portrait(p)}<span style="flex:1"><b>${p.name}</b><span class="s">${p.txt}</span></span><span class="stamp ${S.answered[p.id]?'done">ตอบแล้ว':'todo">ยังไม่ตอบ'}</span></button>`).join('');
 $('#tabcnt').textContent=todo;$('#tabcnt').style.display=todo?'':'none';
 const b=$('#endbtn');b.disabled=!!todo;b.classList.toggle('ready',!todo);b.textContent=todo?`จบเดือน · ตอบอีก ${todo} เรื่องก่อน`:'จบเดือน  ⏎';
 $('#cash').textContent=fmt(S.cash);$('#left').textContent=(E.left<0?'−':'')+fmt(Math.abs(E.left));$('#left').style.color=E.left<0?'#C0373C':'#2F8F5B';
 const segs=[[E.daily,'#E5484D','กินอยู่'],[E.bills,'#FFB547','บิล'],[E.personal,'#B48CFF','ส่วนตัว'],[E.other+S.mom,'#8E8AA0','อื่นๆ'],[E.save,'#5B8BD8','ออม'],[Math.max(0,E.left),'#7FC7A6','เหลือ']];
 $('#fbar').innerHTML=segs.filter(s=>s[0]>0).map(s=>`<i style="flex:${s[0]};background:${s[1]}"></i>`).join('');
 $('#flab').innerHTML=segs.slice(0,5).filter(s=>s[0]>0).map(s=>`<span><i style="display:inline-block;width:12px;height:12px;background:${s[1]};border:2px solid #1A1426;border-radius:3px;margin-right:5px"></i>${s[2]} ${fmt(s[0])}</span>`).join('');
 $('#phbadge').style.display=S.answered.mom?'none':'';
 const gpct=Math.min(100,Math.round((S.cash+S.dep)/(6*Math.max(E.daily+E.bills,1))*100));$('#goalbar').style.width=gpct+'%';$('#goalpct').textContent=gpct+'%';
 $$('.who').forEach(el=>el.onclick=()=>open(el.dataset.p));
 if(tab==='plan')renderPlan();if(tab==='tax')renderTax();
}
$$('#tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;$$('#tabs button').forEach(x=>x.setAttribute('aria-selected',x===b));
 $('#p-who').hidden=tab!=='who';$('#p-plan').hidden=tab!=='plan';$('#p-tax').hidden=tab!=='tax';render();
 if(tab==='plan')tip('plan','แผนเงิน','ตั้งครั้งเดียว ใช้ต่อทุกเดือนจนกว่าจะเปลี่ยน แถบสีด้านล่างบอกว่าเงินเดือนนี้จะไปไหน',880,330);
 if(tab==='tax')tip('tax','ภาษีคืออะไร','ทุกคนที่มีรายได้ต้องยื่นภาษีปีละครั้ง (ม.ค.-มี.ค. ของปีถัดไป) ถึงจะไม่ต้องจ่ายสักบาทก็ตาม ตรงนี้คือการประมาณจากรายได้ตอนนี้',880,330)});
function renderPlan(){const c=CAREERS[CF.career],E=econ(),P=S.plan,hp=Math.min(100,S.health+({walk:4,physio:7,gym:11}[P.recov])-Math.round(P.work/10));
 $('#p-plan').innerHTML=`
 <div class="pl"><div class="t"><span>ใช้จ่ายส่วนตัว (กิน เที่ยว ช้อป)</span><b>${fmt(E.personal)}</b></div>${seg('life',[[.1,'ประหยัด'],[.35,'พอดี'],[.6,'สบาย'],[.85,'จัดเต็ม']],P.life)}</div>
 <div class="pl"><div class="t"><span>โอนเข้าเงินฝากทุกเดือน</span><b>${fmt(E.save)}</b></div>${seg('save',[[0,'ไม่ออม'],[10,'10%'],[15,'15%'],[20,'20%'],[30,'30%']],P.save)}</div>
 ${c.work?`<div class="pl"><div class="t"><span>${c.work} ${P.work} ชม./เดือน</span><b>+${fmt(E.extra)}</b></div><input type="range" min="0" max="60" step="5" value="${P.work}" id="wk" aria-label="ชั่วโมงทำงานเพิ่ม"></div>`:''}
 <div class="pl"><div class="t"><span>ฟื้นฟูสุขภาพ</span><b>สุขภาพ ${S.health} → ${hp}</b></div>${seg('recov',[['walk','เดิน/วิ่ง ฟรี'],['physio','นวดบำบัด 900'],['gym','ฟิตเนส 2,000']],P.recov)}</div>
 <div class="pl"><div class="t"><span>สลากกินแบ่ง ใบละ 80</span><b>${fmt((P.lot[0]+P.lot[1])*80)}</b></div><div class="lot">${['งวด 16 ม.ค.','งวด 1 ก.พ.'].map((n,i)=>`<span>${n} <button data-lot="${i}" data-d="-1" aria-label="ลด">−</button> <b>${P.lot[i]}</b> <button data-lot="${i}" data-d="1" aria-label="เพิ่ม">+</button> ใบ</span>`).join('')}</div></div>
 <div class="pl" style="border:0"><div class="t"><span>จ่ายบิล</span><button class="dice" id="toinv" style="font-size:16px;padding:4px 10px">ลงทุน → แอปหุ้นในโทรศัพท์</button></div>${seg('bill',[['auto','หักอัตโนมัติ'],['manual','จ่ายเอง']],P.bill)}</div>`;
 $$('#p-plan [data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k;P[k]=['life','save'].includes(k)?+b.dataset.v:b.dataset.v;render()});
 const wk=$('#wk');if(wk)wk.oninput=e=>{P.work=+e.target.value;render();$('#wk').focus()};
 $$('#p-plan [data-lot]').forEach(b=>b.onclick=()=>{const i=+b.dataset.lot;P.lot[i]=Math.max(0,Math.min(10,P.lot[i]+ +b.dataset.d));render();if(P.lot[0]+P.lot[1]===1)tip('lotto','เกร็ดเรื่องเงิน','รางวัลที่ 1 มีโอกาส 1 ใน 1 ล้านต่อใบ โดยเฉลี่ยสลากจ่ายคืนราว 60% ของเงินที่ซื้อ',880,600)});
 $('#toinv').onclick=()=>toast('แอปหุ้นในโทรศัพท์: มีในเวอร์ชันเต็ม (หุ้นไทย, S&P 500, ทอง, BTC)');
}
function pit(net){const B=[[150000,0],[300000,.05],[500000,.10],[750000,.15],[1000000,.20],[2000000,.25],[5000000,.30],[1e15,.35]];let t=0,lo=0;for(const[hi,r]of B){if(net>lo)t+=(Math.min(net,hi)-lo)*r;lo=hi}return t}
function renderTax(){const c=CAREERS[CF.career],E=econ();
 if(c.inc==='none'){$('#p-tax').innerHTML=`<div class="hand" style="font-size:30px">ภาษีปี 2563</div><div class="note">นักเรียนที่มีแต่ค่าขนมจากพ่อแม่ ไม่ถือเป็นเงินได้ ไม่ต้องยื่นภาษี แต่ถ้าเริ่มขายของหรือรับงาน ต้องเริ่มคิดเรื่องนี้</div>`;return}
 if(c.inc==='404'){$('#p-tax').innerHTML=`<div class="hand" style="font-size:30px">ภาษีปี 2563</div><div class="note">เงินปันผลถูกหักภาษี ณ ที่จ่าย 10% ไว้แล้ว และกำไรจากขายหุ้นไทยไม่ต้องเสียภาษี ระบบเต็มคำนวณให้ในเวอร์ชันเต็ม</div>`;return}
 const yr=(E.inc+E.extra)*12, expRate=c.inc==='408'?.6:.5, exp=c.inc==='408'?yr*.6:Math.min(100000,yr*.5);
 const ss=c.ss?Math.min(750,Math.round(E.inc*.05))*12:0, ded=60000+ss, net=Math.max(0,yr-exp-ded), tax=Math.round(pit(net));
 const must=yr>(c.inc==='401'?120000:60000);
 $('#p-tax').innerHTML=`<div class="hand" style="font-size:30px">ภาษีเงินได้ปี 2563 (ประมาณ)</div>
 <table class="tx-t"><tr><td>เงินได้ทั้งปี</td><td>${fmt(yr)}</td></tr>
 <tr><td>หักค่าใช้จ่าย ${c.inc==='408'?'60%':'50% (ไม่เกิน 100,000)'}</td><td>−${fmt(exp)}</td></tr>
 <tr><td>ลดหย่อนส่วนตัว</td><td>−60,000</td></tr>
 ${ss?`<tr><td>ประกันสังคม</td><td>−${fmt(ss)}</td></tr>`:''}
 <tr class="sum"><td>เงินได้สุทธิ</td><td>${fmt(net)}</td></tr>
 <tr class="sum"><td>ภาษีที่ต้องจ่าย</td><td style="color:${tax?'#C0373C':'#2F8F5B'}">${fmt(tax)}</td></tr></table>
 <div class="dd" style="color:#6A5E78">ลดหย่อนเพิ่มได้: SSF / RMF, ประกันสุขภาพ, e-Donation (ซื้อได้ในโทรศัพท์)</div>
 <div class="note">${tax?`เงินได้สุทธิเกิน 150,000 ส่วนเกินเสียภาษีขั้นบันได 5% ขึ้นไป`:`เงินได้สุทธิไม่เกิน 150,000 ได้รับยกเว้นภาษี`} · ${must?'<b>ต้องยื่นแบบ</b> ':'ไม่ถึงเกณฑ์ต้องยื่น '}ช่วง ม.ค.-มี.ค. 2564</div>`;
}
const EV={
 land:{art:{bg:'#3A6EA5',shirt:'#E5484D',hair:'#4A4A55',bun:1,bill:1},name:'ป้าแดง · เจ้าของหอ',
  q:()=>`"ค่าห้อง 4,032 ค่าน้ำไฟ 1,260 นะ${CF.gender==='m'?'พ่อหนุ่ม':'หนู'} เดือนนี้จะจ่ายแบบไหนดีล่ะ?"`,note:'ครบกำหนดวันที่ 5 และ 20 ของทุกเดือน',
  ch:[{t:'ตั้งหักอัตโนมัติ',s:'ไม่ต้องจำวันจ่าย แต่ต้องมีเงินค้างในบัญชี',bg:'#FFE066',go:()=>{S.plan.bill='auto';toast('ตั้งหักอัตโนมัติแล้ว · บิลจะตัดวันที่ 5 และ 20');later(()=>tip('auto','เกร็ดเรื่องเงิน','หักอัตโนมัติช่วยไม่ให้ลืมจ่าย แต่ถ้าเงินในบัญชีไม่พอวันตัด จะโดนค่าปรับ และเครดิตเสียได้',1380,520))}},
      {t:'จ่ายเองทีละบิล',s:'คุมเงินเองได้ ลืมเมื่อไหร่โดนค่าปรับ',bg:'#FF8FA3',go:()=>{S.plan.bill='manual';toast('จ่ายเองทีละบิล · อย่าลืมวันที่ 5 และ 20');later(()=>tip('manual','เกร็ดเรื่องเงิน','จ่ายเองทำให้เห็นเงินออกทุกบาท แต่ถ้าลืมจ่ายเกินกำหนด จะเสียค่าปรับและอาจกระทบเครดิต',1380,520))}}]},
 fr:{art:{bg:'#FF8FA3',shirt:'#5B8BD8',hair:'#1A1426',bun:0,bill:0},name:'ต้น · เพื่อนสายเที่ยว',
  q:()=>'"วาเลนไทน์นี้ไปบุฟเฟ่ต์กันป่ะ หัวละ 899 คนโสดก็ต้องกินดีๆ บ้าง!"',note:'นัดวันที่ 14 ก.พ.',
  ch:[{t:'ไปสิ! จัดเต็ม',s:'−899 · สนุก ความเครียดลด',bg:'#FFE066',go:()=>spend(899,'ไปบุฟเฟ่ต์กับต้น')},
      {t:'ไปร้านถูกกว่าได้ไหม',s:'−350 · ได้เจอเพื่อน ใช้เงินน้อยลง',bg:'#B7E4C7',go:()=>spend(350,'ไปร้านข้าวมันไก่แทน')},
      {t:'ไม่ไปดีกว่า เก็บเงิน',s:'±0 · ต้นอาจงอนนิดหน่อย',bg:'#FF8FA3',go:()=>{toast('ต้น: โอเค ไว้คราวหน้านะ');$('#mind').innerHTML=mindSVG(LOOKS[CF.look],'ok')}}]}};
function later(f){setTimeout(f,700)}
function spend(n,msg){S.cash-=n;S.mom+=n;toast(msg);pop('−'+fmt(n),980,90)}
let curEv=null;
function open(id){if(S.answered[id]&&id!=='boss'){toast('ตอบเรื่องนี้ไปแล้ว');return}
 if(id==='boss'){toast(people.find(p=>p.id==='boss').name+': ขอบใจนะ');return}
 if(id==='mom')return openPhone();
 const ev=EV[id];if(!ev){toast('ยังไม่มีเรื่องนี้ในเดโม');return}curEv=id;
 $('#cbg').setAttribute('fill',ev.art.bg);$('#cshirt').setAttribute('fill',ev.art.shirt);$$('.chair').forEach(e=>e.setAttribute('fill',ev.art.hair));
 $('#cbun').style.display=ev.art.bun?'':'none';$('#cbill').style.display=$('#chand').style.display=ev.art.bill?'':'none';$$('.clady').forEach(e=>e.style.display=ev.art.bill?'':'none');
 $('#cname').textContent=ev.name;$('#cquote').textContent=ev.q();$('#cnote').textContent=ev.note;
 $('#chlist').innerHTML=ev.ch.map((c,i)=>`<button class="ch" data-i="${i}" style="background:${c.bg};transform:rotate(${i%2?1:-1.2}deg)"><kbd>${i+1}</kbd><b>${c.t}</b><span>${c.s}</span></button>`).join('');
 $$('#chlist .ch').forEach(b=>b.onclick=()=>{const c=ev.ch[+b.dataset.i];S.answered[id]=true;hide($('#ovcard'));c.go();render()});
 if(id==='land'){const g=$('#doorg');g.classList.remove('knock');void g.getBBox();g.classList.add('knock')}
 setTimeout(()=>show($('#ovcard')),S.tips.card?250:900);S.tips.card=1}
function openPhone(){if(S.answered.mom){toast('ไม่มีข้อความใหม่');return}show($('#ovphone'))}
function closeAll(){['#ovcard','#ovphone'].forEach(s=>{const o=$(s);if(o.classList.contains('show'))hide(o)})}

$('#later').onclick=()=>{hide($('#ovcard'));toast('เก็บไว้ในสมุดโน้ตแล้ว · ต้องตอบก่อนจบเดือน')};
$$('.rep').forEach(b=>b.onclick=()=>{const m=+b.dataset.m;S.answered.mom=true;S.mom=m;S.cash-=m;hide($('#ovphone'));render();
 $('#mind').innerHTML=mindSVG(LOOKS[CF.look],m===0?'worry':'happy');
 if(m)pop('−'+fmt(m),980,90);else pop('แม่: ไม่เป็นไรลูก',900,90)});
$('#phclose').onclick=()=>hide($('#ovphone'));
$('#h-door').onclick=()=>people.some(p=>p.id==='land')?open('land'):toast('ไม่มีใครมาเคาะประตู');
$('#h-phone').onclick=openPhone;
$('#h-book').onclick=()=>toast(`สมุดบัญชี: ${CAREERS[CF.career].unit||'เงินเดือน'}เข้า +${fmt(incomeM())} · เปิดอ่านได้ในเวอร์ชันเต็ม`);
$('#h-win').onclick=()=>toast('ข่าว: ไวรัสตัวใหม่ที่อู่ฮั่น คนเริ่มพูดถึงกันเยอะ');
$('#h-pig').onclick=()=>{const E=econ();toast(`เป้าหมาย: เงินสำรอง 6 เดือน = ${fmt(6*(E.daily+E.bills))} บาท`)};
$('#h-cal').onclick=$('#monthbtn').onclick=()=>monthView(false);
$('#endbtn').onclick=()=>{if(S.month>=2){demoEnd();return}monthView(true)};

/* ---------- month transition ---------- */
const MONTHS=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const NOTE=['เงินเดือนแรก','วาเลนไทน์','?','สงกรานต์','?','ยื่นภาษี','?','?','?','?','?','โบนัส'];
const SPOIL=['','','ตลาดหุ้นร่วงแรง','ล็อกดาวน์','เงินเยียวยา','?','?','ทองทำสถิติ','?','คนละครึ่ง','?','โควิดระลอก 2'];
const POS=[[0,0],[228,0],[456,0],[684,0],[684,176],[684,352],[684,528],[456,528],[228,528],[0,528],[0,352],[0,176]];
const ring=$('#ring');
POS.forEach((p,i)=>{const t=document.createElement('div');t.className='tile';t.style.left=p[0]+'px';t.style.top=p[1]+'px';t.innerHTML=`<b>${MONTHS[i]}</b><span></span>`;ring.appendChild(t)});
const tiles=[...ring.querySelectorAll('.tile')], token=$('#token');
function place(i){token.style.left=(POS[i][0]+57)+'px';token.style.top=(POS[i][1]-56)+'px'}
let advancing=false;
function monthView(advance){
 const mt=$('#mt'),from=S.month-1,to=advance?S.month:S.month-1;advancing=advance;
 tiles.forEach((t,i)=>{t.classList.remove('in','past','now');if(i<to)t.classList.add('past');if(i===to)t.classList.add('now');t.querySelector('span').textContent=CF.spoil&&CF.world==='real'&&SPOIL[i]?SPOIL[i]:NOTE[i]});
 place(from);$('#mname').textContent=['มกราคม','กุมภาพันธ์'][to]||'';
 $('#mcenter').firstElementChild.textContent=`เดือน ${to+1} จาก ${CF.months}`;
 $('#recap').style.display=advance?'flex':'none';
 $$('.rc').forEach(r=>r.classList.remove('in'));
 if(advance){const E=econ();S.cash+=E.left-E.inc+S.mom;S.dep+=E.save;
  $('#r1').textContent=(E.left<0?'−':'+')+fmt(Math.abs(E.left));$('#r1s').textContent=E.left>=0?`เก็บได้ ${Math.round(E.left/Math.max(1,E.inc)*100)}% ของรายได้`:'ใช้เกินรายได้ ต้องดึงเงินเก็บ';
  const g0=$('#goalpct').textContent;const g1=Math.min(100,Math.round((S.cash+S.dep)/(6*Math.max(E.daily+E.bills,1))*100));$('#r3').textContent=`${g0} → ${g1}%`;}
 show(mt);
 tiles.forEach((t,i)=>setTimeout(()=>t.classList.add('in'),120+i*45));
 if(advance){setTimeout(()=>place(to),900);$$('.rc').forEach((r,i)=>setTimeout(()=>r.classList.add('in'),1400+i*260))}
 mt.onclick=()=>{hide(mt);if(advancing){advancing=false;nextMonth()}};
}
function nextMonth(){
 S.month=2;$('#mlabel').textContent=`กุมภาพันธ์ 2563 · เดือน 2/${CF.months}`;stage.classList.remove('firstmonth');
 people=[{id:'fr',name:'ต้น · เพื่อนสายเที่ยว',txt:'ชวนกินดินเนอร์วาเลนไทน์',col:'#FF8FA3',body:'#5B8BD8',hair:'#1A1426'}];
 S.answered={};S.mom=0;S.cash+=incomeM();render();
 toast('ยินดีต้อนรับสู่เดือนกุมภาพันธ์ · มีเพื่อนมาหา 1 คน');
}
addEventListener('keydown',e=>{
 if(e.key==='Escape'){if($('#set').classList.contains('show')){closeSet();return}
  const busy=document.querySelector('.ov.show');if(busy){closeAll();if($('#mt').classList.contains('show'))$('#mt').click();return}
  if(!stage.classList.contains('cover'))openSet();return}
 if($('#set').classList.contains('show'))return;
 if($('#ovcard').classList.contains('vis')){const b=$(`#chlist .ch[data-i="${+e.key-1}"]`);if(b)b.click()}
 if(e.key==='Enter'&&!$('#endbtn').disabled&&!document.querySelector('.ov.show')&&!stage.classList.contains('setup')&&document.activeElement===document.body)$('#endbtn').click();
});
function demoEnd(){const t=$('#tip');$('#tiph').textContent='จบเดโมแล้ว ขอบคุณที่ลองเล่น';
 $('#tipb').textContent=`${CF.name} ผ่านมา 2 เดือน เงินสด ${fmt(S.cash)} บาท · เงินฝาก ${fmt(S.dep)} บาท ในเกมเต็มจะเล่นต่อจนครบ ${CF.months} เดือน แล้วจบด้วยหน้าสรุปบุคลิกการเงิน`;
 t.style.left='745px';t.style.top='380px';t.style.display='block';$('#tipok').textContent='เริ่มใหม่';$('#tipok').focus();$('#tipok').onclick=()=>location.reload()}

/* ---------- settings (always reachable) ---------- */
const SET={mus:70,sfx:80,mute:false,motion:false,tips:true};
try{Object.assign(SET,JSON.parse(localStorage.getItem('cngp-set')||'{}'))}catch(e){}
function saveSet(){try{localStorage.setItem('cngp-set',JSON.stringify(SET))}catch(e){}stage.classList.toggle('reduce',SET.motion)}
let pending=null;
function openSet(){$('#vmus').value=SET.mus;$('#omus').textContent=SET.mus;$('#vsfx').value=SET.sfx;$('#osfx').textContent=SET.sfx;$('#vmute').checked=SET.mute;$('#vmotion').checked=SET.motion;$('#vtips').checked=SET.tips;
 $('#confirm').classList.remove('on');const cover=stage.classList.contains('cover');$('#squit').style.display=cover?'none':'';$('#srestart').style.display=cover?'none':'';show($('#set'))}
function closeSet(){hide($('#set'))}
$('#gear').onclick=()=>$('#set').classList.contains('show')?closeSet():openSet();
$('#vmus').oninput=e=>{SET.mus=+e.target.value;$('#omus').textContent=SET.mus;saveSet()};
$('#vsfx').oninput=e=>{SET.sfx=+e.target.value;$('#osfx').textContent=SET.sfx;saveSet()};
$('#vmute').onchange=e=>{SET.mute=e.target.checked;saveSet()};
$('#vmotion').onchange=e=>{SET.motion=e.target.checked;saveSet()};
$('#vtips').onchange=e=>{SET.tips=e.target.checked;saveSet()};
$('#sresume').onclick=closeSet;
$('#squit').onclick=()=>{pending='quit';$('#confirm').classList.add('on');$('#cfno').focus()};
$('#srestart').onclick=()=>{pending='restart';$('#confirm').classList.add('on');$('#cfno').focus()};
$('#cfno').onclick=()=>$('#confirm').classList.remove('on');
$('#cfyes').onclick=()=>{try{sessionStorage.setItem('cngp-go',pending==='restart'?'setup':'')}catch(e){}location.reload()};
saveSet();
/* boot: cover screen */
drawStart();stage.classList.add('cover');$('#mind').innerHTML=mindSVG(LOOKS[0],'happy');
let go='';try{go=sessionStorage.getItem('cngp-go')||'';sessionStorage.removeItem('cngp-go')}catch(e){}
if(go==='setup')$('#newlife').click();
window.__G={CF,S,econ,beginLife,randomAll};
}
