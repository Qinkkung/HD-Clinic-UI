/* คิวที่จัดเองในหน้าบันทึกการฟอก เก็บใน localStorage 'hdQueue' แล้ววางทับข้อมูลจาก Backup ให้ทุกหน้าเห็นตรงกัน
   d[วัน] = {l:[{h:HN,r:รอบ,s:ที่นั่ง,c:สิทธิ์,o:แพทย์,g:ชื่อยา,q:โดส,n:หมายเหตุ,b:[รอบ,ชื่อยา,โดส] ค่าเดิมจาก Backup ถ้ามี}], x:[คนที่อยู่ใน Backup แต่ถูกเอาออก {h,r,g,q}]}
   หน้าอื่นนับครั้งที่มีใน Backup, กดรับเข้าฟอกแล้ว หรือเป็นวันที่ผ่านมาแล้ว (ลงย้อนหลัง) คิวของวันนี้ที่ยังไม่กดรับและคิวล่วงหน้าจึงไม่ถูกนับและไม่ตัดสต็อก */
window.hdQ=(()=>{
  const K='hdQueue',EP=Date.UTC(1899,11,30);
  const num=i=>{const[y,m,d]=i.split('-').map(Number);return Math.round((Date.UTC(y,m-1,d)-EP)/864e5)};
  const read=()=>{try{const q=JSON.parse(localStorage.getItem(K)||'null');if(q&&q.v===1&&q.d)return q}catch(e){}return {v:1,d:{}}};
  const recs=()=>{try{return (JSON.parse(localStorage.getItem('hdRec')||'null')||{}).r||{}}catch(e){return {}}};
  const came=r=>!!r&&!!(r.adm||r.dis||r.wPost!=null);
  const days=()=>{const q=read(),R=recs(),t=new Date(),now=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;return Object.keys(q.d).sort().map(i=>({i,day:num(i),all:q.d[i].l||[],out:q.d[i].x||[],real:(q.d[i].l||[]).filter(e=>e.b||i<now||came(R[i+'|'+e.h]))}))};
  const save=(i,l,x)=>{const q=read();q.d[i]={l,x};localStorage.setItem(K,JSON.stringify(q))};
  const row=(i,h)=>{const d=read().d[i];return d?(d.l||[]).find(e=>e.h===h)||null:null};
  /* รายการฟอกแบบแถว: หน้ารายงาน ตัวชี้วัด และไฟล์ส่งออก */
  const sessions=D=>{const Q=days();if(!Q.length)return;
    const ix=new Map(D.P.map((p,i)=>[p[0],i])),by=new Map(Q.map(d=>[d.day,d])),old=new Map(),A=[];
    Q.forEach(d=>{d.off=new Set(d.out.concat(d.real).map(e=>e.h))});
    D.S.forEach((s,i)=>{const x=D.X?D.X[i]:null,d=by.get(s[1]);if(d&&d.off.has(D.P[s[0]][0]))old.set(s[0]+'|'+s[1],x);else A.push([s,x])});
    const dr=g=>{if(!D.DRUGS||!g)return 0;let i=D.DRUGS.indexOf(g);if(i<0){D.DRUGS.push(g);i=D.DRUGS.length-1}return i};let top=0;
    Q.forEach(d=>d.real.forEach(e=>{const p=ix.get(e.h);if(p==null)return;top=Math.max(top,d.day);A.push([[p,d.day,e.r,e.s,e.c,e.o,dr(e.g),e.q,e.n||'',e.b?0:1],old.get(p+'|'+d.day)||null])}));
    A.sort((a,b)=>a[0][1]-b[0][1]);D.S=A.map(a=>a[0]);if(D.X)D.X=A.map(a=>a[1]);
    if(D.ref&&top){const t=new Date(EP+top*864e5),c=Date.UTC(...D.ref);if(+t>c)D.ref=[t.getUTCFullYear(),t.getUTCMonth(),t.getUTCDate()]}};
  /* จำนวนคนไข้ต่อรอบ: หน้าเวรและค่าแรง */
  const counts=D=>{days().forEach(d=>{const c=(D.CNT[d.i]||[0,0,0,0]).slice();d.out.forEach(e=>c[e.r-1]--);d.real.forEach(e=>{if(e.b)c[e.b[0]-1]--;c[e.r-1]++});
    if(c.some(n=>n>0)||D.CNT[d.i])D.CNT[d.i]=c.map(n=>Math.max(0,n||0));if(d.real.length&&d.i>D.RANGE[1])D.RANGE[1]=d.i})};
  /* สต็อก: ข้ามบันทึกของคนที่ยังไม่ได้รับเข้าฟอกหรือถูกเอาออกจากคิว */
  const skip=()=>{const s=new Set();days().forEach(d=>{const ok=new Set(d.real.map(e=>e.h));d.all.concat(d.out).forEach(e=>{if(!ok.has(e.h))s.add(d.i+'|'+e.h)})});return s};
  const stock=(M,SES)=>{const R=recs();days().forEach(d=>{if(!d.real.length&&!d.out.length)return;
    const m=M[d.i]=M[d.i]||{},add=(g,q)=>{if(g)m[g]=(m[g]||0)+(+q||0)},x=SES[d.i]=SES[d.i]||[0,{}];
    d.out.forEach(e=>{x[0]--;add(e.g,-e.q)});
    d.real.forEach(e=>{if(!e.b)x[0]++;if((R[d.i+'|'+e.h]||{}).drN!=null)return;add(e.g,e.q);if(e.b)add(e.b[1],-e.b[2])})})};
  return {read,save,row,sessions,counts,skip,stock};
})();

/* เวชระเบียนที่เพิ่ม/แก้ไข เก็บใน localStorage 'hdPts' แล้ววางทับข้อมูลจาก Backup ให้ทุกหน้าเห็นตรงกัน
   u[id] = ข้อมูลคนไข้ทั้งคน (id ไม่เกินจำนวนใน Backup = แก้ของเดิม มากกว่านั้น = คนใหม่ต่อท้าย), x = id ที่ลบ, n = id สูงสุดที่เคยใช้ */
window.hdPt=(()=>{
  const K='hdPts',J=k=>{try{return JSON.parse(localStorage.getItem(k)||'null')}catch(e){return null}};
  const read=()=>{const s=J(K);return s&&s.v===1&&s.u?{x:[],n:0,...s}:{v:1,u:{},x:[],n:0}};
  const write=s=>localStorage.setItem(K,JSON.stringify(s));
  const put=(id,p)=>{const s=read();s.u[id]=p;s.n=Math.max(s.n,id);write(s)};
  const del=id=>{const s=read();delete s.u[id];if(!s.x.includes(id))s.x.push(id);s.n=Math.max(s.n,id);write(s)};
  const nextId=n=>Math.max(n,read().n)+1;
  const name=p=>(p.prefix||'')+(p.fname||'')+' '+(p.lname||'');
  /* P = รายชื่อในหน้า, row(p,ชื่อเต็ม) = แปลงเป็นแถวแบบของหน้านั้น (สถานะอยู่ช่องสุดท้าย) ลำดับเดิมต้องไม่ขยับ */
  const apply=(P,row)=>{const s=read(),n=P.length;Object.keys(s.u).map(Number).sort((a,b)=>a-b).forEach(id=>{const r=row(s.u[id],name(s.u[id]).trim());if(id<=n)P[id-1]=r;else P.push(r)});
    s.x.forEach(id=>{if(id<=n)P[id-1][P[id-1].length-1]='inactive'})};
  /* เปลี่ยน HN: ย้ายบันทึกที่อ้าง HN เดิมตามไปด้วย */
  const rename=(a,b)=>{if(!a||a===b)return;const S=(k,o)=>localStorage.setItem(k,JSON.stringify(o));let o;
    if((o=J('hdRec'))&&o.r){let c=0;Object.keys(o.r).forEach(k=>{const[d,h]=k.split('|');if(h===a){o.r[d+'|'+b]=o.r[k];delete o.r[k];c++}});if(c)S('hdRec',o)}
    if((o=J('hdQueue'))&&o.d){Object.values(o.d).forEach(d=>(d.l||[]).concat(d.x||[]).forEach(e=>{if(e.h===a)e.h=b}));S('hdQueue',o)}
    if((o=J('hdRefer'))&&o.r){o.r.forEach(e=>{if(e.hn===a)e.hn=b});S('hdRefer',o)}
    if((o=J('hdPtHd'))&&o.p&&o.p[a]){o.p[b]=o.p[a];delete o.p[a];S('hdPtHd',o)}
    if((o=J('hdQi'))&&o.r){o.r.forEach(e=>{if(e.hn===a)e.hn=b});S('hdQi',o)}};
  /* จำนวนรายการที่อ้าง HN นี้ ใช้กันไม่ให้ลบคนที่มีประวัติ */
  const used=h=>{const q=J('hdQueue'),i=J('hdQi');return {queue:q&&q.d?Object.values(q.d).filter(d=>(d.l||[]).some(e=>e.h===h)).length:0,qi:i&&i.r?i.r.filter(e=>e.hn===h).length:0}};
  return {read,put,del,nextId,apply,rename,used};
})();

/*fee127 อัตราเบิกแยกสิทธิ์ ตั้งในหน้าตั้งค่า (localStorage hdFee) ค่า null = ยังไม่ได้ตั้ง ระบบไม่คิดยอดให้
  fee = ค่าบริการต่อครั้ง, drug = ค่ายาต่อการฉีด 1 ครั้ง, gain = กำไรยาต่อการฉีด 1 ครั้ง
  ค่าเริ่มต้น ปกส. ขรก. สปสช. ตามที่หน่วยแจ้ง (ธ.ค. 2569) เงินสดและอื่นๆ เว้นว่างให้แต่ละ รพ. ตั้งเอง*/
window.hdFee=(()=>{const K='hdFee',SK=['SOCD','COCD','UC','CASH','OTHER'],F=['fee','drug','gain'];
  const DEF={SOCD:{fee:1500,drug:560,gain:435},COCD:{fee:2000,drug:0,gain:0},UC:{fee:0,drug:180,gain:0},CASH:{fee:null,drug:null,gain:null},OTHER:{fee:null,drug:null,gain:null}};
  const num=v=>{if(v==null)return null;const s=String(v).trim().replace(/,/g,'').replace(/[\u0E50-\u0E59]/g,c=>c.charCodeAt(0)-0x0E50);if(s==='')return null;const n=+s;return isFinite(n)&&n>=0?n:null};
  const read=()=>{let o=null;try{o=JSON.parse(localStorage.getItem(K))}catch(e){}const r={};SK.forEach(k=>{r[k]={};F.forEach(f=>{r[k][f]=o&&o[k]&&(f in o[k])?num(o[k][f]):DEF[k][f]})});return r};
  const save=r=>{const o={};SK.forEach(k=>{o[k]={};F.forEach(f=>{o[k][f]=num(r&&r[k]?r[k][f]:null)})});localStorage.setItem(K,JSON.stringify(o));return o};
  return {read,save,num,SK,F,DEF}})();
