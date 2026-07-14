// Content script injected into all pages
// Communicates between the page and background script

console.log('Security Extension: Content script loaded');

// Listen for messages from popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getPageContent') {
        sendResponse({
            html: document.documentElement.outerHTML,
            url: window.location.href,
            title: document.title
        });
    }
});
