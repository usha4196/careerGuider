/* PlaceTrack Ultimate - SPA core */

const state = {
  theme: localStorage.getItem('theme') || 'dark',
  currentView: 'dashboard',
  field: localStorage.getItem('field') || 'all',
  notifications: JSON.parse(localStorage.getItem('notifications') || '[]'),
  achievements: JSON.parse(localStorage.getItem('achievements') || '[]'),
  jobs: [],
  competitions: [],
  notes: [],
  pipeline: {
    applied: [],
    screening: [],
    interview: [],
    offer: []
  },
  documents: [],
  referrals: [],
  quizzes: {},
  analytics: {
    weekly: { applied: [], interviews: [], offers: [] }
  }
};

const qs = (sel, el=document) => el.querySelector(sel);
const qsa = (sel, el=document) => [...el.querySelectorAll(sel)];

function save(key){
  switch(key){
    case 'notifications': localStorage.setItem('notifications', JSON.stringify(state.notifications)); break;
    case 'achievements': localStorage.setItem('achievements', JSON.stringify(state.achievements)); break;
    case 'field': localStorage.setItem('field', state.field); break;
    case 'theme': localStorage.setItem('theme', state.theme); break;
    default: break;
  }
}

function initDemoData(){
  // Jobs (Naukri-like) and MNC connections
  state.jobs = [
    { id: 'j1', title: 'Software Engineer', company: 'TCS', location: 'Bangalore', salary: '6-8 LPA', type: 'Full-time', field: 'technology', url: 'https://www.tcs.com/careers' },
    { id: 'j2', title: 'Data Analyst', company: 'Accenture', location: 'Hyderabad', salary: '7-9 LPA', type: 'Full-time', field: 'business', url: 'https://www.accenture.com/careers' },
    { id: 'j3', title: 'UI/UX Designer', company: 'Adobe', location: 'Remote', salary: '10-14 LPA', type: 'Full-time', field: 'design', url: 'https://www.adobe.com/careers.html' },
    { id: 'j4', title: 'Marketing Associate', company: 'HCLTech', location: 'Noida', salary: '5-7 LPA', type: 'Full-time', field: 'marketing', url: 'https://www.hcltech.com/careers' },
    { id: 'j5', title: 'Financial Analyst', company: 'Deloitte', location: 'Mumbai', salary: '8-12 LPA', type: 'Full-time', field: 'finance', url: 'https://www2.deloitte.com' },
    { id: 'j6', title: 'Biomedical Intern', company: 'Philips', location: 'Pune', salary: 'Stipend', type: 'Internship', field: 'healthcare', url: 'https://www.careers.philips.com' },
    { id: 'j7', title: 'Mechanical Engineer', company: 'Tesla', location: 'Berlin', salary: 'Competitive', type: 'Full-time', field: 'engineering', url: 'https://www.tesla.com/careers' },
    { id: 'j8', title: 'Research Assistant', company: 'IBM', location: 'Bangalore', salary: '8-10 LPA', type: 'Full-time', field: 'science', url: 'https://www.ibm.com/careers' },
  ];

  // Competitions / Unstop-like
  state.competitions = [
    { id: 'c1', title: 'Hackathon 2025', host: 'Google', deadline: '2025-12-01', prize: '₹3,00,000', field: 'technology' },
    { id: 'c2', title: 'Marketing Quiz League', host: 'Unilever', deadline: '2025-11-20', prize: 'Goodies + PPO', field: 'marketing' },
    { id: 'c3', title: 'Finance Case Challenge', host: 'PwC', deadline: '2025-11-30', prize: '₹1,00,000', field: 'finance' },
  ];

  // Notes / Learning Hub
  state.notes = [
    { id: 'n1', subject: 'Algorithms', field: 'technology', level: 'Core', link: 'https://ocw.mit.edu', description: 'Sorting, searching, DP, graphs – cheat sheet + problems.' },
    { id: 'n2', subject: 'Data Structures', field: 'technology', level: 'Core', link: 'https://khanacademy.org', description: 'Arrays, stacks, queues, trees, heaps, hash maps.' },
    { id: 'n3', subject: 'Marketing Principles', field: 'business', level: 'Foundational', link: 'https://www.coursera.org', description: '4Ps, segmentation, positioning with caselets.' },
    { id: 'n4', subject: 'Financial Accounting', field: 'finance', level: 'Foundational', link: 'https://www.edx.org', description: 'Statements, ratios, cash flows basics.' },
    { id: 'n5', subject: 'Anatomy Basics', field: 'healthcare', level: 'Intro', link: 'https://openstax.org', description: 'Systems overview with labelled diagrams.' },
  ];

  // Pipeline demo
  state.pipeline = {
    applied: [ { id: 'p1', jobId: 'j1', title: 'Software Engineer @ TCS', date: '2025-10-01' } ],
    screening: [ ],
    interview: [ { id: 'p2', jobId: 'j2', title: 'Data Analyst @ Accenture', date: '2025-10-10' } ],
    offer: [ ]
  };

  // Analytics demo
  state.analytics.weekly = {
    applied: [2,4,3,5,2,6,4],
    interviews: [0,1,1,2,1,2,1],
    offers: [0,0,0,1,0,1,1]
  };

  // Quizzes
  state.quizzes = {
    algorithms: {
      questions: [
        { q: 'Time complexity of binary search?', options: ['O(n)','O(log n)','O(n log n)'], a: 1 },
        { q: 'Which DS for BFS?', options: ['Stack','Queue','Heap'], a: 1 },
      ]
    }
  };
}

function mount(){
  document.documentElement.classList.toggle('light', state.theme === 'light');
  qs('#fieldSelector').value = state.field;
  setupEvents();
  initDemoData();
  renderView('dashboard');
}

function setupEvents(){
  qs('#sidebarToggle').addEventListener('click', () => {
    const sb = qs('#sidebar');
    sb.classList.toggle('show');
  });

  qsa('.nav-link').forEach(link => link.addEventListener('click', (e) => {
    e.preventDefault();
    const view = link.getAttribute('data-view');
    renderView(view);
    qsa('.nav-link').forEach(l=>l.classList.toggle('active', l===link));
    if (window.innerWidth <= 960) qs('#sidebar').classList.remove('show');
  }));

  qs('#themeToggle').addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('light', state.theme === 'light');
    save('theme');
  });

  qs('#fieldSelector').addEventListener('change', (e) => {
    state.field = e.target.value; save('field');
    renderView(state.currentView);
  });

  qs('#notifBtn').addEventListener('click', () => {
    const panel = qs('#notifPanel');
    const isHidden = panel.hasAttribute('hidden');
    panel.toggleAttribute('hidden', !isHidden);
  });
  qs('#notifClose').addEventListener('click', ()=>qs('#notifPanel').setAttribute('hidden',''));

  qs('#quickAddBtn').addEventListener('click', () => openQuickAdd());

  qs('#globalSearchInput').addEventListener('keydown', (e)=>{
    if(e.key==='Enter') performGlobalSearch(e.target.value.trim());
  });
}

function setNotifBadge(){
  const unread = state.notifications.filter(n=>!n.read).length;
  qs('#notifBadge').textContent = String(unread);
}

function pushNotif({icon='fa-bell', title, text}){
  const id = 'ntf_'+Date.now();
  state.notifications.unshift({id, title, text, icon, ts: new Date().toISOString(), read: false});
  save('notifications');
  setNotifBadge();
  renderNotifList();
  showToast(title + ' — ' + text);
}

function renderNotifList(){
  const list = qs('#notifList');
  list.innerHTML = state.notifications.map(n=>`
    <div class="notif-item">
      <i class="fa-solid ${n.icon}"></i>
      <div>
        <div><strong>${n.title}</strong></div>
        <div class="small">${n.text}</div>
        <div class="small">${new Date(n.ts).toLocaleString()}</div>
      </div>
    </div>
  `).join('');
}

function showToast(msg){
  const c = qs('#toastContainer');
  const el = document.createElement('div');
  el.className='toast'; el.textContent = msg;
  c.appendChild(el);
  setTimeout(()=>{ el.remove(); }, 3500);
}

function switchView(view){
  state.currentView = view;
  qsa('.view').forEach(v => v.toggleAttribute('hidden', v.getAttribute('data-view')!==view));
}

function renderView(view){
  switchView(view);
  const filters = (item) => state.field==='all' ? true : item.field===state.field;
  if(view==='dashboard') renderDashboard();
  if(view==='jobs') renderJobs(filters);
  if(view==='competitions') renderCompetitions(filters);
  if(view==='learning') renderLearning(filters);
  if(view==='pipeline') renderPipeline();
  if(view==='resume') renderResume();
  if(view==='interview') renderInterview();
  if(view==='skills') renderSkills();
  if(view==='networking') renderNetworking();
  if(view==='vault') renderVault();
  if(view==='salary') renderSalary();
  if(view==='calendar') renderCalendar();
  if(view==='analytics') renderAnalytics();
  if(view==='referrals') renderReferrals();
  if(view==='wellness') renderWellness();
  if(view==='feedback') renderFeedback();
  if(view==='research') renderResearch();
  if(view==='emails') renderEmails();
  if(view==='achievements') renderAchievements();
  setNotifBadge();
}

/* Views */
function renderDashboard(){
  const el = qs('#dashboardView');
  el.innerHTML = `
    <div class="section-title">
      <h2>Welcome back 👋</h2>
      <div class="hstack">
        <span class="kpill"><i class="fa-solid fa-bolt"></i> Streak: 3 days</span>
        <span class="kpill"><i class="fa-solid fa-medal"></i> Badges: ${state.achievements.length}</span>
      </div>
    </div>

    <div class="grid cols-3">
      <div class="card">
        <div class="card-title"><strong>Quick Stats</strong></div>
        <div class="list">
          <div class="list-item"><span>Applications Sent</span><strong>${state.analytics.weekly.applied.reduce((a,b)=>a+b,0)}</strong></div>
          <div class="list-item"><span>Interviews</span><strong>${state.analytics.weekly.interviews.reduce((a,b)=>a+b,0)}</strong></div>
          <div class="list-item"><span>Offers</span><strong>${state.analytics.weekly.offers.reduce((a,b)=>a+b,0)}</strong></div>
        </div>
      </div>
      <div class="card">
        <div class="card-title"><strong>Weekly Performance</strong></div>
        <canvas id="chartWeekly" height="120"></canvas>
      </div>
      <div class="card">
        <div class="card-title"><strong>Upcoming</strong></div>
        <div class="vstack">
          <div class="list-item"><span>Interview at Accenture</span><span class="small">Oct 20, 10:00 AM</span></div>
          <div class="list-item"><span>Hackathon deadline</span><span class="small">Dec 1, 11:59 PM</span></div>
          <div class="list-item"><span>Certification renewal</span><span class="small">Nov 15</span></div>
        </div>
      </div>
    </div>

    <div class="grid cols-2 mt16">
      <div class="card">
        <div class="card-title">
          <strong>Recommended Jobs</strong>
          <a class="ghost" data-view="jobs">View all</a>
        </div>
        <div class="grid">
          ${state.jobs.slice(0,4).map(jobCard).join('')}
        </div>
      </div>
      <div class="card">
        <div class="card-title">
          <strong>Competitions & Hackathons</strong>
          <a class="ghost" data-view="competitions">Explore</a>
        </div>
        <div class="grid">
          ${state.competitions.map(compCard).join('')}
        </div>
      </div>
    </div>
  `;
  wireNavLinks(el);
  drawWeeklyChart();
}

function jobCard(j){
  return `
    <div class="card">
      <div class="card-title"><strong>${j.title}</strong><span class="small">${j.company}</span></div>
      <div class="vstack small">
        <span><i class="fa-solid fa-location-dot"></i> ${j.location}</span>
        <span><i class="fa-solid fa-indian-rupee-sign"></i> ${j.salary}</span>
      </div>
      <div class="hstack mt12">
        <button class="secondary" onclick="applyJob('${j.id}')"><i class="fa-solid fa-paper-plane"></i>Apply</button>
        <a class="ghost" href="${j.url}" target="_blank"><i class="fa-solid fa-arrow-up-right-from-square"></i>Company</a>
      </div>
    </div>
  `;
}

function compCard(c){
  return `
    <div class="card">
      <div class="card-title"><strong>${c.title}</strong><span class="small">${c.host}</span></div>
      <div class="vstack small">
        <span><i class="fa-solid fa-calendar"></i> Deadline: ${c.deadline}</span>
        <span><i class="fa-solid fa-trophy"></i> Prize: ${c.prize}</span>
      </div>
      <div class="hstack mt12">
        <button class="primary" onclick="registerCompetition('${c.id}')"><i class="fa-solid fa-check"></i>Register</button>
      </div>
    </div>
  `;
}

function renderJobs(filter){
  const el = qs('#jobsView');
  const jobs = state.jobs.filter(filter);
  el.innerHTML = `
    <div class="section-title">
      <h2>Job Search</h2>
      <div class="hstack">
        <input class="input" id="jobQuery" placeholder="Search role, company, location" style="width:320px" />
        <button class="secondary" id="jobFilterBtn"><i class="fa-solid fa-sliders"></i>Filters</button>
      </div>
    </div>
    <div class="grid cols-3">
      ${jobs.map(jobCard).join('')}
    </div>

    <div class="card mt16">
      <div class="card-title"><strong>Top MNC Connections</strong></div>
      <div class="hstack" style="flex-wrap:wrap">
        ${['Google','Microsoft','Amazon','Apple','Meta','Netflix','Tesla','IBM','TCS','Infosys','HCLTech','Wipro','Accenture','Cognizant','Deloitte','PwC','EY','Capgemini','NVIDIA','Cisco'].map(c=>`<a class="kpill" target="_blank" href="https://www.google.com/search?q=${encodeURIComponent(c+' careers')}\"><i class=\"fa-solid fa-building\"></i>${c}</a>`).join('')}
      </div>
    </div>
  `;
}

function renderCompetitions(filter){
  const el = qs('#competitionsView');
  const comps = state.competitions.filter(filter);
  el.innerHTML = `
    <div class="section-title">
      <h2>Competitions & Events</h2>
      <div class="hstack">
        <span class="kpill"><i class="fa-solid fa-hourglass-half"></i> Deadlines visible</span>
        <button class="secondary" onclick="pushNotif({icon:'fa-trophy',title:'New contest',text:'Check latest hackathon drops'})">Notify me</button>
      </div>
    </div>
    <div class="grid cols-3">
      ${comps.map(compCard).join('')}
    </div>
  `;
}

function renderLearning(filter){
  const el = qs('#learningView');
  const ns = state.notes.filter(filter);
  el.innerHTML = `
    <div class="section-title">
      <h2>Learning Hub – Notes & Quizzes</h2>
      <button class="primary" onclick="openQuiz('algorithms')"><i class="fa-solid fa-pen"></i>Take a Quiz</button>
    </div>
    <div class="grid cols-3">
      ${ns.map(n=>`
        <div class="card">
          <div class="card-title"><strong>${n.subject}</strong><span class="small">${n.level}</span></div>
          <div class="small">${n.description}</div>
          <div class="hstack mt12">
            <a class="secondary" href="${n.link}" target="_blank"><i class="fa-solid fa-arrow-up-right-from-square"></i>Open Notes</a>
            <button class="ghost" onclick="saveNote('${n.id}')"><i class="fa-solid fa-bookmark"></i>Save</button>
          </div>
        </div>
      `).join('')}
    </div>
  `;
}

function renderPipeline(){
  const el = qs('#pipelineView');
  const col = (key,label) => `
    <div class="column" data-col="${key}" ondragover="event.preventDefault()" ondrop="handleDrop(event,'${key}')">
      <h4>${label}</h4>
      <div class="vstack">
        ${state.pipeline[key].map(item=>`
          <div class="card job" draggable="true" ondragstart="handleDrag(event,'${key}','${item.id}')">
            <strong>${item.title}</strong>
            <div class="small">${item.date}</div>
          </div>
        `).join('')}
      </div>
    </div>`;
  el.innerHTML = `
    <div class="section-title"><h2>Application Pipeline</h2>
      <div class="hstack">
        <button class="primary" onclick="openQuickAdd('pipeline')"><i class="fa-solid fa-plus"></i>Add</button>
      </div>
    </div>
    <div class="kanban">
      ${col('applied','Applied')}
      ${col('screening','Screening')}
      ${col('interview','Interview')}
      ${col('offer','Offer')}
    </div>
  `;
}

function renderResume(){
  const el = qs('#resumeView');
  el.innerHTML = `
    <div class="section-title"><h2>Resume Builder & ATS Scanner</h2>
      <div class="hstack">
        <button class="primary" onclick="downloadResume()"><i class="fa-solid fa-download"></i>Download PDF</button>
        <button class="secondary" onclick="scanATS()"><i class="fa-solid fa-gauge-high"></i>ATS Score</button>
      </div>
    </div>
    <div class="card">
      <div class="form-row">
        <div>
          <label class="label">Full Name</label>
          <input id="resName" class="input" placeholder="Your Name"/>
        </div>
        <div>
          <label class="label">Target Role</label>
          <input id="resRole" class="input" placeholder="e.g. Software Engineer"/>
        </div>
      </div>
      <div class="form-row mt12">
        <div>
          <label class="label">Summary</label>
          <textarea id="resSummary" class="textarea" rows="4" placeholder="1-2 sentence pitch"></textarea>
        </div>
        <div>
          <label class="label">Skills (comma separated)</label>
          <input id="resSkills" class="input" placeholder="React, SQL, Java, Figma"/>
        </div>
      </div>
      <div class="form-row mt12">
        <div>
          <label class="label">Experience</label>
          <textarea id="resExp" class="textarea" rows="5" placeholder="Company – Role – Impact"></textarea>
        </div>
        <div>
          <label class="label">Education</label>
          <textarea id="resEdu" class="textarea" rows="5" placeholder="College – Degree – CGPA"></textarea>
        </div>
      </div>
    </div>
  `;
}

function renderInterview(){
  const el = qs('#interviewView');
  el.innerHTML = `
    <div class="section-title"><h2>Interview Preparation</h2></div>
    <div class="grid cols-2">
      <div class="card">
        <div class="card-title"><strong>Common HR Questions</strong></div>
        <ul class="list">
          ${['Tell me about yourself','Strengths & weaknesses','Why this company?','A time you solved a conflict'].map(q=>`<li class=\"list-item\">${q}</li>`).join('')}
        </ul>
      </div>
      <div class="card">
        <div class="card-title"><strong>Mock Timer</strong></div>
        <div class="hstack">
          <button class="primary" onclick="startTimer(300)"><i class="fa-solid fa-hourglass"></i>5 min</button>
          <button class="secondary" onclick="startTimer(600)">10 min</button>
          <div id="timerDisp" class="kpill">00:00</div>
        </div>
      </div>
    </div>
  `;
}

function renderSkills(){
  const el = qs('#skillsView');
  el.innerHTML = `
    <div class="section-title"><h2>Skill Gap Analysis</h2>
      <button class="secondary" onclick="recommendLearning()"><i class="fa-solid fa-wand-magic-sparkles"></i>Recommend Path</button>
    </div>
    <div class="grid cols-3">
      ${['DSA','SQL','System Design','Communication','Excel','Cloud Basics'].map(s=>`
        <div class="card"><div class="card-title"><strong>${s}</strong><span class="small">Level: ${Math.ceil(Math.random()*5)}/5</span></div>
        <button class="ghost" onclick="pushNotif({icon:'fa-book',title:'Learn ${s}',text:'Suggested course added to Learning Hub'})">Add Course</button></div>
      `).join('')}
    </div>
  `;
}

function renderNetworking(){
  const el = qs('#networkingView');
  el.innerHTML = `
    <div class="section-title"><h2>Networking & Mentorship</h2></div>
    <div class="grid cols-3">
      ${['TCS','Google','Accenture','Deloitte','Wipro','IBM'].map(c=>`
        <div class="card"><div class="card-title"><strong>${c} Alumni</strong></div>
        <div class="small">Find alumni mentors and peers</div>
        <button class="primary mt12" onclick="pushNotif({icon:'fa-user-plus',title:'Connection request',text:'Sent to ${c} alum'})">Connect</button></div>
      `).join('')}
    </div>
  `;
}

function renderVault(){
  const el = qs('#vaultView');
  el.innerHTML = `
    <div class="section-title"><h2>Document Vault</h2>
      <button class="secondary" onclick="openQuickAdd('doc')"><i class="fa-solid fa-upload"></i>Upload</button>
    </div>
    <div class="list">
      ${state.documents.length? state.documents.map(d=>`<div class=\"list-item\"><span>${d.name}</span><a class=\"ghost\" href=\"${d.url}\" target=\"_blank\">Open</a></div>`).join(''): '<div class="small">No documents yet.</div>'}
    </div>
  `;
}

function renderSalary(){
  const el = qs('#salaryView');
  el.innerHTML = `
    <div class="section-title"><h2>Salary Tools</h2></div>
    <div class="grid cols-2">
      <div class="card">
        <div class="card-title"><strong>Offer Comparison</strong></div>
        <div class="form-row">
          <input id="offer1" class="input" placeholder="Offer A (₹ LPA)" />
          <input id="offer2" class="input" placeholder="Offer B (₹ LPA)" />
        </div>
        <button class="primary mt12" onclick="compareOffers()">Compare</button>
        <div id="offerResult" class="mt12 small"></div>
      </div>
      <div class="card">
        <div class="card-title"><strong>Negotiation Tips</strong></div>
        <ul class="list">
          <li class="list-item">Know your market benchmark</li>
          <li class="list-item">Lead with impact, not need</li>
          <li class="list-item">Ask for total comp: base + bonus + perks</li>
        </ul>
      </div>
    </div>
  `;
}

function renderCalendar(){
  const el = qs('#calendarView');
  el.innerHTML = `
    <div class="section-title"><h2>Calendar</h2>
      <button class="secondary" onclick="pushNotif({icon:'fa-bell',title:'Reminder set',text:'Interview reminder added'})">Add Reminder</button>
    </div>
    <div class="grid cols-2">
      <div class="card"><div class="card-title"><strong>Events</strong></div>
        <div class="list">
          <div class="list-item"><span>Interview – Accenture</span><span class="small">Oct 20</span></div>
          <div class="list-item"><span>Hackathon – Google</span><span class="small">Dec 1</span></div>
        </div>
      </div>
      <div class="card"><div class="card-title"><strong>Alarms</strong></div>
        <div class="list">
          <div class="list-item"><span>Daily prep 7 PM</span><span class="small">Active</span></div>
        </div>
      </div>
    </div>
  `;
}

function renderAnalytics(){
  const el = qs('#analyticsView');
  el.innerHTML = `
    <div class="section-title"><h2>Analytics & Insights</h2></div>
    <div class="card">
      <canvas id="chartA" height="140"></canvas>
    </div>
  `;
  setTimeout(drawAnalyticsChart, 0);
}

function renderReferrals(){
  const el = qs('#referralsView');
  el.innerHTML = `
    <div class="section-title"><h2>Referral Tracker</h2>
      <button class="primary" onclick="openQuickAdd('referral')"><i class="fa-solid fa-plus"></i>Add Referral</button>
    </div>
    <div class="list">
      ${state.referrals.length? state.referrals.map(r=>`<div class=\"list-item\"><span>${r.company} – ${r.contact}</span><span class=\"small\">${r.status}</span></div>`).join('') : '<div class="small">No referrals tracked yet.</div>'}
    </div>
  `;
}

function renderWellness(){
  const el = qs('#wellnessView');
  el.innerHTML = `
    <div class="section-title"><h2>Wellness Hub</h2></div>
    <div class="grid cols-3">
      ${['Believe in your pace.','Every rejection refines direction.','Small wins daily.'].map(t=>`<div class=\"card\">${t}</div>`).join('')}
    </div>
  `;
}

function renderFeedback(){
  const el = qs('#feedbackView');
  el.innerHTML = `
    <div class="section-title"><h2>Interview Feedback Log</h2>
      <button class="secondary" onclick="openQuickAdd('feedback')"><i class="fa-solid fa-plus"></i>Add</button>
    </div>
    <div class="list">
      <div class="small">Log interviews and learnings post-rounds.</div>
    </div>
  `;
}

function renderResearch(){
  const el = qs('#researchView');
  el.innerHTML = `
    <div class="section-title"><h2>Company Research Center</h2></div>
    <div class="grid cols-3">
      ${['TCS','Infosys','Accenture','Amazon','Microsoft','Google','IBM','Deloitte'].map(c=>`
        <div class="card"><div class="card-title"><strong>${c}</strong><span class="small">Insights & news</span></div>
          <a class="ghost" target="_blank" href="https://www.google.com/search?q=${encodeURIComponent(c+' reviews 2025')}">View</a>
        </div>
      `).join('')}
    </div>
  `;
}

function renderEmails(){
  const el = qs('#emailsView');
  el.innerHTML = `
    <div class="section-title"><h2>Email Templates</h2></div>
    <div class="grid cols-2">
      <div class="card">
        <div class="card-title"><strong>Follow-up</strong></div>
        <pre class="small">Subject: Following up – [Role] at [Company]
Hi [Name],\nJust checking in on my application for [Role]. I'm excited about [impact].\nBest,\n[Your Name]</pre>
      </div>
      <div class="card">
        <div class="card-title"><strong>Thank You</strong></div>
        <pre class="small">Subject: Thank you – [Interview]\nHi [Name],\nThank you for the discussion about [Role]. I enjoyed learning about [team].\nBest,\n[Your Name]</pre>
      </div>
    </div>
  `;
}

function renderAchievements(){
  const el = qs('#achievementsView');
  const all = [
    { id: 'early-bird', name: 'Early Bird' },
    { id: 'first-interview', name: 'First Interview' },
    { id: 'profile-complete', name: 'Profile Complete' },
  ];
  el.innerHTML = `
    <div class="section-title"><h2>Badges & Achievements</h2></div>
    <div class="grid cols-3">
      ${all.map(b=>`<div class=\"card\"><strong>${b.name}</strong><div class=\"small\">${state.achievements.includes(b.id)?'Unlocked':'Locked'}</div></div>`).join('')}
    </div>
  `;
}

/* Actions */
function wireNavLinks(root){
  qsa('[data-view]', root).forEach(el => el.addEventListener('click', (e)=>{
    const v = el.getAttribute('data-view');
    if(v){ e.preventDefault(); renderView(v);} 
  }));
}

function applyJob(id){
  const job = state.jobs.find(j=>j.id===id);
  if(!job) return;
  state.pipeline.applied.push({ id: 'p'+Date.now(), jobId: id, title: `${job.title} @ ${job.company}`, date: new Date().toISOString().slice(0,10)});
  pushNotif({icon:'fa-paper-plane', title:'Application added', text:`${job.title} @ ${job.company}`});
}

function registerCompetition(id){
  const c = state.competitions.find(x=>x.id===id);
  if(!c) return;
  pushNotif({icon:'fa-trophy', title:'Registered', text:c.title});
}

function openQuiz(key){
  const quiz = state.quizzes[key];
  if(!quiz) return;
  openModal('Quiz – '+key, `
    <div class="vstack">
      ${quiz.questions.map((qq,i)=>`
        <div class="card">
          <div class="mb8"><strong>Q${i+1}.</strong> ${qq.q}</div>
          ${qq.options.map((op,idx)=>`<label class=\"hstack\"><input type=\"radio\" name=\"q${i}\" value=\"${idx}\"> ${op}</label>`).join('')}
        </div>
      `).join('')}
      <button class="primary" onclick="gradeQuiz('${key}')">Submit</button>
    </div>
  `);
}

function gradeQuiz(key){
  const quiz = state.quizzes[key];
  let score = 0;
  quiz.questions.forEach((qq,i)=>{
    const sel = qs(`input[name=q${i}]:checked`);
    if(sel && Number(sel.value)===qq.a) score++;
  });
  pushNotif({icon:'fa-pen', title:'Quiz result', text:`${score}/${quiz.questions.length}`});
  closeModal();
}

function saveNote(id){ pushNotif({icon:'fa-bookmark', title:'Saved to Vault', text:id}); }

function handleDrag(ev, fromCol, id){
  ev.dataTransfer.setData('text/plain', JSON.stringify({fromCol,id}));
}
function handleDrop(ev, toCol){
  const {fromCol, id} = JSON.parse(ev.dataTransfer.getData('text/plain'));
  const idx = state.pipeline[fromCol].findIndex(x=>x.id===id);
  if(idx>-1){
    const [item] = state.pipeline[fromCol].splice(idx,1);
    state.pipeline[toCol].push(item);
    renderPipeline();
    pushNotif({icon:'fa-diagram-project', title:'Moved', text:`${item.title} → ${toCol}`});
  }
}

function downloadResume(){
  const name = qs('#resName').value || 'Student';
  const role = qs('#resRole').value || 'Role';
  const summary = qs('#resSummary').value || '';
  const skills = qs('#resSkills').value || '';
  const exp = qs('#resExp').value || '';
  const edu = qs('#resEdu').value || '';
  const content = `Resume\nName: ${name}\nRole: ${role}\n\nSummary:\n${summary}\n\nSkills:\n${skills}\n\nExperience:\n${exp}\n\nEducation:\n${edu}`;
  const blob = new Blob([content], {type:'text/plain'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `${name.replace(/\s+/g,'_')}_Resume.txt`;
  a.click();
}

function scanATS(){
  const role = (qs('#resRole').value||'').toLowerCase();
  const skills = (qs('#resSkills').value||'').toLowerCase();
  const keywords = {
    'software engineer': ['dsa','java','react','node','sql','git'],
    'data analyst': ['sql','excel','python','tableau','power bi'],
    'ui/ux designer': ['figma','wireframe','prototype','research']
  };
  const wanted = keywords[role] || [];
  const hits = wanted.filter(k=>skills.includes(k)).length;
  const score = wanted.length ? Math.round((hits/wanted.length)*100) : 60;
  pushNotif({icon:'fa-gauge-high', title:'ATS Score', text: `${score}% match`});
}

function startTimer(seconds){
  let t = seconds;
  const disp = qs('#timerDisp');
  clearInterval(window.__timer);
  window.__timer = setInterval(()=>{
    const m = String(Math.floor(t/60)).padStart(2,'0');
    const s = String(t%60).padStart(2,'0');
    disp.textContent = `${m}:${s}`;
    if(t--<=0){ clearInterval(window.__timer); pushNotif({icon:'fa-bell', title:'Timer done', text:'Great practice!'}); }
  },1000);
}

function compareOffers(){
  const a = parseFloat(qs('#offer1').value)||0;
  const b = parseFloat(qs('#offer2').value)||0;
  const r = qs('#offerResult');
  if(!a && !b){ r.textContent='Enter offers to compare'; return; }
  const better = a===b ? 'Both equal' : (a>b?'Offer A better':'Offer B better');
  r.textContent = `${better} (A: ₹${a} LPA, B: ₹${b} LPA)`;
}

function openQuickAdd(type){
  openModal('Quick Add', `
    <div class="vstack">
      <label class="label">What would you like to add?</label>
      <select id="qaType" class="select">
        <option value="pipeline">Pipeline item</option>
        <option value="doc">Document</option>
        <option value="referral">Referral</option>
        <option value="feedback">Interview Feedback</option>
      </select>
      <input id="qaTitle" class="input" placeholder="Title"/>
      <button class="primary" onclick="saveQuickAdd()">Save</button>
    </div>
  `);
  if(type) qs('#qaType').value = type;
}

function saveQuickAdd(){
  const type = qs('#qaType').value;
  const title = qs('#qaTitle').value || 'Untitled';
  if(type==='pipeline'){
    state.pipeline.applied.push({id:'p'+Date.now(), jobId:null, title, date:new Date().toISOString().slice(0,10)});
    renderPipeline();
  } else if(type==='doc'){
    state.documents.push({name:title, url:'#'});
    renderVault();
  } else if(type==='referral'){
    state.referrals.push({company:title, contact:'—', status:'Requested'});
    renderReferrals();
  } else if(type==='feedback'){
    pushNotif({icon:'fa-clipboard', title:'Feedback saved', text:title});
  }
  pushNotif({icon:'fa-check', title:'Saved', text:title});
  closeModal();
}

function openModal(title, bodyHTML){
  const root = qs('#modalRoot');
  root.innerHTML = `
    <div class="modal">
      <div class="modal-header">
        <strong>${title}</strong>
        <button class="icon-btn" onclick="closeModal()"><i class="fa-solid fa-xmark"></i></button>
      </div>
      <div class="modal-body">${bodyHTML}</div>
    </div>
  `;
  root.removeAttribute('hidden');
}
function closeModal(){ qs('#modalRoot').setAttribute('hidden',''); }

function performGlobalSearch(q){
  if(!q){ showToast('Enter a search'); return; }
  const hayJobs = state.jobs.filter(j=>`${j.title} ${j.company} ${j.location}`.toLowerCase().includes(q.toLowerCase()));
  const hayNotes = state.notes.filter(n=>`${n.subject} ${n.description}`.toLowerCase().includes(q.toLowerCase()));
  pushNotif({icon:'fa-magnifying-glass', title:'Search', text:`${hayJobs.length} jobs, ${hayNotes.length} notes`});
}

function drawWeeklyChart(){
  const ctx = qs('#chartWeekly'); if(!ctx) return;
  const w = state.analytics.weekly;
  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['Mon','Tue','Wed','Thu','Fri','Sat','Sun'],
      datasets: [
        { label:'Applied', data:w.applied, borderColor:'#60a5fa', backgroundColor:'rgba(96,165,250,0.2)' },
        { label:'Interviews', data:w.interviews, borderColor:'#22c55e', backgroundColor:'rgba(34,197,94,0.2)' },
        { label:'Offers', data:w.offers, borderColor:'#f59e0b', backgroundColor:'rgba(245,158,11,0.2)' },
      ]
    },
    options: { responsive: true, plugins: { legend: { labels: { color: getComputedStyle(document.documentElement).getPropertyValue('--text') } } }, scales: { x: { ticks: { color: '#9fb1d6' } }, y: { ticks: { color: '#9fb1d6' } } } }
  });
}

function drawAnalyticsChart(){
  const ctx = qs('#chartA'); if(!ctx) return;
  const w = state.analytics.weekly;
  new Chart(ctx, {
    type: 'bar', data: { labels: ['Applied','Interviews','Offers'], datasets: [{ label: 'This Week', data: [sum(w.applied), sum(w.interviews), sum(w.offers)], backgroundColor:['#60a5fa','#22c55e','#f59e0b'] }] },
    options: { plugins: { legend: { display: false } }, scales: { x: { ticks: { color: '#9fb1d6' } }, y: { ticks: { color: '#9fb1d6' } } } }
  });
}

const sum = (arr)=>arr.reduce((a,b)=>a+b,0);

// Boot
window.addEventListener('DOMContentLoaded', mount);
