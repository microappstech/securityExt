let scanInProgress = false;

document.getElementById('quickScanBtn').addEventListener('click', () => startScan('quick'));
document.getElementById('fullScanBtn').addEventListener('click', () => startScan('full'));
document.getElementById('stopBtn').addEventListener('click', stopScan);
document.getElementById('exportBtn')?.addEventListener('click', exportReport);

async function startScan(scanType) {
    if (scanInProgress) return;
    
    scanInProgress = true;
    
    // Get current tab
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    const currentTab = tabs[0];
    const currentUrl = currentTab.url;

    // Show loading
    document.getElementById('loadingIndicator').style.display = 'block';
    document.getElementById('resultsContainer').style.display = 'none';
    document.getElementById('errorContainer').style.display = 'none';
    document.getElementById('quickScanBtn').disabled = true;
    document.getElementById('fullScanBtn').disabled = true;
    document.getElementById('stopBtn').style.display = 'inline-block';

    try {
        // Send message to background script to start scan
        const response = await chrome.runtime.sendMessage({
            action: 'startScan',
            url: currentUrl,
            scanType: scanType
        });

        if (response && response.vulnerabilities) {
            displayResults(response, currentUrl);
        }
    } catch (error) {
        showError('Error scanning website: ' + error.message);
    } finally {
        scanInProgress = false;
        document.getElementById('loadingIndicator').style.display = 'none';
        document.getElementById('quickScanBtn').disabled = false;
        document.getElementById('fullScanBtn').disabled = false;
        document.getElementById('stopBtn').style.display = 'none';
    }
}

function stopScan() {
    scanInProgress = false;
    document.getElementById('loadingIndicator').style.display = 'none';
    document.getElementById('quickScanBtn').disabled = false;
    document.getElementById('fullScanBtn').disabled = false;
    document.getElementById('stopBtn').style.display = 'none';
    showError('Scan stopped by user');
}

function displayResults(results, url) {
    const container = document.getElementById('resultsContainer');
    
    // Set URL and time
    document.getElementById('scanUrl').textContent = new URL(url).hostname;
    document.getElementById('scanTime').textContent = new Date().toLocaleString();

    // Count by severity
    const severityCounts = {
        critical: 0,
        high: 0,
        medium: 0,
        low: 0,
        info: 0
    };

    results.vulnerabilities.forEach(v => {
        severityCounts[v.severity]++;
    });

    // Update stats
    document.getElementById('totalVulns').textContent = results.vulnerabilities.length;
    document.getElementById('criticalCount').textContent = severityCounts.critical;
    document.getElementById('highCount').textContent = severityCounts.high;
    document.getElementById('mediumCount').textContent = severityCounts.medium;

    // Set risk level
    let riskLevel = 'info';
    if (severityCounts.critical > 0) riskLevel = 'critical';
    else if (severityCounts.high > 0) riskLevel = 'high';
    else if (severityCounts.medium > 0) riskLevel = 'medium';
    else if (severityCounts.low > 0) riskLevel = 'low';

    const riskBadge = document.getElementById('riskBadge');
    riskBadge.className = 'risk-badge risk-' + riskLevel;
    riskBadge.textContent = riskLevel.toUpperCase();

    // Display vulnerabilities
    const vulnList = document.getElementById('vulnerabilityList');
    vulnList.innerHTML = '';

    if (results.vulnerabilities.length === 0) {
        vulnList.innerHTML = '<div class="no-vulnerabilities">✓ No vulnerabilities found!</div>';
    } else {
        results.vulnerabilities.forEach((vuln, index) => {
            const item = document.createElement('div');
            item.className = 'vulnerability-item severity-' + vuln.severity;

            let html = '<div class="vuln-title">';
            html += (index + 1) + '. ' + vuln.name;
            html += '<span class="vuln-severity">' + vuln.severity + '</span>';
            html += '</div>';
            html += '<div class="vuln-description">' + escapeHtml(vuln.description) + '</div>';
            html += '<div class="vuln-recommendation"><strong>Fix:</strong> ' + escapeHtml(vuln.recommendation) + '</div>';

            if (vuln.details) {
                html += '<div style="font-size: 11px; color: #888; word-break: break-all; margin-top: 8px;">' + escapeHtml(vuln.details.substring(0, 150)) + '</div>';
            }

            item.innerHTML = html;
            vulnList.appendChild(item);
        });
    }

    container.style.display = 'block';
}

function showError(message) {
    document.getElementById('errorContainer').style.display = 'block';
    document.getElementById('errorContainer').textContent = '❌ ' + message;
}

function escapeHtml(text) {
    const map = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#039;'
    };
    return text.replace(/[&<>"']/g, m => map[m]);
}

function exportReport() {
    const report = {
        url: document.getElementById('scanUrl').textContent,
        timestamp: document.getElementById('scanTime').textContent,
        totalVulnerabilities: document.getElementById('totalVulns').textContent,
        riskLevel: document.getElementById('riskBadge').textContent,
        generatedAt: new Date().toISOString()
    };

    const dataStr = JSON.stringify(report, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `security-report-${Date.now()}.json`;
    a.click();
    
    URL.revokeObjectURL(url);
}

// Listen for updates from background script
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'updateProgress') {
        document.getElementById('progressText').textContent = message.progress;
    }
});
