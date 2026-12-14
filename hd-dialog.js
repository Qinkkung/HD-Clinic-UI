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
    const sh=t.closest('dialog[open]');if(sh)sh.close();
    hdLeave(p.save).then(ok=>{if(!ok)return;window.hdBypass=true;t.click();setTimeout(()=>{window.hdBypass=false},1500)})},true);
})();
