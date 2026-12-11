/* สิทธิ์ตามบทบาท: บัญชีพนักงาน (พยาบาล/ผู้ช่วย) เห็นเฉพาะหน้างานประจำวัน
   เห็นได้: บันทึกการฟอก · เวชระเบียน · ตัวชี้วัด · สต็อก (ยกเว้นสั่งซื้อ) · เวร
   ไม่เห็น: ภาพรวม · ตรวจเบิก · รายงาน · ตั้งค่า · สั่งซื้อ · พนักงาน/ค่าแรง/ค่าแพทย์/ผู้ใช้ */
(()=>{try{
  const a=JSON.parse(sessionStorage.getItem('hdAuth')||'null'),L=JSON.parse(localStorage.getItem('hdAdmin')||'null');
  const u=((L&&L.users)||[]).find(x=>a&&x.id===a.id);
  const nurse=!!u&&u.role==='staff';window.hdNurse=nurse;if(!nurse)return;
  document.documentElement.classList.add('nurse');
  /* ลิงก์ในหน้าที่พาไปหน้าแอดมิน: ไม่ให้กด/ไม่แสดง */
  const st=document.createElement('style');st.textContent='html.nurse a.stat.go{pointer-events:none;cursor:default}html.nurse a.stat.go:hover{background:none}html.nurse .rtn{display:none}';document.head.appendChild(st);
  const pg=location.pathname.split('/').pop();
  const ok=()=>{const h=location.hash.slice(1);
    if(pg==='hd-report-prototype.html'||pg==='hd-settings-prototype.html')return false;
    if(pg==='hd-admin-prototype.html')return !h||h==='roster';
    if(pg==='hd-stock-prototype.html')return h!=='po';
    return true};
  const chk=()=>{if(!ok()){document.documentElement.style.visibility='hidden';location.replace('hd-today-prototype.html')}};
  chk();addEventListener('hashchange',chk);
}catch(e){}})();
