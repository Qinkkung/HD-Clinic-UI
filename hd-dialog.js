/* กล่องถามยืนยันกลาง ใช้ร่วมกันทุกหน้า: อยู่กลางจอทุกขนาด
   สีปุ่ม: primary = น้ำเงิน (ทางเลือกหลัก) · danger = แดงทึบ (ลบ/ทิ้งข้อมูล) · soft = แดงขอบ (อันตรายที่ไม่ใช่ปุ่มหลัก) · ไม่ระบุ = ขาวขอบเทา (ยกเลิก)
   hdAsk(หัวข้อ, html, ปุ่ม) · hdConfirm(หัวข้อ, html, คำบนปุ่มลบ, คำบนปุ่มยกเลิก)
   hdLeave(บันทึก) = มีงานค้าง: กลับไปแก้ / ไม่บันทึก / บันทึก  คืน true เมื่อไปต่อได้ · hdDrop() = ทิ้งการแก้ไข
   hdPage = {dirty, save} ให้หน้าที่มีงานค้างบอกไว้ ก่อนออกไปหน้าอื่นจะถามด้วยกล่องเดียวกัน */
(()=>{
  const st=document.createElement('style');st.textContent=`
dialog.hdx,dialog#dlg{position:fixed;inset:0;margin:auto!important;height:fit-content}
dialog.hdx{border:0;border-radius:18px;padding:0;width:min(440px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto;box-shadow:0 20px 60px rgba(20,40,60,.25);color:var(--ink,#1c2733);background:#fff;font:inherit}
dialog.hdx::backdrop,dialog#dlg::backdrop{background:rgba(20,32,45,.5)}
.hdx h2{margin:0;padding:20px 20px 0;font-size:1.125rem;line-height:1.4}.hdx .hb{padding:8px 20px 4px;color:var(--ink-2,#445);line-height:1.6;overflow-wrap:anywhere}.hdx .hb p{margin:0 0 8px}
.hdx .hw{background:var(--warn-bg,#fdf3d7);color:var(--warn-ink,#7a5a00);border-radius:10px;padding:8px 12px;font-size:.875rem;margin:0 0 8px}
.hdx .ha{display:flex;gap:8px;justify-content:flex-end;padding:12px 20px 20px}
.hdx .ha button,dialog#dlg .dacts .btn{height:44px;padding:0 16px;border-radius:12px;font:inherit;font-size:16px;font-weight:600;cursor:pointer;white-space:nowrap;background:#fff;border:1px solid #B9C4D0;color:var(--ink,#1c2733)}
.hdx .ha button:hover,dialog#dlg .dacts .btn:hover{background:#F1F4F8}
.hdx .ha button.primary,dialog#dlg .dacts .btn.primary{background:var(--olive-600,#2f5d8a);border-color:var(--olive-600,#2f5d8a);color:#fff}
.hdx .ha button.primary:hover,dialog#dlg .dacts .btn.primary:hover{background:var(--olive-700,#244b70)}
.hdx .ha button.danger,dialog#dlg .dacts .btn.danger{background:#B93B2E;border-color:#B93B2E;color:#fff}
.hdx .ha button.danger:hover,dialog#dlg .dacts .btn.danger:hover{background:#9C2F24}
.hdx .ha button.soft{background:#fff;border-color:#D9938A;color:#A33A2B}.hdx .ha button.soft:hover{background:#FDF1EF}
.hdx .ha button:focus-visible,dialog#dlg .dacts .btn:focus-visible{outline:3px solid #8FB4DC;outline-offset:2px}
@media(max-width:520px){.hdx .ha button,dialog#dlg .dacts .btn{flex:1 1 0;min-width:0;padding:0 10px}.hdx .ha:has(button:nth-child(3)){flex-direction:column-reverse}.hdx .ha:has(button:nth-child(3)) button{flex:none;width:100%}}`;
  document.head.appendChild(st);
  /*req123 เครื่องหมาย * หลังชื่อช่องที่ต้องกรอก: สีแดงเดียวกันทุกหน้า ทั้งที่เขียนเป็น class และที่พิมพ์ * ไว้เฉยๆ*/
  const rs=document.createElement('style');rs.textContent='.req,.rq,.hdreq{color:#B93B2E!important;font-weight:700}';document.head.appendChild(rs);
  const SKIP=/^(SCRIPT|STYLE|TEXTAREA|OPTION|CODE|PRE|INPUT|SELECT)$/,TAIL=/(^|\s)\*(?=\s|$)/,ONLY=/^\s*\*\s*$/;
  const star=root=>{if(!root||root.nodeType!==1&&root.nodeType!==9)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:t=>{const p=t.parentElement;if(!p||SKIP.test(p.tagName)||p.closest('.req,.rq,.hdreq,.hdrq,[contenteditable]'))return 2;return TAIL.test(t.nodeValue)||ONLY.test(t.nodeValue)&&p.childNodes.length===1?1:2}}),L=[];
    while(w.nextNode())L.push(w.currentNode);
    L.forEach(t=>{const p=t.parentElement;if(ONLY.test(t.nodeValue)){p.classList.add('hdreq');return}const v=t.nodeValue,m=TAIL.exec(v),i=m.index+m[1].length,g=document.createElement('span'),s=document.createElement('span');g.className='hdrq';s.className='hdreq';s.textContent='*';s.setAttribute('aria-hidden','true');g.append(v.slice(0,i),s,v.slice(i+1));p.replaceChild(g,t)})};
  let q=new Set(),raf=0;const flush=()=>{raf=0;const a=[...q];q.clear();a.forEach(n=>n.isConnected&&star(n))};
  const go=()=>{star(document.body);new MutationObserver(ms=>{ms.forEach(m=>{if(m.type==='characterData'){if(m.target.parentElement)q.add(m.target.parentElement)}else m.addedNodes.forEach(n=>q.add(n.nodeType===3?n.parentElement:n))});if(q.size&&!raf)raf=requestAnimationFrame(flush)}).observe(document.body,{childList:true,subtree:true,characterData:true})};
  if(document.body)go();else document.addEventListener('DOMContentLoaded',go);
  /*pill124 แถบเมนูหลักด้านบน (.mlinks) และแท็บย่อยใต้ชื่อหน้า (nav.gnav): แถบสีเลื่อนไปที่รายการที่เลือก (sliding pill)
    เฉพาะจอ 768px ขึ้นไป มือถือไม่ใช้ · เปลี่ยนไปอีกไฟล์ก็เลื่อนต่อจากตำแหน่งเดิม (จำไว้ใน sessionStorage hdPill)
    วาดด้วย ::before ไม่เพิ่มลูกในแถบ เพราะสคริปต์เมนูนับลำดับลูกเป็นลำดับแท็บ*/
  const PK=[['nav.gnav','sub','#2E74B5','10px','0 1px 3px rgba(31,41,51,.12)'],['.mbar .mlinks','main','var(--olive,#2E74B5)','10px','none']];
  const ps=document.createElement('style');ps.textContent='@media(min-width:768px){'+PK.map(([q,,bg,r,sh])=>`${q}.hasp{position:relative;isolation:isolate}${q}.hasp>a{position:relative;z-index:1;transition:color .2s}${q}.hasp>a[aria-current]{background:transparent!important;box-shadow:none!important}${q}.hasp::before{content:"";position:absolute;z-index:0;left:0;top:0;width:var(--pw);height:var(--ph);transform:translate(var(--px),var(--py));border-radius:${r};background:${bg};box-shadow:${sh};pointer-events:none;transition:transform .3s cubic-bezier(.3,.7,.2,1),width .3s cubic-bezier(.3,.7,.2,1)}${q}.pno::before{transition:none}${q}.poff::before{opacity:0}`).join('')+'@media(prefers-reduced-motion:reduce){.hasp::before{transition:none!important}}}';document.head.appendChild(ps);
  const SK='hdPill',rd=()=>{try{return JSON.parse(sessionStorage.getItem(SK)||'{}')}catch(e){return {}}};
  const pill=(nav,kind)=>{if(nav.__p)return;nav.__p=1;let first=true,last='';
    const sig=()=>[...nav.querySelectorAll(':scope>a')].map(a=>a.textContent.trim()).join('|');
    const setv=v=>{nav.style.setProperty('--pw',v[0]+'px');nav.style.setProperty('--ph',v[1]+'px');nav.style.setProperty('--px',v[2]+'px');nav.style.setProperty('--py',v[3]+'px')};
    const put=()=>{const a=nav.querySelector(':scope>a[aria-current]');if(!a||!a.offsetWidth){if(!nav.classList.contains('poff'))nav.classList.add('poff');return}
      if(!nav.classList.contains('hasp'))nav.classList.add('hasp');/*ต้องมี hasp ก่อนวัด: แถบเป็น position:relative ตำแหน่งจึงนับจากแถบ*/
      const v=[a.offsetWidth,a.offsetHeight,a.offsetLeft,a.offsetTop],k=v.join();if(k===last&&!nav.classList.contains('poff'))return;last=k;nav.classList.remove('poff');
      if(first){first=false;nav.classList.add('pno');const o=rd()[kind];
        if(o&&o.s===sig()&&o.v&&o.v.join()!==k&&matchMedia('(min-width:768px)').matches){nav.__wait=1;setv(o.v);nav.offsetWidth;/*เริ่มเลื่อนหลังหน้าแสดงจริงแล้ว ไม่งั้นเลื่อนเสร็จก่อนจอวาด*/const mv=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{nav.__wait=0;nav.classList.remove('pno');last='';put()}));if(document.readyState==='complete')mv();else addEventListener('load',mv,{once:true})}
        else{setv(v);nav.offsetWidth;setTimeout(()=>nav.classList.remove('pno'),50)}}
      else if(!nav.classList.contains('pno')||!nav.__wait)setv(v)};
    const keep=()=>{const a=nav.querySelector(':scope>a[aria-current]');if(!a||!a.offsetWidth)return;const m=rd();m[kind]={s:sig(),v:[a.offsetWidth,a.offsetHeight,a.offsetLeft,a.offsetTop]};try{sessionStorage.setItem(SK,JSON.stringify(m))}catch(e){}};
    nav.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('a'))keep()},true);addEventListener('pagehide',keep);
    new MutationObserver(put).observe(nav,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-current']});
    if(window.ResizeObserver)new ResizeObserver(put).observe(nav);addEventListener('resize',put);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(put);put()};
  const pfind=()=>PK.forEach(([q,k])=>document.querySelectorAll(q).forEach(n=>pill(n,k)));
  if(document.body){pfind();new MutationObserver(pfind).observe(document.body,{childList:true,subtree:true})}else document.addEventListener('DOMContentLoaded',()=>{pfind();new MutationObserver(pfind).observe(document.body,{childList:true,subtree:true})});
  const E=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  window.hdAsk=(title,html,btns)=>new Promise(res=>{
    if(document.querySelector('dialog.hdx[open]')){res(false);return}
    const d=document.createElement('dialog'),back=document.activeElement;d.className='hdx';d.setAttribute('role','alertdialog');d.setAttribute('aria-labelledby','hdxT');d.setAttribute('aria-describedby','hdxB');
    d.innerHTML=`<h2 id="hdxT">${E(title)}</h2><div class="hb" id="hdxB">${html}</div><div class="ha">${btns.map((b,i)=>`<button type="button" data-i="${i}" class="${b.cls||''}">${E(b.label)}</button>`).join('')}</div>`;
    document.body.appendChild(d);let done=false;
    const fin=v=>{if(done)return;done=true;try{d.close()}catch(e){}d.remove();if(back&&back.isConnected&&back.focus)back.focus({preventScroll:true});res(v)};
    d.querySelectorAll('[data-i]').forEach(b=>b.onclick=e=>{e.stopPropagation();fin(btns[+b.dataset.i].value)});
    d.addEventListener('click',e=>{e.stopPropagation();if(e.target===d)fin(false)});d.addEventListener('cancel',e=>{e.preventDefault();fin(false)});
    d.addEventListener('keydown',e=>e.stopPropagation()); /* กันปุ่มลัดของหน้าทำงานตอนกล่องเปิดอยู่ */
    d.showModal();(d.querySelector('.ha button:not(.danger):not(.soft):not(.primary)')||d.querySelector('.ha button')).focus()});
  window.hdConfirm=(title,html,label,no)=>hdAsk(title,html,[{label:no||'ยกเลิก',value:false},{label:label||'ลบ',value:true,cls:'danger'}]);
  window.hdDrop=()=>hdConfirm('ทิ้งการแก้ไข?','<p>ข้อมูลที่แก้ไว้ยังไม่ได้บันทึก ถ้าทิ้งแล้วต้องกรอกใหม่</p>','ทิ้งการแก้ไข','กลับไปแก้ต่อ');
  window.hdLeave=async save=>{const b=[{label:'กลับไปแก้ต่อ',value:false},{label:'ไม่บันทึก',value:'drop',cls:save?'soft':'danger'}];if(save)b.push({label:'บันทึก',value:'save',cls:'primary'});
    const v=await hdAsk('ยังไม่ได้บันทึก',`<p>${save?'ต้องการบันทึกการแก้ไขก่อนไปต่อหรือไม่':'ถ้าไปต่อ ข้อมูลที่แก้ไว้จะหาย'}</p>`,b);
    return v==='save'?!!save():v==='drop'};
  /* ออกไปหน้าอื่นตอนมีงานค้าง: ถามกลางจอแทนกล่องของเบราว์เซอร์ */
  document.addEventListener('click',e=>{const p=window.hdPage;if(!p||window.hdBypass||e.ctrlKey||e.metaKey||e.shiftKey||e.button)return;
    const t=e.target.closest&&e.target.closest('a[href],.wout,[data-vm]');if(!t)return;
    if(t.matches('a[href]')){if(t.target==='_blank'||t.hasAttribute('download'))return;const u=new URL(t.href,location.href);if(!/^https?:$/.test(u.protocol)||(u.pathname===location.pathname&&u.search===location.search))return}
    if(!p.dirty())return;e.preventDefault();e.stopImmediatePropagation();
    const sh=t.closest('dialog[open]');if(sh)sh.close();const ms=document.querySelector('.msheet.on');if(ms)ms.classList.remove('on');
    hdLeave(p.save).then(ok=>{if(!ok)return;window.hdBypass=true;t.click();setTimeout(()=>{window.hdBypass=false},1500)})},true);

  /* กลับขึ้นบนสุด: มือถือเลื่อนใน .app จอใหญ่เลื่อนทั้งหน้า */
  window.hdTop=()=>{scrollTo(0,0);const a=document.querySelector('.app');if(a)a.scrollTop=0};

  /* ช่องค้นหาชื่อคน: วาง <div data-hs="ชื่อไม่ซ้ำ" data-ph="คำในช่อง" data-rows="ตัวเลือกแถว"></div> ในหน้า แถวที่ไม่ตรงจะถูกซ่อน
     แถวใช้ข้อความในแถว หรือ data-find ถ้ามี · หน้าวาดใหม่แล้วคำค้นยังอยู่ */
  const Q={},norm=s=>String(s||'').toLowerCase().replace(/\s+/g,' ').trim();let foc=null,pos=0;
  const runHs=w=>{const q=norm(Q[w.dataset.hs]),L=[...document.querySelectorAll(w.dataset.rows)],T=new Set();let n=0;
    L.forEach(e=>{const ok=!q||norm(e.dataset.find||e.textContent).includes(q);if(e.classList.contains('qhide')===ok)e.classList.toggle('qhide',!ok);if(ok)n++;const t=e.closest('table');if(t)T.add(t)});
    T.forEach(t=>{if(t.classList.contains('qon')!==!!q)t.classList.toggle('qon',!!q)});
    const m=w.nextElementSibling;if(m&&m.classList.contains('hsn')){const h=!(q&&!n);if(m.hidden!==h)m.hidden=h}
    if(w.__q!==q){w.__q=q;dispatchEvent(new Event('hdsearch'))}};
  const mountHs=()=>document.querySelectorAll('[data-hs]').forEach(w=>{
    if(!w.firstChild){const k=w.dataset.hs,ph=w.dataset.ph||'ค้นหาชื่อ';w.classList.add('hs');
      w.innerHTML=`<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input type="search" autocomplete="off" placeholder="${E(ph)}" aria-label="${E(ph)}">`;
      const m=document.createElement('p');m.className='hsn';m.hidden=true;m.textContent='ไม่พบชื่อที่ค้นหา';w.after(m);
      const i=w.querySelector('input');i.value=Q[k]||'';
      i.oninput=()=>{Q[k]=i.value;pos=i.selectionStart;runHs(w)};i.onfocus=()=>{foc=k};i.onblur=()=>{if(i.isConnected&&foc===k)foc=null};
      i.onkeydown=e=>{e.stopPropagation();if(e.key==='Escape'&&i.value){i.value='';i.oninput()}};
      if(foc===k&&document.activeElement===document.body){i.focus({preventScroll:true});i.setSelectionRange(pos,pos)}}
    runHs(w)});
  const startHs=()=>{
    /* ปุ่มลัดคีย์บอร์ดย้ายเข้าแถบเมนูบน จะได้ไม่ทับเนื้อหาที่กว้างเต็มจอ */
    const kb=document.querySelector('.keys'),mb=document.querySelector('.mbar');if(kb&&mb)mb.insertBefore(kb,mb.querySelector('.mlinks').nextSibling);
    mountHs();new MutationObserver(mountHs).observe(document.body,{childList:true,subtree:true})};
  if(document.readyState==='loading')addEventListener('DOMContentLoaded',startHs);else startHs();
})();
