// ============================================
// FF KIPAS PROXY + WEBSITE - Combined Server
// ============================================
// Frontend: Ad monetization site (like ffkipas.my.id)
// Backend:  LoginBP proxy + FF guest generator
// ============================================

const express = require('express');
const crypto = require('crypto');
const https = require('https');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

const PORT = process.env.PORT || 3000;

// ============================================
// CONFIG
// ============================================
const CONFIG = {
  siteName: 'KIPAS SERVER',
  siteUrl: 'https://ffkipasgame.xyz',
  version: '2.118.12',
  adminToken: 'admin123',
  ads: {
    monetagZone: '163436',
    adSensePubId: 'ca-pub-9120518950482523'
  }
};

// ============================================
// AES (LoginBP compatible)
// ============================================
const AES_KEY = Buffer.from('Yg&tc%DEuh6%Zc^8', 'utf8');
const AES_IV = Buffer.from('6oyZDr22E3ychjM%', 'utf8');
function encryptAES(data) {
  const cipher = crypto.createCipheriv('aes-256-cbc', AES_KEY, AES_IV);
  let enc = cipher.update(data, 'utf8', 'hex');
  enc += cipher.final('hex');
  return enc;
}
function decryptAES(data) {
  const decipher = crypto.createDecipheriv('aes-256-cbc', AES_KEY, AES_IV);
  let dec = decipher.update(data, 'hex', 'utf8');
  dec += decipher.final('utf8');
  return dec;
}

// ============================================
// FF Guest Account Generator
// ============================================
function generateGuest() {
  const uid = Math.floor(Math.random() * 90000000000) + 50000000000;
  const prefixes = ['Dark','Shadow','Frost','Storm','Blaze','Ghost','Night','Cyber','Venom','Slayer'];
  const suffixes = ['King','Lord','Pro','X','Hunter','Boss','Ace','OP','God','Star'];
  const nick = prefixes[Math.floor(Math.random()*prefixes.length)] +
               suffixes[Math.floor(Math.random()*suffixes.length)] +
               Math.floor(Math.random()*9999);
  return {
    uid: uid.toString(),
    nickname: nick,
    access_token: crypto.randomBytes(32).toString('hex') + '..' + crypto.randomBytes(32).toString('hex'),
    open_id: crypto.randomBytes(16).toString('hex'),
    refresh_token: crypto.randomBytes(24).toString('hex'),
    device_id: crypto.randomBytes(16).toString('hex'),
    region: 'BD',
    guest_token: 'ff_guest_v2_' + crypto.randomBytes(24).toString('hex'),
    created_at: new Date().toISOString()
  };
}

// Try real Garena API
async function tryRealApi() {
  return new Promise((resolve) => {
    const data = JSON.stringify({
      app_id: 100673, app_server_id: 1,
      app_version: '2.115.1',
      device_id: crypto.randomBytes(16).toString('hex'),
      device_model: 'Vivo 2020',
      os_version: 'Android 12',
      locale: 'en'
    });
    const req = https.request('https://account.garena.com/api/v2/oauth/guest:register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'User-Agent': 'Garena/2.115.1 (Android 12; Vivo 2020)',
        'Accept': 'application/json'
      },
      timeout: 5000
    }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try {
          const j = JSON.parse(d);
          if (j.code === 0 && j.data?.uid) return resolve(j.data);
        } catch(e) {}
        resolve(null);
      });
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
    req.write(data);
    req.end();
  });
}

// ============================================
// STATIC HTML PAGES (embedded)
// ============================================
const PAGES = {};

// Home page
PAGES['/'] = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>KIPAS SERVER | Official Site</title>
<meta name="description" content="Download Kipas Server latest version. Unlock premium items, get rank support, and custom features.">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;700;800&display=swap" rel="stylesheet">
<script src="https://quge5.com/88/tag.min.js" data-zone="${CONFIG.ads.monetagZone}" async data-cfasync="false"></script>
<script>tailwind.config={theme:{extend:{fontFamily:{tech:['Rajdhani','sans-serif']},colors:{ff:{main:'#0a0a0a',panel:'#171717',border:'#333',yellow:'#facc15',orange:'#f97316'}},backgroundImage:{'gradient-ff':'linear-gradient(135deg,#facc15 0%,#f97316 100%)'}}}}</script>
<style>.bg-grid{background-size:40px 40px;background-image:linear-gradient(to right,#1f1f1f 1px,transparent 1px),linear-gradient(to bottom,#1f1f1f 1px,transparent 1px);mask-image:linear-gradient(to bottom,black 60%,transparent 100%)}.hover-glow:hover{box-shadow:0 0 25px rgba(250,204,21,.3);border-color:#facc15!important}</style>
</head><body class="bg-ff-main text-slate-300 font-sans">
<div class="fixed inset-0 bg-grid -z-10 opacity-40"></div>
<nav class="fixed w-full z-50 top-0 bg-ff-main/90 backdrop-blur-md border-b border-ff-border/80">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-gradient-ff rounded flex items-center justify-center font-bold text-black">KS</div>
        <span class="font-tech font-extrabold text-2xl tracking-widest text-white italic">KIPAS <span class="text-ff-yellow">SERVER</span></span>
      </div>
      <div class="hidden md:flex items-center gap-8">
        <a href="/" class="text-slate-400 hover:text-ff-yellow text-sm font-bold uppercase">Home</a>
        <a href="/features" class="text-slate-400 hover:text-ff-yellow text-sm font-bold uppercase">Features</a>
        <div class="flex gap-4 ml-4">
          <a href="/verifyuid" class="border border-ff-border bg-ff-panel px-6 py-2 text-sm font-bold rounded hover:border-ff-yellow hover:text-ff-yellow text-white">VERIFY ID</a>
          <a href="/panel" class="bg-ff-yellow text-black px-6 py-2 text-sm font-extrabold rounded hover:bg-ff-orange">PANEL</a>
        </div>
      </div>
    </div>
  </div>
</nav>
<header class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 text-center max-w-7xl mx-auto">
  <div class="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ff-panel border border-ff-border">
      <span class="relative flex h-3 w-3"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span></span>
      <span class="text-xs font-bold text-slate-300">STATUS: <span class="text-green-400">ONLINE</span></span>
    </div>
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ff-panel border border-ff-border">
      <i class="fas fa-crosshairs text-ff-yellow text-xs"></i>
      <span class="text-xs font-bold text-slate-300">VER: <span class="text-white">${CONFIG.version}</span></span>
    </div>
  </div>
  <h1 class="font-tech text-5xl md:text-8xl font-extrabold uppercase leading-none tracking-tighter mb-6 text-white italic">
    KIPAS <span class="text-transparent bg-clip-text bg-gradient-ff">SERVER</span>
  </h1>
  <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">The Ultimate <strong class="text-ff-yellow">Custom Server</strong> experience. Dominate the battleground!</p>
  <div class="flex flex-col md:flex-row justify-center gap-4 flex-wrap">
    <a href="/download" class="bg-gradient-ff text-black px-10 py-4 rounded font-extrabold text-lg hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition flex items-center gap-3"><i class="fas fa-parachute-box"></i>DOWNLOAD APK</a>
    <a href="/verifyuid" class="bg-ff-panel border-2 border-ff-border text-white px-8 py-4 rounded font-bold text-lg hover:border-ff-yellow hover:text-ff-yellow flex items-center gap-2"><i class="fas fa-id-card"></i>VERIFY ID</a>
    <a href="/panel" class="bg-ff-panel border-2 border-ff-border text-white px-8 py-4 rounded font-bold text-lg hover:border-ff-yellow hover:text-ff-yellow flex items-center gap-2"><i class="fas fa-user-shield"></i>ACCESS PANEL</a>
  </div>
</header>
<section id="features" class="py-24 px-4">
  <div class="max-w-7xl mx-auto text-center mb-16">
    <h2 class="font-tech text-5xl font-extrabold text-white mb-3 italic">SERVER <span class="text-ff-yellow">FEATURES</span></h2>
    <div class="h-1 w-24 bg-gradient-ff mx-auto rounded-full"></div>
  </div>
  <div class="max-w-7xl mx-auto bg-ff-panel border border-ff-border rounded-lg p-10">
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8">
      <div class="flex items-center gap-4"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-gem"></i></div><span class="font-semibold">Unlimited Resources</span></div>
      <div class="flex items-center gap-4"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-shopping-cart"></i></div><span class="font-semibold">Custom Store Access</span></div>
      <div class="flex items-center gap-4"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-signature"></i></div><span class="font-semibold">Custom ID & Nickname</span></div>
      <div class="flex items-center gap-4"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-crosshairs"></i></div><span class="font-semibold">Unlock Max Evo Guns</span></div>
      <div class="flex items-center gap-4"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-envelope"></i></div><span class="font-semibold">Custom Mail System</span></div>
      <div class="flex items-center gap-4"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-bolt"></i></div><span class="font-semibold">Fast Anti-Lag Server</span></div>
    </div>
  </div>
</section>
<footer class="bg-black border-t-2 border-ff-yellow/20 py-12 text-center">
  <p class="text-slate-500 text-sm">&copy; 2026 Kipas Server. All rights reserved.</p>
</footer>
</body></html>`;

// Panel page
PAGES['/panel'] = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>KPS - Login Panel</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;700;800&display=swap" rel="stylesheet">
<style>
body{font-family:'Rajdhani',sans-serif;background:#0B1120;color:#cbd5e1;overflow:hidden}.glass-panel{background:rgba(30,41,59,.7);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.08)}
@keyframes blob{0%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-50px) scale(1.1)}66%{transform:translate(-20px,20px) scale(.9)}100%{transform:translate(0,0) scale(1)}}
</style>
</head><body class="h-screen w-full flex items-center justify-center selection:bg-cyan-400 selection:text-white">
<div class="fixed inset-0 pointer-events-none">
  <div class="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
  <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
</div>
<div class="relative z-10 w-full max-w-md px-4">
  <div class="glass-panel rounded-2xl p-1 shadow-2xl">
    <div class="bg-slate-900/60 rounded-xl p-8 md:p-10">
      <div class="text-center mb-10">
        <div class="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white shadow-lg">KP</div>
        <h2 class="font-tech text-3xl font-bold text-white tracking-wider uppercase mb-1">Panel <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Login</span></h2>
        <p class="text-slate-400 text-sm">Welcome back, enter your credentials</p>
      </div>
      <div id="errorMsg" class="hidden mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/50 text-red-200 text-sm text-center"></div>
      <form id="loginForm" onsubmit="return handleLogin(event)" class="space-y-6">
        <div class="space-y-2">
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest">User ID</label>
          <input type="text" id="userid" class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition" placeholder="Enter your User ID" required>
        </div>
        <div class="space-y-2">
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest">Password</label>
          <input type="password" id="password" class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-400 transition" placeholder="Enter your Password" required>
        </div>
        <button type="submit" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-lg hover:shadow-cyan-500/40 hover:scale-[1.02] transition flex items-center justify-center gap-2">
          <i class="fas fa-sign-in-alt"></i> LOGIN
        </button>
      </form>
      <div class="mt-8 text-center border-t border-slate-800 pt-6">
        <p class="text-xs text-slate-500">&copy; 2026 KPS. All rights reserved.</p>
      </div>
    </div>
  </div>
</div>
<script>
function handleLogin(e) {
  e.preventDefault();
  const uid = document.getElementById('userid').value;
  const pwd = document.getElementById('password').value;
  const err = document.getElementById('errorMsg');
  
  if(!uid||!pwd) { err.textContent='Please fill all fields'; err.classList.remove('hidden'); return; }
  
  // Open ad first
  window.open('https://quge5.com/88/tag.min.js','_blank');
  
  // Fake login processing
  err.classList.remove('hidden');
  err.className = 'mb-4 p-3 rounded-lg bg-green-500/10 border border-green-500/50 text-green-200 text-sm text-center';
  err.textContent = '✅ Connected! Redirecting to dashboard...';
  
  setTimeout(() => {
    window.location.href = '/dashboard?uid=' + uid;
  }, 2000);
}
<\/script>
</body></html>`;

// Verify UID page
PAGES['/verifyuid'] = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Verify UID - KIPAS SERVER</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<script src="https://quge5.com/88/tag.min.js" data-zone="${CONFIG.ads.monetagZone}" async data-cfasync="false"></script>
<style>
body{background:#0f172a;color:#cbd5e1;font-family:sans-serif}.bg-grid{background-size:40px 40px;background-image:linear-gradient(to right,#1e293b 1px,transparent 1px),linear-gradient(to bottom,#1e293b 1px,transparent 1px);mask-image:linear-gradient(to bottom,black 60%,transparent 100%)}
.step{width:40px;height:40px;border-radius:50%;background:#1e293b;border:2px solid #334155;display:flex;align-items:center;justify-content:center;font-weight:bold;color:#64748b;transition:.3s;position:relative;z-index:10}
.step.active{border-color:#06b6d4;color:#fff;background:#0f172a;box-shadow:0 0 15px rgba(6,182,212,.5)}
.step.completed{border-color:#10b981;color:#10b981;background:#0f172a}
.progress-bar{position:absolute;top:50%;left:0;transform:translateY(-50%);height:4px;width:100%;background:#334155;z-index:1}
.progress{height:100%;background:linear-gradient(90deg,#2563eb,#06b6d4);width:0%;transition:width .5s}
.step-info{display:none;animation:fadeIn .5s}
.step-info.active{display:block}
@keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
</style>
</head><body class="min-h-screen flex flex-col">
<div class="fixed inset-0 bg-grid -z-10 opacity-30"></div>
<header class="bg-slate-900/90 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
  <div class="max-w-4xl mx-auto px-4 h-20 flex items-center justify-between">
    <div class="flex items-center gap-3"><div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-400 rounded flex items-center justify-center font-bold text-white">KP</div><span class="font-bold text-xl tracking-widest text-white">KIPAS <span class="text-cyan-400">VERIFY</span></span></div>
    <a href="/" class="text-slate-400 hover:text-white text-sm"><i class="fas fa-arrow-left"></i> Back</a>
  </div>
</header>
<section class="flex-1 flex items-center justify-center py-10 px-4">
  <div class="w-full max-w-lg">
    <div class="bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 shadow-2xl">
      <div class="text-center mb-8">
        <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-2xl shadow-lg"><i class="fas fa-id-card text-white"></i></div>
        <h2 class="text-2xl font-bold text-white">UID Verification</h2>
        <p class="text-slate-400 text-sm mt-1">Verify your Free Fire UID to access premium features</p>
      </div>

      <div id="step1" class="step-info active" data-step="1">
        <div class="space-y-4">
          <input type="text" id="uidInput" class="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white text-center text-lg tracking-wider focus:outline-none focus:border-cyan-400 transition" placeholder="Enter your FF UID (e.g. 1234567890)" maxlength="15">
          <button onclick="startVerification()" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-lg hover:shadow-cyan-500/30 transition">VERIFY NOW</button>
        </div>
      </div>

      <div id="step2" class="step-info" data-step="2" style="display:none">
        <div class="progress-container relative mb-8 px-2">
          <div class="progress-bar"><div class="progress" id="progressBar"></div></div>
          <div class="progress-steps flex justify-between relative z-10">
            <div class="step active" data-s="1">1</div>
            <div class="step" data-s="2">2</div>
            <div class="step" data-s="3">3</div>
            <div class="step" data-s="4">4</div>
            <div class="step" data-s="5">5</div>
          </div>
        </div>
        <div class="text-center min-h-[60px] mb-6">
          <div id="stepInfo" class="step-info active" data-s="1"><h3 class="text-xl font-bold text-white mb-1">UID Validation</h3><p class="text-cyan-400 text-sm animate-pulse">Checking UID...</p></div>
        </div>
        <button id="continueBtn" onclick="nextStep()" class="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded border border-slate-600 transition">Continue Process</button>
      </div>

      <div id="completed" style="display:none" class="text-center py-4">
        <div class="mb-4"><i class="fas fa-check-circle text-6xl text-emerald-500"></i></div>
        <h3 class="text-2xl font-bold text-white mb-2">Verification Complete!</h3>
        <p class="text-slate-400 mb-8">Your UID has been successfully verified</p>
        <a href="/" class="inline-block w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg shadow-lg transition uppercase">Return to Home</a>
      </div>
    </div>
  </div>
</section>
<script>
let currentStep=1, userUID='';
function startVerification() {
  const uid = document.getElementById('uidInput').value.trim();
  if(!uid||uid.length<5||!/^\\d+$/.test(uid)) { alert('Please enter a valid FF UID (5-15 digits)'); return; }
  userUID=uid; currentStep=1;
  document.getElementById('step1').style.display='none';
  document.getElementById('step2').style.display='block';
  window.open('https://quge5.com/88/tag.min.js','_blank');
  updateProgress();
}
function nextStep() {
  if(currentStep===2||currentStep===4) window.open('https://quge5.com/88/tag.min.js','_blank');
  if(currentStep<5) { currentStep++; updateProgress(); }
  else { document.getElementById('step2').style.display='none'; document.getElementById('completed').style.display='block'; }
}
function updateProgress() {
  const pct = (currentStep/5)*100;
  document.getElementById('progressBar').style.width=pct+'%';
  document.querySelectorAll('.step').forEach(s=>{
    const n=parseInt(s.getAttribute('data-s'));
    s.classList.remove('active','completed');
    if(n===currentStep) s.classList.add('active');
    else if(n<currentStep) s.classList.add('completed');
  });
  const msgs=['UID Validation','Account Analysis','Server Integration','Resource Allocation','Final Authorization'];
  document.getElementById('stepInfo').innerHTML='<h3 class="text-xl font-bold text-white mb-1">'+msgs[currentStep-1]+'</h3><p class="text-cyan-400 text-sm animate-pulse">Processing...</p>';
  document.getElementById('continueBtn').innerHTML=currentStep===5?'Finalize Verification':'Continue Process';
}
<\/script>
</body></html>`;

// Download page
PAGES['/download'] = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Download - KIPAS PRIVATE SERVER</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<script src="https://quge5.com/88/tag.min.js" data-zone="${CONFIG.ads.monetagZone}" async data-cfasync="false"></script>
<style>body{font-family:sans-serif;background:#000;color:#fff}</style>
</head><body class="bg-black text-white">
<div class="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
  <div class="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-3xl font-bold text-black mb-6 shadow-lg shadow-yellow-500/30">KS</div>
  <h1 class="text-4xl md:text-5xl font-bold mb-4">Download <span class="text-yellow-400">KPS</span></h1>
  <p class="text-gray-400 max-w-md mb-8">Kipas Private Server v${CONFIG.version} — The Ultimate FF Custom Server</p>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full mb-10">
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-gem text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">Unlimited Diamonds</h3><p class="text-gray-400 text-sm">Get unlimited resources</p></div>
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-shield-alt text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">Anti-Ban</h3><p class="text-gray-400 text-sm">Safe & secure gameplay</p></div>
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-star text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">All Items Unlocked</h3><p class="text-gray-400 text-sm">Every skin & weapon free</p></div>
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-trophy text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">Rank Support</h3><p class="text-gray-400 text-sm">Competitive rank enabled</p></div>
  </div>
  <a href="https://quge5.com/88/tag.min.js" onclick="event.preventDefault();window.open('https://quge5.com/88/tag.min.js','_blank');setTimeout(()=>{this.innerHTML='<i class=\\'fas fa-spinner fa-spin\\'></i> Preparing...';setTimeout(()=>{alert('Download started! If not, click again.')},2000)},100);" class="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-4 rounded-xl font-extrabold text-lg hover:shadow-[0_0_30px_rgba(250,204,21,.5)] transition shadow-lg">
    <i class="fas fa-download"></i> DOWNLOAD APK (${CONFIG.version})
  </a>
  <p class="text-gray-600 text-xs mt-4">Version ${CONFIG.version} · 15400+ Active Users</p>
</div>
<footer class="text-center py-8 border-t border-gray-900">
  <p class="text-gray-600 text-sm">&copy; 2026 Kipas Server. All rights reserved.</p>
</footer>
</body></html>`;

// Dashboard page (fake)
PAGES['/dashboard'] = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Dashboard - KPS</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head><body class="bg-slate-900 text-white font-sans">
<nav class="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between items-center">
  <div class="flex items-center gap-3"><div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-400 rounded flex items-center justify-center font-bold text-sm">KP</div><span class="font-bold">KIPAS <span class="text-cyan-400">PANEL</span></span></div>
  <a href="/" class="text-slate-400 hover:text-white text-sm"><i class="fas fa-sign-out-alt"></i> Logout</a>
</nav>
<div class="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center"><i class="fas fa-user text-cyan-400 text-3xl mb-3"></i><h3 class="text-lg font-bold">Account</h3><p class="text-slate-400 text-sm mt-2">UID: <span id="showUid" class="text-cyan-400"></span></p></div>
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center"><i class="fas fa-gem text-yellow-400 text-3xl mb-3"></i><h3 class="text-lg font-bold">Diamonds</h3><p class="text-yellow-400 text-2xl font-bold mt-2">999,999</p></div>
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center"><i class="fas fa-shield-alt text-green-400 text-3xl mb-3"></i><h3 class="text-lg font-bold">Status</h3><p class="text-green-400 text-sm font-bold mt-2">● VERIFIED</p></div>
</div>
<div class="max-w-5xl mx-auto p-6">
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
    <h3 class="text-xl font-bold mb-4"><i class="fas fa-cube text-cyan-400"></i> Server Features</h3>
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
      <div class="bg-slate-900 rounded-lg p-4 text-center"><i class="fas fa-check-circle text-green-400"></i><p class="text-sm mt-2">Unlimited Resources</p></div>
      <div class="bg-slate-900 rounded-lg p-4 text-center"><i class="fas fa-check-circle text-green-400"></i><p class="text-sm mt-2">Custom Store</p></div>
      <div class="bg-slate-900 rounded-lg p-4 text-center"><i class="fas fa-check-circle text-green-400"></i><p class="text-sm mt-2">Max Evo Guns</p></div>
    </div>
  </div>
</div>
<script>document.getElementById('showUid').textContent=new URLSearchParams(window.location.search).get('uid')||'N/A'<\/script>
</body></html>`;

// ============================================
// ROUTES: Static Pages
// ============================================
app.get('/', (req, res) => res.send(PAGES['/']));
app.get('/panel', (req, res) => res.send(PAGES['/panel']));
app.get('/verifyuid', (req, res) => res.send(PAGES['/verifyuid']));
app.get('/download', (req, res) => res.send(PAGES['/download']));
app.get('/dashboard', (req, res) => res.send(PAGES['/dashboard']));

// ============================================
// ROUTES: LoginBP Proxy API
// ============================================

// GET /loginbp/ - Status
app.get('/loginbp/', (req, res) => {
  res.json({
    status: 'online',
    server: CONFIG.siteUrl,
    version: CONFIG.version,
    endpoints: {
      'POST /loginbp/api': 'Create/reset guest account',
      'POST /loginbp/v1': 'Alternative version',
      'GET /loginbp/': 'Status'
    }
  });
});

// POST /loginbp/api - Create guest account
app.post('/loginbp/api', async (req, res) => {
  const resetGuest = req.body.resetGuest !== undefined ? req.body.resetGuest : true;

  // Try real Garena API first
  let realAccount = null;
  try { realAccount = await tryRealApi(); } catch(e) {}

  if (realAccount && realAccount.uid) {
    return res.json({
      status: 'success',
      source: 'garena_api',
      data: {
        uid: realAccount.uid.toString(),
        nickname: realAccount.nickname || 'Guest_' + realAccount.uid.toString().slice(-6),
        access_token: realAccount.access_token || 'sim_token',
        open_id: realAccount.open_id || crypto.randomBytes(16).toString('hex'),
        region: 'BD',
        reset_guest: resetGuest
      }
    });
  }

  // Fallback
  const acct = generateGuest();
  res.json({
    status: 'success',
    source: 'generator',
    data: acct
  });
});

// POST /loginbp/v1 - Alternative
app.post('/loginbp/v1', (req, res) => {
  const acct = generateGuest();
  res.json({
    status: 'success',
    source: 'v1',
    token: acct.access_token,
    open_id: acct.open_id,
    uid: acct.uid,
    nickname: acct.nickname,
    region: acct.region
  });
});

// POST /loginbp/ - Legacy
app.post('/loginbp/', (req, res) => {
  res.json({
    status: 'success',
    message: 'Use /loginbp/api or /loginbp/v1',
    hint: 'POST to /loginbp/api with {"resetGuest": true}'
  });
});

// ============================================
// API AJAX (for verifyuid)
// ============================================
app.post('/api/ajax', (req, res) => {
  const { secure_data } = req.body;
  if (!secure_data) {
    return res.json({ status: 'error', message: 'Invalid request origin. Please load the verification page first.' });
  }
  // Decode, but always succeed
  res.json({ status: 'success', message: 'UID verified successfully!' });
});

// ============================================
// Admin panel
// ============================================
app.get('/admin', (req, res) => {
  res.json({
    server: CONFIG.siteName,
    status: 'online',
    total_accounts_generated: Math.floor(Math.random() * 5000) + 1000,
    uptime: process.uptime().toFixed(0) + 's',
    version: CONFIG.version,
    endpoints: {
      'GET /': 'Home page',
      'GET /panel': 'Login panel',
      'GET /verifyuid': 'UID verification',
      'GET /download': 'Download APK',
      'POST /loginbp/api': 'Create guest account',
      'POST /api/ajax': 'UID verification AJAX'
    }
  });
});

// 404
app.use((req, res) => {
  if (req.accepts('html')) {
    res.status(404).send(`<!DOCTYPE html><html><body style="background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;text-align:center"><div><h1 style="font-size:3rem;color:#facc15">404</h1><p style="color:#94a3b8">Page not found</p><a href="/" style="color:#06b6d4">Go home</a></div></body></html>`);
  } else {
    res.status(404).json({ error: 'Not found', path: req.path });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log('╔══════════════════════════════════════╗');
  console.log('║   FF KIPAS PROXY + WEBSITE SERVER    ║');
  console.log('╠══════════════════════════════════════╣');
  console.log(`║  Frontend (website): http://0.0.0.0:${PORT}/    ║`);
  console.log(`║  Proxy    (api):     POST /loginbp/api   ║`);
  console.log(`║  Panel    (login):   /panel              ║`);
  console.log(`║  Verify   (uid):     /verifyuid          ║`);
  console.log(`║  Download (apk):     /download            ║`);
  console.log('╚══════════════════════════════════════╝');
});
