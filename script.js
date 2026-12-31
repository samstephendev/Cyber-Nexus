/* CYBER NEXUS '26: countdown, menu, event details. No libraries. */
'use strict';

/* ---------- Dates and form link: change these if the schedule moves.
   The dates printed in index.html need changing too. ---------- */
// null until a last date is announced, then for example new Date('2027-01-31T23:59:59+05:30')
const REGISTRATION_CLOSES = null;
const MEET_STARTS         = new Date('2027-02-17T08:30:00+05:30');
const MEET_DAY_ENDS       = new Date('2027-02-17T23:59:59+05:30');
const FORM_URL            = 'https://forms.gle/77mwaNCsiNNCKCFNA';

/* ---------- Event details ---------- */
const EVENT_DATA = {
  'pixel-forge': {
    name: 'Pixel Forge',
    tag:  'Design & Creative',
    content: `
      <h3>About the Event</h3>
      <ul>
        <li>A creative design challenge where participants showcase their artistic and digital design skills.</li>
        <li>Theme and specific brief will be announced on the day of the event.</li>
        <li>Use your imagination, precision, and creativity to produce standout digital artwork or designs.</li>
      </ul>
      <h3>General Rules</h3>
      <ul>
        <li>All entries must be original and created during the event.</li>
        <li>No plagiarism or use of pre-made templates.</li>
        <li>Judges' decision on creativity, execution, and theme adherence is final.</li>
        <li>Participants must follow all general event instructions.</li>
      </ul>
      <p class="modal-note">Bring your own design tools/accessories as required. Follow the general dress code.</p>
    `,
  },

  'debug-dash': {
    name: 'Debug Dash',
    tag:  'Debugging in C++',
    content: `
      <h3>Round 1 — Preliminaries</h3>
      <ul>
        <li><strong>Format:</strong> Multiple Choice Questions (MCQ) on any programming language.</li>
        <li>Complete within the given time limit.</li>
        <li>Top performers from Round 1 qualify for Round 2.</li>
      </ul>
      <h3>Round 2 — Debugging</h3>
      <ul>
        <li><strong>Language:</strong> C++</li>
        <li>Participants receive C++ programs containing errors.</li>
        <li>Identify and correct all errors within the given time.</li>
        <li>Winners are judged on <strong>accuracy</strong> and <strong>time taken</strong>.</li>
      </ul>
      <h3>General Rules</h3>
      <ul>
        <li>No internet access or mobile phones during the event.</li>
        <li>No external help of any kind is permitted.</li>
        <li>Follow all instructions given by the event coordinators.</li>
        <li>Judges' decision is final and binding.</li>
      </ul>
      <p class="modal-note">Participants should be well-versed in C++ syntax, logic, and common debugging techniques.</p>
    `,
  },

  'gaming-knight': {
    name: 'Gaming Knight',
    tag:  'Free Fire — Clash Squad',
    content: `
      <h3>Game Details</h3>
      <ul>
        <li><strong>Game:</strong> Free Fire</li>
        <li><strong>Mode:</strong> Clash Squad – Knockout</li>
        <li><strong>Team Size:</strong> 4 participants per team</li>
      </ul>
      <h3>Restrictions</h3>
      <ul>
        <li>No emotes allowed during gameplay.</li>
        <li>No gun skins permitted.</li>
        <li>No character skills to be used.</li>
        <li>No panels allowed.</li>
        <li>No roof access during gameplay.</li>
        <li>Gloo walls <strong>cannot</strong> be broken.</li>
      </ul>
      <h3>Conduct &amp; Rules</h3>
      <ul>
        <li>Any misbehaviour by a team member will result in the <strong>entire team's disqualification</strong>.</li>
        <li>Judges' decision is final.</li>
      </ul>
      <span class="special-badge">Special Prize: ₹2,000 — First Prize</span>
    `,
  },

  'your-stage': {
    name: 'Your Stage, Your Rules',
    tag:  'As You Like It — Shakespeare',
    content: `
      <h3>Event Format</h3>
      <ul>
        <li><strong>Team Size:</strong> 6 participants per team</li>
        <li>Performance based on Shakespeare's <strong>"As You Like It"</strong></li>
        <li>Performance duration: <strong>5–10 minutes</strong></li>
        <li>Props and costumes are allowed and encouraged.</li>
      </ul>
      <h3>Judging Criteria</h3>
      <ul>
        <li>Acting ability and stage presence</li>
        <li>Dialogue delivery and expression</li>
        <li>Creativity and interpretation</li>
        <li>Overall presentation and coordination</li>
      </ul>
      <h3>Rules</h3>
      <ul>
        <li>No vulgar or inappropriate content is permitted.</li>
        <li>Maintain discipline and decorum at all times.</li>
        <li>Participants must bring their own costumes and props.</li>
        <li>Judges' decision is final.</li>
      </ul>
      <p class="modal-note">Teams are encouraged to adapt the Shakespeare text creatively while staying true to the spirit of the work.</p>
    `,
  },

  'papershere': {
    name: 'Papershere',
    tag:  'Techtalk — Paper Presentation',
    content: `
      <h3>Participation</h3>
      <ul>
        <li><strong>Team Size:</strong> 1–2 participants per team</li>
        <li><strong>Limit:</strong> 1 team per college / per department</li>
      </ul>
      <h3>Presentation Format</h3>
      <ul>
        <li>Submit an <strong>original paper</strong> related to the given topic.</li>
        <li>Presentation time: <strong>10 minutes</strong></li>
        <li>Q&amp;A session: <strong>2–5 minutes</strong></li>
        <li>PPT or PDF presentation is <strong>mandatory</strong>.</li>
      </ul>
      <h3>Eligible Topics</h3>
      <ul>
        <li>Cloud Security</li>
        <li>AI in Cloud Computing</li>
        <li>Cloud Privacy</li>
        <li>Ethical Hacking</li>
        <li>Network Security</li>
        <li>AI in Cyber Security</li>
        <li>Data Privacy</li>
        <li>Cyber Attacks &amp; Defense</li>
      </ul>
      <h3>Rules</h3>
      <ul>
        <li>Paper must be original; plagiarism will lead to disqualification.</li>
        <li>Judges will evaluate content, clarity, depth, and Q&amp;A responses.</li>
        <li>Judges' decision is final.</li>
      </ul>
      <p class="modal-note">Bring your presentation file on a USB drive as backup. Report to the event venue 15 minutes before your slot.</p>
    `,
  },

  'brainwave': {
    name: 'Brainwave Quiz',
    tag:  'Brain Blast — Technical Quiz',
    content: `
      <h3>Round 1 — Preliminaries</h3>
      <ul>
        <li><strong>Format:</strong> MCQ on technical subjects</li>
        <li>Top scoring participants qualify for Round 2.</li>
      </ul>
      <h3>Round 2 — Quiz Finals</h3>
      <ul>
        <li>Mixed format: MCQs, Rapid-Fire, and advanced Technical Questions</li>
        <li>Scored on both <strong>correctness</strong> and <strong>time taken</strong></li>
        <li>Rapid-fire rounds test speed and depth of knowledge</li>
      </ul>
      <h3>Rules</h3>
      <ul>
        <li>No mobile phones or electronic devices during the quiz.</li>
        <li>No external help of any kind.</li>
        <li>Judges' decision is final and binding.</li>
      </ul>
      <p class="modal-note">Topics may span Computer Science, Cloud Computing, Networking, Cyber Security, and General Technology.</p>
    `,
  },

  'web-wizard': {
    name: 'Web Wizard',
    tag:  'Web Designing — Individual',
    content: `
      <h3>Event Format</h3>
      <ul>
        <li><strong>Individual event</strong> — 1 participant only</li>
        <li>Theme-based website creation during the event</li>
        <li>Theme will be announced at the start of the event</li>
      </ul>
      <h3>Technical Requirements</h3>
      <ul>
        <li>Allowed technologies: <strong>HTML, CSS, JavaScript</strong> and other permitted tools</li>
        <li>Website must be <strong>responsive</strong> and <strong>user-friendly</strong></li>
        <li>Must be creative and visually appealing</li>
      </ul>
      <h3>Judging Criteria</h3>
      <ul>
        <li>Design aesthetics and visual appeal</li>
        <li>Creativity and originality</li>
        <li>Functionality and interactivity</li>
        <li>Overall presentation</li>
      </ul>
      <h3>Rules</h3>
      <ul>
        <li>All work must be done during the event — no pre-built templates.</li>
        <li>Bring your own laptop with required tools installed.</li>
        <li>Judges' decision is final.</li>
      </ul>
      <p class="modal-note">Participants are advised to practice responsive web design techniques and CSS animations beforehand.</p>
    `,
  },

  'ad-mad': {
    name: 'AD MAD',
    tag:  'Digital Marketing',
    content: `
      <h3>Event Format</h3>
      <ul>
        <li><strong>Team Size:</strong> 4 participants per team</li>
        <li>Create an <strong>original digital advertisement</strong> for a given product or topic</li>
        <li>Product / topic will be announced at the start of the event</li>
      </ul>
      <h3>Judging Criteria</h3>
      <ul>
        <li>Creativity and innovation</li>
        <li>Marketing strategy and messaging</li>
        <li>Quality of presentation</li>
        <li>Audience impact and recall value</li>
      </ul>
      <h3>Rules</h3>
      <ul>
        <li>All content must be <strong>appropriate and professional</strong>.</li>
        <li>Internet access and digital tools are allowed as permitted by coordinators.</li>
        <li>No offensive, vulgar, or inappropriate material.</li>
        <li>Judges' decision is final.</li>
      </ul>
      <p class="modal-note">Teams should bring creative assets, brand ideas, and any digital tools they plan to use.</p>
    `,
  },
};

const $ = (id) => document.getElementById(id);

/* ---------- Registration link ---------- */
$('register-form-link').href = FORM_URL;

/* ---------- Countdown and date-aware messages ---------- */
{
  const longDate = (date) => date.toLocaleDateString('en-GB',
    { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
  const units = { days: 86400, hours: 3600, minutes: 60, seconds: 1 };

  function tick() {
    const now = Date.now();
    let left = Math.floor((MEET_STARTS - now) / 1000);

    // With no announced last date, registration closes when the meet starts.
    const closed = now > (REGISTRATION_CLOSES || MEET_STARTS);
    $('lead').hidden = closed;
    $('deadline').hidden = !closed && !REGISTRATION_CLOSES;
    $('deadline').textContent = !REGISTRATION_CLOSES ? 'Online registration is closed'
      : closed ? 'Online registration closed on ' + longDate(REGISTRATION_CLOSES)
      : 'Last date for online registration: ' + longDate(REGISTRATION_CLOSES);
    if (left <= 0) {
      $('countdown').hidden = true;
      $('status').hidden = false;
      $('status').textContent = now <= MEET_DAY_ENDS
        ? 'The meet is on today'
        : 'The meet was held on ' + longDate(MEET_STARTS);
      if (now <= MEET_DAY_ENDS) setTimeout(tick, 60000);
      return;
    }
    for (const [name, size] of Object.entries(units)) {
      $('cd-' + name).textContent = String(Math.floor(left / size)).padStart(2, '0');
      left %= size;
    }
    setTimeout(tick, 1000 - (now % 1000));
  }
  tick();
}

/* ---------- Mobile menu ---------- */
{
  const button = $('menu-button');
  const menu = $('menu');
  const setOpen = (open) => {
    menu.classList.toggle('open', open);
    button.setAttribute('aria-expanded', String(open));
    button.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  };
  button.addEventListener('click', () => setOpen(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setOpen(false); button.focus(); }
  });
}

/* ---------- Highlight the current section; phone register bar ---------- */
{
  const links = [...document.querySelectorAll('#menu a')];
  const spy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      for (const link of links) {
        if (link.hash === '#' + entry.target.id) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      }
    }
  }, { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main > section[id]').forEach((s) => spy.observe(s));

  // The bar steps aside while the hero or the register section is on screen.
  const onScreen = new Set();
  const barSpy = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) onScreen.add(entry.target);
      else onScreen.delete(entry.target);
    }
    $('phone-bar').classList.toggle('show', onScreen.size === 0);
  });
  [$('home'), $('register'), document.querySelector('footer')].forEach((s) => barSpy.observe(s));
}

/* ---------- Event details dialog ----------
   Each event has its own address (#event-debug-dash), so it can be shared
   and the phone's Back button closes it. */
{
  const dialog = $('event-dialog');
  const keys = Object.keys(EVENT_DATA);
  const keyFromHash = () => {
    const key = location.hash.replace('#event-', '');
    return location.hash.startsWith('#event-') && keys.includes(key) ? key : null;
  };
  let openedHere = false;

  function show(key) {
    const data = EVENT_DATA[key];
    const at = keys.indexOf(key);
    const previous = keys[(at + keys.length - 1) % keys.length];
    const next = keys[(at + 1) % keys.length];

    $('dialog-icon').setAttribute('href', '#i-' + key);
    $('dialog-title').textContent = data.name;
    $('dialog-tag').textContent = data.tag;
    $('dialog-body').innerHTML = data.content;
    $('dialog-previous').textContent = EVENT_DATA[previous].name;
    $('dialog-previous').dataset.go = previous;
    $('dialog-next').textContent = EVENT_DATA[next].name;
    $('dialog-next').dataset.go = next;
    if (!dialog.open) dialog.showModal();
    $('dialog-scroll').scrollTop = 0;
  }

  function sync() {
    const key = keyFromHash();
    if (key) show(key);
    else { openedHere = false; if (dialog.open) dialog.close(); }
  }

  document.addEventListener('click', (e) => {
    if (e.target.closest('a[href^="#event-"]')) openedHere = true;
    const go = e.target.closest('[data-go]');
    if (go) location.replace('#event-' + go.dataset.go);
  });
  window.addEventListener('hashchange', sync);

  dialog.addEventListener('close', () => {
    if (!keyFromHash()) return;
    if (openedHere) history.back();
    else history.replaceState(null, '', location.pathname + location.search);
    openedHere = false;
  });
  dialog.addEventListener('click', (e) => { if (e.target === dialog) dialog.close(); });
  $('dialog-close').addEventListener('click', () => dialog.close());
  sync();
}
