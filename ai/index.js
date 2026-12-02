// file: ./ai/index.js - versi perbaikan (layout bubble, suara, avatar, anti-injeksi)
// Avatar dari HF: https://huggingface.co/spaces/Defarel/Rumah-Gadang-AI/resolve/main/avatar_chat_ai.glb
// CATATAN: file ini adalah template literal. Jangan pakai backtick atau dollar-kurung-kurawal di dalam HTML/JS,
// dan tulis backslash sebagai dua backslash.
export const AI_HTML = `<!DOCTYPE html>
<html><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Rumah Gadang AI - AI Assistant</title>
<link rel="icon" href="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/main/aset/logo_RG_asisten.png">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{background:#000;color:#fff;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Helvetica,Arial,sans-serif}
#app{max-width:520px;margin:0 auto;background:#000;height:100vh;height:100dvh;position:relative;overflow:hidden;border-left:2px solid #00ff88;border-right:2px solid #00ff88;box-shadow:0 0 12px rgba(0,255,136,0.6);display:flex;flex-direction:column}
.bg-container{position:absolute;top:0;left:0;width:100%;height:100%;z-index:1}
.bg-container img{width:100%;height:100%;object-fit:cover;display:block}
.overlay-dark{position:absolute;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.45);z-index:2}
.top-bar{position:absolute;top:0;left:0;width:100%;padding:16px;display:flex;justify-content:space-between;align-items:center;z-index:10}
.app-title{font-size:18px;font-weight:900;color:#fff;text-shadow:0 2px 4px rgba(0,0,0,0.8)}
.chat-container{position:relative;z-index:5;flex:1;overflow-y:auto;padding:70px 16px 170px 16px;display:flex;flex-direction:column;gap:12px;scroll-behavior:smooth}
.chat-bubble{max-width:85%;padding:12px 16px;border-radius:18px;font-size:14px;line-height:1.4;word-wrap:break-word;backdrop-filter:blur(6px);white-space:pre-wrap}
.chat-bubble.user{background:rgba(0,255,136,0.85);color:#000;font-weight:600;border-bottom-right-radius:4px;box-shadow:0 0 10px rgba(0,255,136,0.4)}
.chat-bubble.ai{background:rgba(20,20,20,0.85);color:#fff;border:1px solid #00ff88;border-bottom-left-radius:4px;box-shadow:0 0 10px rgba(0,0,0,0.6)}
.chat-bubble.ai.error{border-color:#ff4444;background:rgba(40,10,10,0.9)}
.chat-bubble.ai img{max-width:100%;border-radius:12px;margin-top:8px;display:block;cursor:zoom-in}
.chat-bubble.ai a{color:#00ff88}
.bubble-actions{margin-top:8px;display:flex;gap:8px}
.speak-btn{background:rgba(0,255,136,.15);border:1px solid #00ff88;color:#00ff88;padding:6px 12px;border-radius:20px;font-size:12px;font-weight:700;cursor:pointer}
.speak-btn.playing{background:#00ff88;color:#000}
.bottom-chat-bar{position:absolute;bottom:125px;left:0;width:100%;padding:12px 16px;display:flex;gap:10px;z-index:10;background:linear-gradient(to top, rgba(0,0,0,0.95), transparent)}
.chat-input{flex:1;background:rgba(20,20,20,0.85);border:1px solid #333;border-radius:16px;padding:14px 16px;color:#fff;font-size:14px;outline:none;backdrop-filter:blur(6px)}
.chat-input:focus{border-color:#00ff88}
.chat-input:disabled{opacity:0.6}
.chat-input::placeholder{color:#aaa}
.btn-kirim{background:#00ff88;color:#000;border:none;padding:0 20px;border-radius:16px;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 0 10px rgba(0,255,136,0.6);display:grid;place-items:center}
.btn-kirim:disabled{background:#555;color:#888;cursor:not-allowed;box-shadow:none}
#robotBtn{position:absolute;bottom:215px;right:16px;width:68px;height:68px;border-radius:50%;background:#fff;border:3px solid #00ff88;cursor:pointer;z-index:20;box-shadow:0 0 18px rgba(0,255,136,.9);display:grid;place-items:center;overflow:hidden;padding:0}
#robotBtn img{width:100%;height:100%;object-fit:cover;display:block}
#robotBtn.aktif{border-color:#ff4444;animation:blink 1s infinite}
@keyframes blink{50%{opacity:.7}}
#robotDot{position:absolute;top:-4px;right:-4px;width:16px;height:16px;border-radius:50%;background:#00ff88;border:2px solid #000;display:none}
#robotDot.on{display:block}

/* Menu RG AI Full Kolom */
#robotPanel{position:absolute;top:56px;bottom:62px;left:0;right:0;width:100%;max-height:none;overflow-y:auto;background:rgba(10,10,10,.98);border-top:2px solid #00ff88;border-bottom:2px solid #00ff88;border-radius:20px 20px 0 0;padding:18px 16px 24px;z-index:30;display:none;box-shadow:0 0 24px rgba(0,255,136,.35)}
#robotPanel.open{display:flex;flex-direction:column}
#avatarBox{width:100%; height:260px; background:#000; border:2px solid #00ff88; border-radius:16px; display:none; overflow:hidden; margin-bottom:10px; position:relative}
#avatarBox canvas{width:100%!important; height:100%!important; display:block}
#avatarLabel{position:absolute; top:8px; left:10px; font-size:11px; background:rgba(0,0,0,.6); padding:4px 10px; border-radius:20px; border:1px solid #00ff88; color:#00ff88; font-weight:700; z-index:2}
#fullAvatar{position:fixed; inset:0; background:#000; z-index:9990; display:none; flex-direction:column}
#fullAvatar.open{display:flex}
#fullAvatar canvas{width:100%!important; height:100%!important; display:block}
#faTop{position:absolute; top:14px; left:0; width:100%; display:flex; justify-content:space-between; align-items:center; padding:0 16px; z-index:10}
#faLabel{background:rgba(0,0,0,.7); border:1px solid #00ff88; color:#00ff88; padding:8px 14px; border-radius:20px; font-size:13px; font-weight:700}
#faClose{background:#ff4444; color:#fff; border:none; width:42px; height:42px; border-radius:50%; font-size:20px; font-weight:900; cursor:pointer}
#faBottom{position:absolute; bottom:0; left:0; width:100%; padding:20px 16px 30px; text-align:center; background:linear-gradient(to top, rgba(0,0,0,.95), transparent); z-index:10}
#faStatus{color:#00ff88; font-size:14px; font-weight:700; margin-bottom:12px}
#faStopBtn{width:100%; max-width:400px; background:#ff4444; color:#fff; border:none; padding:16px; border-radius:28px; font-size:16px; font-weight:900; cursor:pointer}
.rp-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;width:100%}
.rp-head b{font-size:17px}
.rp-close{background:#222;color:#fff;border:1px solid #555;width:34px;height:34px;border-radius:50%;font-size:16px;cursor:pointer;flex-shrink:0}
.rp-logo{width:76px;height:76px;border-radius:50%;border:2px solid #00ff88;object-fit:cover;display:block;margin:0 auto 10px;background:#fff;flex-shrink:0}
.rp-row{display:flex;justify-content:space-between;align-items:center;padding:14px 0;border-bottom:1px solid #222;gap:12px;width:100%}
.rp-row:last-of-type{border-bottom:none}
.rp-row > div:first-child,.rp-row > span{flex:1;min-width:0;font-size:14px;font-weight:700}
.rp-row small{display:block;font-size:11px;opacity:.65;font-weight:400;margin-top:3px;line-height:1.35}
.rp-toggle{background:#333;color:#fff;border:1px solid #555;padding:9px 16px;border-radius:20px;font-size:13px;font-weight:900;cursor:pointer;min-width:74px;flex-shrink:0}
.rp-toggle.on{background:#00ff88;color:#000;border-color:#00ff88}
.rp-select{flex:1;max-width:210px;background:#222;border:1px solid #00ff88;color:#fff;padding:10px 12px;border-radius:12px;font-size:12px;outline:none}
.rp-mode{display:flex;gap:8px;flex-shrink:0}
.rp-mode button{background:#222;color:#fff;border:1px solid #555;padding:9px 14px;border-radius:20px;font-size:13px;font-weight:900;cursor:pointer}
.rp-mode button.on{background:#00ff88;color:#000;border-color:#00ff88}
#pilihTop{position:absolute;top:0;left:0;width:100%;padding:16px;display:none;grid-template-columns:80px 1fr 80px;align-items:center;z-index:40;background:rgba(0,0,0,.92);border-bottom:1px solid #00ff88}
#pilihTop b{text-align:center;font-size:16px}
#pilihTop button{background:none;border:none;color:#00ff88;font-size:15px;font-weight:900;cursor:pointer;text-align:left}
#pilihBar{position:absolute;bottom:125px;left:0;width:100%;padding:12px 16px;display:none;z-index:40;background:linear-gradient(to top, rgba(0,0,0,0.95), transparent)}
#pilihHapusBtn{width:100%;background:#ff4444;color:#fff;border:none;padding:16px;border-radius:28px;font-size:16px;font-weight:900;cursor:pointer;box-shadow:0 0 12px rgba(255,68,68,.6)}
#pilihHapusBtn:disabled{background:#555;color:#999;box-shadow:none;cursor:not-allowed}
.mode-pilih #pilihTop{display:grid}
.mode-pilih #pilihBar{display:block}
.mode-pilih .bottom-chat-bar,.mode-pilih #robotBtn,.mode-pilih #robotPanel{display:none!important}
.mode-pilih .chat-bubble *{pointer-events:none}
.mode-pilih .chat-bubble{max-width:calc(100% - 40px)}
.pilih-row{display:flex;align-items:center;gap:10px;width:100%}
.pilih-row.user-row{justify-content:flex-end}
.pilih-row.ai-row{justify-content:flex-start}
.mode-pilih .pilih-row{cursor:pointer}
.pilih-circle{display:none;width:28px;height:28px;border-radius:50%;border:2px solid #fff;flex-shrink:0;place-items:center;font-size:16px;font-weight:900;color:#000;background:rgba(0,0,0,.4)}
.mode-pilih .pilih-circle{display:grid}
.pilih-row.dipilih .pilih-circle{background:#00ff88;border-color:#00ff88}
.rp-big{width:100%;background:#00ff88;color:#000;border:none;padding:15px;border-radius:16px;font-size:15px;font-weight:900;cursor:pointer;margin-top:auto;flex-shrink:0}
.rp-big.stop{background:#ff4444;color:#fff}
.rp-status{text-align:center;font-size:12px;margin-top:10px;min-height:16px;color:#00ff88;flex-shrink:0}
.bot{position:fixed;bottom:0;left:50%;transform:translateX(-50%);width:100%;max-width:520px;background:#000;border-top:2px solid #00ff88;display:flex;z-index:99}
.bot a{flex:1;text-align:center;padding:10px 0;color:#666;text-decoration:none;font-size:20px}
.bot a.on{color:#00ff88}
.bot a img{width:22px;height:22px;border-radius:50%;object-fit:cover;display:block;margin:0 auto}
#lightbox{position:fixed;inset:0;background:rgba(0,0,0,0.96);z-index:9999;display:none;flex-direction:column}
#lightbox.open{display:flex}
.lb-top{display:flex;justify-content:space-between;align-items:center;padding:14px 16px;gap:10px}
.lb-title{font-size:13px;font-weight:700;opacity:0.9;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1}
.lb-actions{display:flex;gap:8px;flex-shrink:0}
.lb-btn{background:#00ff88;color:#000;border:none;padding:9px 14px;border-radius:20px;font-size:13px;font-weight:900;cursor:pointer}
.lb-btn.close{background:#222;color:#fff;border:1px solid #555}
.lb-body{flex:1;display:flex;align-items:center;justify-content:center;padding:8px 12px 16px;overflow:hidden}
.lb-body img{max-width:100%;max-height:100%;object-fit:contain;border-radius:12px;touch-action:pinch-zoom}
.lb-hint{text-align:center;font-size:11px;opacity:0.6;padding:0 0 12px}
</style>
</head>
<body>
<div id="app">
  <audio id="bgMusic" src="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/19966ec207201871dcc41fb70cbe82365d42d07d/ai/RumahGadangV1.m4a" loop preload="none"></audio>
  <audio id="voiceAudio" style="display:none"></audio>
  <div class="bg-container">
    <img src="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/b1cf285a7cc7b1fb782a1de136685f108adec877/ai/RumahGadangAI1.jpg" alt="Rumah Gadang AI Background">
    <div class="overlay-dark"></div>
  </div>
  <div class="top-bar"><div class="app-title">Rumah Gadang AI</div></div>
  <div class="chat-container" id="chatBox"></div>
  <button id="robotBtn" onclick="toggleRobotPanel()"><img src="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/main/aset/logo_RG_asisten.png" alt="RG Asisten"><span id="robotDot"></span></button>
  <div id="robotPanel">
    <img class="rp-logo" src="https://raw.githubusercontent.com/Defarel/Rumah-gadang-AI/main/aset/logo_RG_asisten.png" alt="RG Asisten">
    <div class="rp-head"><b>Asisten Rumah Gadang</b><button class="rp-close" onclick="toggleRobotPanel()">✕</button></div>
    <div id="avatarBox"><div id="avatarLabel">● Uni RG - Lagi Dengerin...</div></div>
    <div class="rp-row">
      <div>🎵 RG Musik<small>Lagu OFF dulu. Klik ON baru bunyi.</small></div>
      <button class="rp-toggle" id="musikToggle" onclick="toggleMusikPanel()">OFF</button>
    </div>
    <div class="rp-row">
      <div>🔊 Otomatis Bicara<small>AI langsung jawab pakai suara.</small></div>
      <button class="rp-toggle on" id="autoToggle" onclick="toggleAutoSpeak()">ON</button>
    </div>
    <div class="rp-row">
      <div>🎙️ Nama Suara</div>
      <select class="rp-select" id="voiceSelect"><option value="21m00Tcm4TlvDq8ikWAM">Loading...</option></select>
    </div>
    <div class="rp-row">
      <div>🗣️ Mode Bicara<small>Otomatis: diem 2 dtk -> AI balas.<br>Manual: klik bicara / klik berhenti.</small></div>
      <div class="rp-mode">
        <button id="modeOtomatisBtn" class="on" onclick="setMode('otomatis')">Otomatis</button>
        <button id="modeManualBtn" onclick="setMode('manual')">Manual</button>
      </div>
    </div>
    <div class="rp-row">
      <div>🗑️ Hapus Chat<small>Pilih pesan, lalu hapus.</small></div>
      <button class="rp-toggle" onclick="mulaiPilih()">Pilih</button>
    </div>
    <button class="rp-big" id="bicaraBigBtn" onclick="klikBicaraUtama()">🎤 Klik Bicara</button>
    <div class="rp-status" id="rpStatus">Robot siap. Otomatis Bicara ON. Pilih mode, lalu Klik Bicara.</div>
  </div>
  <div id="pilihTop"><button onclick="keluarPilih()">Batal</button><b>Pilih Pesan</b><span></span></div>
  <div id="pilihBar"><button id="pilihHapusBtn" onclick="hapusTerpilih()" disabled>Hapus</button></div>
  <div class="bottom-chat-bar">
    <input type="text" id="userInput" class="chat-input" placeholder="Tanya atau gambarkan sesuatu..." onkeypress="handleKeyPress(event)">
    <button class="btn-kirim" id="sendBtn" onclick="handleSend()">⬆️</button>
  </div>
</div>
<div id="fullAvatar">
  <div id="faTop"><div id="faLabel">● Uni RG - Lagi Dengerin...</div><button id="faClose" onclick="klikBicaraUtama()">✕</button></div>
  <div id="fullAvatarBox" style="flex:1; width:100%; position:relative;"></div>
  <div id="faBottom"><div id="faStatus">🎤 Ngomong aja, diem 2 detik AI langsung jawab...</div><button id="faStopBtn" onclick="klikBicaraUtama()">⏹️ Klik OFF - Berhenti</button></div>
</div>
<div id="lightbox">
  <div class="lb-top">
    <div class="lb-title" id="lbTitle">Gambar dari Admin</div>
    <div class="lb-actions">
      <button class="lb-btn" onclick="downloadGambar()">⬇ Download</button>
      <button class="lb-btn close" onclick="tutupGambar()">✕ Tutup</button>
    </div>
  </div>
  <div class="lb-body" onclick="tutupGambar()"><img id="lbImg" src="" alt="Gambar full" onclick="event.stopPropagation()"></div>
  <div class="lb-hint">rumah gadang AI</div>
</div>
<div class="bot">
  <a href="/">🏠<br><span style="font-size:10px">Home</span></a>
  <a href="/foto">🖼️<br><span style="font-size:10px">Foto</span></a>
  <a href="/video">🎬<br><span style="font-size:10px">Video</span></a>
  <a href="/kantor">🏢<br><span style="font-size:10px">Kantor</span></a>
  <a href="/ai" class="on">🤖<br><span style="font-size:10px">AI</span></a>
  <a href="/akun">👤<br><span style="font-size:10px">Akun</span></a>
</div>
<script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
<script src="https://cdn.jsdelivr.net/npm/three@0.128.0/examples/js/loaders/GLTFLoader.js"></script>
<script>
const audio = document.getElementById('bgMusic');
const voiceAudio = document.getElementById('voiceAudio');
const SILENT_WAV = 'data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA';
let sedangKirim = false;
let gambarAktif = '';
let judulAktif = 'Gambar dari Admin';
let lightboxKebuka = false;
let autoSpeak = true;
let modeBicara = 'otomatis';
let musikOn = false;
let sedangBicara = false;
let sedangNgomongAI = false;
let sedangBicaraModeAktif = false;
let mediaRecorder = null;
let rekamanChunks = [];
let modeStop = 'kirim';
let audioCtx = null, analyser = null, micStream = null, rafId = null;
let pilihAktif = false;
let audioTerbuka = false;

function siapkanAvatarCepat(){
  const box = document.getElementById('fullAvatarBox');
  if(box && typeof THREE !== 'undefined'){
    initRenderer(box);
    muatModelAvatar();
    if(!av.raf) loopAvatar();
  }
}

document.addEventListener('DOMContentLoaded', () => {
  loadVoices();
  muatRiwayat();
  jadwalHapusTengahMalam();
  siapkanAvatarCepat();
});
window.addEventListener('load', () => {
  siapkanAvatarCepat();
});

function setStatus(t){ document.getElementById('rpStatus').textContent = t; const fa = document.getElementById('faStatus'); if(fa) fa.textContent = t; }
function toggleRobotPanel(){ document.getElementById('robotPanel').classList.toggle('open'); }
function bukaKunciAudio(){
  if(audioTerbuka) return;
  audioTerbuka = true;
  try{
    voiceAudio.src = SILENT_WAV;
    const p = voiceAudio.play();
    if(p && p.catch) p.catch(()=>{});
  }catch(e){}
}
function toggleMusikPanel(){
  musikOn = !musikOn;
  const btn = document.getElementById('musikToggle');
  btn.textContent = musikOn ? 'ON' : 'OFF';
  btn.classList.toggle('on', musikOn);
  if(musikOn){ if(!sedangNgomongAI) audio.play().catch(()=>{}); setStatus('🎵 Musik ON.'); }
  else { audio.pause(); setStatus('🎵 Musik OFF.'); }
}
function toggleAutoSpeak(){
  autoSpeak = !autoSpeak;
  const btn = document.getElementById('autoToggle');
  btn.textContent = autoSpeak ? 'ON' : 'OFF';
  btn.classList.toggle('on', autoSpeak);
  setStatus(autoSpeak ? '🔊 Otomatis Bicara ON. AI akan jawab pakai suara.' : '🔊 Otomatis Bicara OFF.');
}
function setMode(m){
  modeBicara = m;
  document.getElementById('modeOtomatisBtn').classList.toggle('on', m==='otomatis');
  document.getElementById('modeManualBtn').classList.toggle('on', m==='manual');
  setStatus(m==='otomatis' ? 'Mode Otomatis: ngomong aja, diem -> AI balas.' : 'Mode Manual: Klik Bicara, ngomong, Klik Berhenti.');
  if(sedangBicara) stopRekam('buang');
}
function getVoiceId(){
  const sel = document.getElementById('voiceSelect');
  return sel ? sel.value : '21m00Tcm4TlvDq8ikWAM';
}
async function loadVoices(){
  const sel = document.getElementById('voiceSelect');
  const namaBaru = {
    "Harry": "Uda Haris - Cowok Tegas",
    "Liam": "Uda Liam - Cowok Semangat",
    "Alice": "Uni Alis - Cewek Jelas",
    "Matilda": "Uni Tilda - Cewek Pintar",
    "Will": "Uda Will - Cowok Santai",
    "Jessica": "Uni Jessi - Cewek Ceria",
    "Eric": "Uda Erik - Cowok Halus",
    "Bella": "Uni Bela - Cewek Lembut",
    "Chris": "Uda Kris - Cowok Ramah",
    "Brian": "Uda Brian - Cowok Dalam",
    "Daniel": "Uda Daniel - Cowok Penyiar",
    "Lily": "Uni Lily - Cewek Halus",
    "Adam": "Uda Adam - Cowok Tegas",
    "Rachel": "Uni Rachel - Cewek Jernih"
  };
  try{
    const r = await fetch('/api/voices');
    const d = await r.json();
    if(d.ok && d.voices && d.voices.length){
      sel.innerHTML = '';
      d.voices.slice(0,20).forEach(v=>{
        const o = document.createElement('option');
        o.value = v.voice_id;
        o.textContent = namaBaru[v.name] || v.name;
        sel.appendChild(o);
      });
    }
  }catch(e){
    sel.innerHTML = '<option value="21m00Tcm4TlvDq8ikWAM">Uni Rachel - Cewek Jernih</option><option value="pNInz6obpgDQGcFmaJgB">Uda Adam - Cowok Tegas</option>';
  }
}

let av = {
  scene:null, camera:null, renderer:null, model:null,
  raf:0, rendererSiap:false, modelMuat:false, modelSiap:false,
  mouthMeshes:[], jawBone:null, headBone:null,
  focusTarget:new THREE.Vector3(0, 1.32, 0),
  focusCamPos:new THREE.Vector3(0, 1.34, 1.45)
};
let lagiNgomongAvatar = false;

function setLabelAvatar(t){
  const l = document.getElementById('avatarLabel');
  if(l) l.textContent = t;
  const fa = document.getElementById('faLabel');
  if(fa) fa.textContent = t;
}

function aturKameraSetengahBadan(){
  if(!av.camera) return;
  av.camera.position.copy(av.focusCamPos);
  av.camera.lookAt(av.focusTarget);
  av.camera.updateProjectionMatrix();
}

function kalibrasiSetengahBadan(){
  if(!av.model) return;
  av.model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(av.model);
  if(box.isEmpty()) return;
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const yBawah = box.min.y + size.y * 0.45;
  const yAtas = box.max.y + size.y * 0.06;
  const yTengah = (yBawah + yAtas) * 0.5;
  const tinggiFokus = Math.max(0.45, yAtas - yBawah);

  const fovRad = (av.camera ? av.camera.fov : 35) * Math.PI / 180;
  const jarak = (tinggiFokus * 0.65) / Math.tan(fovRad / 2);

  av.focusTarget.set(center.x, yTengah, center.z);
  av.focusCamPos.set(center.x, yTengah + tinggiFokus * 0.04, center.z + Math.max(0.8, jarak));
  aturKameraSetengahBadan();
}

function turuninTanganAvatar(model){
  const rightUpper = [];
  const leftUpper = [];
  const rightFore = [];
  const leftFore = [];

  model.traverse((o)=>{
    if(!o.isBone) return;
    const raw = o.name || '';
    const n = raw.toLowerCase();
    const isRight = /(^|[^a-z])(r|right|kanan)([^a-z]|$)/i.test(raw) || n.includes('right') || n.includes('_r') || n.includes('.r');
    const isLeft = /(^|[^a-z])(l|left|kiri)([^a-z]|$)/i.test(raw) || n.includes('left') || n.includes('_l') || n.includes('.l');
    const isFore = n.includes('fore') || n.includes('lowerarm') || n.includes('elbow') || n.includes('hand');
    const isArm = n.includes('arm') || n.includes('shoulder') || n.includes('clavicle');

    if(!isArm) return;
    if(isFore){
      if(isRight) rightFore.push(o);
      else if(isLeft) leftFore.push(o);
    } else {
      if(isRight) rightUpper.push(o);
      else if(isLeft) leftUpper.push(o);
    }
  });

  // Turunkan lengan atas dari posisi T-pose / terangkat ke samping badan
  rightUpper.forEach((b)=>{
    b.rotation.x = 0.25;
    b.rotation.y = 0;
    b.rotation.z = -1.15;
  });
  leftUpper.forEach((b)=>{
    b.rotation.x = 0.25;
    b.rotation.y = 0;
    b.rotation.z = 1.15;
  });

  // Tekuk sedikit lengan bawah ke depan agar natural
  rightFore.forEach((b)=>{
    b.rotation.x = -0.35;
    b.rotation.y = 0;
    b.rotation.z = -0.15;
  });
  leftFore.forEach((b)=>{
    b.rotation.x = -0.35;
    b.rotation.y = 0;
    b.rotation.z = 0.15;
  });
}

function initRenderer(box){
  if(av.rendererSiap){
    if(box && av.renderer && av.renderer.domElement.parentNode !== box) box.appendChild(av.renderer.domElement);
    if(box && box.clientWidth && box.clientHeight){
      av.renderer.setSize(box.clientWidth, box.clientHeight);
      av.camera.aspect = box.clientWidth / box.clientHeight;
      aturKameraSetengahBadan();
    }
    return true;
  }
  if(typeof THREE === 'undefined' || !THREE.GLTFLoader){ setLabelAvatar('● Avatar gagal dimuat'); return false; }
  const h = (box && box.clientHeight) ? box.clientHeight : 360;
  const w = (box && box.clientWidth) ? box.clientWidth : 360;
  av.scene = new THREE.Scene();
  av.camera = new THREE.PerspectiveCamera(35, w/h, 0.05, 100);
  aturKameraSetengahBadan();
  av.renderer = new THREE.WebGLRenderer({antialias:true, alpha:true, powerPreference:'high-performance'});
  av.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  av.renderer.setSize(w, h);
  if(THREE.sRGBEncoding) av.renderer.outputEncoding = THREE.sRGBEncoding;
  box.appendChild(av.renderer.domElement);
  av.scene.add(new THREE.AmbientLight(0xffffff, 1.0));
  const lampuDepan = new THREE.DirectionalLight(0xffffff, 1.25);
  lampuDepan.position.set(0.8, 2.0, 2.5);
  av.scene.add(lampuDepan);
  const lampuAksen = new THREE.DirectionalLight(0x88ffcf, 0.45);
  lampuAksen.position.set(-1.5, 1.2, 1.5);
  av.scene.add(lampuAksen);
  av.rendererSiap = true;
  return true;
}

function muatModelAvatar(){
  if(av.modelMuat || av.modelSiap) return;
  av.modelMuat = true;
  if(typeof THREE === 'undefined' || !THREE.GLTFLoader){ av.modelMuat = false; return; }
  setLabelAvatar('● Uni RG - Memuat avatar...');
  const loader = new THREE.GLTFLoader();
  loader.load('https://huggingface.co/spaces/Defarel/Rumah-Gadang-AI/resolve/main/avatar_chat_ai.glb', function(gltf){
    av.model = gltf.scene;
    av.model.position.set(0, 0, 0);
    av.model.scale.set(1, 1, 1);
    av.mouthMeshes = [];
    av.jawBone = null;
    av.headBone = null;

    av.model.traverse((o)=>{
      if(o.isBone){
        const n = (o.name || '').toLowerCase();
        if(!av.jawBone && (n.includes('jaw') || n.includes('chin') || n.includes('mouth'))) av.jawBone = o;
        if(!av.headBone && (n.includes('head') || n.includes('neck'))) av.headBone = o;
      }
      if(o.isMesh && o.morphTargetDictionary && o.morphTargetInfluences){
        const keys = Object.keys(o.morphTargetDictionary);
        // Hanya ambil mesh yang punya blendshape mulut/rahang agar tidak memicu morph wajah ganda
        if(keys.some(k => /(jaw|mouth|viseme|lip|aa|oh|ee|open)/i.test(k))){
          av.mouthMeshes.push(o);
        }
      }
    });

    turuninTanganAvatar(av.model);
    av.scene.add(av.model);
    kalibrasiSetengahBadan();
    av.modelSiap = true;
    av.modelMuat = false;
    setLabelAvatar(lagiNgomongAvatar ? '● Uni RG - Lagi Ngomong...' : '● Uni RG - Lagi Dengerin...');
  }, undefined, function(){
    av.modelMuat = false;
    setLabelAvatar('● Avatar gagal dimuat');
  });
}

function terapkanGerakMulut(buka){
  // Hanya gerakkan morph target khusus buka mulut/rahang agar wajah tidak dobel
  const polaMulut = /^(jawopen|mouthopen|mouth_open|jaw_open|viseme_aa|viseme_a|viseme_o|viseme_e|a|aa)$/i;
  av.mouthMeshes.forEach((m)=>{
    const dict = m.morphTargetDictionary;
    const inf = m.morphTargetInfluences;
    if(!dict || !inf) return;
    for(let k in dict){
      const idx = dict[k];
      if(polaMulut.test(k.trim())){
        if(/viseme_o|oh/i.test(k)) inf[idx] = buka * 0.4;
        else if(/viseme_e|ee/i.test(k)) inf[idx] = buka * 0.25;
        else inf[idx] = buka;
      }
    }
  });
}

function resetGerakMulut(){
  av.mouthMeshes.forEach((m)=>{
    const dict = m.morphTargetDictionary;
    const inf = m.morphTargetInfluences;
    if(!dict || !inf) return;
    for(let k in dict){
      inf[dict[k]] = 0;
    }
  });
}

function loopAvatar(){
  av.raf = requestAnimationFrame(loopAvatar);
  if(av.model && av.scene && av.camera){
    const t = Date.now();
    if(lagiNgomongAvatar){
      const ritme = Math.max(0, Math.sin(t * 0.015)) * 0.65 + Math.max(0, Math.sin(t * 0.035 + 1.1)) * 0.35;
      const jeda = (Math.sin(t * 0.004) > -0.75) ? 1 : 0.1;
      const buka = Math.min(1, ritme * jeda);

      terapkanGerakMulut(buka);
      if(av.jawBone){
        av.jawBone.rotation.x = buka * 0.25;
      }
      if(av.headBone){
        av.headBone.rotation.x = Math.sin(t * 0.007) * 0.035 + buka * 0.02;
        av.headBone.rotation.y = Math.sin(t * 0.004) * 0.06;
      }
      // Tetap jaga posisi Y/X model stabil agar tidak ada efek wajah/leher dobel
      av.model.position.y = 0;
      av.model.rotation.x = 0;
      av.model.rotation.y = Math.sin(t * 0.003) * 0.07;
    } else {
      resetGerakMulut();
      if(av.jawBone) av.jawBone.rotation.x = 0;
      if(av.headBone){
        av.headBone.rotation.x = Math.sin(t * 0.0018) * 0.015;
        av.headBone.rotation.y = Math.sin(t * 0.0012) * 0.04;
      }
      av.model.position.y = 0;
      av.model.rotation.x = 0;
      av.model.rotation.y = Math.sin(t * 0.0012) * 0.06;
    }
  }
  if(av.renderer && av.scene && av.camera) av.renderer.render(av.scene, av.camera);
}

function munculinAvatar(){
  const full = document.getElementById('fullAvatar');
  if(full) full.classList.add('open');
  const box = document.getElementById('fullAvatarBox');
  if(!box) return;
  if(!initRenderer(box)) return;
  if(!av.model && !av.modelMuat) muatModelAvatar();
  if(!av.raf) loopAvatar();
  aturKameraSetengahBadan();
  setLabelAvatar(av.modelSiap ? (lagiNgomongAvatar ? '● Uni RG - Lagi Ngomong...' : '● Uni RG - Lagi Dengerin...') : '● Uni RG - Memuat avatar...');
  const rp = document.getElementById('robotPanel');
  if(rp) rp.classList.remove('open');
}

function sembunyiinAvatar(){
  const full = document.getElementById('fullAvatar');
  if(full) full.classList.remove('open');
  const box = document.getElementById('avatarBox');
  if(box) box.style.display = 'none';
  lagiNgomongAvatar = false;
}

window.addEventListener('resize', () => {
  const box = document.getElementById('fullAvatarBox');
  if(av.rendererSiap && box && box.clientWidth && box.clientHeight){
    av.renderer.setSize(box.clientWidth, box.clientHeight);
    av.camera.aspect = box.clientWidth/box.clientHeight;
    aturKameraSetengahBadan();
  }
});

let ttsUrlAktif = null;
function akhiriNgomong(btn){
  sedangNgomongAI = false;
  lagiNgomongAvatar = false;
  if(sedangBicaraModeAktif) setLabelAvatar('● Uni RG - Lagi Dengerin...');
  if(musikOn) audio.play().catch(()=>{});
  if(btn){ btn.disabled = false; btn.classList.remove('playing'); btn.textContent = '🔊 Dengarkan'; }
  if(ttsUrlAktif){ URL.revokeObjectURL(ttsUrlAktif); ttsUrlAktif = null; }
}
function lanjutDengar(){
  if(modeBicara==='otomatis' && sedangBicaraModeAktif){
    setTimeout(()=>{ if(sedangBicaraModeAktif && !sedangBicara && !sedangNgomongAI && !sedangKirim) startRekam(); }, 400);
  }
}
async function ngomong(teks, btn){
  if(!teks) return;
  try{ voiceAudio.pause(); voiceAudio.onended = null; voiceAudio.onerror = null; }catch(e){}
  if(ttsUrlAktif){ URL.revokeObjectURL(ttsUrlAktif); ttsUrlAktif = null; }
  if(!audio.paused) audio.pause();
  try{
    if(btn){ btn.disabled = true; btn.classList.add('playing'); btn.textContent = '⏸️ Lagi Ngomong...'; }
    sedangNgomongAI = true;
    lagiNgomongAvatar = true;
    setLabelAvatar('● Uni RG - Lagi Ngomong...');
    const res = await fetch('/api/voice', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: teks.slice(0,1000), voice_id: getVoiceId() })
    });
    if(!res.ok) throw new Error('Voice gagal Bos');
    const blob = await res.blob();
    ttsUrlAktif = URL.createObjectURL(blob);
    voiceAudio.src = ttsUrlAktif;
    voiceAudio.onended = ()=>{ akhiriNgomong(btn); lanjutDengar(); };
    voiceAudio.onerror = ()=>{ akhiriNgomong(btn); lanjutDengar(); };
    await voiceAudio.play();
  }catch(e){
    akhiriNgomong(btn);
    setStatus('Suara gagal diputar: ' + (e.message || 'autoplay diblokir'));
    lanjutDengar();
  }
}
function klikBicaraUtama(){
  bukaKunciAudio();
  const big = document.getElementById('bicaraBigBtn');
  if(sedangBicaraModeAktif){
    sedangBicaraModeAktif = false;
    big.textContent = '🎤 Klik Bicara';
    big.classList.remove('stop');
    document.getElementById('robotBtn').classList.remove('aktif');
    document.getElementById('robotDot').classList.remove('on');
    sembunyiinAvatar();
    stopRekam(modeBicara==='manual' ? 'kirim' : 'buang');
    try{ voiceAudio.pause(); }catch(e){}
    if(sedangNgomongAI) akhiriNgomong(null);
    setStatus(modeBicara==='manual' ? 'Bicara berhenti. Merekam dikirim ke AI.' : 'Bicara OFF. Robot berhenti dengerin.');
    return;
  }
  sedangBicaraModeAktif = true;
  big.textContent = '⏹️ Klik OFF - Berhenti';
  big.classList.add('stop');
  document.getElementById('robotBtn').classList.add('aktif');
  document.getElementById('robotDot').classList.add('on');
  munculinAvatar();
  if(modeBicara==='otomatis' && !autoSpeak) toggleAutoSpeak();
  setStatus(modeBicara==='otomatis' ? '🎤 Dengerin... Ngomong aja, diem dikit AI langsung balas.' : '🎤 Dengerin... Ngomong, lalu Klik OFF.');
  startRekam();
}
function pilihMime(){
  const kandidat = ['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg'];
  if(typeof MediaRecorder === 'undefined') return '';
  for(const m of kandidat){ try{ if(MediaRecorder.isTypeSupported(m)) return m; }catch(e){} }
  return '';
}
async function startRekam(){
  if(sedangBicara) return;
  try{
    micStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    rekamanChunks = [];
    modeStop = 'kirim';
    const mime = pilihMime();
    mediaRecorder = mime ? new MediaRecorder(micStream, { mimeType: mime }) : new MediaRecorder(micStream);
    const mimeFinal = mediaRecorder.mimeType || mime || 'audio/webm';
    mediaRecorder.ondataavailable = e=>{ if(e.data && e.data.size>0) rekamanChunks.push(e.data); };
    mediaRecorder.onstop = async ()=>{
      stopAnalyser();
      if(micStream){ micStream.getTracks().forEach(t=>t.stop()); micStream = null; }
      const mode = modeStop;
      const blob = new Blob(rekamanChunks, { type: mimeFinal });
      rekamanChunks = [];
      if(mode === 'buang') return;
      if(mode === 'ulang' || blob.size < 800){
        lanjutDengar();
        return;
      }
      await kirimSuaraKeAI(blob, mimeFinal);
    };
    mediaRecorder.start();
    sedangBicara = true;
    if(modeBicara==='otomatis') mulaiDeteksiDiem();
  }catch(e){
    alert('Mic gak bisa dibuka Bos. Izinin mic dulu ya. ' + e.message);
    sedangBicara = false;
    sedangBicaraModeAktif = false;
    const big = document.getElementById('bicaraBigBtn');
    big.textContent = '🎤 Klik Bicara'; big.classList.remove('stop');
    document.getElementById('robotBtn').classList.remove('aktif');
    document.getElementById('robotDot').classList.remove('on');
    sembunyiinAvatar();
  }
}
function stopRekam(mode){
  modeStop = mode || 'kirim';
  if(!sedangBicara) return;
  sedangBicara = false;
  stopAnalyser();
  try{ if(mediaRecorder && mediaRecorder.state!=='inactive') mediaRecorder.stop(); }catch(e){}
}
function mulaiDeteksiDiem(){
  try{
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const src = audioCtx.createMediaStreamSource(micStream);
    analyser = audioCtx.createAnalyser();
    analyser.fftSize = 512;
    src.connect(analyser);
    const data = new Uint8Array(analyser.fftSize);
    const mulai = Date.now();
    let lastSuara = mulai;
    let adaSuara = false;
    const cek = ()=>{
      if(!sedangBicara) return;
      analyser.getByteTimeDomainData(data);
      let sum = 0;
      for(let i=0;i<data.length;i++){ const v = (data[i]-128)/128; sum += v*v; }
      const vol = Math.sqrt(sum / data.length);
      const now = Date.now();
      if(vol > 0.02){ adaSuara = true; lastSuara = now; }
      if(adaSuara && now - lastSuara > 2000){ stopRekam('kirim'); return; }
      if(!adaSuara && now - mulai > 15000){ stopRekam('ulang'); return; }
      rafId = requestAnimationFrame(cek);
    };
    rafId = requestAnimationFrame(cek);
  }catch(e){}
}
function stopAnalyser(){
  if(rafId){ cancelAnimationFrame(rafId); rafId = 0; }
  if(audioCtx){ try{ audioCtx.close(); }catch(e){} audioCtx = null; }
  analyser = null;
}
async function kirimSuaraKeAI(blob, mime){
  setStatus('⏳ Dengerin... AI lagi mikir...');
  try{
    const ext = (mime || '').indexOf('mp4') >= 0 ? 'mp4' : ((mime || '').indexOf('ogg') >= 0 ? 'ogg' : 'webm');
    const form = new FormData();
    form.append('audio', blob, 'rekaman.' + ext);
    const r = await fetch('/api/stt', { method: 'POST', body: form });
    const d = await r.json();
    if(d.ok && d.text){
      document.getElementById('userInput').value = d.text;
      await handleSend();
    } else {
      setStatus('Gagal denger Bos, coba ngomong lagi.');
      lanjutDengar();
    }
  }catch(e){
    setStatus('Gagal kirim suara Bos: ' + e.message);
    lanjutDengar();
  }
}
function handleKeyPress(e){ if(e.key === 'Enter') handleSend(); }
function bukaGambar(url, judul){
  gambarAktif = url || ''; judulAktif = judul || 'Gambar dari Admin';
  const lb = document.getElementById('lightbox');
  document.getElementById('lbImg').src = gambarAktif;
  document.getElementById('lbTitle').textContent = judulAktif;
  lb.classList.add('open'); document.body.style.overflow = 'hidden';
  if (!lightboxKebuka) { lightboxKebuka = true; try { history.pushState({ lightbox: true }, '', location.href); } catch(e) {} }
}
function tutupGambar(){
  if (!lightboxKebuka) return;
  if (history.state && history.state.lightbox) { history.back(); return; }
  tutupGambarLangsung();
}
function tutupGambarLangsung(){
  lightboxKebuka = false;
  document.getElementById('lightbox').classList.remove('open');
  document.getElementById('lbImg').src = '';
  document.body.style.overflow = '';
}
window.addEventListener('popstate', () => { if (lightboxKebuka) tutupGambarLangsung(); });
async function downloadGambar(){
  if (!gambarAktif) return;
  try {
    const res = await fetch(gambarAktif);
    const blob = await res.blob();
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'rumah-gadang-ai-' + Date.now() + '.jpg';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
  } catch(e) { window.open(gambarAktif, '_blank'); }
}
document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') tutupGambar(); });
function getUserId(){
  try {
    let uid = localStorage.getItem('rg_user_id');
    if (!uid) { uid = 'user-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8); localStorage.setItem('rg_user_id', uid); }
    return uid;
  } catch(e) { return 'user-' + Date.now().toString(36); }
}
function setLoading(isLoading){
  const inputEl = document.getElementById('userInput');
  const sendBtn = document.getElementById('sendBtn');
  sedangKirim = isLoading; sendBtn.disabled = isLoading; inputEl.disabled = isLoading;
  if (!isLoading) inputEl.focus();
}
function isiTeks(msg, text){
  msg.textContent = text;
  msg.dataset.text = text;
  delete msg.dataset.img;
}
function isiGambar(msg, url, caption){
  msg.textContent = '';
  msg.dataset.text = caption;
  msg.dataset.img = url;
  const cap = document.createElement('div'); cap.textContent = caption;
  const img = document.createElement('img'); img.src = url; img.alt = caption;
  img.addEventListener('click', ()=> bukaGambar(url, caption));
  const hint = document.createElement('div');
  hint.style.cssText = 'font-size:11px;opacity:0.7;margin-top:6px';
  hint.textContent = 'Klik gambar buat liat full';
  msg.appendChild(cap); msg.appendChild(img); msg.appendChild(hint);
}
function tambahTombolSuara(msg, teks){
  const btn = document.createElement('button');
  btn.className = 'speak-btn'; btn.textContent = '🔊 Dengarkan';
  btn.addEventListener('click', ()=> ngomong(teks, btn));
  const wrap = document.createElement('div'); wrap.className = 'bubble-actions'; wrap.appendChild(btn);
  msg.appendChild(wrap);
  return btn;
}
function tandaiError(msg, teks){
  isiTeks(msg, teks);
  delete msg.dataset.loading;
  msg.classList.add('error');
}
function ambilKonteks(maks){
  const out = [];
  document.querySelectorAll('#chatBox .chat-bubble').forEach(b=>{
    if(b.dataset.loading || b.dataset.img || b.classList.contains('error')) return;
    const t = b.dataset.text; if(!t) return;
    out.push({ role: b.classList.contains('user') ? 'user' : 'assistant', content: t });
  });
  return out.slice(-maks);
}
const POLA_GAMBAR = /(gambarkan|buat(kan)? gambar|bikin(kan|in)? gambar|buat(kan)? (ilustrasi|logo|poster)|lukis(kan)?|generate (gambar|image)|gambar(in)? (dong|kan)|create (an )?image|draw )/i;
async function handleSend(){
  if (sedangKirim) return;
  bukaKunciAudio();
  const inputEl = document.getElementById('userInput');
  const chatBox = document.getElementById('chatBox');
  const prompt = inputEl.value.trim();
  if(!prompt) return;
  const konteks = ambilKonteks(6);
  const userMsg = appendMessage(prompt, 'user');
  isiTeks(userMsg, prompt);
  inputEl.value = ''; setLoading(true);
  const loadingDiv = appendMessage('Saratonyo mandengarkan...', 'ai');
  loadingDiv.dataset.loading = '1';
  const isImageRequest = POLA_GAMBAR.test(prompt);
  if (isImageRequest) {
    await kirimPermintaanGambar(prompt, loadingDiv);
    return;
  }
  try {
    const res = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: prompt, history: konteks }) });
    const data = await res.json();
    if (data.reply) {
      isiTeks(loadingDiv, data.reply);
      delete loadingDiv.dataset.loading;
      const btn = tambahTombolSuara(loadingDiv, data.reply);
      setLoading(false);
      if(autoSpeak) ngomong(data.reply, btn);
      else lanjutDengar();
    } else throw new Error(data.error || 'Respon tidak diketahui Bos.');
  } catch(e) {
    tandaiError(loadingDiv, e.message || 'Terjadi kesalahan Bos.');
    setLoading(false);
    lanjutDengar();
  } finally {
    chatBox.scrollTop = chatBox.scrollHeight;
    simpanRiwayat();
  }
}
async function kirimPermintaanGambar(prompt, loadingDiv){
  const chatBox = document.getElementById('chatBox');
  let cek = null, timeoutPolling = null;
  const selesai = ()=>{
    if(cek) clearInterval(cek);
    if(timeoutPolling) clearTimeout(timeoutPolling);
    setLoading(false);
    chatBox.scrollTop = chatBox.scrollHeight;
    simpanRiwayat();
    lanjutDengar();
  };
  try {
    const res = await fetch('/api/ai-request', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prompt: prompt, user_id: getUserId() }) });
    const data = await res.json();
    if (!res.ok || !data.ok || !data.id) throw new Error(data.error || 'Gagal kirim ke admin Bos.');
    isiTeks(loadingDiv, 'Lagi diproses sistem, tunggu 30 - 40 detik');
    loadingDiv.dataset.loading = '1';
    const id = data.id;
    let sudahDapat = false, gagalBeruntun = 0;
    cek = setInterval(async () => {
      if(sudahDapat) return;
      try {
        const cekRes = await fetch('/api/ai-status?id=' + encodeURIComponent(id));
        const hasil = await cekRes.json();
        gagalBeruntun = 0;
        if (hasil.status === 'selesai') {
          sudahDapat = true;
          delete loadingDiv.dataset.loading;
          if (hasil.gambar && typeof hasil.gambar === 'string' && /^https?:\\/\\//i.test(hasil.gambar)) {
            isiGambar(loadingDiv, hasil.gambar, 'Gambar: ' + prompt);
            if(autoSpeak) ngomong('Gambarnyo sudah jadi, Dunsanak. Silakan dilihat.');
          } else if (hasil.gambar) {
            isiTeks(loadingDiv, String(hasil.gambar));
          } else {
            tandaiError(loadingDiv, 'Selesai Bos, tapi gambarnya kosong.');
          }
          selesai();
        }
      } catch(e) {
        gagalBeruntun++;
        if (gagalBeruntun >= 3) { sudahDapat = true; tandaiError(loadingDiv, 'Koneksi putus Bos.'); selesai(); }
      }
    }, 3000);
    timeoutPolling = setTimeout(() => {
      if (!sudahDapat) { sudahDapat = true; tandaiError(loadingDiv, 'Admin belum bales Bos.'); selesai(); }
    }, 300000);
  } catch(e) {
    tandaiError(loadingDiv, e.message || 'Terjadi kesalahan Bos.');
    selesai();
  }
}
const KUNCI_RIWAYAT = 'rg_chat_riwayat';
function tanggalWIB(){ return new Date(Date.now() + 7*3600000).toISOString().slice(0,10); }
function simpanRiwayat(){
  try{
    const items = [];
    document.querySelectorAll('#chatBox .chat-bubble').forEach(b=>{
      if(b.dataset.loading) return;
      items.push({
        sender: b.classList.contains('user') ? 'user' : 'ai',
        text: b.dataset.text || '',
        img: b.dataset.img || '',
        error: b.classList.contains('error')
      });
    });
    localStorage.setItem(KUNCI_RIWAYAT, JSON.stringify({ tgl: tanggalWIB(), items: items.slice(-100) }));
  }catch(e){}
}
function muatRiwayat(){
  try{
    const raw = localStorage.getItem(KUNCI_RIWAYAT);
    if(!raw) return;
    const data = JSON.parse(raw);
    if(!data || data.tgl !== tanggalWIB()){ localStorage.removeItem(KUNCI_RIWAYAT); return; }
    data.items.forEach(it=>{
      const msg = appendMessage(it.text, it.sender);
      isiTeks(msg, it.text);
      if(it.error) msg.classList.add('error');
      if(it.img && /^https?:\\/\\//i.test(it.img)){
        isiGambar(msg, it.img, it.text || 'Gambar');
      } else if(it.sender==='ai' && !it.error){
        tambahTombolSuara(msg, it.text);
      }
    });
  }catch(e){}
}
function jadwalHapusTengahMalam(){
  const ms = 86400000 - ((Date.now() + 7*3600000) % 86400000);
  setTimeout(()=>{
    try{ localStorage.removeItem(KUNCI_RIWAYAT); }catch(e){}
    document.getElementById('chatBox').innerHTML = '';
    document.getElementById('app').classList.remove('mode-pilih');
    pilihAktif = false;
    jadwalHapusTengahMalam();
  }, ms + 1000);
}
function appendMessage(text, sender){
  const chatBox = document.getElementById('chatBox');
  const row = document.createElement('div');
  row.className = 'pilih-row ' + (sender === 'user' ? 'user-row' : 'ai-row');
  const msg = document.createElement('div');
  msg.className = 'chat-bubble ' + sender;
  msg.textContent = text;
  msg.dataset.text = text;
  const circle = document.createElement('div');
  circle.className = 'pilih-circle';
  circle.textContent = '✓';
  if(sender === 'user'){ row.appendChild(msg); row.appendChild(circle); }
  else { row.appendChild(msg); row.appendChild(circle); }
  row.addEventListener('click', ()=>{
    if(!pilihAktif) return;
    row.classList.toggle('dipilih');
    updatePilihUI();
  });
  chatBox.appendChild(row);
  chatBox.scrollTop = chatBox.scrollHeight;
  return msg;
}
function mulaiPilih(){
  if(!document.querySelectorAll('#chatBox .pilih-row').length){ alert('Belum ada chat Bos.'); return; }
  pilihAktif = true;
  document.getElementById('app').classList.add('mode-pilih');
  document.getElementById('robotPanel').classList.remove('open');
  updatePilihUI();
}
function keluarPilih(){
  pilihAktif = false;
  document.getElementById('app').classList.remove('mode-pilih');
  document.querySelectorAll('.pilih-row').forEach(r=>r.classList.remove('dipilih'));
  updatePilihUI();
}
function updatePilihUI(){
  const terpilih = document.querySelectorAll('.pilih-row.dipilih').length;
  const btn = document.getElementById('pilihHapusBtn');
  if(btn){ btn.disabled = terpilih === 0; btn.textContent = terpilih ? 'Hapus (' + terpilih + ')' : 'Hapus'; }
}
function hapusTerpilih(){
  const terpilih = document.querySelectorAll('.pilih-row.dipilih');
  if(!terpilih.length) return;
  if(!confirm('Hapus ' + terpilih.length + ' pesan ini Bos?')) return;
  terpilih.forEach(r=>r.remove());
  simpanRiwayat();
  keluarPilih();
}
</script>
</body>
</html>`;
export const AI = AI_HTML;
export default AI_HTML;
