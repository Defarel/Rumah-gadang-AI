// ==========================================
// RUMAH GADANG AI - HOME INDEX.HTML (VERSI CEPAT: FEED BERTAHAP)
// ==========================================
export const HOME_HTML = `<!DOCTYPE html>
<html><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rumah Gadang AI - Komunitas Minangkabau</title>
<link rel="icon" href="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/223beb00f24796f0f133e89feaf553cac18ed845/icon.png">
<link rel="canonical" href="https://rumahgadang-ai.my.id/">
<meta name="description" content="Komunitas Minangkabau - Rumah Gadang AI, tempat dunsanak berbagi cerita">

<script type="application/ld+json">
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Rumah Gadang AI",
  "url": "https://rumahgadang-ai.my.id",
  "logo": "https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/223beb00f24796f0f133e89feaf553cac18ed845/icon.png",
  "sameAs": [
    "https://rumahgadang-ai.my.id"
  ]
}
</script>

<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000;color:#fff;font-family:system-ui,sans-serif}
#app{max-width:520px;margin:0 auto;background:#000;min-height:100vh;padding-bottom:90px;border-left:2.5px solid #00ff88;border-right:2.5px solid #00ff88;border-bottom:2.5px solid #00ff88;box-shadow:0 0 18px rgba(0,255,136,0.55)}
.top{padding:12px 14px;display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #151515;position:sticky;top:0;background:#000;z-index:20}
.logo{width:38px;height:38px;border-radius:50%;border:2px solid #00ff88;object-fit:cover}
.brand{font-weight:900;font-size:15px}
.btnLogin{background:#fff;color:#000;border:0;padding:7px 16px;border-radius:22px;font-weight:900;font-size:12px;cursor:pointer}
.box{padding:12px;background:#080808;border-bottom:2.5px solid #00ff88}
.inputRow{display:flex;gap:8px;align-items:center}
.txt{flex:1;background:#121212;border:2px solid #00ff88;color:#fff;padding:14px 16px;border-radius:16px;font-size:15px;outline:none}
.btnPlus{width:50px;height:50px;background:#1a1a1a;border:1.5px solid #2a2a2a;color:#fff;border-radius:14px;font-size:28px;font-weight:900;display:grid;place-items:center;cursor:pointer}
.btnKirim{width:100%;margin-top:12px;background:#00ff88;color:#000;border:0;padding:14px;border-radius:16px;font-weight:900;font-size:15px;cursor:pointer}
#preview{margin-top:12px;display:none;position:relative}
#preview img{width:100%;border-radius:14px;max-height:400px;object-fit:cover;border:1.5px solid #00ff88}
#preview span{position:absolute;top:10px;right:10px;background:rgba(0,0,0,0.85);color:#fff;padding:6px 11px;border-radius:22px;cursor:pointer;border:1px solid #333;font-size:12px}
.post{padding:14px;display:flex;gap:11px;background:#0c0c0c;margin:12px 10px;border-radius:16px;border-left:2.5px solid #00ff88;border-right:2.5px solid #00ff88;border-bottom:2.5px solid #00ff88;border-top:1px solid #1e1e1e;box-shadow:0 0 12px rgba(0,255,136,0.35)}
.post-av{width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid #00ff88;flex-shrink:0;cursor:pointer}
.post-body{flex:1;min-width:0}
.post-name{font-weight:800;font-size:14px;color:#fff;cursor:pointer}
.post-email{font-size:11px;color:#00ff88;margin-left:4px;pointer-events:none}
.post-time{font-size:11px;color:#777;margin-left:6px}
.post-text{margin-top:7px;font-size:14.5px;line-height:1.55;color:#f0f0f0;white-space:pre-wrap;word-break:break-word}
.post-img{margin-top:11px;border-radius:12px;overflow:hidden;border:1.5px solid #222;min-height:120px;background:#111}
.post-img img{width:100%;display:block}
.like-bar{margin-top:11px;display:flex;gap:8px}
.btn-like{background:#161616;border:1px solid #2a2a2a;color:#ddd;padding:8px 16px;border-radius:22px;font-size:13px;cursor:pointer;font-weight:700}
.btn-like.liked{background:#00ff88;color:#000;border-color:#00ff88;font-weight:900}
.del{background:#ff1a1a;color:#fff;border:0;padding:7px 13px;border-radius:22px;font-size:11px;margin-left:auto;cursor:pointer}
.bot{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:525px;background:#000;border-top:2.5px solid #00ff88;display:flex;z-index:99}
.bot a{flex:1;text-align:center;padding:10px 0;color:#666;text-decoration:none;font-size:20px}
.bot a.on{color:#00ff88}
.bot a span{font-size:10px;display:block;margin-top:2px;font-weight:700}
.empty{text-align:center;padding:50px 20px;color:#666}
.skel{margin:12px 10px;height:110px;border-radius:16px;background:linear-gradient(90deg,#0c0c0c 25%,#171717 50%,#0c0c0c 75%);background-size:200% 100%;animation:sh 1.2s infinite}
@keyframes sh{from{background-position:200% 0}to{background-position:-200% 0}}
#komenSheet{display:none;position:fixed;inset:0;z-index:999;background:rgba(0,0,0,0.7)}
#komenSheet.show{display:block}
.komen-panel{position:absolute;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:525px;background:#121212;border-top-left-radius:18px;border-top-right-radius:18px;max-height:85vh;display:flex;flex-direction:column;border-top:2.5px solid #00ff88;animation:slideUp .3s ease}
@keyframes slideUp{from{transform:translate(-50%,100%)}to{transform:translate(-50%,0)}}
.komen-handle{width:40px;height:4px;background:#333;border-radius:10px;margin:10px auto}
.komen-head{padding:0 16px 14px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #222}
.komen-title{font-weight:900;font-size:20px;flex:1}
.komen-back{font-size:22px;cursor:pointer;padding:4px 8px;display:none}
.komen-close{font-size:22px;padding:6px 10px;cursor:pointer}
.komen-list{flex:1;overflow-y:auto;padding:0;display:flex;flex-direction:column}
.k-item{padding:14px 16px;display:flex;gap:10px}
.k-av{width:36px;height:36px;border-radius:50%;object-fit:cover;flex-shrink:0;background:#222;border:1px solid #333}
.k-body{flex:1;min-width:0}
.k-user{font-size:13px;color:#aaa;display:flex;gap:6px;flex-wrap:wrap;align-items:center}
.k-user b{color:#fff}
.k-text{margin-top:4px;font-size:14.5px;line-height:1.5;color:#f1f1f1;white-space:pre-wrap;word-break:break-word}
.k-actions{margin-top:8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
.k-act{display:flex;gap:6px;align-items:center;font-size:13px;color:#aaa;cursor:pointer;padding:6px 14px;border-radius:20px;border:1px solid #2a2a2a;background:#1e1e1e}
.k-act.loved{background:#ff2d55;color:#fff;border-color:#ff2d55;font-weight:900}
.k-del{color:#ff4444;font-size:12px;cursor:pointer;padding:5px 10px;border-radius:12px;border:1px solid #331111;background:#1a1111;margin-left:auto}
.k-reply-count{margin-top:10px;color:#00ff88;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:6px}
.k-parent{padding:14px 16px;background:#161616;border-bottom:1px solid #222}
.thread-wrap{position:relative;padding-left:0}
.thread-wrap::before{content:"";position:absolute;left:33px;top:0;bottom:20px;width:2px;background:#2e2e2e}
.thread-item{position:relative;padding:14px 16px 14px 54px;display:flex;gap:10px}
.thread-item::before{content:"";position:absolute;left:33px;top:32px;width:20px;height:2px;background:#2e2e2e}
.thread-dot{position:absolute;left:28px;top:31px;width:10px;height:10px;border-radius:50%;background:#00ff88;border:2px solid #121212;z-index:1}
.k-input-bar{padding:10px 12px;border-top:1px solid #222;display:flex;gap:10px;align-items:center;background:#121212}
.k-input{flex:1;background:#222;border:1px solid #333;color:#fff;padding:12px 16px;border-radius:24px;font-size:14px;outline:none}
.k-send{width:40px;height:40px;background:#00ff88;border-radius:50%;display:grid;place-items:center;cursor:pointer;color:#000;font-weight:900;border:0;font-size:18px}
</style></head><body>
<div id=app>
<div class=top><div style="display:flex;gap:10px;align-items:center"><img src="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/main/icon.png" class=logo><div class=brand>RUMAH GADANG AI</div></div><button class=btnLogin id=btnLoginTop onclick="location.href='/akun'">LOGIN</button></div>
<div class=box>
<div class=inputRow>
<input id=tulisIn class=txt placeholder="Tulis disini sanak...">
<button class=btnPlus onclick="document.getElementById('fileIn').click()">+</button>
</div>
<div id=preview><img id=prevImg><span onclick="clearImg()">✕ Hapus</span></div>
<button class=btnKirim onclick="addTulis()">KIRIM</button>
<input type=file id=fileIn accept="image/*" style="display:none">
</div>
<div id=homeFeed><div class=skel></div><div class=skel></div><div class=skel></div></div>
</div>
<div class="bot">
  <a href="/home" class="on">🏠<br><span style="font-size:10px">Home</span></a>
  <a href="/foto">🖼️<br><span style="font-size:10px">Foto</span></a>
  <a href="/video">🎬<br><span style="font-size:10px">Video</span></a>
  <a href="/kantor">🏢<br><span style="font-size:10px">Kantor</span></a>
  <a href="/ai">🤖<br><span style="font-size:10px">AI</span></a>
  <a href="/akun">👤<br><span style="font-size:10px">Akun</span></a>
</div>

<div id=komenSheet onclick="if(event.target.id==='komenSheet') closeKomen()">
<div class=komen-panel>
<div class=komen-handle></div>
<div class=komen-head><span id=backBtn class=komen-back onclick="showKomentar()">←</span><div id=komenTitle class=komen-title>Komentar</div><div class=komen-close onclick="closeKomen()">✕</div></div>
<div id=komenList class=komen-list><div class=empty>Memuat komen...</div></div>
<div class=k-input-bar><img id=kMyAv src="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/main/icon.png" style="width:32px;height:32px;border-radius:50%;object-fit:cover"><input id=kInput class=k-input placeholder="Bagikan pemikiran Anda..."><button class=k-send onclick="sendKomen()">➤</button></div>
</div>
</div>

<script>
if(location.pathname.toLowerCase()==='/home' || location.pathname.toLowerCase()==='/home/'){
  history.replaceState(null,'','/');
  let link=document.querySelector('link[rel="canonical"]');
  if(link) link.href='https://rumahgadang-ai.my.id/';
}

const LOGO_FALLBACK="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/main/icon.png";
const ADMIN_EMAILS=["admin@rumahgadang-ai.my.id","naura@rumahgadang-ai.my.id","defarel@rumahgadang-ai.my.id"];
const PAGE_SIZE=8;
let selectedImg=""; let activeTulisId=""; let activeKomen=[]; let mode="komentar"; let activeParent=null;
let feedOffset=0, feedLoading=false, feedDone=false;

function getEmail(){let e=(localStorage.getItem('rg_email')||"").toLowerCase().trim(); if(e && !e.includes('@')) e=e+'@rumahgadang-ai.my.id'; return e;}
function getName(){return localStorage.getItem('rg_name')|| (getEmail()?getEmail().split('@')[0]:'Dunsanak');}
function getAvatar(){return localStorage.getItem('rg_avatar')||LOGO_FALLBACK;}
function isAdmin(){return ADMIN_EMAILS.includes(getEmail());}
function clearImg(){selectedImg="";document.getElementById('preview').style.display='none';document.getElementById('prevImg').src="";document.getElementById('fileIn').value="";}

function openProfil(email){
  if(!email) return;
  location.href='/akun?profil='+encodeURIComponent(email.toLowerCase().trim());
}

document.getElementById('fileIn').addEventListener('change',function(e){
 let f=e.target.files[0]; if(!f) return;
 let r=new FileReader();
 r.onload=function(ev){
   let img=new Image();
   img.onload=function(){
     let canvas=document.createElement('canvas');
     let maxW=900; let w=img.width,h=img.height;
     if(w>maxW||h>maxW){ if(w>h){h*=maxW/w;w=maxW;} else {w*=maxW/h;h=maxW;} }
     canvas.width=w; canvas.height=h;
     canvas.getContext('2d').drawImage(img,0,0,w,h);
     selectedImg=canvas.toDataURL('image/jpeg',0.65);
     document.getElementById('prevImg').src=selectedImg;
     document.getElementById('preview').style.display='block';
   };
   img.src=ev.target.result;
 };
 r.readAsDataURL(f);
});

function fmtTime(t){let diff=Date.now()-Number(t); if(diff<60000) return "baru"; if(diff<3600000) return Math.floor(diff/60000)+" mnt lalu"; if(diff<86400000) return Math.floor(diff/3600000)+" jam lalu"; if(diff<2592000000) return Math.floor(diff/86400000)+" hr lalu"; if(diff<31536000000) return Math.floor(diff/2592000000)+" bln lalu"; return Math.floor(diff/31536000000)+" thn lalu"; }
function fmtTimeFull(t){let d=new Date(Number(t)||Date.now()); return d.toLocaleString('id-ID',{day:'2-digit',month:'short',hour:'2-digit',minute:'2-digit'});}

// ---- LIKE: update tombol langsung, tanpa reload feed ----
async function likeTulis(id){
  const email=getEmail(); if(!email){ alert("Login dulu Bos!"); location.href="/akun"; return; }
  const btn=document.getElementById('like-btn-'+id);
  if(btn){
    let n=parseInt(btn.innerText.replace(/\\D/g,''))||0;
    let liked=btn.classList.toggle('liked');
    btn.innerText='❤️ '+Math.max(0,n+(liked?1:-1));
  }
  try{
    await fetch("/api/tulis/like",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:String(id),email:email})});
  }catch(e){}
}

function updateKomenBtn(){
  if(!activeTulisId) return;
  const b=document.getElementById('komen-btn-'+activeTulisId);
  if(b) b.innerText='💬 Komen '+activeKomen.length;
}

function openKomen(id){
  activeTulisId=id; mode="komentar"; activeParent=null;
  document.getElementById('kMyAv').src=getAvatar();
  document.getElementById('komenSheet').classList.add('show');
  document.getElementById('komenList').innerHTML='<div class=empty>Memuat...</div>';
  loadKomen(id);
}
function closeKomen(){ document.getElementById('komenSheet').classList.remove('show'); activeTulisId=""; mode="komentar"; activeParent=null; }
function showKomentar(){ mode="komentar"; activeParent=null; renderKomentar(); }

async function fetchKomen(){
  const me=getEmail();
  let r=await fetch("/api/tulis/komen?id="+activeTulisId+"&me="+encodeURIComponent(me)+"&t="+Date.now(),{cache:'no-store'});
  activeKomen=await r.json();
  updateKomenBtn();
}
async function loadKomen(id){ await fetchKomen(); renderKomentar(); }

function renderKomentar(){
  let parents=activeKomen.filter(k=>!k.parent_id||k.parent_id===""||k.parent_id==="null");
  document.getElementById('komenTitle').innerText="Komentar • "+parents.length+" • "+activeKomen.length+" total";
  document.getElementById('backBtn').style.display="none";
  document.getElementById('kInput').placeholder="Bagikan pemikiran Anda...";
  mode="komentar"; activeParent=null;
  let h=document.getElementById('komenList');
  if(!parents.length){ h.innerHTML='<div class=empty>Belum ada komentar. Jadi yang pertama Bos!</div>'; return; }
  h.innerHTML=parents.map(k=>{
    let replyCount=activeKomen.filter(c=>String(c.parent_id)===String(k.id)).length;
    return '<div class=k-item>'+komenInner(k,true,replyCount)+'</div>';
  }).join('');
}

function renderBalasan(parentId){
  let parent=activeKomen.find(k=>String(k.id)===String(parentId)); if(!parent) return;
  activeParent=parent; mode="balasan";
  let children=activeKomen.filter(k=>String(k.parent_id)===String(parentId));
  document.getElementById('komenTitle').innerText="Balasan • "+children.length+" balasan";
  document.getElementById('backBtn').style.display="block";
  document.getElementById('kInput').placeholder="Balas @"+(parent.name||parent.email.split('@')[0])+"...";
  let h=document.getElementById('komenList');
  let parentHtml='<div class=k-parent>'+komenInner(parent,false,children.length)+'</div>';
  let threadHtml='<div class=thread-wrap>'+(children.length?children.map(c=>'<div class=thread-item><div class=thread-dot></div>'+komenInner(c,true,0)+'</div>').join(''):'<div class=empty style="padding:18px">Belum ada balasan</div>')+'</div>';
  h.innerHTML=parentHtml+threadHtml;
}

function komenInner(k, showBalas, replyCount){
  let me=getEmail().toLowerCase();
  let email=k.email||'';
  let name=k.name||email.split('@')[0]||'Dunsanak';
  let pic=k.picture||LOGO_FALLBACK;
  let time=fmtTime(k.time||Date.now());
  let text=(k.text||'').replace(/</g,'&lt;');
  let loved=k.isLiked?" loved":"";
  let isOwner=email.toLowerCase()===me;
  let canDel=isOwner||isAdmin();
  let del=canDel?'<span class=k-del onclick="hapusKomen(\\''+k.id+'\\')">🗑️ Hapus</span>':'';
  let balas=showBalas?'<div class=k-act onclick="handleBalas(\\''+k.id+'\\',\\''+name+'\\')"><span>💬</span><span>Balas</span></div>':'';
  let replyInfo='';
  if(replyCount>0 && showBalas){
    replyInfo='<div class=k-reply-count onclick="renderBalasan(\\''+k.id+'\\')">↳ '+replyCount+' balasan • Lihat balasan</div>';
  }
  return '<img class=k-av src="'+pic+'" onclick="openProfil(\\''+email+'\\')" onerror="this.src=\\''+LOGO_FALLBACK+'\\'"><div class=k-body><div class=k-user><b onclick="openProfil(\\''+email+'\\')" style="cursor:pointer">@'+name+'</b><span> • '+time+'</span></div><div class=k-text>'+text+'</div><div class=k-actions><div class="k-act'+loved+'" onclick="loveKomen(\\''+k.id+'\\')"><span>❤️</span><span>'+(k.likes>0?k.likes:'Love')+'</span></div>'+balas+del+'</div>'+replyInfo+'</div>';
}

function handleBalas(komenId, name){
  renderBalasan(komenId);
  document.getElementById('kInput').value="@"+name+" ";
  document.getElementById('kInput').focus();
}

async function loveKomen(komen_id){
  const email=getEmail(); if(!email){ alert("Login dulu Bos!"); return; }
  await fetch("/api/tulis/komen/like",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({komen_id:String(komen_id),email:email})});
  await fetchKomen();
  if(mode==="komentar") renderKomentar(); else renderBalasan(activeParent.id);
}

async function hapusKomen(komen_id){
  if(!confirm("Hapus komen ini Bos?")) return;
  const email=getEmail(); if(!email) return;
  let res=await fetch("/api/tulis/komen/delete",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:komen_id,email:email})});
  let j=await res.json().catch(()=>({ok:false}));
  if(!j.ok){ alert(j.error||"Gagal hapus"); return; }
  await fetchKomen();
  if(mode==="komentar") renderKomentar();
  else { if(activeParent && String(activeParent.id)===String(komen_id)) showKomentar(); else renderBalasan(activeParent.id); }
}

async function sendKomen(){
  let input=document.getElementById('kInput'); let text=input.value.trim(); if(!text) return;
  const email=getEmail(); if(!email){ alert("Login dulu Bos!"); location.href="/akun"; return; }
  input.value=""; let parent_id=mode==="balasan"&&activeParent?String(activeParent.id):"";
  await fetch("/api/tulis/komen",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id:String(activeTulisId),email:email,text:text,name:getName(),picture:getAvatar(),parent_id:parent_id})});
  await fetchKomen();
  if(mode==="komentar") renderKomentar(); else renderBalasan(activeParent.id);
}
document.getElementById('kInput').addEventListener('keydown',e=>{ if(e.key==='Enter') sendKomen(); });

// ---- FEED BERTAHAP: 8 postingan dulu, sisanya otomatis saat scroll ----
function renderPost(x){
  let text=x.text||x.isi||x.judul||'';
  let name=x.name||(x.email||'').split('@')[0]||'Dunsanak';
  let email=x.user_email||x.email||'';
  let pic=x.picture||LOGO_FALLBACK;
  let time=x.time||x.created_at||Date.now();
  let likedClass=x.isLiked?" liked":"";
  let img='';
  if(x.has_img) img='<div class=post-img><img src="/api/tulis/img?id='+x.id+'" loading=lazy decoding=async></div>';
  else if(x.tulisImg||x.img) img='<div class=post-img><img src="'+(x.tulisImg||x.img)+'" loading=lazy decoding=async></div>';
  return '<div class=post id="post-'+x.id+'"><img class=post-av src="'+pic+'" loading=lazy onclick="openProfil(\\''+email+'\\')" onerror="this.src=\\''+LOGO_FALLBACK+'\\'"><div class=post-body><div><span class=post-name onclick="openProfil(\\''+email+'\\')">'+name+'</span><span class=post-email>'+email+'</span><span class=post-time> • '+fmtTimeFull(time)+'</span></div><div class=post-text>'+text.replace(/</g,'&lt;')+'</div>'+img+'<div class=like-bar><button id="like-btn-'+x.id+'" class="btn-like'+likedClass+'" onclick="likeTulis(\\''+x.id+'\\')">❤️ '+(x.likes||0)+'</button><button id="komen-btn-'+x.id+'" class=btn-like onclick="openKomen(\\''+x.id+'\\')">💬 Komen '+(x.komen_count||0)+'</button>'+(isAdmin()?'<button class=del onclick="hapusPost('+x.id+')">HAPUS</button>':'')+'</div></div></div>';
}

const feedObserver=new IntersectionObserver(es=>{
  if(es[0].isIntersecting && !feedDone && !feedLoading) loadTulis(false);
},{rootMargin:'500px'});

async function loadTulis(reset=true){
  if(feedLoading) return; feedLoading=true;
  const me=getEmail();
  if(me) document.getElementById('btnLoginTop').innerText=me.split('@')[0].toUpperCase().slice(0,8);
  const h=document.getElementById('homeFeed');
  if(reset){feedOffset=0;feedDone=false;}
  try{
    let r=await fetch('/api/tulis?limit='+PAGE_SIZE+'&offset='+feedOffset+'&me='+encodeURIComponent(me));
    let d=await r.json(); let list=Array.isArray(d)?d:(d.results||[]);
    // jaga-jaga kalau server lama belum paginasi: potong di sini
    if(list.length>PAGE_SIZE) list=list.slice(0,PAGE_SIZE);
    if(reset) h.innerHTML='';
    let old=document.getElementById('feedSentinel'); if(old) old.remove();
    if(!list.length && reset){ h.innerHTML='<div class=empty>Belum ada tulisan Bos</div>'; feedDone=true; feedLoading=false; return; }
    h.insertAdjacentHTML('beforeend',list.map(renderPost).join(''));
    feedOffset+=list.length;
    if(list.length<PAGE_SIZE){ feedDone=true; }
    else{
      h.insertAdjacentHTML('beforeend','<div id=feedSentinel class=skel></div>');
      feedObserver.observe(document.getElementById('feedSentinel'));
    }
  }catch(e){
    if(reset) h.innerHTML='<div class=empty>Error: '+e.message+'</div>';
  }
  feedLoading=false;
}

async function addTulis(){
 let txt=document.getElementById('tulisIn').value.trim(); if(!txt&&!selectedImg){alert("Tulis dulu sanak!");return;}
 let btn=document.querySelector('.btnKirim');btn.innerText="MENGIRIM...";btn.disabled=true;
 try{
  let email=getEmail()||'anon@rumahgadang-ai.my.id'; if(!email.includes('@'))email=email+'@rumahgadang-ai.my.id';
  let payload={text:txt,email:email,user_email:email,name:getName(),picture:getAvatar(),tulisImg:selectedImg,isi:txt,img:selectedImg};
  let r=await fetch('/api/tulis/add',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
  let j=await r.json(); if(j.ok===false)throw new Error(j.error||'Gagal');
  document.getElementById('tulisIn').value='';clearImg();
  feedLoading=false; await loadTulis(true);
 }catch(e){alert("Gagal Bos: "+e.message);}
 btn.innerText="KIRIM";btn.disabled=false;
}

async function hapusPost(id){
  if(!confirm("Hapus Bos?"))return;
  await fetch('/api/tulis/delete',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id})});
  let el=document.getElementById('post-'+id); if(el) el.remove();
}
loadTulis();
<\/script></body></html>
`;

export default HOME_HTML;
