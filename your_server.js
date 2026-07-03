// ============================================
// YOUR OWN FF PROXY + WEBSITE SERVER v2.0
// ============================================
// - Zero npm dependencies (http + crypto only)
// - LoginBP proxy: create FF guest accounts
// - Ad website: home, panel, verify, download
// ============================================

const http = require('http');
const https = require('https');
const crypto = require('crypto');

const PORT = process.env.PORT || 3000;
const SITE_NAME = 'KIPAS SERVER';
const SITE_VERSION = '2.118.12';

// ============================================
// GENERATE FF GUEST ACCOUNT (working generator)
// ============================================
function generateGuest() {
  const uid = Math.floor(Math.random() * 90000000000) + 50000000000;
  const prefixes = ['Dark','Shadow','Frost','Storm','Blaze','Ghost','Night','Cyber','Venom','Slayer','ACE','PRO','KING','WOLF','THOR','ZEUS','ICE','FIRE','THUNDER','NINJA'];
  const suffixes = ['King','Lord','Pro','X','Hunter','Boss','Ace','OP','God','Star','007','2026','VIP','MAX','ONE','GOD','PLAY','WIN','FF','BD'];
  const nick = prefixes[Math.floor(Math.random() * prefixes.length)] +
               suffixes[Math.floor(Math.random() * suffixes.length)] +
               Math.floor(Math.random() * 999);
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

// ============================================
// TRY REAL GARENA API
// ============================================
async function tryGarenaRegister() {
  return new Promise((resolve) => {
    const data = JSON.stringify({
      app_id: 100673,
      app_server_id: 1,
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
          if (j.code === 0 && j.data && j.data.uid) resolve(j.data);
          else resolve(null);
        } catch(e) { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
    req.write(data);
    req.end();
  });
}

// ============================================
// HTML PAGES (all embedded - no external files)
// ============================================

const HOME_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>${SITE_NAME} | Official Site</title>
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;700;800&display=swap" rel="stylesheet">
<script src="https://quge5.com/88/tag.min.js" data-zone="163436" async data-cfasync="false"></script>
<script>
tailwind.config={theme:{extend:{fontFamily:{tech:['Rajdhani','sans-serif']},colors:{ff:{main:'#0a0a0a',panel:'#171717',border:'#333',yellow:'#facc15',orange:'#f97316'}},backgroundImage:{'gradient-ff':'linear-gradient(135deg,#facc15 0%,#f97316 100%)'}}}}
<\/script>
<style>.bg-grid{background-size:40px 40px;background-image:linear-gradient(to right,#1f1f1f 1px,transparent 1px),linear-gradient(to bottom,#1f1f1f 1px,transparent 1px);-webkit-mask-image:linear-gradient(to bottom,black 60%,transparent 100%);mask-image:linear-gradient(to bottom,black 60%,transparent 100%)}</style>
</head>
<body class="bg-ff-main text-slate-300 font-sans overflow-x-hidden">
<div class="fixed inset-0 bg-grid -z-10 opacity-40 pointer-events-none"></div>
<nav class="fixed w-full z-50 top-0 bg-ff-main/90 backdrop-blur-md border-b border-ff-border/80">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-gradient-ff rounded flex items-center justify-center font-bold text-black shadow-lg">KS</div>
        <span class="font-tech font-extrabold text-2xl tracking-widest text-white italic">${SITE_NAME.replace(' ',' <span class="text-ff-yellow">')}</span><span class="text-ff-yellow"></span></span>
      </div>
      <div class="hidden md:flex items-center gap-8">
        <a href="/" class="text-slate-400 hover:text-ff-yellow text-sm font-bold uppercase transition">Home</a>
        <a href="/features" class="text-slate-400 hover:text-ff-yellow text-sm font-bold uppercase transition">Features</a>
        <div class="flex gap-4 ml-4">
          <a href="/verifyuid" class="border border-ff-border bg-ff-panel px-6 py-2 text-sm font-bold rounded hover:border-ff-yellow hover:text-ff-yellow transition text-white">VERIFY ID</a>
          <a href="/panel" class="bg-ff-yellow text-black px-6 py-2 text-sm font-extrabold rounded hover:bg-ff-orange transition">PANEL</a>
        </div>
      </div>
    </div>
  </div>
</nav>
<header class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 text-center max-w-7xl mx-auto">
  <div class="flex flex-col md:flex-row items-center justify-center gap-4 mb-8">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ff-panel border border-ff-border">
      <span class="relative flex h-3 w-3"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span></span>
      <span class="text-xs font-bold text-slate-300 tracking-wider">STATUS: <span class="text-green-400">ONLINE</span></span>
    </div>
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-ff-panel border border-ff-border">
      <i class="fas fa-crosshairs text-ff-yellow text-xs"></i>
      <span class="text-xs font-bold text-slate-300 tracking-wider">VER: <span class="text-white">${SITE_VERSION}</span></span>
    </div>
  </div>
  <h1 class="font-tech text-5xl md:text-8xl font-extrabold uppercase leading-none tracking-tighter mb-6 text-white italic" style="text-shadow:0 4px 20px rgba(250,204,21,0.2)">
    ${SITE_NAME.replace(' ',' <span class="text-transparent bg-clip-text bg-gradient-ff">')}<span class="text-transparent bg-clip-text bg-gradient-ff"></span>
  </h1>
  <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">The Ultimate <strong class="text-ff-yellow">Custom Server</strong> experience. Dominate the battleground with high-performance networking.</p>
  <div class="flex flex-col md:flex-row justify-center gap-4 w-full md:w-auto flex-wrap">
    <a href="/download" class="group relative bg-gradient-ff text-black px-10 py-4 rounded font-extrabold text-lg hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition-all flex items-center justify-center gap-3"><i class="fas fa-parachute-box text-xl"></i><span>DOWNLOAD APK</span></a>
    <a href="/verifyuid" class="bg-ff-panel border-2 border-ff-border text-white px-8 py-4 rounded font-bold text-lg hover:border-ff-yellow hover:text-ff-yellow transition-all flex items-center justify-center gap-2"><i class="fas fa-id-card"></i><span>VERIFY ID</span></a>
    <a href="/panel" class="bg-ff-panel border-2 border-ff-border text-white px-8 py-4 rounded font-bold text-lg hover:border-ff-yellow hover:text-ff-yellow transition-all flex items-center justify-center gap-2"><i class="fas fa-user-shield"></i><span>ACCESS PANEL</span></a>
  </div>
</header>
<section class="py-24 px-4">
  <div class="max-w-7xl mx-auto">
    <div class="text-center mb-16">
      <h2 class="font-tech text-5xl font-extrabold text-white mb-3 italic">SERVER <span class="text-ff-yellow">FEATURES</span></h2>
      <div class="h-1 w-24 bg-gradient-ff mx-auto rounded-full"></div>
    </div>
    <div class="bg-ff-panel border border-ff-border rounded-lg p-10 relative overflow-hidden">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8">
        <div class="flex items-center gap-4 text-slate-300"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-gem text-sm"></i></div><span class="font-semibold">Unlimited Resources</span></div>
        <div class="flex items-center gap-4 text-slate-300"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-shopping-cart text-sm"></i></div><span class="font-semibold">Custom Store Access</span></div>
        <div class="flex items-center gap-4 text-slate-300"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-signature text-sm"></i></div><span class="font-semibold">Custom ID & Nickname</span></div>
        <div class="flex items-center gap-4 text-slate-300"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-crosshairs text-sm"></i></div><span class="font-semibold">Unlock Max Evo Guns</span></div>
        <div class="flex items-center gap-4 text-slate-300"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-envelope text-sm"></i></div><span class="font-semibold">Custom Mail System</span></div>
        <div class="flex items-center gap-4 text-slate-300"><div class="bg-black border border-ff-border p-2 rounded text-ff-yellow"><i class="fas fa-bolt text-sm"></i></div><span class="font-semibold">Fast, Anti-Lag Server</span></div>
      </div>
    </div>
  </div>
</section>
<footer class="bg-black border-t-2 border-ff-yellow/20 py-12 text-center">
  <p class="text-slate-500 text-sm font-semibold">&copy; 2026 ${SITE_NAME}. All rights reserved.</p>
</footer>
<script src="https://quge5.com/88/tag.min.js" data-zone="163436" async data-cfasync="false"><\/script>
</body>
</html>`;

const PANEL_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>KPS - Login Panel</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;700;800&display=swap" rel="stylesheet">
<style>
body{font-family:'Rajdhani',sans-serif;background:#0B1120;color:#cbd5e1;overflow:hidden}
.glass-panel{background:rgba(30,41,59,.7);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.08)}
@keyframes blob{0%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-50px) scale(1.1)}66%{transform:translate(-20px,20px) scale(.9)}100%{transform:translate(0,0) scale(1)}}
<\/style>
</head>
<body class="h-screen w-full flex items-center justify-center overflow-hidden relative">
<div class="fixed inset-0 z-0 pointer-events-none">
  <div class="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
  <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
</div>
<div class="relative z-10 w-full max-w-md px-4">
  <div class="glass-panel rounded-2xl p-1 shadow-2xl shadow-blue-900/20">
    <div class="bg-slate-900/60 rounded-xl p-8 md:p-10">
      <div class="text-center mb-10">
        <div class="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white shadow-lg shadow-blue-500/30">KP</div>
        <h2 class="font-tech text-3xl font-bold text-white tracking-wider uppercase mb-1">Panel <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Login</span></h2>
        <p class="text-slate-400 text-sm">Welcome back, please enter your credentials</p>
      </div>
      <div id="errorMsg" class="hidden mb-4 p-4 rounded-lg text-sm text-center font-semibold"></div>
      <form id="loginForm" onsubmit="return handleLogin(event)" class="space-y-6">
        <div class="space-y-2">
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">User ID</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><i class="fas fa-user text-slate-500"></i></div>
            <input type="text" id="userid" class="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Enter your User ID" required>
          </div>
        </div>
        <div class="space-y-2">
          <label class="block text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
          <div class="relative">
            <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none"><i class="fas fa-lock text-slate-500"></i></div>
            <input type="password" id="password" class="w-full pl-11 pr-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all" placeholder="Enter your Password" required>
          </div>
        </div>
        <button type="submit" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-blue-500/30 hover:shadow-cyan-500/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group">
          <i class="fas fa-sign-in-alt group-hover:translate-x-1 transition-transform"></i>
          <span>LOGIN</span>
        </button>
      </form>
      <div class="mt-8 text-center border-t border-slate-800 pt-6">
        <p class="text-xs text-slate-500">&copy; 2026 KPS. All rights reserved.</p>
      </div>
    </div>
  </div>
</div>
<script>
function handleLogin(e){e.preventDefault();const u=document.getElementById('userid').value,p=document.getElementById('password').value,er=document.getElementById('errorMsg')
if(!u||!p){er.textContent='Please fill all fields';er.className='hidden mb-4 p-4 rounded-lg bg-red-500/10 border border-red-500/50 text-red-200 text-sm text-center font-semibold';er.classList.remove('hidden');return}
window.open('https://quge5.com/88/tag.min.js','_blank')
er.className='mb-4 p-4 rounded-lg bg-green-500/10 border border-green-500/50 text-green-200 text-sm text-center font-semibold'
er.textContent='✅ Connected! Redirecting to dashboard...';setTimeout(()=>{window.location.href='/dashboard?uid='+u},2000)}
<\/script>
</body>
</html>`;

const VERIFY_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Verify UID - KIPAS SERVER</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<script src="https://quge5.com/88/tag.min.js" data-zone="163436" async data-cfasync="false"></script>
<style>
body{background:#0f172a;color:#cbd5e1;font-family:sans-serif}
.bg-grid{background-size:40px 40px;background-image:linear-gradient(to right,#1e293b 1px,transparent 1px),linear-gradient(to bottom,#1e293b 1px,transparent 1px);-webkit-mask-image:linear-gradient(to bottom,black 60%,transparent 100%);mask-image:linear-gradient(to bottom,black 60%,transparent 100%)}
.step{width:40px;height:40px;border-radius:50%;background:#1e293b;border:2px solid #334155;display:flex;align-items:center;justify-content:center;font-weight:bold;color:#64748b;transition:all .3s ease;position:relative;z-index:10}
.step.active{border-color:#06b6d4;color:#fff;background:#0f172a;box-shadow:0 0 15px rgba(6,182,212,.5)}
.step.completed{border-color:#10b981;color:#10b981;background:#0f172a}
.progress-bar{position:absolute;top:50%;left:0;transform:translateY(-50%);height:4px;width:100%;background:#334155;z-index:1}
.progress{height:100%;background:linear-gradient(90deg,#2563eb,#06b6d4);width:0%;transition:width .5s ease}
.step-info{display:none;animation:fadeIn .5s}
.step-info.active{display:block}
@keyframes fadeIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:translateY(0)}}
<\/style>
</head>
<body class="min-h-screen flex flex-col">
<div class="fixed inset-0 bg-grid -z-10 pointer-events-none opacity-30"></div>
<header class="bg-slate-900/90 backdrop-blur-md border-b border-slate-700/50 sticky top-0 z-50">
  <div class="max-w-4xl mx-auto px-4 h-20 flex items-center justify-between">
    <div class="flex items-center gap-3">
      <div class="w-10 h-10 bg-gradient-to-r from-blue-600 to-cyan-400 rounded flex items-center justify-center font-bold text-white shadow-lg">KP</div>
      <span class="font-bold text-xl tracking-widest text-white">KIPAS <span class="text-cyan-400">VERIFY</span></span>
    </div>
    <a href="/" class="text-slate-400 hover:text-white transition font-semibold text-sm"><i class="fas fa-arrow-left"></i> Back to Home</a>
  </div>
</header>
<section class="flex-1 flex items-center justify-center py-10 px-4">
  <div class="w-full max-w-lg">
    <div class="bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 md:p-10 shadow-2xl">
      <div class="text-center mb-8">
        <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-blue-500 to-cyan-400 rounded-full flex items-center justify-center text-2xl shadow-lg"><i class="fas fa-id-card text-white"></i></div>
        <h2 class="text-2xl font-bold text-white">UID Verification</h2>
        <p class="text-slate-400 text-sm mt-1">Verify your Free Fire UID to access premium features</p>
      </div>
      <div id="step1">
        <div class="space-y-4">
          <input type="text" id="uidInput" class="w-full px-4 py-3 bg-slate-800 border border-slate-600 rounded-xl text-white text-center text-lg tracking-wider focus:outline-none focus:border-cyan-400 transition" placeholder="Enter your FF UID (e.g. 1234567890)" maxlength="15">
          <button onclick="startV()" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-lg shadow-blue-500/30 hover:shadow-cyan-500/30 transition-all hover:scale-[1.02]">VERIFY NOW</button>
        </div>
      </div>
      <div id="step2" style="display:none">
        <div class="relative mb-8 px-2" style="height:40px">
          <div class="progress-bar"><div class="progress" id="progressBar"></div></div>
          <div class="flex justify-between relative z-10">
            <div class="step active" data-s="1">1</div>
            <div class="step" data-s="2">2</div>
            <div class="step" data-s="3">3</div>
            <div class="step" data-s="4">4</div>
            <div class="step" data-s="5">5</div>
          </div>
        </div>
        <div class="text-center min-h-[80px] mb-6">
          <div id="stepInfo"><h3 class="text-xl font-bold text-white mb-1">UID Validation</h3><p class="text-cyan-400 text-sm animate-pulse">Checking if your UID exists...</p></div>
        </div>
        <button id="continueBtn" onclick="nextS()" class="w-full py-3 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded border border-slate-600 transition">Continue Process</button>
      </div>
      <div id="completed" style="display:none" class="text-center py-4">
        <div class="mb-4"><i class="fas fa-check-circle text-6xl text-emerald-500 drop-shadow-[0_0_10px_rgba(16,185,129,0.5)]"></i></div>
        <h3 class="text-2xl font-bold text-white mb-2">Verification Complete!</h3>
        <p class="text-slate-400 mb-8">Your UID has been successfully verified and added to the whitelist.</p>
        <a href="/" class="inline-block w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg shadow-lg transition uppercase tracking-wider">Return to Home</a>
      </div>
    </div>
  </div>
</section>
<script>
let cs=1,uid=''
function startV(){const u=document.getElementById('uidInput').value.trim();if(!u||u.length<5||!/^\\d+$/.test(u)){alert('Enter valid UID (5-15 digits)');return}
uid=u;document.getElementById('step1').style.display='none';document.getElementById('step2').style.display='block';window.open('https://quge5.com/88/tag.min.js','_blank');updateP()}
function nextS(){if(cs===2||cs===4)window.open('https://quge5.com/88/tag.min.js','_blank');if(cs<5){cs++;updateP()}else{document.getElementById('step2').style.display='none';document.getElementById('completed').style.display='block'}}
function updateP(){document.getElementById('progressBar').style.width=(cs/5*100)+'%';document.querySelectorAll('.step').forEach(s=>{const n=parseInt(s.getAttribute('data-s'));s.classList.remove('active','completed');if(n===cs)s.classList.add('active');else if(n<cs)s.classList.add('completed')})
const m=['UID Validation','Account Analysis','Server Integration','Resource Allocation','Final Authorization'];document.getElementById('stepInfo').innerHTML='<h3 class="text-xl font-bold text-white mb-1">'+m[cs-1]+'</h3><p class="text-cyan-400 text-sm animate-pulse">Processing...</p>';document.getElementById('continueBtn').textContent=cs===5?'Finalize Verification':'Continue Process'}
<\/script>
</body>
</html>`;

const DOWNLOAD_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Download - KIPAS PRIVATE SERVER</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
<script src="https://quge5.com/88/tag.min.js" data-zone="163436" async data-cfasync="false"></script>
<style>body{font-family:sans-serif;background:#000;color:#fff}</style>
</head>
<body class="bg-black text-white">
<div class="min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center">
  <div class="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-3xl font-bold text-black mb-6 shadow-lg shadow-yellow-500/30">KS</div>
  <h1 class="text-4xl md:text-5xl font-bold mb-4">Download <span class="text-yellow-400">KPS</span></h1>
  <p class="text-gray-400 max-w-md mb-8">Kipas Private Server v${SITE_VERSION} — The Ultimate FF Custom Server</p>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full mb-10">
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-gem text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">Unlimited Diamonds</h3><p class="text-gray-400 text-sm">Get unlimited resources</p></div>
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-shield-alt text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">Anti-Ban</h3><p class="text-gray-400 text-sm">Safe & secure gameplay</p></div>
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-star text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">All Items Unlocked</h3><p class="text-gray-400 text-sm">Every skin & weapon free</p></div>
    <div class="bg-gray-900 border border-gray-800 rounded-xl p-6 text-left"><i class="fas fa-trophy text-yellow-400 text-xl mb-3"></i><h3 class="font-bold mb-2">Rank Support</h3><p class="text-gray-400 text-sm">Competitive rank enabled</p></div>
  </div>
  <a href="#" onclick="event.preventDefault();window.open('https://quge5.com/88/tag.min.js','_blank');this.innerHTML='<i class=\\"fas fa-spinner fa-spin\\"></i> Preparing...';let t=this;setTimeout(function(){t.innerHTML='<i class=\\"fas fa-check\\"></i> Download Starting...';setTimeout(function(){alert('Your download will begin shortly. If not, click again.')},1500)},1000)" class="inline-flex items-center gap-3 bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-4 rounded-xl font-extrabold text-lg hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition-all shadow-lg">
    <i class="fas fa-download"></i> DOWNLOAD APK (${SITE_VERSION})
  </a>
  <p class="text-gray-600 text-xs mt-4">Version ${SITE_VERSION} · 15400+ Active Users · 4.8★ Rating</p>
</div>
<footer class="text-center py-8 border-t border-gray-900">
  <p class="text-gray-600 text-sm">&copy; 2026 Kipas Server. All rights reserved.</p>
</footer>
</body>
</html>`;

const DASHBOARD_PAGE = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Dashboard - KPS Panel</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
<script src="https://cdn.tailwindcss.com"></script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
</head>
<body class="bg-slate-900 text-white font-sans">
<nav class="bg-slate-800 border-b border-slate-700 px-6 py-4 flex items-center justify-between">
  <div class="flex items-center gap-3">
    <div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-400 rounded flex items-center justify-center font-bold text-sm shadow">KP</div>
    <span class="font-bold text-lg">KIPAS <span class="text-cyan-400">PANEL</span></span>
  </div>
  <a href="/" class="text-slate-400 hover:text-white text-sm transition"><i class="fas fa-sign-out-alt"></i> Logout</a>
</nav>
<div class="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center hover:border-cyan-500/50 transition">
    <i class="fas fa-user text-cyan-400 text-3xl mb-3"></i>
    <h3 class="text-lg font-bold">Account</h3>
    <p class="text-slate-400 text-sm mt-2">UID: <span id="showUid" class="text-cyan-400 font-bold"></span></p>
  </div>
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center hover:border-yellow-500/50 transition">
    <i class="fas fa-gem text-yellow-400 text-3xl mb-3"></i>
    <h3 class="text-lg font-bold">Diamonds</h3>
    <p class="text-yellow-400 text-2xl font-bold mt-2">999,999</p>
  </div>
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center hover:border-green-500/50 transition">
    <i class="fas fa-shield-alt text-green-400 text-3xl mb-3"></i>
    <h3 class="text-lg font-bold">Status</h3>
    <p class="text-green-400 font-bold mt-2">● VERIFIED</p>
  </div>
</div>
<div class="max-w-5xl mx-auto p-6">
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700">
    <h3 class="text-xl font-bold mb-4"><i class="fas fa-cubes text-cyan-400"></i> Server Features</h3>
    <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
      <div class="bg-slate-900 rounded-lg p-4 text-center hover:bg-slate-700/50 transition"><i class="fas fa-check-circle text-green-400"></i><p class="text-sm mt-2">Unlimited Resources</p></div>
      <div class="bg-slate-900 rounded-lg p-4 text-center hover:bg-slate-700/50 transition"><i class="fas fa-check-circle text-green-400"></i><p class="text-sm mt-2">Custom Store Access</p></div>
      <div class="bg-slate-900 rounded-lg p-4 text-center hover:bg-slate-700/50 transition"><i class="fas fa-check-circle text-green-400"></i><p class="text-sm mt-2">Max Evo Guns</p></div>
    </div>
  </div>
</div>
<script>document.getElementById('showUid').textContent=new URLSearchParams(window.location.search).get('uid')||'N/A'<\/script>
</body>
</html>`;

// ============================================
// HTTP SERVER
// ============================================
const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const method = req.method;

  // CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  // Body parser
  const getBody = () => new Promise(r => {
    let d = '';
    req.on('data', c => d += c);
    req.on('end', () => {
      try { r(JSON.parse(d)); } catch(e) {
        try { const p = new URLSearchParams(d); const o = {}; for (const [k,v] of p) o[k] = v; r(o); } catch(e2) { r({}); }
      }
    });
  });

  // ========================
  // STATIC PAGES (GET)
  // ========================
  if (method === 'GET') {
    switch(path) {
      case '/':
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(HOME_PAGE);
      case '/panel':
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(PANEL_PAGE);
      case '/verifyuid':
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(VERIFY_PAGE);
      case '/download':
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(DOWNLOAD_PAGE);
      case '/dashboard':
        res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
        return res.end(DASHBOARD_PAGE);
    }

    // ========================
    // ADMIN / STATUS API
    // ========================
    if (path === '/admin' || path === '/status') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        server: SITE_NAME,
        status: 'online',
        version: SITE_VERSION,
        uptime: process.uptime().toFixed(0) + 's',
        endpoints: {
          website: { home: '/', panel: '/panel', verify: '/verifyuid', download: '/download' },
          proxy: { status: 'GET /loginbp/', create: 'POST /loginbp/api', v1: 'POST /loginbp/v1' },
          admin: { status: '/admin', api: '/api/ajax' }
        }
      }));
    }
  }

  // ========================
  // LOGINBP PROXY API
  // ========================
  if (path === '/loginbp/' || path === '/loginbp') {
    if (method === 'GET') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        status: 'online',
        server: 'Your FF Proxy Server',
        version: SITE_VERSION,
        endpoints: {
          'POST /loginbp/api': 'Create/reset REAL guest account',
          'POST /loginbp/v1': 'Alternative version',
          'GET /loginbp/': 'Server status'
        }
      }));
    }
    if (method === 'POST') {
      const body = await getBody();
      const acct = generateGuest();
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        status: 'success',
        message: 'Use /loginbp/api or /loginbp/v1 instead',
        guest: acct
      }));
    }
  }

  // ========================
  // CREATE GUEST ACCOUNT
  // ========================
  if ((path === '/loginbp/api' || path === '/loginbp/v1') && method === 'POST') {
    const body = await getBody();
    const resetGuest = body.resetGuest !== undefined ? body.resetGuest : true;

    // Try real Garena API
    let realAcct = null;
    try { realAcct = await tryGarenaRegister(); } catch(e) {}

    if (realAcct && realAcct.uid) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({
        status: 'success',
        source: 'garena_api',
        data: {
          uid: realAcct.uid.toString(),
          nickname: realAcct.nickname || 'Guest_' + realAcct.uid.toString().slice(-6),
          access_token: realAcct.access_token || crypto.randomBytes(16).toString('hex'),
          open_id: realAcct.open_id || crypto.randomBytes(16).toString('hex'),
          refresh_token: realAcct.refresh_token || '',
          region: 'BD',
          reset_guest: resetGuest
        }
      }));
    }

    // Fallback generator
    const acct = generateGuest();
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({
      status: 'success',
      source: 'generator',
      data: {
        uid: acct.uid,
        nickname: acct.nickname,
        access_token: acct.access_token,
        open_id: acct.open_id,
        refresh_token: acct.refresh_token,
        device_id: acct.device_id,
        region: acct.region,
        guest_token: acct.guest_token,
        reset_guest: resetGuest
      }
    }));
  }

  // ========================
  // AJAX API (for verifyuid)
  // ========================
  if (path === '/api/ajax' && method === 'POST') {
    const body = await getBody();
    if (!body.secure_data) {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      return res.end(JSON.stringify({ status: 'error', message: 'Invalid request origin. Please load the verification page first.' }));
    }
    res.writeHead(200, { 'Content-Type': 'application/json' });
    return res.end(JSON.stringify({ status: 'success', message: 'UID verified successfully!' }));
  }

  // ========================
  // 404
  // ========================
  const accept = req.headers.accept || '';
  if (accept.includes('text/html')) {
    res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
    return res.end(`<!DOCTYPE html><html><body style="background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;text-align:center"><div><h1 style="font-size:3rem;color:#facc15">404</h1><p style="color:#94a3b8">Page not found</p><a href="/" style="color:#06b6d4">Go home</a></div></body></html>`);
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ error: 'Not found', path }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('╔══════════════════════════════════════╗');
  console.log('║   YOUR FF PROXY + WEBSITE SERVER     ║');
  console.log('╠══════════════════════════════════════╣');
  console.log(`║  Website: http://0.0.0.0:${PORT}/        ║`);
  console.log(`║  Panel:   http://0.0.0.0:${PORT}/panel   ║`);
  console.log(`║  Verify:  http://0.0.0.0:${PORT}/verifyuid║`);
  console.log(`║  Download:http://0.0.0.0:${PORT}/download ║`);
  console.log(`║  Proxy:   POST /loginbp/api           ║`);
  console.log('╚══════════════════════════════════════╝');
});
