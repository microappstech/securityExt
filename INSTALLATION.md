# Installation Guide - Security Extension

## Prerequisites

- Google Chrome, Brave, Edge, or any Chromium-based browser
- Administrator or user account access to install extensions

## Installation Steps

### Step 1: Get the Extension Files

Choose one of the following:

#### Option A: Clone from Repository
```bash
git clone <repository-url> SecurityExt
cd SecurityExt
```

#### Option B: Download ZIP
1. Download the SecurityExt project as ZIP
2. Extract to your desired location

### Step 2: Enable Developer Mode

#### For Chrome:
1. Open Chrome
2. Go to `chrome://extensions/`
3. Toggle **"Developer mode"** in the top right corner
4. You should see additional buttons appear

#### For Microsoft Edge:
1. Open Edge
2. Go to `edge://extensions/`
3. Toggle **"Developer mode"** in the left sidebar
4. You should see additional buttons appear

#### For Brave:
1. Open Brave
2. Go to `brave://extensions/`
3. Toggle **"Developer mode"** in the top right corner
4. You should see additional buttons appear

### Step 3: Load the Extension

1. Click the **"Load unpacked"** button that appeared after enabling Developer mode
2. Navigate to your SecurityExt folder
3. Select and confirm
4. ✅ The extension is now installed!

### Step 4: Pin the Extension

1. Look for the extension icon in your toolbar (🔒 shield icon)
2. If not visible, click the **Extensions menu** (puzzle piece icon)
3. Find "Security Extension" in the list
4. Click the **pin icon** to add it to your toolbar

## Verification

Once installed:
- You should see the 🔒 icon in your browser toolbar
- Clicking it should show the popup with "Quick Scan" and "Full Scan" buttons
- Navigate to any website and try running a scan

## First Scan Test

1. **Visit a test website** (e.g., https://example.com)
2. **Click the 🔒 extension icon** in your toolbar
3. **Click "Quick Scan"**
4. **Wait** for the scan to complete (2-5 seconds)
5. **Review the results** showing any vulnerabilities

## Troubleshooting

### Extension Icon Not Showing
**Problem**: Can't find the extension icon in toolbar

**Solution**:
1. Go to `chrome://extensions/` (or `edge://extensions/`)
2. Find "Security Extension - Website Vulnerability Tester"
3. Check if it's enabled (blue toggle)
4. Look in the Extensions menu (puzzle piece) if not pinned
5. Click the pin icon to add to toolbar

### "Load unpacked" Button Not Visible
**Problem**: Can't see "Load unpacked" button

**Solution**:
1. Make sure "Developer mode" is enabled (top right/left toggle)
2. The toggle should be **blue** and switched on
3. After enabling, refresh the page
4. Buttons should appear below the search bar

### Extension Not Working
**Problem**: Clicking scan shows no results or errors

**Solution**:
1. Try a different website
2. Check that CORS isn't blocking requests
3. Refresh the page (F5)
4. Try in an incognito window
5. Check browser console (F12) for errors

### "Manifest error" When Loading
**Problem**: Error about manifest_version or invalid manifest

**Solution**:
1. Make sure you're loading the correct folder (containing manifest.json)
2. Check manifest.json is valid (no syntax errors)
3. Use a code editor to verify manifest.json formatting
4. Verify all required files exist

## File Structure Verification

Ensure your SecurityExt folder contains:
```
SecurityExt/
├── manifest.json          ✓ (required)
├── popup.html            ✓ (required)
├── popup.js              ✓ (required)
├── background.js         ✓ (required)
├── content.js            ✓ (required)
├── styles/
│   └── popup.css         ✓ (required)
├── libs/
│   └── security-checker.js ✓ (required)
├── icons/                ✓ (required)
│   ├── icon-16.png
│   ├── icon-48.png
│   └── icon-128.png
└── README.md             (optional)
```

If any file is missing, the extension won't load properly.

## Updating the Extension

To update after making changes:

1. Go to `chrome://extensions/` or `edge://extensions/`
2. Find "Security Extension"
3. Look for a "Reload" icon or button
4. Click to reload the extension
5. Changes take effect immediately

## Uninstalling

If you want to remove the extension:

1. Go to `chrome://extensions/` or `edge://extensions/`
2. Find "Security Extension"
3. Click the **"Remove"** button
4. Confirm removal
5. ✓ Extension is uninstalled

## Advanced: Development Mode

If you're modifying the extension:

1. **Enable Developer Mode** (see Step 2 above)
2. **Open the popup** by clicking the icon
3. **Right-click** → **"Inspect popup"** to debug
4. **Open Console** (F12) to see logs and errors
5. **Make code changes** in your text editor
6. **Click "Reload"** in extensions page to apply changes
7. **Reopen popup** to test changes

## Support

For issues:
1. Check the Troubleshooting section above
2. Open browser console (F12 → Console tab) for error messages
3. Try reloading the extension
4. Try in a different browser
5. Check that all files are present

## Next Steps

Once installed and working:
- Scan your own websites to find vulnerabilities
- Fix any issues found
- Re-scan to verify fixes
- Share with your team for collaborative security testing

---

**Happy scanning! 🔒**
