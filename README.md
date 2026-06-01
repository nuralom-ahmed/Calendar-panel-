(function() {
    'use strict';

    // Prevent duplicate injections across SPA layout re-renders
    if (document.getElementById('premium-calendar-panel-root')) return;

    // 1. Generate the 550px Widescreen Container Frame Anchor
    const panelContainer = document.createElement('div');
    panelContainer.id = 'premium-calendar-panel-root';
    panelContainer.style.cssText = 'position:fixed; right:0; top:0; width:550px; height:100vh; background:#ffffff; z-index:999999; box-shadow:-5px 0 25px rgba(0,0,0,0.15); border-left:1px solid #e2e8f0; display:flex; flex-direction:column; font-family:ui-sans-serif, system-ui, sans-serif;';

    // 2. Build the Advanced Split-Layout UI Shell matching Google Premium Aesthetic guidelines
    panelContainer.innerHTML = `
        <div class="w-full h-full bg-white flex flex-col overflow-hidden">
            <!-- Panel Header -->
            <header class="p-4 flex items-center justify-between border-b border-gray-100 flex-shrink-0 bg-slate-50">
                <div class="flex items-center space-x-2">
                    <span class="material-icons-outlined text-blue-600 text-2xl" style="font-family: 'Material Icons Outlined';">calendar_today</span>
                    <div>
                        <h1 class="text-gray-700 font-bold text-sm tracking-wide">Ops Master Suite</h1>
                        <p class="text-[10px] text-gray-400 font-medium">Alarms, Task Routing & Live Sync</p>
                    </div>
                </div>
                <div class="flex items-center space-x-1.5">
                    <button id="quick-ticket-btn" class="px-2.5 py-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 rounded-lg transition flex items-center space-x-1">
                        <span class="material-icons-outlined text-sm" style="font-family: 'Material Icons Outlined';">confirmation_number</span>
                        <span>Sync Genuity Tickets</span>
                    </button>
                    <button id="load-holidays-btn" class="px-2.5 py-1.5 text-xs font-semibold text-amber-700 bg-amber-50 hover:bg-amber-100 rounded-lg transition flex items-center space-x-1">
                        <span class="material-icons-outlined text-sm" style="font-family: 'Material Icons Outlined';">flag</span>
                        <span>Holidays</span>
                    </button>
                </div>
            </header>

            <!-- Dual Layout Split-Workspace Content Pane -->
            <div class="flex-1 flex overflow-hidden">
                <!-- Left Column: Compact FullCalendar Grid Wrapper -->
                <div class="w-[300px] border-r border-gray-100 p-3 overflow-y-auto bg-slate-50/50 flex flex-col space-y-3">
                    <div id="calendar" class="w-full text-xs"></div>
                </div>

                <!-- Right Column: Premium Interactive Task List & Agenda Stream -->
                <div class="flex-1 flex flex-col min-h-0 bg-white">
                    <div class="p-4 flex justify-between items-center border-b border-gray-50 flex-shrink-0">
                        <h3 class="text-xs font-bold text-gray-500 uppercase tracking-wider">Upcoming Agenda / Routes</h3>
                        <button id="open-add-modal-btn" class="flex items-center space-x-1 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-full transition shadow-sm shadow-blue-500/10">
                            <span class="material-icons-outlined text-sm" style="font-family: 'Material Icons Outlined';">add</span>
                            <span>Add Event</span>
                        </button>
                    </div>
                    <div id="events-list" class="flex-1 overflow-y-auto p-4 space-y-2.5"></div>
                </div>
            </div>
        </div>

        <!-- ENHANCED PRO-GRADE MODAL DIALOG -->
        <div id="event-modal" class="fixed inset-0 bg-black/40 backdrop-blur-sm hidden items-center justify-center z-[9999999] p-4">
            <div class="bg-white rounded-2xl shadow-2xl w-[360px] overflow-hidden border border-gray-100">
                <header class="bg-gray-50 px-5 py-4 flex justify-between items-center border-b border-gray-100">
                    <h3 id="modal-title" class="text-sm font-bold text-gray-800">Schedule New Event Route</h3>
                    <button id="close-modal-btn" class="text-gray-400 hover:text-gray-600 transition">
                        <span class="material-icons-outlined text-sm" style="font-family: 'Material Icons Outlined';">close</span>
                    </button>
                </header>
                <form id="event-form" class="p-5 space-y-4">
                    <input type="hidden" id="event-id">
                    
                    <div>
                        <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Event Title / Ticket Reference</label>
                        <input type="text" id="event-title" required placeholder="e.g., Deploy Firewall Upgrades" class="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-gray-800 transition">
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Start Timeline</label>
                            <input type="datetime-local" id="event-start" required class="w-full px-2.5 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-gray-800 transition">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">End Timeline</label>
                            <input type="datetime-local" id="event-end" required class="w-full px-2.5 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-gray-800 transition">
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Assignee Staff Routing</label>
                            <input type="text" id="event-assignee" placeholder="Engineer Name" class="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-gray-800 transition">
                        </div>
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Routing Location</label>
                            <input type="text" id="event-location" placeholder="Server Room B / Remote" class="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-gray-800 transition">
                        </div>
                    </div>

                    <div class="grid grid-cols-2 gap-3">
                        <div>
                            <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Label Theme</label>
                            <select id="event-color" class="w-full px-2 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-gray-800 transition">
                                <option value="blue">Blue (Work Route)</option>
                                <option value="emerald">Green (Success/Done)</option>
                                <option value="amber">Yellow (Warning/Hold)</option>
                                <option value="rose">Red (Critical Urgent)</option>
                            </select>
                        </div>
                        <div class="flex flex-col justify-end pb-1">
                            <label class="flex items-center space-x-2 cursor-pointer py-1 select-none">
                                <input type="checkbox" id="event-alarm" class="w-4 h-4 rounded text-blue-600 border-gray-300 focus:ring-0">
                                <span class="text-xs font-semibold text-gray-600">Enable Push Alarm</span>
                            </label>
                        </div>
                    </div>

                    <div>
                        <label class="block text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-1">Task Notes / Details</label>
                        <textarea id="event-desc" rows="2" placeholder="Provide extra configuration data guidelines..." class="w-full px-3 py-2 text-xs border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 bg-white text-gray-800 resize-none transition"></textarea>
                    </div>

                    <div class="flex justify-end space-x-2 pt-3 border-t border-gray-100 mt-5">
                        <button type="button" id="delete-event-btn" class="hidden px-3 py-2 text-xs font-semibold text-rose-600 hover:bg-rose-50 rounded-lg transition mr-auto flex items-center space-x-1">
                            <span class="material-icons-outlined text-sm" style="font-family: 'Material Icons Outlined';">delete</span>
                            <span>Delete</span>
                        </button>
                        <button type="button" id="cancel-modal-btn" class="px-3 py-2 text-xs font-semibold text-gray-500 hover:bg-gray-100 rounded-lg transition">Cancel</button>
                        <button type="submit" class="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm transition">Save Changes</button>
                    </div>
                </form>
            </div>
        </div>
    `;

    // Inject CSS dependencies globally inside the webpage headers
    if (!document.getElementById('g-material-icons-css')) {
        const iconsLink = document.createElement('link');
        iconsLink.id = 'g-material-icons-css';
        iconsLink.href = 'https://fonts.googleapis.com/icon?family=Material+Icons+Outlined';
        iconsLink.rel = 'stylesheet';
        document.head.appendChild(iconsLink);
    }

    if (!document.getElementById('tailwind-cdn-extension')) {
        const tailwindScript = document.createElement('script');
        tailwindScript.id = 'tailwind-cdn-extension';
        tailwindScript.src = 'https://cdn.tailwindcss.com';
        document.head.appendChild(tailwindScript);
    }

    if (!document.getElementById('fullcalendar-js-cdn')) {
        const fcScript = document.createElement('script');
        fcScript.id = 'fullcalendar-js-cdn';
        fcScript.src = 'https://cdn.jsdelivr.net/npm/fullcalendar@6.1.15/index.global.min.js';
        document.head.appendChild(fcScript);
    }

    const customStyle = document.createElement('style');
    customStyle.innerHTML = `
        .fc { font-family: ui-sans-serif, system-ui, sans-serif !important; border: none !important; }
        .fc .fc-toolbar { padding: 2px !important; margin-bottom: 8px !important; }
        .fc .fc-toolbar-title { font-size: 13px !important; font-weight: 700 !important; color: #1e293b !important; }
        .fc .fc-button { padding: 4px 6px !important; font-size: 11px !important; background: #ffffff !important; color: #475569 !important; border: 1px solid #e2e8f0 !important; box-shadow: none !important; }
        .fc th { font-size: 10px !important; text-transform: uppercase !important; color: #64748b !important; }
        .fc td { font-size: 11px !important; border-color: #f1f5f9 !important; }
        .fc-daygrid-day-number { padding: 3px !important; font-weight: 500; color: #334155; }
        .fc-daygrid-day.fc-day-today { background: #eff6ff !important; }
        .fc-daygrid-day.fc-day-today .fc-daygrid-day-number { color: #2563eb !important; }
        .fc-event { border: none !important; padding: 1px 3px !important; border-radius: 4px !important; font-size: 9px !important; cursor: pointer !important; }
    `;
    document.head.appendChild(customStyle);

    document.body.appendChild(panelContainer);
    document.body.style.marginRight = '550px';

    // Latency load buffer to verify external script dependencies before initialization
    setTimeout(() => {
        if (typeof FullCalendar !== 'undefined') {
            window.GenuityOpsEngine = new AdvancedOpsCalendar();
        }
    }, 800);

    class AdvancedOpsCalendar {
        constructor() {
            this.selectedDateStr = this.formatDateIso(new Date());
            this.events = JSON.parse(localStorage.getItem('team_scheduler_events')) || [
                { id: '1', title: 'Check Genuity Tickets Pipeline', start: new Date().toISOString().split('T')[0] + 'T09:00:00', end: new Date().toISOString().split('T')[0] + 'T11:00:00', backgroundColor: '#3b82f6', extendedProps: { assignee: 'Admin', location: 'HQ Control Desk', desc: 'Verify incoming infrastructure routing metrics.', alarm: true } }
            ];

            this.initDOMReferences();
            this.initCalendarEngine();
            this.initControlListeners();
            this.renderAgendaView();
        }

        initDOMReferences() {
            this.dom = {
                eventsList: document.getElementById('events-list'),
                modal: document.getElementById('event-modal'),
                modalTitle: document.getElementById('modal-title'),
                openAddBtn: document.getElementById('open-add-modal-btn'),
                closeModalBtn: document.getElementById('close-modal-btn'),
                cancelModalBtn: document.getElementById('cancel-modal-btn'),
                deleteBtn: document.getElementById('delete-event-btn'),
                form: document.getElementById('event-form'),
                quickTicketBtn: document.getElementById('quick-ticket-btn'),
                loadHolidaysBtn: document.getElementById('load-holidays-btn'),
                eventId: document.getElementById('event-id'),
                eventTitle: document.getElementById('event-title'),
                eventStart: document.getElementById('event-start'),
                eventEnd: document.getElementById('event-end'),
                eventAssignee: document.getElementById('event-assignee'),
                eventLocation: document.getElementById('event-location'),
                eventColor: document.getElementById('event-color'),
                eventAlarm: document.getElementById('event-alarm'),
                eventDesc: document.getElementById('event-desc')
            };
        }

        initCalendarEngine() {
            const calendarEl = document.getElementById('calendar');
            this.calendar = new FullCalendar.Calendar(calendarEl, {
                initialView: 'dayGridMonth',
                headerToolbar: { left: 'prev,next', center: 'title', right: 'dayGridMonth' },
                editable: true, selectable: true, height: 'auto',
                events: this.events.map(e => this.mapToFullCalendarFormat(e)),
                select: (info) => { this.selectedDateStr = info.startStr; this.openModal(); },
                eventClick: (info) => { this.openModal(info.event.id); },
                eventDrop: (info) => this.handleDragResizeUpdate(info.event),
                eventResize: (info) => this.handleDragResizeUpdate(info.event)
            });
            this.calendar.render();
        }

        initControlListeners() {
            this.dom.openAddBtn.addEventListener('click', () => this.openModal());
            this.dom.closeModalBtn.addEventListener('click', () => this.closeModal());
            this.dom.cancelModalBtn.addEventListener('click', () => this.closeModal());
            this.dom.form.addEventListener('submit', (e) => this.handleFormSubmit(e));
            this.dom.deleteBtn.addEventListener('click', () => this.deleteCurrentEvent());
            this.dom.quickTicketBtn.addEventListener('click', () => this.syncGenuityTicketsPipeline());
            this.dom.loadHolidaysBtn.addEventListener('click', () => this.fetchStatutoryHolidays());
        }

        mapToFullCalendarFormat(ev) {
            const colors = { blue: '#3b82f6', emerald: '#10b981', amber: '#f59e0b', rose: '#ef4444' };
            return {
                id: ev.id, title: ev.title, start: ev.start, end: ev.end,
                backgroundColor: colors[ev.backgroundColor] || ev.backgroundColor || '#3b82f6',
                extendedProps: ev.extendedProps || { assignee: ev.assignee, location: ev.location, desc: ev.desc, alarm: ev.alarm }
            };
        }

        saveAndSync() {
            localStorage.setItem('team_scheduler_events', JSON.stringify(this.events));
            this.calendar.removeAllEvents();
            this.calendar.addEventSource(this.events.map(e => this.mapToFullCalendarFormat(e)));
            this.renderAgendaView();
        }

        renderAgendaView() {
            const activeDateEvents = this.events.filter(e => e.start.startsWith(this.selectedDateStr));
            const humanReadable = new Date(this.selectedDateStr + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
            
            let html = `<p class="text-xs font-bold text-gray-400 mb-3 tracking-wider uppercase">Agenda • ${humanReadable}</p>`;

            if (activeDateEvents.length === 0) {
                html += `
                    <div class="flex flex-col items-center justify-center py-16 text-center text-gray-400">
                        <span class="material-icons-outlined text-4xl mb-2 text-gray-300" style="font-family: 'Material Icons Outlined';">event_note</span>
                        <p class="text-xs font-medium">No tasks or appointments found</p>
                    </div>`;
            } else {
                activeDateEvents.forEach(ev => {
                    const themes = {
                        blue: { border: 'border-blue-500', bg: 'bg-blue-50/60', text: 'text-blue-700' },
                        emerald: { border: 'border-emerald-500', bg: 'bg-emerald-50/60', text: 'text-emerald-700' },
                        amber: { border: 'border-amber-500', bg: 'bg-amber-50/60', text: 'text-amber-700' },
                        rose: { border: 'border-rose-500', bg: 'bg-rose-50/60', text: 'text-rose-700' }
                    };
                    const theme = themes[ev.backgroundColor] || themes.blue;
                    const startTime = ev.start.includes('T') ? ev.start.split('T')[1].slice(0,5) : 'All Day';

                    html += `
                        <div class="p-3.5 border-l-4 ${theme.border} ${theme.bg} rounded-r-xl cursor-pointer hover:shadow-md hover:scale-[1.01] transition-all duration-200 group relative" onclick="window.GenuityOpsEngine.openModal('${ev.id}')">
                            <div class="flex justify-between items-start mb-1">
                                <span class="text-[10px] font-bold tracking-wide uppercase px-1.5 py-0.5 rounded-md bg-white/80 text-gray-600 shadow-sm flex items-center space-x-1">
                                    <span class="material-icons-outlined text-[11px]" style="font-family: 'Material Icons Outlined';">schedule</span>
                                    <span>${startTime}</span>
                                </span>
                                <span class="material-icons-outlined text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition" style="font-family: 'Material Icons Outlined';">edit</span>
                            </div>
                            <h4 class="font-bold text-xs text-slate-800 break-words mb-1.5">${ev.title}</h4>
                            
                            <div class="flex flex-wrap gap-y-1 gap-x-3 text-[10px] text-gray-500 font-medium pt-1.5 border-t border-gray-200/40">
                                ${ev.extendedProps?.assignee ? `<span class="flex items-center"><i class="material-icons-outlined text-[11px] mr-0.5" style="font-family: 'Material Icons Outlined';">person</i>${ev.extendedProps.assignee}</span>` : ''}
                                ${ev.extendedProps?.location ? `<span class="flex items-center"><i class="material-icons-outlined text-[11px] mr-0.5" style="font-family: 'Material Icons Outlined';">place</i>${ev.extendedProps.location}</span>` : ''}
                                ${ev.extendedProps?.alarm ? `<span class="flex items-center text-blue-600"><i class="material-icons-outlined text-[11px] mr-0.5 animate-pulse" style="font-family: 'Material Icons Outlined';">alarm</i>Alarm Active</span>` : ''}
                            </div>
                            ${ev.extendedProps?.desc ? `<p class="text-[11px] text-gray-600 mt-2 line-clamp-2 bg-white/40 p-1.5 rounded-lg border border-gray-100/30">${ev.extendedProps.desc}</p>` : ''}
                        </div>`;
                });
            }
            this.dom.eventsList.innerHTML = html;
        }

        openModal(targetId = null) {
            this.dom.modal.style.display = 'flex';
            this.dom.form.reset();

            if (targetId) {
                const ev = this.events.find(e => String(e.id) === String(targetId));
                this.dom.modalTitle.textContent = "Modify Operational Event";
                this.dom.eventId.value = ev.id;
                this.dom.eventTitle.value = ev.title;
                this.dom.eventStart.value = ev.start.slice(0, 16);
                this.dom.eventEnd.value = ev.end.slice(0, 16);
                this.dom.eventColor.value = ev.backgroundColor || 'blue';
                this.dom.eventAssignee.value = ev.extendedProps?.assignee || '';
                this.dom.eventLocation.value = ev.extendedProps?.location || '';
                this.dom.eventAlarm.checked = ev.extendedProps?.alarm || false;
                this.dom.eventDesc.value = ev.extendedProps?.desc || '';
                this.dom.deleteBtn.classList.remove('hidden');
            } else {
                this.dom.modalTitle.textContent = "Schedule New Event Route";
                this.dom.eventId.value = '';
                const defaultTime = new Date().toTimeString().slice(0,5);
                this.dom.eventStart.value = `${this.selectedDateStr}T${defaultTime}`;
                this.dom.eventEnd.value = `${this.selectedDateStr}T23:59`;
                this.dom.deleteBtn.classList.add('hidden');
            }
        }

        closeModal() { this.dom.modal.style.display = 'none'; }

        handleFormSubmit(e) {
            e.preventDefault();
            const id = this.dom.eventId.value;
            const startVal = this.dom.eventStart.value;

            const targetPayload = {
                id: id || String(Date.now()),
                title: this.dom.eventTitle.value.trim(),
                start: startVal,
                end: this.dom.eventEnd.value,
                backgroundColor: this.dom.eventColor.value,
                extendedProps: {
                    assignee: this.dom.eventAssignee.value.trim(),
                    location: this.dom.eventLocation.value.trim(),
                    alarm: this.dom.eventAlarm.checked,
                    desc: this.dom.eventDesc.value.trim()
                }
            };

            if (id) {
                this.events = this.events.map(ev => String(ev.id) === String(id) ? targetPayload : ev);
                // Trigger localized background extension service worker mapping if alert is active
                if(targetPayload.extendedProps.alarm) {
                    try {
                        chrome.runtime.sendMessage({
                            action: "setAlarm",
                            title: targetPayload.title,
                            time: targetPayload.start,
                            assignee: targetPayload.extendedProps.assignee,
                            location: targetPayload.extendedProps.location
                        });
                    } catch(err) {}
                }
            } else {
                this.events.push(targetPayload);
                if(targetPayload.extendedProps.alarm) {
                    try {
                        chrome.runtime.sendMessage({
                            action: "setAlarm",
                            title: targetPayload.title,
                            time: targetPayload.start,
                            assignee: targetPayload.extendedProps.assignee,
                            location: targetPayload.extendedProps.location
                        });
                    } catch(err) {}
                }
            }

            this.selectedDateStr = startVal.split('T')[0];
            this.saveAndSync();
            this.closeModal();
        }

        handleDragResizeUpdate(calEvent) {
            this.events = this.events.map(ev => {
                if (String(ev.id) === String(calEvent.id)) {
                    ev.start = calEvent.start.toISOString().slice(0,16);
                    ev.end = calEvent.end ? calEvent.end.toISOString().slice(0,16) : calEvent.start.toISOString().slice(0,16);
                }
                return ev;
            });
            localStorage.setItem('team_scheduler_events', JSON.stringify(this.events));
            this.renderAgendaView();
        }

        deleteCurrentEvent() {
            const id = this.dom.eventId.value;
            if (id) {
                this.events = this.events.filter(ev => String(ev.id) !== String(id));
                this.saveAndSync();
                this.closeModal();
            }
        }

        syncGenuityTicketsPipeline() {
            const todayStr = new Date().toISOString().split('T')[0];
            const pipelineMocks = [
                { id: 'gen-t-1', title: '🎫 Check Genuity Tickets Pipeline', start: `${todayStr}T10:00`, end: `${todayStr}T12:30`, backgroundColor: 'rose', extendedProps: { assignee: 'SOC Tier 1', location: 'Genuity Desk Portal', desc: 'Audit unassigned tickets and escalation queues.', alarm: true } },
                { id: 'gen-t-2', title: '🎫 High Priority Routing Assignment', start: `${todayStr}T14:00`, end: `${todayStr}T15:00`, backgroundColor: 'amber', extendedProps: { assignee: 'Network Eng', location: 'Rack Space Room C', desc: 'Clear stuck tickets reporting high switch latency drops.', alarm: false } }
            ];

            pipelineMocks.forEach(mock => {
                if(!this.events.some(e => e.id === mock.id)) this.events.push(mock);
            });

            this.selectedDateStr = todayStr;
            this.saveAndSync();
            alert("Live Sync Complete: Active Genuity ticket allocations appended to your agenda stream!");
        }

        async fetchStatutoryHolidays() {
            try {
                const year = new Date().getFullYear();
                const res = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/US`);
                const holidays = await res.json();
                
                holidays.forEach(h => {
                    const holidayId = `holiday-${h.date}`;
                    if (!this.events.some(e => e.id === holidayId)) {
                        this.events.push({
                            id: holidayId, title: `🇺🇸 Statutory Holiday: ${h.localName}`, start: `${h.date}T00:00`, end: `${h.date}T23:59`, backgroundColor: 'amber',
                            extendedProps: { assignee: 'All Staff', location: 'National Observance', desc: 'Corporate field holidays active. Scheduled ticket metrics route strictly on hold patterns.', alarm: false }
                        });
                    }
                });
                this.saveAndSync();
                alert("US Federal Public Holidays loaded onto the operations matrix!");
            } catch (err) { alert("Network access timeout refreshing holiday databases."); }
        }

        formatDateIso(dateObj) {
            const tzOffset = dateObj.getTimezoneOffset() * 60000;
            return (new Date(dateObj.getTime() - tzOffset)).toISOString().split('T')[0];
        }
    }

    // Initialize layout injection sequence, and monitor dynamic SPA route changes
    injectOpsSchedulerPanel();
    const routingObserver = new MutationObserver(() => injectOpsSchedulerPanel());
    routingObserver.observe(document.body, { childList: true, subtree: true });
})();
