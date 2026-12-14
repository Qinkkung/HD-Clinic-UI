/* สิทธิ์ตามบทบาท
   ทุกบัญชีใช้ได้ทุกหน้า: บันทึกการฟอก · เวชระเบียน · ตัวชี้วัด · ตรวจเบิก · สต็อก · รายงาน · ตั้งค่า · ดูเวร
   เฉพาะ Admin: จัดเวร · พนักงาน · ค่าแรง · ค่าแพทย์ · ผู้ใช้ · ตั้งค่าค่าแรง · แพ็คเกจ (พนักงานไม่เห็นเมนูเหล่านี้) */
(()=>{try{
  const a=JSON.parse(sessionStorage.getItem('hdAuth')||'null'),L=JSON.parse(localStorage.getItem('hdAdmin')||'null');
  const u=((L&&L.users)||[]).find(x=>a&&x.id===a.id);
  window.hdNurse=!!u&&u.role==='staff';if(!window.hdNurse)return;
  document.documentElement.classList.add('nurse');
  const pg=location.pathname.split('/').pop();
  const ok=()=>{const h=location.hash.slice(1);
    if(pg==='hd-admin-prototype.html')return !h||h==='roster';
    if(pg==='hd-report-prototype.html')return h!=='df';
    return true};
  const chk=()=>{if(!ok()){document.documentElement.style.visibility='hidden';location.replace('hd-today-prototype.html')}};
  chk();addEventListener('hashchange',chk);
}catch(e){}})();
