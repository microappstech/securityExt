# 🔒 Security Extension - Browser Vulnerability Tester

A powerful **Chrome/Edge browser extension** for testing websites for common security vulnerabilities. Simply install, click the extension icon, and get instant security analysis.

## ✨ Features

### 🔍 Real-Time Security Analysis

Instantly detect and analyze:

1. **❌ No HTTPS** - Unencrypted connections detected
2. **🔓 Missing Security Headers** - Checks for HSTS, CSP, X-Frame-Options, etc.
3. **💉 XSS Risks** - Detects potential Cross-Site Scripting vulnerabilities
4. **🔨 SQL Injection Risks** - Identifies SQL error messages and injection patterns
5. **🚨 CSRF Vulnerabilities** - Finds forms without CSRF protection
6. **📚 Outdated Libraries** - Detects vulnerable JavaScript dependencies
7. **ℹ️ Information Disclosure** - Finds server technology leaks

### 📊 Beautiful Reports

- Color-coded vulnerability severity levels
- Detailed descriptions and recommendations
- Quick fixes and best practices
- Export reports as JSON

## 🚀 Installation

### For Chrome/Chromium browsers:

#### Method 1: Load Unpacked (Developer Mode)

1. **Download or Clone** this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable **"Developer mode"** (toggle in top right)
4. Click **"Load unpacked"**
5. Select the `SecurityExt` folder
6. ✅ Extension is now installed!

#### Method 2: Microsoft Edge

1. Open Edge and go to `edge://extensions/`
2. Enable **"Developer mode"** (toggle in left sidebar)
3. Click **"Load unpacked"**
4. Select the `SecurityExt` folder
5. ✅ Extension is now installed!

## 📖 Usage

### Quick Start

1. **Install the extension** (see Installation above)
2. **Navigate to any website** you want to test
3. **Click the extension icon** (🔒 shield icon in toolbar)
4. Choose **Quick Scan** or **Full Scan**
5. **View results** in the beautiful popup panel

### Scan Types

#### ⚡ Quick Scan
- HTTPS validation
- Security headers check
- CSRF protection
- Information disclosure
- **Duration**: ~2-5 seconds

#### 🔍 Full Scan
- All Quick Scan checks
- XSS vulnerability analysis
- SQL injection patterns
- Outdated libraries detection
- **Duration**: ~5-10 seconds

### Understanding Results

#### Severity Levels
- 🔴 **Critical** - Immediate action required
- 🟠 **High** - Should be fixed ASAP
- 🟡 **Medium** - Should be addressed
- 🟢 **Low** - Minor issues
- 🔵 **Info** - Informational findings

#### Each Finding Includes
- **Name** - Type of vulnerability
- **Description** - What was found
- **Fix** - How to remediate the issue
- **Severity** - Risk level

## 🛡️ Security Recommendations

### For XSS Protection
```
✓ Sanitize all user inputs
✓ Use proper output encoding
✓ Implement Content Security Policy (CSP)
✓ Use modern frameworks (React, Vue, Angular)
```

### For SQL Injection Prevention
```
✓ Use prepared statements
✓ Use parameterized queries
✓ Implement input validation
✓ Use ORM frameworks
✓ Apply principle of least privilege
```

### For HTTPS/SSL Security
```
✓ Enable HTTPS for all traffic
✓ Use TLS 1.2 or higher
✓ Keep certificates updated
✓ Implement HSTS headers (Strict-Transport-Security)
```

### For Security Headers
```
✓ Strict-Transport-Security (HSTS)
✓ Content-Security-Policy (CSP)
✓ X-Frame-Options (Clickjacking protection)
✓ X-Content-Type-Options: nosniff
✓ X-XSS-Protection
✓ Referrer-Policy
```

### For CSRF Protection
```
✓ Implement CSRF tokens
✓ Use SameSite cookie attributes
✓ Validate Origin headers
✓ Proper session management
```

### For Dependency Security
```
✓ Keep libraries updated
✓ Monitor security advisories
✓ Use npm audit regularly
✓ Remove unused dependencies
```

## 📁 Project Structure

```
SecurityExt/
├── manifest.json          # Chrome/Edge extension manifest
├── popup.html            # Extension popup UI
├── popup.js              # Popup logic and results display
├── background.js         # Background service worker (scanning)
├── content.js            # Content script for page interaction
├── styles/
│   └── popup.css         # Popup styling
├── libs/
│   └── security-checker.js # Security analysis library
├── icons/                # Extension icons
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md             # This file
```

## ⚙️ How It Works

1. **You click the extension icon** → Popup opens
2. **You click "Quick Scan" or "Full Scan"** → Request sent to background script
3. **Background script analyzes** the current website:
   - Fetches the page
   - Analyzes HTML and headers
   - Checks for vulnerabilities
   - Detects security issues
4. **Results displayed** in beautiful UI with actionable recommendations
5. **You can export** the report as JSON

## 🔒 Privacy & Security

- ✅ **No data sent to external servers** - All analysis happens locally
- ✅ **No tracking or analytics** - Your browsing is private
- ✅ **Open source** - Code is transparent and auditable
- ✅ **Permission limited** - Only accesses current page

## ⚠️ Important Notes

- This tool is for **authorized security testing only**
- Always get **permission before testing** any website
- Results are **indicators only** - manual review is recommended
- Some checks require the page to load **without CORS restrictions**
- **Localhost and file:// URLs** may have limited scanning

## 🐛 Troubleshooting

### Extension not appearing in toolbar?
- Make sure it's enabled in `chrome://extensions/`
- Restart the browser

### No results showing?
- The website might block automated requests
- Try a different website to test
- Check browser console (F12) for errors

### Some checks show "error"?
- CORS restrictions might prevent the scan
- Try scanning from the same domain
- Some checks require authentication

## 🚀 Future Features

- [ ] Authenticated endpoint scanning
- [ ] Custom vulnerability rules
- [ ] Proxy support
- [ ] Rate limiting controls
- [ ] Scan history & reports
- [ ] PDF report export
- [ ] Batch URL scanning
- [ ] Real-time monitoring

## 📝 License

MIT - Free to use for educational and authorized testing purposes

## ⚖️ Disclaimer

This tool is provided for **educational and authorized security testing purposes only**. 

**Unauthorized access to computer systems is illegal.**

Always:
- ✅ Obtain proper authorization
- ✅ Follow local laws and regulations
- ✅ Respect privacy and security
- ✅ Use responsibly

## 💬 Support & Contributing

- Found a bug? Open an issue
- Have a feature request? Let us know
- Want to contribute? Pull requests welcome

## 🔗 Quick Links

- [Report a Bug](../../issues)
- [Request a Feature](../../issues)
- [Security Policy](SECURITY.md)

---

**Made with ❤️ for web security professionals and developers**
