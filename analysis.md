# ffkipas.my.id — Full Analysis

## Overview
**Domain:** ffkipas.my.id (formerly ffkipasgame.xyz / ffkipas.com)
**Type:** Free Fire Custom Private Server (Kipas Server / KPS)
**Tech Stack:** PHP 8.4.21 + Tailwind CSS + Cloudflare + Ad Network (Monetag + AdSense + popunders)
**Status:** ✅ Live (200 OK)

## Pages Discovered

| Path | HTTP | Size | Description |
|------|------|------|-------------|
| `/` | 200 | 14KB | Home — "Kipas Server Official Site" |
| `/panel` | 200 | 15KB | Login panel — User ID + Password form |
| `/verifyuid` | 200 | 24KB | UID verification wizard (5-step process) |
| `/download` | 200 | 35KB | Download APK page (Kipas Private Server) |
| `/about-us.php` | 200 | 5KB | About page |
| `/privacy-policy.php` | 200 | 7KB | Privacy policy |
| `/api/ajax` | 405 | — | Backend AJAX handler (POST only) |

## Authentication System (`/panel`)
- **Form fields:** User ID (Free Fire UID) + Password
- **JS file:** `assets/js/login.js?v=nn` (currently 404 from curl, likely blocked by Cloudflare)
- **Form action:** `""` (self-posts to PHP)
- **Styling:** Glassmorphism panel, blue/cyan gradient theme, animated background blobs

## UID Verification (`/verifyuid`)
- **5-step fake verification wizard** (UID Validation → Account Analysis → Server Integration → Resource Allocation → Final Authorization)
- Each step forces user to **click an ad link** (`momrollback.com`) before proceeding
- Final step sends POST to `/api/ajax` with base64-encoded JSON payload
- The API endpoint checks origin — returns `{"status":"error","message":"Invalid request origin."}` if loaded directly
- **Hidden fields:** CSRF token, verification hash, page timestamp
- **Ad revenue model:** Forces users through 3+ ad redirects per verification

## Download Page (`/download`)
- **APK file:** Claims to be "Kipas Private Server" mod for Free Fire
- **Rating:** Schema.org markup claims 4.8★ with 15,400 ratings
- **Price:** "FREE" — listed as 0 IDR
- **Features:** Unlimited currency, all items unlocked, anti-ban, competitive rank
- **Heavy ad integration:** Monetag (zone 163436 + zone 171903), popunders from `momrollback.com`

## API Endpoints
- `POST /api/ajax` — Accepts `secure_data` (base64 JSON). Returns JSON. Requires referer/origin check.
  - Parameters: `action=verify_uid`, `uid`, `token`, `verification`, `timestamp`, `steps`

## Key Findings
1. **This is NOT the old ffkipas** — Completely new owner/codebase. The original ffkipasgame.xyz (LoginBP-based) is dead.
2. **Ad scam model** — The UID verification is a psychological trick. Each step forces ad views. The "verification" never actually connects to Garena/FF servers.
3. **PHP backend** — `X-Powered-By: PHP/8.4.21`, uses sessions (`PHPSESSID` cookie).
4. **Cloudflare protected** — All requests proxied through CF. JS files may be blocked selectively.
5. **Anti-adblock** — Obfuscated JS that dynamically loads content + blocks adblock users.

## Comparison with original ffkipasgame.xyz
| Feature | Old ffkipasgame.xyz | New ffkipas.my.id |
|---------|-------------------|------------------|
| **Purpose** | LoginBP proxy / guest generator | Custom server / ad revenue |
| **Backend** | Node.js (LoginBP) | PHP 8.4 |
| **Auth** | AES-encrypted protobuf | Simple UID + Password login |
| **Real FF integration** | Yes (LoginBP servers) | No (fake verification) |
| **Business model** | Tool/service | Ads/affiliate |
