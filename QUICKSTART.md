# 🚀 QUICK START - Security Extension

## Installation (2 minutes)

### 1️⃣ Enable Developer Mode
- **Chrome**: Go to `chrome://extensions/` → Toggle "Developer mode" (top right)
- **Edge**: Go to `edge://extensions/` → Toggle "Developer mode" (left sidebar)
- **Brave**: Go to `brave://extensions/` → Toggle "Developer mode" (top right)

### 2️⃣ Load Extension
1. Click **"Load unpacked"** button
2. Select the **SecurityExt** folder
3. ✅ Done! Icon appears in toolbar

### 3️⃣ First Scan
1. Visit any website (try `https://example.com`)
2. Click the 🔒 **extension icon** in toolbar
3. Click **"Quick Scan"** or **"Full Scan"**
4. See results in 2-10 seconds

---

## What Gets Scanned

✅ **No HTTPS** - Site using unencrypted connection  
✅ **Missing Security Headers** - HSTS, CSP, X-Frame-Options  
✅ **XSS Risks** - Inline scripts and dangerous functions  
✅ **SQL Injection** - Error messages showing  
✅ **CSRF** - Forms without token protection  
✅ **Outdated Libraries** - jQuery, Bootstrap, etc.  
✅ **Information Disclosure** - Server technology leaks  

---

## Scan Results Example

```
🌐 example.com

Risk Level: HIGH
Total Issues: 5

🔴 CRITICAL (0)
🟠 HIGH (2)
  ❌ No HTTPS - Website does not use HTTPS
  ❌ Missing Strict-Transport-Security Header

🟡 MEDIUM (3)
  ⚠️ Missing CSP Header
  ⚠️ Information Disclosure: Server header
  ⚠️ jQuery library detected

✓ Export Report
```

---

## Troubleshooting

| Problem | Solution |
|---------|----------|
| Icon not showing | Go to extensions page, make sure it's enabled |
| "Load unpacked" missing | Enable Developer mode first |
| No scan results | Try different website, check console (F12) |
| Manifest error | Make sure you're loading the right folder |

---

## Files You Need

```
SecurityExt/
✓ manifest.json
✓ popup.html, popup.js
✓ background.js
✓ content.js
✓ styles/popup.css
✓ libs/security-checker.js
✓ icons/icon-16.png, icon-48.png, icon-128.png
```

All files included! ✅

---

## Key Shortcuts

| Action | Shortcut |
|--------|----------|
| Reload extension | Go to extensions page, click "Reload" |
| Debug popup | Right-click popup → "Inspect popup" → F12 |
| Uninstall | Go to extensions page, click "Remove" |

---

## Test Websites

Good sites to test the extension on:
- `https://example.com`
- `https://scanme.nmap.org`
- `https://www.owasp.org/`
- Your own websites

---

## Need Help?

1. **Check Installation Guide** → `INSTALLATION.md`
2. **Check README** → `README.md`
3. **Open Browser Console** → `F12` to see errors
4. **Reload Extension** → Go to extensions, click reload

---

## Next Steps

✓ Install the extension  
✓ Test on a website  
✓ Review the findings  
✓ Check recommendations  
✓ Fix the issues  
✓ Re-scan to verify  

---

**You're all set! Start scanning now! 🔒**

Questions? Read the full documentation in README.md
