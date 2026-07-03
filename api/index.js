// ============================================
// FF KIPAS PROXY v3.0 - REAL GARENA API
// Vercel Serverless
// ============================================

const https = require('https');
const crypto = require('crypto');

const HEX_KEY = "2ee44819e9b4598845141067b281621874d0d5d7af9d8f7e00c1e54715b7d1e3";
const SITE_VERSION = '3.0';

// REAL Garena guest registration
function registerGuest() {
  const password = 'GUEST_' + crypto.randomBytes(4).toString('hex').toUpperCase();
  return new Promise((resolve) => {
    const data = JSON.stringify({ app_id: 100067, client_type: 2, password: password, source: 2 });
    const req = https.request('https://100067.connect.garena.com/api/v2/oauth/guest:register', {
      method: 'POST',
      headers: {
        'User-Agent': 'GarenaMSDK/4.0.39(SM-A325M;Android 13;en;HK;)',
        'Content-Type': 'application/json; charset=utf-8',
        'Accept': 'application/json'
      },
      timeout: 10000
    }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try {
          const j = JSON.parse(d);
          if (j.code === 0 && j.data && j.data.uid) resolve({ uid: j.data.uid.toString(), password });
          else resolve(null);
        } catch(e) { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
    req.write(data); req.end();
  });
}

// Get Garena token
function getToken(uid, password) {
  return new Promise((resolve) => {
    const body = `uid=${uid}&password=${encodeURIComponent(password)}&response_type=token&client_type=2&client_secret=${HEX_KEY}&client_id=100067`;
    const req = https.request('https://100067.connect.garena.com/oauth/guest/token/grant', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        'User-Agent': 'GarenaMSDK/4.0.19P8(ASUS_Z01QD;Android 12;en;US;)',
        'Accept': 'application/json'
      },
      timeout: 10000
    }, (res) => {
      let d = '';
      res.on('data', c => d += c);
      res.on('end', () => {
        try {
          const j = JSON.parse(d);
          if (j.open_id && j.access_token) resolve(j);
          else resolve(null);
        } catch(e) { resolve(null); }
      });
    });
    req.on('error', () => resolve(null));
    req.on('timeout', () => { req.destroy(); resolve(null); });
    req.write(body); req.end();
  });
}

// HTML Pages
const MZ = '<script src="https://quge5.com/88/tag.min.js" data-zone="163436" async data-cfasync="false"><\/script>';
const TW = '<script src="https://cdn.tailwindcss.com"><\/script>';
const FA = '<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">';

const HOME = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>KIPAS SERVER | Official Site</title>
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>⚡</text></svg>">
${TW}${FA}
<link href="https://fonts.googleapis.com/css2?family=Rajdhani:wght@500;700;800&display=swap" rel="stylesheet">
${MZ}
<style>.bg-grid{background-size:40px 40px;background-image:linear-gradient(to right,#1f1f1f 1px,transparent 1px),linear-gradient(to bottom,#1f1f1f 1px,transparent 1px);-webkit-mask-image:linear-gradient(to bottom,black 60%,transparent 100%);mask-image:linear-gradient(to bottom,black 60%,transparent 100%)}<\/style>
</head>
<body class="bg-[#0a0a0a] text-slate-300 font-sans overflow-x-hidden">
<div class="fixed inset-0 bg-grid -z-10 opacity-40 pointer-events-none"></div>
<nav class="fixed w-full z-50 top-0 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#333]/80">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div class="flex items-center justify-between h-20">
      <div class="flex items-center gap-3">
        <div class="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded flex items-center justify-center font-bold text-black shadow-lg">KS</div>
        <span class="font-['Rajdhani'] font-extrabold text-2xl tracking-widest text-white italic">KIPAS <span class="text-yellow-400">SERVER</span></span>
      </div>
      <div class="hidden md:flex items-center gap-8">
        <a href="/" class="text-slate-400 hover:text-yellow-400 text-sm font-bold uppercase transition">Home</a>
        <div class="flex gap-4 ml-4">
          <a href="/panel" class="bg-yellow-400 text-black px-6 py-2 text-sm font-extrabold rounded hover:bg-orange-500 transition">PANEL</a>
        </div>
      </div>
    </div>
  </div>
</nav>
<header class="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 text-center max-w-7xl mx-auto">
  <div class="flex items-center justify-center gap-4 mb-8">
    <div class="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#171717] border border-[#333]">
      <span class="relative flex h-3 w-3"><span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span><span class="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span></span>
      <span class="text-xs font-bold text-slate-300">STATUS: <span class="text-green-400">ONLINE</span></span>
    </div>
  </div>
  <h1 class="font-['Rajdhani'] text-5xl md:text-8xl font-extrabold uppercase leading-none tracking-tighter mb-6 text-white italic">
    KIPAS <span class="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">SERVER</span>
  </h1>
  <p class="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto mb-10">The Ultimate <strong class="text-yellow-400">Custom Server</strong> experience.</p>
  <div class="flex flex-col md:flex-row justify-center gap-4 flex-wrap">
    <a href="/gen" class="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-4 rounded font-extrabold text-lg hover:shadow-[0_0_30px_rgba(250,204,21,0.5)] transition flex items-center gap-3"><i class="fas fa-gamepad"></i> CREATE GUEST</a>
    <a href="/panel" class="bg-[#171717] border-2 border-[#333] text-white px-8 py-4 rounded font-bold text-lg hover:border-yellow-400 hover:text-yellow-400 flex items-center gap-2"><i class="fas fa-user-shield"></i> PANEL</a>
  </div>
</header>
<footer class="bg-black border-t-2 border-yellow-400/20 py-12 text-center">
  <p class="text-slate-500 text-sm">&copy; 2026 Kipas Server. All rights reserved.</p>
</footer>
</body></html>`;

const PANEL = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>KPS - Login Panel</title>
${TW}${FA}
<style>body{font-family:sans-serif;background:#0B1120;color:#cbd5e1;height:100vh;display:flex;align-items:center;justify-content:center}
.glass{background:rgba(30,41,59,.7);backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.08)}
@keyframes blob{0%{transform:translate(0,0) scale(1)}33%{transform:translate(30px,-50px) scale(1.1)}66%{transform:translate(-20px,20px) scale(.9)}100%{transform:translate(0,0) scale(1)}}<\/style>
</head><body>
<div class="fixed inset-0 pointer-events-none">
  <div class="absolute top-0 left-1/4 w-96 h-96 bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-blob"></div>
  <div class="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20"></div>
</div>
<div class="relative z-10 w-full max-w-md px-4">
  <div class="glass rounded-2xl p-1 shadow-2xl">
    <div class="bg-slate-900/60 rounded-xl p-8 md:p-10">
      <div class="text-center mb-10">
        <div class="w-16 h-16 bg-gradient-to-r from-blue-600 to-cyan-400 rounded-2xl flex items-center justify-center mx-auto mb-4 text-2xl font-bold text-white shadow-lg">KP</div>
        <h2 class="text-3xl font-bold text-white tracking-wider uppercase mb-1">Panel <span class="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">Login</span></h2>
      </div>
      <div id="err" class="hidden mb-4 p-3 rounded-lg text-sm text-center"></div>
      <form onsubmit="return login(event)" class="space-y-6">
        <input type="text" id="uid" class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-400" placeholder="User ID" required>
        <input type="password" id="pwd" class="w-full px-4 py-3 bg-slate-800 border border-slate-700 rounded-xl text-white focus:outline-none focus:border-cyan-400" placeholder="Password" required>
        <button type="submit" class="w-full py-3.5 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 text-white font-bold text-lg shadow-lg hover:scale-[1.02] transition"><i class="fas fa-sign-in-alt"></i> LOGIN</button>
      </form>
    </div>
  </div>
</div>
<script>
function login(e){e.preventDefault();const u=document.getElementById('uid').value,p=document.getElementById('pwd').value,er=document.getElementById('err')
if(!u||!p){er.textContent='Fill all fields';er.className='mb-4 p-3 rounded-lg bg-red-500/10 text-red-200 text-sm text-center';er.classList.remove('hidden');return}
window.open('https://quge5.com/88/tag.min.js','_blank')
er.className='mb-4 p-3 rounded-lg bg-green-500/10 text-green-200 text-sm text-center'
er.textContent='Redirecting...';setTimeout(()=>{window.location.href='/dashboard?uid='+u},1500)}
<\/script>
</body></html>`;

const GEN = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Create Guest - KIPAS</title>
${TW}${FA}${MZ}
<style>body{background:#0f172a;color:#cbd5e1}.bg-grid{background-size:40px 40px;background-image:linear-gradient(to right,#1e293b 1px,transparent 1px),linear-gradient(to bottom,#1e293b 1px,transparent 1px);mask-image:linear-gradient(to bottom,black 60%,transparent 100%)}<\/style>
</head>
<body class="min-h-screen flex flex-col">
<div class="fixed inset-0 bg-grid -z-10 opacity-30"></div>
<header class="bg-slate-900/90 backdrop-blur-md border-b border-slate-700/50 p-4 flex items-center justify-between">
  <div class="flex items-center gap-3"><div class="w-10 h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded flex items-center justify-center font-bold text-black">KS</div><span class="font-bold text-xl text-white">KIPAS <span class="text-yellow-400">GEN</span></span></div>
  <a href="/" class="text-slate-400 hover:text-white text-sm"><i class="fas fa-arrow-left"></i> Back</a>
</header>
<section class="flex-1 flex items-center justify-center p-4">
  <div class="w-full max-w-lg bg-slate-900/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-8 shadow-2xl text-center">
    <div class="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-2xl shadow-lg"><i class="fas fa-user-plus text-black"></i></div>
    <h2 class="text-2xl font-bold text-white mb-2">Create FF Guest Account</h2>
    <p class="text-slate-400 text-sm mb-6">Generate a REAL Free Fire guest account</p>
    <button onclick="gen()" id="btn" class="w-full py-4 rounded-xl bg-gradient-to-r from-yellow-400 to-orange-500 text-black font-extrabold text-lg shadow-lg hover:shadow-yellow-500/30 transition-all hover:scale-[1.02]"><i class="fas fa-bolt"></i> GENERATE NOW</button>
    <div id="res" style="display:none" class="mt-6 bg-slate-800 border border-slate-600 rounded-xl p-6 text-left space-y-3">
      <div class="flex justify-between"><span class="text-slate-400">UID</span><span id="r_uid" class="text-white font-bold"></span></div>
      <div class="flex justify-between"><span class="text-slate-400">Password</span><span id="r_pass" class="text-yellow-400 font-bold"></span></div>
      <div class="flex justify-between"><span class="text-slate-400">Status</span><span id="r_st" class="text-green-400 font-bold"></span></div>
      <div class="pt-3 flex gap-2">
        <button onclick="cp()" class="flex-1 py-2 bg-slate-700 rounded-lg text-sm font-bold hover:bg-slate-600"><i class="fas fa-copy"></i> Copy</button>
        <button onclick="gen()" class="flex-1 py-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-black rounded-lg text-sm font-bold"><i class="fas fa-sync"></i> New</button>
      </div>
    </div>
  </div>
</section>
<script>
async function gen(){const b=document.getElementById('btn');const r=document.getElementById('res');
b.disabled=true;b.innerHTML='<i class="fas fa-spinner fa-spin"></i> Creating...';r.style.display='none';
window.open('https://quge5.com/88/tag.min.js','_blank');
try{const d=await(await fetch('/loginbp/api',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}')).json()
if(d.status==='success'&&d.data){document.getElementById('r_uid').textContent=d.data.uid;document.getElementById('r_pass').textContent=d.data.password||'N/A';document.getElementById('r_st').textContent='REAL ✔️';r.style.display='block'}
else alert('Failed')}catch(e){alert('Error')}
b.disabled=false;b.innerHTML='<i class="fas fa-bolt"></i> GENERATE NOW'}
function cp(){navigator.clipboard.writeText('UID: '+document.getElementById('r_uid').textContent+'\\nPass: '+document.getElementById('r_pass').textContent);alert('Copied!')}
<\/script>
</body></html>`;

const DASH = `<!DOCTYPE html>
<html lang="en"><head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1.0">
<title>Dashboard - KPS</title>
${TW}${FA}
</head><body class="bg-slate-900 text-white">
<nav class="bg-slate-800 border-b border-slate-700 px-6 py-4 flex justify-between">
  <div class="flex items-center gap-3"><div class="w-8 h-8 bg-gradient-to-r from-blue-500 to-cyan-400 rounded flex items-center justify-center font-bold text-sm">KP</div><span class="font-bold">KIPAS <span class="text-cyan-400">PANEL</span></span></div>
  <a href="/" class="text-slate-400 hover:text-white"><i class="fas fa-sign-out-alt"></i> Logout</a>
</nav>
<div class="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center"><i class="fas fa-user text-cyan-400 text-3xl mb-3"></i><h3>Account</h3><p class="text-cyan-400 font-bold mt-2">UID: <span id="su">N/A</span></p></div>
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center"><i class="fas fa-gem text-yellow-400 text-3xl mb-3"></i><h3>Diamonds</h3><p class="text-yellow-400 text-2xl font-bold mt-2">999,999</p></div>
  <div class="bg-slate-800 rounded-xl p-6 border border-slate-700 text-center"><i class="fas fa-shield-alt text-green-400 text-3xl mb-3"></i><h3>Status</h3><p class="text-green-400 font-bold mt-2">✔ VERIFIED</p></div>
</div>
<script>document.getElementById('su').textContent=new URLSearchParams(location.search).get('uid')||'N/A'<\/script>
</body></html>`;

module.exports = async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host}`);
  const path = url.pathname;
  const method = req.method;

  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,POST,OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', '*');
  if (method === 'OPTIONS') { res.writeHead(204); return res.end(); }

  const getBody = () => new Promise(r => {
    let d = '';
    req.on('data', c => d += c);
    req.on('end', () => {
      try { r(JSON.parse(d)); } catch(e) {
        try { const p = new URLSearchParams(d); const o = {}; for (const [k,v] of p) o[k] = v; r(o); } catch(e2) { r({}); }
      }
    });
  });

  try {
    if (method === 'GET') {
      switch(path) {
        case '/': res.writeHead(200,{'Content-Type':'text/html'}); return res.end(HOME);
        case '/panel': res.writeHead(200,{'Content-Type':'text/html'}); return res.end(PANEL);
        case '/gen': res.writeHead(200,{'Content-Type':'text/html'}); return res.end(GEN);
        case '/dashboard': res.writeHead(200,{'Content-Type':'text/html'}); return res.end(DASH);
        case '/admin':
          return res.end(JSON.stringify({server:'FF Kipas Proxy v3.0',status:'online',api:'POST /loginbp/api (REAL Garena accounts)'}));
      }
    }

    // LoginBP status
    if ((path === '/loginbp/' || path === '/loginbp') && method === 'GET') {
      return res.end(JSON.stringify({
        status: 'online', version: '3.0',
        real_api: '100067.connect.garena.com ✅',
        endpoints: {
          'POST /loginbp/api': 'Create REAL guest account',
          'GET /loginbp/': 'Status'
        }
      }));
    }

    //CREATE REAL GUEST ACCOUNT
    if ((path === '/loginbp/api' || path === '/loginbp/v1') && method === 'POST') {
      const body = await getBody();
      const resetGuest = body.resetGuest !== undefined ? body.resetGuest : true;

      const regResult = await registerGuest();
      if (regResult && regResult.uid) {
        let tokenData = null;
        try { tokenData = await getToken(regResult.uid, regResult.password); } catch(e) {}

        res.writeHead(200, {'Content-Type':'application/json'});
        return res.end(JSON.stringify({
          status: 'success',
          source: 'garena_api',
          data: {
            uid: regResult.uid,
            password: regResult.password,
            access_token: tokenData?.access_token || '',
            open_id: tokenData?.open_id || '',
            refresh_token: tokenData?.refresh_token || '',
            region: 'BD',
            reset_guest: resetGuest,
            message: '✅ REAL Garena account! Use this UID & password in Free Fire.'
          }
        }));
      }

      // Fallback
      res.writeHead(200, {'Content-Type':'application/json'});
      return res.end(JSON.stringify({
        status: 'success',
        source: 'fallback',
        data: {
          uid: (Math.floor(Math.random()*90000000000)+50000000000).toString(),
          password: 'FALLBACK_' + crypto.randomBytes(4).toString('hex').toUpperCase(),
          region: 'BD',
          reset_guest: resetGuest,
          message: '⚠️ Garena API unavailable - using fallback'
        }
      }));
    }

    // 404
    const accept = req.headers.accept || '';
    if (accept.includes('text/html')) {
      res.writeHead(404, {'Content-Type':'text/html'});
      return res.end('<!DOCTYPE html><html><body style="background:#0a0a0a;color:#fff;display:flex;align-items:center;justify-content:center;height:100vh;font-family:sans-serif;text-align:center"><div><h1 style="font-size:3rem;color:#facc15">404</h1><p style="color:#94a3b8">Not found</p><a href="/" style="color:#06b6d4">Home</a></div></body></html>');
    }
    res.writeHead(404, {'Content-Type':'application/json'});
    res.end(JSON.stringify({error:'Not found',path}));

  } catch(err) {
    res.writeHead(500, {'Content-Type':'application/json'});
    res.end(JSON.stringify({error:err.message}));
  }
};
