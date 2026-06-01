// Background thread to handle enterprise alarm schedules and system notifications cleanly
chrome.alarms.onAlarm.addListener((alarm) => {
  // Parse data properties split from alarm names
  const [title, assignee, location] = alarm.name.split('|||');
  
  chrome.notifications.create({
    type: 'basic',
    iconUrl: 'https://cdn-icons-png.flaticon.com/512/3652/3652191.png',
    title: '⏰ Operational Event Alert!',
    message: `Task: ${title}\nAssignee: ${assignee || 'Unassigned'}\nLocation: ${location || 'N/A'}`,
    priority: 2
  });
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "setAlarm") {
    const triggerTime = new Date(request.time).getTime();
    // Unique key bundle to pass structured string properties through standard alarm names
    const uniqueAlarmKey = `${request.title}|||${request.assignee}|||${request.location}`;
    chrome.alarms.create(uniqueAlarmKey, { when: triggerTime });
    sendResponse({ status: "Alarm scheduled successfully" });
  }
});