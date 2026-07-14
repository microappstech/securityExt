// Security Checker Library
// Contains security analysis functions

const SecurityChecker = {
    /**
     * Check for XSS vulnerabilities
     */
    checkXSS(html) {
        const vulnerabilities = [];
        const xssPatterns = [
            { pattern: /<script[^>]*>[\s\S]*?<\/script>/gi, name: 'Script tags' },
            { pattern: /on\w+\s*=\s*["'][^"']*["']/gi, name: 'Event handlers' },
            { pattern: /javascript:/gi, name: 'JavaScript protocol' },
            { pattern: /eval\(/gi, name: 'Eval function' }
        ];

        xssPatterns.forEach((item, index) => {
            if (item.pattern.test(html)) {
                vulnerabilities.push({
                    id: `xss-${index}`,
                    name: 'XSS Risk: ' + item.name,
                    type: 'XSS',
                    severity: 'high',
                    description: `Potential XSS vulnerability: ${item.name}`,
                    recommendation: 'Sanitize inputs, use proper encoding, and implement CSP headers.',
                    details: item.name
                });
            }
        });

        return vulnerabilities;
    },

    /**
     * Check for SQL Injection indicators
     */
    checkSQLi(html) {
        const vulnerabilities = [];
        const sqlPatterns = [
            /SQL syntax error/gi,
            /database error/gi,
            /mysql_fetch/gi,
            /ORA-\d+/gi
        ];

        for (const pattern of sqlPatterns) {
            if (pattern.test(html)) {
                vulnerabilities.push({
                    id: 'sqli-' + pattern,
                    name: 'Potential SQL Injection Vulnerability',
                    type: 'SQL Injection',
                    severity: 'critical',
                    description: 'SQL error messages detected in response.',
                    recommendation: 'Use parameterized queries and implement proper error handling.',
                    details: 'SQL error patterns found'
                });
                break;
            }
        }

        return vulnerabilities;
    },

    /**
     * Check security headers
     */
    checkHeaders(headers) {
        const vulnerabilities = [];
        const required = {
            'Strict-Transport-Security': 'high',
            'X-Content-Type-Options': 'medium',
            'X-Frame-Options': 'high',
            'Content-Security-Policy': 'high',
            'X-XSS-Protection': 'medium'
        };

        Object.entries(required).forEach(([headerName, severity]) => {
            if (!headers.get(headerName.toLowerCase())) {
                vulnerabilities.push({
                    id: `header-${headerName}`,
                    name: `Missing: ${headerName}`,
                    type: 'Security Headers',
                    severity: severity,
                    description: `The ${headerName} header is not set.`,
                    recommendation: `Set the ${headerName} header in HTTP responses.`,
                    details: headerName
                });
            }
        });

        return vulnerabilities;
    }
};
