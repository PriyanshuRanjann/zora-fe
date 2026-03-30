<script data-cfasync="false" src="/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"></script><script>
/* ── PAGE ROUTER ── */
function showPage(id, linkEl){
  document.querySelectorAll('.page').forEach(p=>p.classList.remove('active'));
  document.getElementById('page-'+id).classList.add('active');
  document.querySelectorAll('.nav-center a').forEach(a=>a.classList.remove('active'));
  const target = linkEl || document.querySelector(`[data-page="${id}"]`);
  if(target) target.classList.add('active');
  window.scrollTo({top:0,behavior:'instant'});
  // trigger reveals for new page
  setTimeout(()=>checkReveals(), 80);
}

/* ── CURSOR ── */
const dot=document.getElementById('cur-dot');
const ring=document.getElementById('cur-ring');
let mx=0,my=0,rx=0,ry=0;
document.addEventListener('mousemove',e=>{
  mx=e.clientX; my=e.clientY;
  dot.style.left=mx+'px'; dot.style.top=my+'px';
});
(function loop(){
  rx+=(mx-rx)*.1; ry+=(my-ry)*.1;
  ring.style.left=rx+'px'; ring.style.top=ry+'px';
  requestAnimationFrame(loop);
})();
document.querySelectorAll('a,button,input,textarea,select').forEach(el=>{
  el.addEventListener('mouseenter',()=>document.body.classList.add('hovering'));
  el.addEventListener('mouseleave',()=>document.body.classList.remove('hovering'));
});

/* ── NAV STUCK ── */
const nav=document.getElementById('nav');
window.addEventListener('scroll',()=>nav.classList.toggle('stuck',scrollY>60));

/* ── REVEAL ── */
function checkReveals(){
  document.querySelectorAll('.page.active .r').forEach(el=>{
    const rect=el.getBoundingClientRect();
    if(rect.top<window.innerHeight*.92) el.classList.add('on');
  });
