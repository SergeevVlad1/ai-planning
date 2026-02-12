/// <reference types="chrome" />

// Listen for tab updates
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === 'complete' && tab.url) {
    // Logic to check blocked domains could go here
    console.log(`Tab updated: ${tab.url}`);
    
    // Example: Check local storage for blocked domains (async)
    chrome.storage.local.get(['blockedDomains'], (result: { blockedDomains?: string[] }) => {
      const blocked = result.blockedDomains || [];
      const hostname = new URL(tab.url!).hostname;
      
      if (blocked.some((domain: string) => hostname.includes(domain))) {
        chrome.tabs.update(tabId, { url: 'blocked.html' }); // You'd need a blocked.html
      }
    });
  }
});

// Setup alarms for periodic AI checks (mock)
chrome.runtime.onInstalled.addListener(() => {
  console.log('Productivity Extension Installed');
  chrome.alarms.create('ai-check', { periodInMinutes: 60 });
});

chrome.alarms.onAlarm.addListener((alarm) => {
  if (alarm.name === 'ai-check') {
    console.log('Running background AI analysis...');
    // In a real app, this would analyze usage data stored in chrome.storage
  }
});
