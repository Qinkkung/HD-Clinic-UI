/* สิทธิ์: เปิดระบบแล้วใช้งานได้เลยไม่ต้องเข้าสู่ระบบ (แบบโปรแกรมเดิม)
   ต้องเป็น Admin เฉพาะ: พนักงาน · ค่าแรง · ค่าแพทย์ · ผู้ใช้ · ตั้งค่าค่าแรง · แพ็คเกจ · สต็อก · ตั้งค่า (ทั้งหน้า) · ลบคนไข้/ตัวชี้วัด
   hdAdm() = บัญชี Admin ที่เข้าอยู่ (หมดอายุเมื่อไม่ใช้งาน 30 นาที) · hdLogin(ข้อความ) = กล่องเข้าสู่ระบบกลางจอ คืน true เมื่อสำเร็จ
   hdNeedAdmin(เรื่องที่จะทำ) = true ถ้าเป็น Admin ถ้าไม่ใช่จะเปิดกล่อง แล้วกดปุ่มเดิมให้ต่อเมื่อเข้าสำเร็จ */
(()=>{
const AK='hdAuth',IDLE=18e5,pg=location.pathname.split('/').pop(),J=(s,k)=>{try{return JSON.parse(s.getItem(k)||'null')}catch(e){return null}};
/* เครื่องใหม่: หน้าแอดมินสร้างข้อมูลบุคลากรตั้งต้นก่อน แล้วกลับมาหน้าที่เปิด */
try{if(!localStorage.getItem('hdAdmin')){if(pg==='hd-admin-prototype.html'){if(/[?&]seed=1/.test(location.search))document.documentElement.style.visibility='hidden'}
  else{document.documentElement.style.visibility='hidden';location.replace('hd-admin-prototype.html?seed=1&next='+encodeURIComponent(pg+(/^#[a-z0-9]+$/i.test(location.hash)?location.hash:'')))}}}catch(e){}
function sha256hex(str){
  const b=new TextEncoder().encode(str);const K=[0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  let H=[0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const l=b.length,n=((l+9+63)>>6)<<6,m=new Uint8Array(n);m.set(b);m[l]=0x80;const bits=l*8;for(let i=0;i<4;i++)m[n-1-i]=(bits>>>(8*i))&255;m[n-5]=Math.floor(bits/2**32)&255;
  const w=new Uint32Array(64);const r=(x,k)=>(x>>>k)|(x<<(32-k));
  for(let o=0;o<n;o+=64){for(let i=0;i<16;i++)w[i]=(m[o+4*i]<<24)|(m[o+4*i+1]<<16)|(m[o+4*i+2]<<8)|m[o+4*i+3];
    for(let i=16;i<64;i++){const s0=r(w[i-15],7)^r(w[i-15],18)^(w[i-15]>>>3),s1=r(w[i-2],17)^r(w[i-2],19)^(w[i-2]>>>10);w[i]=(w[i-16]+s0+w[i-7]+s1)|0}
    let[a,bb,c,d,e,f,g,h]=H;
    for(let i=0;i<64;i++){const S1=r(e,6)^r(e,11)^r(e,25),ch=(e&f)^(~e&g),t1=(h+S1+ch+K[i]+w[i])|0,S0=r(a,2)^r(a,13)^r(a,22),mj=(a&bb)^(a&c)^(bb&c),t2=(S0+mj)|0;h=g;g=f;f=e;e=(d+t1)|0;d=c;c=bb;bb=a;a=(t1+t2)|0}
    H=[H[0]+a,H[1]+bb,H[2]+c,H[3]+d,H[4]+e,H[5]+f,H[6]+g,H[7]+h].map(x=>x|0)}
  return H.map(x=>(x>>>0).toString(16).padStart(8,'0')).join('');
}
function pwHash(salt,pw){let h=salt+'|'+pw;for(let i=0;i<500;i++)h=sha256hex(h+'|'+salt);return h}
function pwRule(pw){if(pw!==pw.trim())return 'ห้ามขึ้นต้นหรือลงท้ายด้วยช่องว่าง';if(/[฀-๿]/.test(pw))return 'ใช้ตัวอักษรภาษาอังกฤษ ตัวเลข และสัญลักษณ์เท่านั้น';if(pw.length<8)return 'อย่างน้อย 8 ตัวอักษร';if(!/[A-Za-z]/.test(pw)||!/\d/.test(pw))return 'ต้องมีทั้งตัวอักษรและตัวเลข';return ''}
const hash=(salt,pw)=>{let h=salt+'|'+pw;for(let i=0;i<500;i++)h=sha256hex(h+'|'+salt);return h},uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const me=()=>{const a=J(sessionStorage,AK);if(!a||Date.now()-a.t>IDLE)return null;return ((J(localStorage,'hdAdmin')||{}).users||[]).find(u=>u.id===a.id&&u.active!==false)||null};
window.hdAdm=()=>{const u=me();return u&&u.role!=='staff'?u:null};
let last=null;document.addEventListener('click',e=>{if(!e.target.closest||e.target.closest('dialog.hdlg'))return;last=e.target.closest('button,a,label,[role=button],tr')||e.target},true);
const done=()=>{window.hdWho&&hdWho(true);dispatchEvent(new Event('hdauth'))};
/* ฟอร์มเต็มหน้า วางกลางจอ สำหรับหน้าที่ล็อกทั้งหน้า (สต็อก ตั้งค่า บุคลากร) */
const mid=()=>document.querySelectorAll('.hdpg').forEach(d=>{const h=d.parentElement;if(!d.offsetHeight)return;d.style.marginTop='0px';const sc=document.querySelector('.app'),y=h.getBoundingClientRect().top+(sc?sc.scrollTop:0)+scrollY,bn=document.querySelector('nav.bnav'),b=bn&&bn.offsetHeight?bn.offsetHeight:0;d.style.marginTop=Math.max(8,(innerHeight-b-y-d.offsetHeight)/2)+'px'});
addEventListener('resize',mid);
window.hdLoginPage=(host,why)=>hdLogin(why,host);
window.hdLogin=(why,host)=>new Promise(res=>{
  if(document.querySelector('dialog.hdlg')){res(false);return}
  const pgf=!host&&[...document.querySelectorAll('.hdpg')].find(x=>x.offsetHeight);if(pgf){const i=pgf.querySelector('input');i.scrollIntoView({block:'center'});i.focus();res(false);return}
  const d=document.createElement(host?'div':'dialog'),back=document.activeElement;d.className=host?'hdx hdlg hdpg':'hdx hdlg';d.setAttribute('aria-labelledby','lgT');if(host)host.replaceChildren(d);else document.body.appendChild(d);
  const fin=v=>{if(host){d.remove();res(v);return}try{d.close()}catch(e){}d.remove();if(back&&back.isConnected&&back.focus)back.focus({preventScroll:true});res(v)};
  const pw=(id,l,ac)=>`<label>${l}<span class="lgp"><input id="${id}" type="password" autocomplete="${ac}"><button type="button" data-eye="${id}" aria-pressed="false">แสดง</button></span></label>`;
  const form=(t,sub,body,ok,no)=>{d.innerHTML=`<form novalidate><h2 id="lgT">${t}</h2><div class="hb"><p>${sub}</p>${body}<p class="lgh" aria-live="polite"></p><p class="lge" role="alert" hidden></p></div><div class="ha">${no?`<button type="button" data-no>${no}</button>`:''}<button type="submit" class="primary">${ok}</button></div></form>`;
    d.querySelectorAll('[data-eye]').forEach(b=>b.onclick=()=>{const i=d.querySelector('#'+b.dataset.eye),on=i.type==='password';i.type=on?'text':'password';b.textContent=on?'ซ่อน':'แสดง';b.setAttribute('aria-pressed',on)})};
  const err=m=>{const e=d.querySelector('.lge');e.textContent=m;e.hidden=false};
  form('เข้าสู่ระบบแอดมิน',E(why||'ส่วนนี้เปิดได้เฉพาะ Admin'),'<label>ชื่อผู้ใช้<input id="lgU" autocomplete="username" autocapitalize="off" spellcheck="false"></label>'+pw('lgP','รหัสผ่าน','current-password'),'เข้าสู่ระบบ',host?'':'ยกเลิก');
  if(!host)d.querySelector('[data-no]').onclick=()=>fin(false);
  d.addEventListener('cancel',e=>{e.preventDefault();fin(!!window.hdAdm())});if(!host){d.addEventListener('keydown',e=>e.stopPropagation());d.addEventListener('click',e=>e.stopPropagation())}
  const U=d.querySelector('#lgU'),p=d.querySelector('#lgP'),hint=e=>{const caps=e.getModifierState&&e.getModifierState('CapsLock');d.querySelector('.lgh').textContent=/[\u0E00-\u0E7F]/.test(p.value)?'รหัสผ่านมีตัวอักษรไทย ตรวจว่าแป้นพิมพ์เป็นภาษาอังกฤษ':caps?'เปิด Caps Lock อยู่':''};
  p.addEventListener('keyup',hint);p.addEventListener('input',hint);
  d.querySelector('form').onsubmit=async e=>{e.preventDefault();const go=d.querySelector('[type=submit]'),bad=m=>{err(m);p.value='';p.focus()};
    const lk=+sessionStorage.getItem('hdLock')||0;if(Date.now()<lk)return bad(`ใส่ผิดหลายครั้ง ลองใหม่ในอีก ${Math.ceil((lk-Date.now())/1000)} วินาที`);
    if(!U.value.trim()){U.focus();return err('ใส่ชื่อผู้ใช้')}
    go.disabled=true;const L=J(localStorage,'hdAdmin')||{users:[]},n=U.value.trim().toLowerCase(),u=L.users.find(x=>x.user.toLowerCase()===n);await new Promise(r=>setTimeout(r,u?50:600));
    const hs=[p.value,p.value.trim()].map(v=>hash(u?u.salt:'',v)),ok=u&&u.active!==false&&hs.some(h=>h===u.hash||(u.alt&&h===u.alt));
    if(!ok){const f=(+sessionStorage.getItem('hdFails')||0)+1;if(f>=5){sessionStorage.setItem('hdLock',Date.now()+60000);sessionStorage.removeItem('hdFails')}else sessionStorage.setItem('hdFails',f);await new Promise(r=>setTimeout(r,400));go.disabled=false;return bad('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง')}
    go.disabled=false;if(u.role==='staff')return bad('บัญชีนี้ไม่ใช่ Admin');
    sessionStorage.removeItem('hdFails');u.lastLogin=new Date().toISOString();localStorage.setItem('hdAdmin',JSON.stringify(L));sessionStorage.setItem(AK,JSON.stringify({id:u.id,t:Date.now()}));done();
    if(!u.mustChange)return fin(true);
    form('ตั้งรหัสผ่านใหม่','เข้าครั้งแรก ตั้งรหัสผ่านของตัวเองก่อนใช้งาน อย่างน้อย 8 ตัว มีทั้งตัวอักษรภาษาอังกฤษและตัวเลข',pw('lgN','รหัสผ่านใหม่','new-password')+pw('lgM','ยืนยันรหัสผ่านใหม่','new-password'),'บันทึก','ไว้ทีหลัง');
    d.querySelector('[data-no]').onclick=()=>fin(true);d.querySelector('#lgN').focus();
    d.querySelector('form').onsubmit=e=>{e.preventDefault();const a=d.querySelector('#lgN').value,m=pwRule(a)||(a!==d.querySelector('#lgM').value?'รหัสผ่านทั้งสองช่องไม่ตรงกัน':'');if(m)return err(m);
      const L=J(localStorage,'hdAdmin'),x=L.users.find(y=>y.id===u.id),salt=uid()+uid();Object.assign(x,{salt,hash:hash(salt,a),mustChange:false});delete x.alt;localStorage.setItem('hdAdmin',JSON.stringify(L));fin(true)}};
  if(host){mid();setTimeout(mid,300);if(innerWidth>1023)U.focus({preventScroll:true})}else{d.showModal();U.focus()}});
window.hdNeedAdmin=what=>{if(window.hdAdm())return true;const el=last;hdLogin(`${what}ได้เฉพาะ Admin`).then(ok=>{if(ok&&el&&el.isConnected)el.click()});return false};
})();
