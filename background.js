// When user clicks the extension icon, open analyzer in a new tab
chrome.action.onClicked.addListener(() => {
  chrome.tabs.create({
    url: 'popup.html'
  });
});
