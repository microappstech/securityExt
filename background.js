// Background Service Worker for Security Extension

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.action === 'startScan') {
        performScan(message.url, message.scanType).then(results => {
            sendResponse(results);
        }).catch(error => {
            sendResponse({ error: error.message });
        });
        return true; // Keep channel open for async response
    }
});

async function performScan(url, scanType) {
    const vulnerabilities = [];

    try {
        const urlObj = new URL(url);
        
        // HTTPS check
        if (urlObj.protocol !== 'https:') {
            vulnerabilities.push({
                id: 'no-https',
                name: 'No HTTPS',
                type: 'SSL/TLS',
                severity: 'high',
                description: 'Website does not use HTTPS. All data is transmitted unencrypted.',
                recommendation: 'Enable HTTPS and redirect all HTTP traffic to HTTPS.',
                details: 'Protocol: ' + urlObj.protocol
            });
        }

        // Fetch page and analyze
        const response = await fetch(url, {
            method: 'GET',
            credentials: 'omit',
            headers: { 'User-Agent': 'Mozilla/5.0' }
        });

        const html = await response.text();
        const headers = response.headers;

        // Check security headers
        const requiredHeaders = [
            { name: 'Strict-Transport-Security', severity: 'high' },
            { name: 'X-Content-Type-Options', severity: 'medium' },
            { name: 'X-Frame-Options', severity: 'high' },
            { name: 'Content-Security-Policy', severity: 'high' }
        ];

        requiredHeaders.forEach(header => {
            if (!headers.get(header.name.toLowerCase())) {
                vulnerabilities.push({
                    id: 'header-' + header.name,
                    name: 'Missing: ' + header.name,
                    type: 'Security Headers',
                    severity: header.severity,
                    description: `The ${header.name} header is missing.`,
                    recommendation: `Add the ${header.name} header to HTTP responses.`,
                    details: header.name + ' not found in response headers'
                });
            }
        });

        // Check for XSS vulnerabilities
        if (html.includes('<script') || html.includes('eval(') || html.includes('innerHTML')) {
            vulnerabilities.push({
                id: 'xss-risk',
                name: 'Potential XSS Vulnerability',
                type: 'XSS',
                severity: 'high',
                description: 'JavaScript code patterns detected that could be vulnerable to XSS attacks.',
                recommendation: 'Sanitize all user inputs and use proper output encoding. Implement CSP.',
                details: 'Inline scripts or dangerous functions detected'
            });
        }

        // Check for SQL patterns in responses
        const sqlPatterns = [
            /SQL syntax error/gi,
            /syntax error/gi,
            /database error/gi,
            /mysql_.*error/gi
        ];

        for (const pattern of sqlPatterns) {
            if (pattern.test(html)) {
                vulnerabilities.push({
                    id: 'sqli-risk',
                    name: 'Potential SQL Injection Risk',
                    type: 'SQL Injection',
                    severity: 'high',
                    description: 'SQL error messages visible in response, indicating potential SQL injection vulnerability.',
                    recommendation: 'Use parameterized queries and proper error handling. Hide database errors from users.',
                    details: 'SQL error patterns detected in response'
                });
                break;
            }
        }

        // Check for information disclosure
        const dangerousHeaders = ['Server', 'X-Powered-By', 'X-AspNet-Version'];
        dangerousHeaders.forEach(headerName => {
            const value = headers.get(headerName.toLowerCase());
            if (value) {
                vulnerabilities.push({
                    id: 'info-' + headerName,
                    name: 'Server Information Disclosure',
                    type: 'Information Disclosure',
                    severity: 'low',
                    description: `The ${headerName} header reveals server technology.`,
                    recommendation: `Remove or mask the ${headerName} header.`,
                    details: `Value: ${value}`
                });
            }
        });

        // Check forms for CSRF
        const formMatches = html.match(/<form[^>]*>/gi) || [];
        const csrfTokenMatches = html.match(/csrf|token|_token/gi) || [];

        if (formMatches.length > 0 && csrfTokenMatches.length === 0) {
            vulnerabilities.push({
                id: 'csrf-risk',
                name: 'Missing CSRF Protection',
                type: 'CSRF',
                severity: 'high',
                description: `Found ${formMatches.length} form(s) without CSRF token protection.`,
                recommendation: 'Implement CSRF tokens on all state-changing requests.',
                details: `Forms detected: ${formMatches.length}, CSRF tokens: ${csrfTokenMatches.length}`
            });
        }

        // Check for outdated libraries
        const libraryPatterns = [
            { regex: /jquery[/-]?([0-9.]+)?/gi, name: 'jQuery' },
            { regex: /bootstrap[/-]?([0-9.]+)?/gi, name: 'Bootstrap' },
            { regex: /moment[/-]?([0-9.]+)?/gi, name: 'Moment.js' },
            { regex: /lodash[/-]?([0-9.]+)?/gi, name: 'Lodash' }
        ];

        libraryPatterns.forEach(lib => {
            if (lib.regex.test(html)) {
                vulnerabilities.push({
                    id: 'lib-' + lib.name,
                    name: 'Outdated Library: ' + lib.name,
                    type: 'Dependencies',
                    severity: 'medium',
                    description: `The ${lib.name} library was detected. Verify it's up-to-date.`,
                    recommendation: `Update ${lib.name} to the latest stable version.`,
                    details: lib.name + ' library detected'
                });
            }
        });

        // Check for weak cryptography
        if (html.includes('md5') || html.includes('sha1')) {
            vulnerabilities.push({
                id: 'weak-crypto',
                name: 'Weak Cryptography Detected',
                type: 'Cryptography',
                severity: 'high',
                description: 'Weak cryptographic algorithms (MD5, SHA1) mentioned in code.',
                recommendation: 'Use SHA256 or stronger algorithms for hashing.',
                details: 'Weak algorithm references found'
            });
        }

    } catch (error) {
        console.error('Scan error:', error);
        vulnerabilities.push({
            id: 'scan-error',
            name: 'Scan Error',
            type: 'Error',
            severity: 'info',
            description: 'Error occurred during scanning: ' + error.message,
            recommendation: 'The website may be blocking automated requests or requires authentication.',
            details: error.message
        });
    }

    return {
        vulnerabilities: vulnerabilities,
        totalVulnerabilities: vulnerabilities.length,
        scanComplete: true
    };
}
