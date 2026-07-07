const DATA = {
  courses: [
    {
      id: 'part11-csv', code:'GPU-CFR11', level:'Intermediate', track:'CSV & Data Integrity', emoji:'🔐', rating:'4.9', lessons:12, hours:7,
      title:'21 CFR Part 11 & CSV Masterclass',
      subtitle:'Electronic records, e-signatures, audit trails, validation lifecycle, and inspection-ready evidence.',
      outcomes:['Explain Part 11 scope and predicate-rule relationship','Build URS, risk assessment, RTM, IQ/OQ/PQ evidence','Review audit trails and electronic signatures','Design role-based access and record retention controls'],
      lessonsList:['Part 11 scope and predicate rules','Electronic records and signatures','Audit trails and data lifecycle','CSV lifecycle: URS to retirement','Risk-based validation strategy','Test scripting and deviation handling','Access control and password policy','Backup, restore, retention','Supplier assessment','Periodic review','Inspection readiness','Final scenario quiz'],
      quizId:'q-part11'
    },
    {
      id: 'gmp-foundations', code:'GPU-GMP101', level:'Beginner', track:'GMP & QA', emoji:'🏭', rating:'4.8', lessons:10, hours:5,
      title:'GMP Foundations for Pharma Professionals',
      subtitle:'Quality systems, documentation, training, sanitation, production controls, and batch record basics.',
      outcomes:['Differentiate QA, QC, GMP and QMS responsibilities','Identify documentation and record-control expectations','Recognize common contamination and mix-up risks','Apply ALCOA+ behavior in daily GMP work'],
      lessonsList:['Quality system overview','QA vs QC vs GMP','Personnel and training','Premises and contamination control','Equipment and utilities','Material management','Production controls','Documentation and records','Deviation and CAPA basics','Final knowledge check'],
      quizId:'q-gmp'
    },
    {
      id: 'aseptic-media-fill', code:'GPU-ASP210', level:'Advanced', track:'Sterile Manufacturing', emoji:'🧫', rating:'4.9', lessons:14, hours:9,
      title:'Aseptic Processing & Media Fill Readiness',
      subtitle:'Aseptic behavior, gowning, interventions, airflow, environmental monitoring, and APS design.',
      outcomes:['Evaluate aseptic behavior against sterile processing expectations','Map interventions to APS/media fill coverage','Identify environmental monitoring weaknesses','Build an observation-to-CAPA training scenario'],
      lessonsList:['Sterility assurance concepts','Grade A/B behavior rules','Gowning risk points','Interventions and first air','Environmental monitoring strategy','Smoke studies and airflow','Media fill design','Personnel qualification matrix','EM excursion investigation','CAPA effectiveness','Inspection observations workshop','Video review practice','Batch disposition decisions','Final scenario quiz'],
      quizId:'q-aseptic'
    },
    {
      id: 'cleaning-validation', code:'GPU-CLV220', level:'Intermediate', track:'Validation', emoji:'🧽', rating:'4.8', lessons:11, hours:6,
      title:'Cleaning Validation Practical Program',
      subtitle:'MACO/PDE logic, dirty-hold/clean-hold time, swab/rinse recovery, protocol execution, and reports.',
      outcomes:['Draft a cleaning validation protocol structure','Select worst-case products and equipment','Apply residue acceptance logic','Review deviations and report conclusions'],
      lessonsList:['Cleaning lifecycle overview','Worst-case selection','Residue limits: MACO/PDE','Sampling plan design','Swab and rinse recovery','Dirty and clean hold times','Analytical methods','Protocol execution','Deviation handling','Report writing','Final quiz'],
      quizId:'q-cleaning'
    },
    {
      id: 'temperature-mapping', code:'GPU-TEMP310', level:'Advanced', track:'Cold Chain', emoji:'🌡️', rating:'4.7', lessons:9, hours:5,
      title:'Controlled Temperature Mapping & Qualification',
      subtitle:'Sensor rationale, load studies, seasonal challenge, mapping reports, alarm limits, and monitoring strategy.',
      outcomes:['Build mapping sensor placement rationale','Define empty/full load and door-open challenge tests','Use measurement uncertainty in alarm limits','Recommend permanent monitoring locations'],
      lessonsList:['Temperature mapping purpose','URS and acceptance criteria','Sensor selection and calibration','Sensor placement strategy','Empty and loaded studies','Seasonal challenge logic','Data review and MKT','Monitoring sensor location','Final mapping planner quiz'],
      quizId:'q-temp'
    },
    {
      id: 'deviation-capa', code:'GPU-CAPA230', level:'Intermediate', track:'QA Systems', emoji:'🧭', rating:'4.8', lessons:10, hours:6,
      title:'Deviation, RCA & CAPA Investigator Bootcamp',
      subtitle:'Event triage, problem statement, RCA tools, impact assessment, CAPA design, and effectiveness checks.',
      outcomes:['Write a strong deviation problem statement','Use 5-Why, fishbone, and risk ranking','Perform product and system impact assessment','Design effective CAPA and effectiveness checks'],
      lessonsList:['Deviation lifecycle','Containment and notification','Problem statements','RCA tool selection','Impact assessment','Human error traps','CAPA writing','Effectiveness checks','Trend review','Final investigation quiz'],
      quizId:'q-capa'
    }
  ],
  quizzes: {
    'q-part11': {
      title:'21 CFR Part 11 & CSV Certification Quiz', course:'21 CFR Part 11 & CSV Masterclass', pass:80,
      questions:[
        {q:'Part 11 primarily applies when regulated records are maintained or submitted electronically under FDA record requirements.', a:['True','False'], correct:0},
        {q:'Which control is most directly related to reconstructing changes to electronic GMP records?', a:['Audit trail','Corporate logo','Marketing analytics','Course rating'], correct:0},
        {q:'A validated system should show that requirements are tested and traceable. Which document supports that?', a:['RTM','Instagram post','Office lease','Sales flyer'], correct:0},
        {q:'Electronic signature credentials should be controlled so that they are unique to an individual.', a:['True','False'], correct:0},
        {q:'A backup strategy is inspection-ready only when restoration is periodically verified.', a:['True','False'], correct:0}
      ]
    },
    'q-gmp': {
      title:'GMP Foundations Certification Quiz', course:'GMP Foundations for Pharma Professionals', pass:80,
      questions:[
        {q:'Good documentation supports traceability and investigation reconstruction.', a:['True','False'], correct:0},
        {q:'Which behavior best follows ALCOA+ principles?', a:['Record data at the time of activity','Rewrite all notes later from memory','Use pencil for flexibility','Leave blanks for later'], correct:0},
        {q:'QA is responsible only for marketing design.', a:['True','False'], correct:1},
        {q:'Training records should demonstrate personnel qualification for assigned tasks.', a:['True','False'], correct:0},
        {q:'Which issue is a GMP contamination concern?', a:['Uncontrolled open container','Approved SOP','Calibrated scale','Released batch record'], correct:0}
      ]
    },
    'q-aseptic': {
      title:'Aseptic Processing Certification Quiz', course:'Aseptic Processing & Media Fill Readiness', pass:80,
      questions:[
        {q:'Reaching over exposed sterile components can block first air and increase contamination risk.', a:['True','False'], correct:0},
        {q:'Media fill simulations should represent routine and worst-case aseptic operations.', a:['True','False'], correct:0},
        {q:'Environmental monitoring sequence should minimize unnecessary crossing through critical areas.', a:['True','False'], correct:0},
        {q:'Aseptic operator qualification should document which critical interventions the operator performed.', a:['True','False'], correct:0},
        {q:'Which is the best immediate response to gown contamination?', a:['Continue until batch end','Leave area and regown per procedure','Ignore if not visible','Ask another operator to wipe it quickly'], correct:1}
      ]
    },
    'q-cleaning': {
      title:'Cleaning Validation Certification Quiz', course:'Cleaning Validation Practical Program', pass:80,
      questions:[
        {q:'Cleaning validation should define equipment, procedure, acceptance limits, sampling type, and analytical method.', a:['True','False'], correct:0},
        {q:'Worst-case product selection may consider potency/toxicity, solubility, and cleanability.', a:['True','False'], correct:0},
        {q:'Swab recovery studies are irrelevant to residue testing.', a:['True','False'], correct:1},
        {q:'Which hold time should be justified in cleaning validation?', a:['Dirty hold time','Lunch time','Time zone','Website uptime'], correct:0},
        {q:'Cleaning deviations should be assessed for product quality impact.', a:['True','False'], correct:0}
      ]
    },
    'q-temp': {
      title:'Temperature Mapping Certification Quiz', course:'Controlled Temperature Mapping & Qualification', pass:80,
      questions:[
        {q:'Mapping sensor locations should be justified based on storage areas and likely temperature influences.', a:['True','False'], correct:0},
        {q:'Mapping equipment accuracy should be suitable for the acceptance criteria.', a:['True','False'], correct:0},
        {q:'Permanent monitoring sensors should represent likely minimum and maximum product exposure locations.', a:['True','False'], correct:0},
        {q:'Door-open and loaded studies may be used to challenge worst-case conditions.', a:['True','False'], correct:0},
        {q:'Measurement uncertainty can influence alarm decision limits.', a:['True','False'], correct:0}
      ]
    },
    'q-capa': {
      title:'Deviation & CAPA Certification Quiz', course:'Deviation, RCA & CAPA Investigator Bootcamp', pass:80,
      questions:[
        {q:'A good investigation identifies root cause with supporting evidence, not assumptions alone.', a:['True','False'], correct:0},
        {q:'CAPA effectiveness should be checked after implementation.', a:['True','False'], correct:0},
        {q:'Human error is a complete root cause without assessing process/system contributors.', a:['True','False'], correct:1},
        {q:'Which RCA tool is useful for asking progressive cause questions?', a:['5-Why','Font picker','Coupon code','Header menu'], correct:0},
        {q:'Impact assessment should consider product, process, system, and patient risk where applicable.', a:['True','False'], correct:0}
      ]
    }
  },
  guides: [
    {id:'sop-template', icon:'📄', title:'SOP Authoring Template', category:'Documentation', summary:'Objective, scope, definitions, responsibilities, procedure, flowchart, references, forms, revision control.', template:`SOP TITLE: [Process Name]\nSOP NO.: GPU-SOP-XXX | VERSION: 01 | EFFECTIVE DATE: [Date]\n\n1. OBJECTIVE\nDefine the purpose of this procedure.\n\n2. SCOPE\nDefine applicable products, departments, systems, and exclusions.\n\n3. ABBREVIATIONS & DEFINITIONS\nList terms alphabetically.\n\n4. RESPONSIBILITIES\nUse job titles, not names.\n\n5. PROCEDURE\nWrite active, direct, numbered steps. Include decisions and escalation paths.\n\n6. FLOWCHART\nAdd when multiple functions or decisions are involved.\n\n7. REFERENCES\nInternal SOPs, regulations, guidance, standards.\n\n8. FORMS / ATTACHMENTS\nList forms and templates referenced in the procedure.\n\n9. REVISION HISTORY\nVersion | Effective Date | Summary of Change | Approved By`},
    {id:'csv-urs', icon:'🧾', title:'CSV URS Starter', category:'CSV', summary:'Starter user requirement specification sections for validated computerized systems.', template:`URS TEMPLATE\nSystem Name: [System]\nBusiness Owner: [Owner]\nGxP Impact: Yes / No / TBD\n\n1. Business Process\n2. Intended Use\n3. Regulatory Impact\n4. User Roles and Access Controls\n5. Electronic Records and Signatures\n6. Audit Trail Requirements\n7. Backup and Restore\n8. Reports and Data Export\n9. Interfaces\n10. Security Requirements\n11. Training Requirements\n12. Acceptance Criteria\n13. Traceability Matrix Reference`},
    {id:'mapping-protocol', icon:'🌡️', title:'Temperature Mapping Protocol Skeleton', category:'Cold Chain', summary:'Protocol sections for controlled-temperature chamber, warehouse, or cold room mapping.', template:`TEMPERATURE MAPPING PROTOCOL\n\n1. Objective\nConfirm the area maintains the specified temperature range.\n\n2. Scope\nArea, equipment ID, products/materials supported.\n\n3. Acceptance Criteria\nDefine non-negotiable criteria and expected results.\n\n4. Responsibilities\nQuality, Engineering, Warehouse, Contractor.\n\n5. Instrumentation\nLogger ID, calibration due date, accuracy, sample interval.\n\n6. Sensor Placement Rationale\nInclude storage zones, doors, HVAC outlets, hot/cold spots.\n\n7. Test Conditions\nEmpty load, loaded/worst-case, door-open challenge, recovery.\n\n8. Data Review\nMin/max, excursions, MKT if applicable, monitoring sensor recommendation.\n\n9. Deviations\nDocument discrepancy handling and impact assessment.\n\n10. Final Report Approval`},
    {id:'deviation-rci', icon:'🧭', title:'Deviation RCA Worksheet', category:'QA Systems', summary:'Problem statement, containment, impact assessment, cause tools, CAPA, and effectiveness check.', template:`DEVIATION RCA WORKSHEET\n\nEvent Title:\nDate/Time Detected:\nDetected By:\nProduct/System Impacted:\n\n1. Problem Statement\nWhat happened, where, when, and how detected?\n\n2. Immediate Containment\nActions taken to protect product/process/data.\n\n3. Impact Assessment\nProduct impact, patient risk, regulatory impact, system impact.\n\n4. Root Cause Analysis\n5-Why / Fishbone / FMEA / evidence reviewed.\n\n5. CAPA Plan\nCorrective Action | Preventive Action | Owner | Due Date\n\n6. Effectiveness Check\nMetric, timeframe, acceptance criteria.\n\n7. Closure Conclusion`},
    {id:'cert-policy', icon:'🏅', title:'Certificate Policy Draft', category:'Certification', summary:'Defines quiz passing criteria, certificate ID logic, learner evidence, and expiry rules.', template:`GPU CERTIFICATION POLICY\n\n1. Passing Criteria: Minimum 80% score unless course-specific criteria differ.\n2. Evidence: Learner name, course name, quiz score, completion date, certificate ID.\n3. Validity: 2 years for regulated-topic certificates unless refreshed earlier.\n4. Retake: Unlimited in MVP; production release may limit attempts.\n5. Verification: Certificate ID should be verified in the LMS database in production.\n6. Disclaimer: Certificate confirms training completion, not legal or professional licensure.`},
    {id:'audit-trail-checklist', icon:'🧬', title:'Audit Trail Review Checklist', category:'Data Integrity', summary:'Checklist for reviewing high-risk audit trail events in validated systems.', template:`AUDIT TRAIL REVIEW CHECKLIST\n\nSystem:\nReview Period:\nReviewer:\n\nCheck for:\n[ ] Creation/modification/deletion of GMP records\n[ ] Changes to master data, recipes, methods, specifications\n[ ] Failed login or unauthorized access attempts\n[ ] Backdated entries or unusual timestamps\n[ ] Disabled audit trail or configuration changes\n[ ] Privileged user actions\n[ ] Data export/import activity\n[ ] E-signature meaning and record linkage\n\nConclusion:\nIssues Identified:\nCAPA/Deviation Reference:`}
  ],
  posts: [
    {id:'part11-predicate', tag:'21 CFR Part 11', date:'July 6, 2026', read:'5 min read', title:'21 CFR Part 11 vs. Predicate Rules: Practical Relationship', excerpt:'Part 11 does not replace GMP record requirements; it defines controls when those regulated records are electronic.', body:`Part 11 works together with predicate rules. Predicate rules define what must be recorded, retained, reviewed, approved, or submitted. Part 11 defines controls for electronic records and electronic signatures when an organization chooses electronic systems for those regulated records.\n\nFor implementation, start by mapping each electronic record to the applicable business process, data owner, retention rule, audit trail requirement, and signature meaning. Then validate the system around intended use rather than creating generic test scripts that do not prove regulated control.`},
    {id:'audit-trail-priority', tag:'Data Integrity', date:'July 6, 2026', read:'4 min read', title:'How to Prioritize Audit Trail Review Without Overloading QA', excerpt:'A risk-based audit trail review model helps focus QA attention on critical data, master data, and privileged actions.', body:`Audit trail review should be designed around risk. High-risk events include changes to specifications, methods, master data, recipes, batch records, laboratory results, access rights, and system configuration.\n\nA practical model is to classify events as critical, major, or minor; define review frequency; and build exception reports that allow QA to review meaningful events instead of scrolling through thousands of low-value entries.`},
    {id:'media-fill-lessons', tag:'Sterile Manufacturing', date:'July 6, 2026', read:'6 min read', title:'What Media Fill Failures Teach About Aseptic Behavior', excerpt:'The best APS programs do not just count units; they prove that operators can perform representative interventions correctly.', body:`A strong aseptic process simulation should represent routine and worst-case conditions. Critical interventions should be defined, assigned, observed, documented, and challenged. Operator qualification should show not only that an operator participated, but what critical aseptic activities the operator performed.\n\nVideo review, smoke studies, and EM placement should support the same story: exposed sterile components remain protected, first air is not blocked, and interventions are performed in a controlled manner.`},
    {id:'temperature-sensor-rationale', tag:'Cold Chain', date:'July 6, 2026', read:'5 min read', title:'Writing a Strong Temperature Mapping Sensor Rationale', excerpt:'A strong rationale connects product storage locations, airflow, doors, load configuration, and expected hot/cold spots.', body:`The sensor rationale should not be a random grid. It should explain where product is stored, what influences temperature distribution, how HVAC zones behave, where doors and walls may create extremes, and how empty/loaded conditions are challenged.\n\nAfter execution, use the data to recommend permanent monitoring sensor locations that represent worst-case product exposure while remaining accessible for calibration and maintenance.`}
  ],
  demos: [
    {id:'audit', icon:'🧬', title:'Audit Trail Risk Classifier', desc:'Classify audit trail events by data-integrity risk and generate a review recommendation.'},
    {id:'temp', icon:'🌡️', title:'Temperature Mapping Planner', desc:'Create a starter sensor and test-plan recommendation based on room type and risk.'},
    {id:'capa', icon:'🧭', title:'Deviation RCA Assistant', desc:'Convert a short deviation description into an investigation structure.'},
    {id:'cert', icon:'🏅', title:'Certificate Verification Demo', desc:'Validate a sample certificate ID from completed quizzes saved in the browser.'}
  ],
  phases: [
    {phase:'Phase 1', title:'Static MVP', duration:'1–2 weeks', status:'Included now', features:['Modern public website','Course catalog','Quiz engine','Certificate generation','Guides/templates','Posts/book/demos/games','Local demo auth and dashboard']},
    {phase:'Phase 2', title:'Real LMS Backend', duration:'2–4 weeks', status:'Next build', features:['Supabase/Firebase/PostgreSQL auth','Role-based admin dashboard','Course enrollment database','Certificate verification endpoint','CMS for posts/guides']},
    {phase:'Phase 3', title:'Paid Certifications', duration:'4–8 weeks', status:'Commercialization', features:['Stripe payments','Bundles and subscriptions','Corporate seats','Instructor analytics','Email automation','QR certificate verification']},
    {phase:'Phase 4', title:'Enterprise Compliance', duration:'8–12 weeks', status:'Scale', features:['Validated LMS package','Audit logs','Admin e-sign approvals','SAML/SSO','Training matrix','CSV documentation pack']}
  ]
};

const state = {
  user: null,
  route: 'home',
  params: null,
  quizAnswers: {},
  activeDashboardTab: 'overview',
  memoryCards: [],
  memoryFlipped: [],
  gameScore: 0
};

const app = document.getElementById('app');
const LS = {
  users:'gpu_users', current:'gpu_current_user', progress:'gpu_progress', certificates:'gpu_certificates', enrollments:'gpu_enrollments'
};

function seed(){
  if(!localStorage.getItem(LS.users)){
    const users=[{name:'Admin User',email:'admin@gpu.com',password:'Admin@123',role:'admin',created:new Date().toISOString()}];
    localStorage.setItem(LS.users,JSON.stringify(users));
  }
}
function getUsers(){return JSON.parse(localStorage.getItem(LS.users)||'[]')}
function saveUsers(users){localStorage.setItem(LS.users,JSON.stringify(users))}
function getCurrent(){return JSON.parse(localStorage.getItem(LS.current)||'null')}
function setCurrent(user){state.user=user;if(user)localStorage.setItem(LS.current,JSON.stringify(user));else localStorage.removeItem(LS.current)}
function getStore(key){return JSON.parse(localStorage.getItem(key)||'[]')}
function setStore(key,val){localStorage.setItem(key,JSON.stringify(val))}
function userKey(){return state.user?.email || 'guest'}
function getEnrollments(){return getStore(LS.enrollments)}
function isEnrolled(courseId){return getEnrollments().some(e=>e.email===userKey()&&e.courseId===courseId)}
function enroll(courseId){
  if(!state.user){navigate('login');return}
  const e=getEnrollments();
  if(!isEnrolled(courseId)){e.push({email:userKey(),courseId,date:new Date().toISOString(),progress:18});setStore(LS.enrollments,e)}
  toast('Course added to your dashboard.');
  navigate('dashboard');
}
function saveCertificate(cert){const certs=getStore(LS.certificates);certs.push(cert);setStore(LS.certificates,certs)}
function userCertificates(){return getStore(LS.certificates).filter(c=>c.email===userKey())}
function toast(message,type='success'){
  const el=document.createElement('div');
  el.className=`notice ${type}`;
  el.style.cssText='position:fixed;right:18px;bottom:18px;z-index:200;box-shadow:0 12px 32px rgba(0,0,0,.14);max-width:360px';
  el.textContent=message;
  document.body.appendChild(el);
  setTimeout(()=>el.remove(),2800);
}
function navigate(route,params=null){
  location.hash = params ? `${route}/${params}` : route;
}
function parseHash(){
  const raw=(location.hash||'#home').replace('#','');
  const [route,...rest]=raw.split('/');
  state.route=route||'home';
  state.params=rest.join('/')||null;
  render();
}
function money(n){return new Intl.NumberFormat('en-US',{style:'currency',currency:'USD',maximumFractionDigits:0}).format(n)}
function logo(){return `<button class="brand" onclick="navigate('home')"><img src="assets/logo.svg" alt="Global Pharma University logo"/> <span>Global Pharma University</span></button>`}
function navLink(route,label){return `<button class="nav-link ${state.route===route?'active':''}" onclick="navigate('${route}')">${label}</button>`}
function shell(content){
  app.innerHTML=`
  <div class="app-shell">
    <div class="top-alert">Launch MVP package: courses, quizzes, certificates, guides, demos, posts, games, and phased deployment roadmap included.</div>
    <header class="nav">
      <div class="container nav-inner">
        ${logo()}
        <button class="btn btn-ghost mobile-menu-btn" onclick="document.querySelector('.nav-links').classList.toggle('open')">☰ Menu</button>
        <nav class="nav-links">
          ${navLink('courses','Courses')}
          ${navLink('certifications','Certifications')}
          ${navLink('guides','Guides')}
          ${navLink('book','Book')}
          ${navLink('demos','Demos')}
          ${navLink('posts','Posts')}
          ${navLink('games','Games')}
          ${navLink('phases','Build Phases')}
        </nav>
        <div class="nav-actions">
          ${state.user ? `<button class="btn btn-outline" onclick="navigate('dashboard')">${state.user.role==='admin'?'Admin':'Dashboard'}</button><button class="btn btn-danger" onclick="logout()">Logout</button>` : `<button class="btn btn-outline" onclick="navigate('login')">Login</button><button class="btn btn-green" onclick="navigate('signup')">Sign Up</button>`}
        </div>
      </div>
    </header>
    <main>${content}</main>
    ${footer()}
  </div>`;
}
function footer(){return `<footer class="footer"><div class="container"><div class="footer-grid"><div><div class="brand" style="color:white;margin-bottom:12px"><img src="assets/logo.svg" alt=""/>Global Pharma University</div><p>Modern learning platform for pharma, biotech, medical device, and regulated-industry professionals. This MVP is an educational prototype and should be connected to validated backend controls for production use.</p></div><div><h4>Platform</h4><button onclick="navigate('courses')">Courses</button><button onclick="navigate('certifications')">Certifications</button><button onclick="navigate('dashboard')">Dashboard</button><button onclick="navigate('phases')">Build Phases</button></div><div><h4>Resources</h4><button onclick="navigate('guides')">Guides</button><button onclick="navigate('book')">Book</button><button onclick="navigate('posts')">Posts</button><button onclick="navigate('demos')">Demos</button></div><div><h4>Demo Credentials</h4><p><b>Admin:</b><br/>admin@gpu.com<br/>Admin@123</p><p>Student users can be created from Sign Up.</p></div></div><div class="copyright">© ${new Date().getFullYear()} Global Pharma University. Built as a deployable MVP inspired by regulated-learning best practices, without copying third-party designs or content.</div></div></footer>`}

function home(){
  shell(`<section class="hero"><div class="container hero-grid"><div><span class="eyebrow">✅ Regulated learning made practical</span><h1>Build skills that survive <span class="gradient-text">FDA, EMA, and QA review.</span></h1><p>Global Pharma University combines modern courses, interactive quizzes, certificate generation, practical documentation guides, inspection-case demos, posts, games, and phased LMS deployment architecture.</p><div class="hero-actions"><button class="btn btn-primary" onclick="navigate('courses')">Explore Courses</button><button class="btn btn-green" onclick="navigate('certifications')">Take Certification Quiz</button><button class="btn btn-ghost" onclick="navigate('demos')">View Demos</button></div><div class="trust-row"><span class="trust-pill">🔐 Part 11 mindset</span><span class="trust-pill">🧾 GMP documentation</span><span class="trust-pill">🏅 Verifiable training certificates</span><span class="trust-pill">🎮 Scenario games</span></div></div><div class="hero-panel"><div class="dashboard-preview"><div class="preview-top"><div class="preview-title">Learner Progress Console</div><span class="status-dot"></span></div><div class="compliance-card"><h3>AI-guided learning path</h3><p>Recommended sequence: GMP Foundations → Part 11 & CSV → Aseptic Processing → Deviation/CAPA → Temperature Mapping.</p></div><div class="progress-bars"><div><div class="bar-label"><span>GMP Foundations</span><span>82%</span></div><div class="bar-track"><div class="bar-fill" style="width:82%"></div></div></div><div><div class="bar-label"><span>Part 11 & CSV</span><span>64%</span></div><div class="bar-track"><div class="bar-fill" style="width:64%"></div></div></div><div><div class="bar-label"><span>Aseptic Readiness</span><span>41%</span></div><div class="bar-track"><div class="bar-fill" style="width:41%"></div></div></div></div></div><div class="floating-card float-1">🏅 Certificate ready</div><div class="floating-card float-2">🧬 Audit trail demo</div></div></div></section>
  <section class="section"><div class="container"><div class="section-head"><div><p class="section-kicker">Core Platform</p><h2>Everything needed for a credible training portal.</h2><p class="section-desc">A practical MVP architecture that can be tested now and upgraded into a full LMS with real authentication, payments, verified certificates, CMS, and corporate training matrix.</p></div><button class="btn btn-outline" onclick="navigate('phases')">See build phases</button></div><div class="grid grid-4">${featureCards()}</div><div class="stat-grid"><div class="stat"><strong>6</strong><span>Launch-ready courses</span></div><div class="stat"><strong>6</strong><span>Certification quizzes</span></div><div class="stat"><strong>6</strong><span>Professional templates</span></div><div class="stat"><strong>4</strong><span>Interactive demos</span></div></div></div></section>
  <section class="section section-muted"><div class="container"><div class="section-head"><div><p class="section-kicker">Featured Courses</p><h2>Start with high-demand regulated topics.</h2></div><button class="btn btn-primary" onclick="navigate('courses')">Browse all courses</button></div><div class="grid grid-3">${DATA.courses.slice(0,3).map(courseCard).join('')}</div></div></section>
  <section class="section"><div class="container split"><div><p class="section-kicker">Why this design works</p><h2>Reference-inspired, but stronger for a full learning business.</h2><p class="section-desc">The site includes the common educational content pillars—posts, book, games, quiz, and demos—then adds a full LMS layer: course catalog, dashboards, enrollment, certificate generation, document guides, and admin view.</p><div class="timeline" style="margin-top:20px">${DATA.phases.map(p=>`<div class="timeline-item"><strong>${p.phase}: ${p.title}</strong><span>${p.duration} · ${p.status}</span></div>`).join('')}</div></div><div class="panel"><h3>Production Upgrade Checklist</h3><div class="list">${['Replace localStorage with Supabase/PostgreSQL','Add payment checkout and corporate seats','Add real certificate verification and QR codes','Create admin CMS for courses, posts, guides, and games','Add audit logs and validated training records','Prepare CSV package for regulated clients'].map(x=>`<div class="list-item"><span class="check">✓</span><span>${x}</span></div>`).join('')}</div></div></div></section>`)
}
function featureCards(){
  const features=[
    ['🎓','Courses','Structured course catalog with role-based pharma learning tracks.'],
    ['🧪','Quizzes','Interactive assessments with pass/fail logic and saved attempts.'],
    ['🏅','Certificates','Browser-generated completion certificates with unique IDs.'],
    ['📚','Guides','SOPs, URS, mapping, RCA, audit trail and certificate policy templates.'],
    ['📘','Book','Digital book landing page with chapter roadmap and lead capture concept.'],
    ['🧬','Demos','Audit trail, temperature mapping, RCA and certificate verification demos.'],
    ['📰','Posts','Educational article hub for SEO and authority building.'],
    ['🎮','Games','Scenario-based GMP games for retention and engagement.']
  ];
  return features.map(f=>`<div class="card"><div class="card-icon">${f[0]}</div><h3>${f[1]}</h3><p>${f[2]}</p></div>`).join('')
}
function pageHero(title,desc,actions=''){
  return `<section class="page-hero"><div class="container"><h1>${title}</h1><p>${desc}</p>${actions?`<div class="page-actions">${actions}</div>`:''}</div></section>`
}
function courseCard(c){return `<div class="card course-card"><div class="course-thumb"><span class="code">${c.code}</span><span class="emoji">${c.emoji}</span></div><div class="card-meta"><span class="tag blue">${c.track}</span><span class="tag green">${c.level}</span><span class="tag gold">${c.hours} hrs</span></div><h3>${c.title}</h3><p>${c.subtitle}</p><div class="course-footer"><span class="rating">★ ${c.rating} · ${c.lessons} lessons</span><button class="btn btn-primary" onclick="navigate('course','${c.id}')">View Course</button></div></div>`}
function courses(){
  const tracks=[...new Set(DATA.courses.map(c=>c.track))];
  shell(`${pageHero('Course Catalog','Role-based learning paths for GMP, CSV, Part 11, sterile manufacturing, QA systems, validation, and cold chain professionals.',`<button class="btn btn-green" onclick="navigate('dashboard')">My Dashboard</button><button class="btn btn-outline" onclick="navigate('certifications')">Certification Quizzes</button>`)}<section class="section"><div class="container"><div class="filter-bar"><input id="courseSearch" class="input search-input" placeholder="Search courses, validation, GMP, Part 11..." oninput="filterCourses()"/><select id="trackFilter" class="select" onchange="filterCourses()"><option value="">All Tracks</option>${tracks.map(t=>`<option>${t}</option>`).join('')}</select><select id="levelFilter" class="select" onchange="filterCourses()"><option value="">All Levels</option><option>Beginner</option><option>Intermediate</option><option>Advanced</option></select></div><div id="courseGrid" class="grid grid-3">${DATA.courses.map(courseCard).join('')}</div></div></section>`)
}
window.filterCourses=function(){
  const q=document.getElementById('courseSearch')?.value.toLowerCase()||'';
  const track=document.getElementById('trackFilter')?.value||'';
  const level=document.getElementById('levelFilter')?.value||'';
  const filtered=DATA.courses.filter(c=>(!q || `${c.title} ${c.subtitle} ${c.track}`.toLowerCase().includes(q)) && (!track || c.track===track) && (!level || c.level===level));
  document.getElementById('courseGrid').innerHTML=filtered.length?filtered.map(courseCard).join(''):`<div class="empty">No courses match this filter.</div>`;
}
function courseDetail(id){
  const c=DATA.courses.find(x=>x.id===id)||DATA.courses[0];
  shell(`${pageHero(c.title,c.subtitle,`<button class="btn btn-green" onclick="enroll('${c.id}')">${isEnrolled(c.id)?'Go to Dashboard':'Enroll Free Demo'}</button><button class="btn btn-primary" onclick="navigate('quiz','${c.quizId}')">Take Quiz</button><button class="btn btn-outline" onclick="navigate('courses')">Back to Courses</button>`)}<section class="section"><div class="container split"><div><div class="card"><div class="course-thumb"><span class="code">${c.code}</span><span class="emoji">${c.emoji}</span></div><div class="card-meta"><span class="tag blue">${c.track}</span><span class="tag green">${c.level}</span><span class="tag gold">${c.hours} hours</span><span class="tag dark">${c.lessons} lessons</span></div><h2 style="font-size:34px">What you will learn</h2><div class="list">${c.outcomes.map(o=>`<div class="list-item"><span class="check">✓</span><span>${o}</span></div>`).join('')}</div></div><div class="panel" style="margin-top:20px"><h3>Course Lessons</h3><div class="lesson-list">${c.lessonsList.map((l,i)=>`<div class="lesson"><b>${String(i+1).padStart(2,'0')}. ${l}</b><span>${i===c.lessonsList.length-1?'Assessment':'Lesson'}</span></div>`).join('')}</div></div></div><aside class="sticky-side"><div class="panel"><h3>Course Actions</h3><p class="section-desc" style="margin-top:0">Complete lessons, pass the quiz, and generate a certificate. This MVP stores progress in browser localStorage.</p><button class="btn btn-green" style="width:100%;margin-bottom:10px" onclick="enroll('${c.id}')">${isEnrolled(c.id)?'Already Enrolled':'Enroll in Demo'}</button><button class="btn btn-primary" style="width:100%;margin-bottom:10px" onclick="navigate('quiz','${c.quizId}')">Start Certification Quiz</button><button class="btn btn-outline" style="width:100%" onclick="openModal('course-${c.id}')">View Training Outline</button></div><div class="panel" style="margin-top:18px"><h3>Included Assets</h3><div class="list">${['Video lesson structure','Knowledge checks','Downloadable guide/template','Final quiz','Certificate upon passing'].map(x=>`<div class="list-item"><span class="check">✓</span><span>${x}</span></div>`).join('')}</div></div></aside></div></section><div id="course-${c.id}" class="modal-backdrop" style="display:none"><div class="modal"><div class="modal-head"><h2>${c.title} Outline</h2><button class="close" onclick="closeModal('course-${c.id}')">×</button></div><p>${c.subtitle}</p><div class="template-box"><pre>${c.lessonsList.map((x,i)=>`${i+1}. ${x}`).join('\n')}</pre></div></div></div>`)
}
function certifications(){
  shell(`${pageHero('Certification Center','Take a role-based quiz, score at least 80%, and generate a professional certificate for that course.',`<button class="btn btn-primary" onclick="navigate('dashboard')">View My Certificates</button>`)}<section class="section"><div class="container"><div class="grid grid-3">${Object.entries(DATA.quizzes).map(([id,q])=>`<div class="card"><div class="card-icon">🏅</div><span class="tag green">Pass: ${q.pass}%</span><h3>${q.title}</h3><p>${q.course}</p><div class="card-meta"><span class="tag blue">${q.questions.length} questions</span><span class="tag gold">Certificate</span></div><button class="btn btn-primary" style="margin-top:18px" onclick="navigate('quiz','${id}')">Start Quiz</button></div>`).join('')}</div></div></section>`)
}
function quiz(id){
  const q=DATA.quizzes[id]||DATA.quizzes['q-gmp']; state.quizAnswers={};
  shell(`${pageHero(q.title,`Answer ${q.questions.length} questions. Passing score: ${q.pass}%. A certificate is generated after a passing score.`,`<button class="btn btn-outline" onclick="navigate('certifications')">All Quizzes</button>`)}<section class="section"><div class="container split"><div><form id="quizForm" class="quiz-box">${q.questions.map((item,i)=>`<div class="question-card"><h4>${i+1}. ${item.q}</h4>${item.a.map((ans,j)=>`<label class="option"><input type="radio" name="q${i}" value="${j}"/> ${ans}</label>`).join('')}</div>`).join('')}<button type="button" class="btn btn-green" onclick="submitQuiz('${id}')">Submit Quiz</button></form><div id="quizResult"></div></div><aside class="sticky-side"><div class="panel"><h3>Certificate Rules</h3><div class="list"><div class="list-item"><span class="check">✓</span><span>Minimum passing score: ${q.pass}%</span></div><div class="list-item"><span class="check">✓</span><span>Certificate ID generated automatically</span></div><div class="list-item"><span class="check">✓</span><span>Saved to your browser dashboard when logged in</span></div><div class="list-item"><span class="check">✓</span><span>Use print button to save as PDF</span></div></div></div></aside></div></section>`)
}
window.submitQuiz=function(id){
  const q=DATA.quizzes[id];
  let correct=0;
  q.questions.forEach((item,i)=>{
    const selected=document.querySelector(`input[name="q${i}"]:checked`);
    if(selected && Number(selected.value)===item.correct) correct++;
  });
  const score=Math.round((correct/q.questions.length)*100);
  const passed=score>=q.pass;
  const result=document.getElementById('quizResult');
  const certId=`GPU-${new Date().getFullYear()}-${Math.random().toString(36).slice(2,8).toUpperCase()}`;
  if(passed){
    const cert={id:certId,email:userKey(),name:state.user?.name||'Demo Learner',course:q.course,score,date:new Date().toLocaleDateString(),quizId:id};
    saveCertificate(cert);
    result.innerHTML=`<div class="score-card"><h2>Passed: ${score}%</h2><p>You earned a certificate for <b>${q.course}</b>.</p><button class="btn btn-primary" onclick="renderCertificate('${certId}')">View Certificate</button><button class="btn btn-outline" onclick="window.print()">Print / Save PDF</button></div><div id="certArea"></div>`;
    setTimeout(()=>renderCertificate(certId),100);
  }else{
    result.innerHTML=`<div class="notice error"><b>Score: ${score}%</b>. You need ${q.pass}% to pass. Review the course and try again.</div>`;
  }
}
window.renderCertificate=function(certId){
  const cert=getStore(LS.certificates).find(c=>c.id===certId);
  if(!cert) return;
  const area=document.getElementById('certArea') || document.getElementById('dashboardContent');
  area.innerHTML=`<div class="certificate"><p style="font-weight:900;letter-spacing:.18em;color:#2bae66">GLOBAL PHARMA UNIVERSITY</p><h2>Certificate of Completion</h2><p>This certifies that</p><div class="cert-name">${cert.name}</div><p>has successfully completed</p><div class="cert-course">${cert.course}</div><p>with a final score of <b>${cert.score}%</b> on ${cert.date}</p><div class="cert-footer"><div><b>Authorized Training Platform</b><br/>Global Pharma University</div><div><b>Certificate ID</b><br/><span class="cert-id">${cert.id}</span></div></div></div><div class="no-print" style="text-align:center"><button class="btn btn-primary" onclick="window.print()">Print / Save PDF</button></div>`;
}
function guides(){
  shell(`${pageHero('Guides & Templates','Practical documentation assets for SOPs, CSV, temperature mapping, deviation/CAPA, audit trail review, and certificate control.',`<button class="btn btn-primary" onclick="downloadAllGuides()">Download All as Text</button>`)}<section class="section"><div class="container"><div class="grid grid-3">${DATA.guides.map(g=>`<div class="card guide-card"><div class="card-icon">${g.icon}</div><span class="tag blue">${g.category}</span><h3>${g.title}</h3><p>${g.summary}</p><div class="guide-tools"><button class="btn btn-primary" onclick="openGuide('${g.id}')">Open Template</button><button class="btn btn-outline" onclick="copyGuide('${g.id}')">Copy</button></div></div>`).join('')}</div></div></section><div id="guideModal" class="modal-backdrop" style="display:none"><div class="modal"><div class="modal-head"><h2 id="guideTitle"></h2><button class="close" onclick="closeModal('guideModal')">×</button></div><div class="template-box"><pre id="guideBody"></pre></div><div class="guide-tools"><button class="btn btn-primary" onclick="copyOpenGuide()">Copy Template</button><button class="btn btn-outline" onclick="closeModal('guideModal')">Close</button></div></div></div>`)
}
let currentGuide=null;
window.openGuide=function(id){const g=DATA.guides.find(x=>x.id===id);currentGuide=g;document.getElementById('guideTitle').textContent=g.title;document.getElementById('guideBody').textContent=g.template;openModal('guideModal')}
window.copyGuide=function(id){const g=DATA.guides.find(x=>x.id===id);navigator.clipboard?.writeText(g.template);toast('Template copied.');}
window.copyOpenGuide=function(){if(currentGuide){navigator.clipboard?.writeText(currentGuide.template);toast('Template copied.')}}
window.downloadAllGuides=function(){
  const blob=new Blob([DATA.guides.map(g=>`# ${g.title}\n\n${g.template}`).join('\n\n---\n\n')],{type:'text/plain'});
  const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='global-pharma-university-guides.txt';a.click();URL.revokeObjectURL(url);
}
function book(){
  const chapters=['Modern GMP Mindset','21 CFR Part 11 and Predicate Rules','ALCOA+ Data Integrity','CSV Lifecycle Documents','Audit Trail Review','Cleaning Validation','Aseptic Processing','Temperature Mapping','Deviation and CAPA','Inspection Readiness Playbook'];
  shell(`${pageHero('Book: Practical Compliance Playbook','A book landing page for lead generation and future paid resource sales. This MVP includes chapter roadmap, audience positioning, and preorder CTA.',`<button class="btn btn-green" onclick="toast('Demo: preorder captured locally. Connect Mailchimp/CRM in Phase 2.')">Request Early Access</button><button class="btn btn-outline" onclick="navigate('guides')">See Guides</button>`)}<section class="section"><div class="container split"><div class="book-cover"><div><span class="phase-badge">Digital Book</span><h2>Practical Compliance Playbook</h2><p>GMP, CSV, Part 11, Validation, QA Systems, and Inspection Readiness for Pharma Professionals.</p></div><div><p>Global Pharma University Press</p><p>Version 0.1 MVP Concept</p></div></div><div><h2 style="margin-top:0">Chapter Roadmap</h2><div class="chapter-list">${chapters.map((c,i)=>`<div class="chapter"><b>${i+1}. ${c}</b><span>${i<3?'Foundation':i<7?'Practical Systems':'Advanced Readiness'}</span></div>`).join('')}</div></div></div></section>`)
}
function demos(){
  shell(`${pageHero('Interactive Demos','Show prospects how the platform teaches by doing: classify audit trail risk, plan temperature mapping, structure RCA, and verify certificates.',`<button class="btn btn-outline" onclick="navigate('games')">Try Games</button>`)}<section class="section"><div class="container"><div class="grid grid-2">${DATA.demos.map(d=>`<div class="card"><div class="card-icon">${d.icon}</div><h3>${d.title}</h3><p>${d.desc}</p>${demoWidget(d.id)}</div>`).join('')}</div></div></section>`)
}
function demoWidget(id){
  if(id==='audit') return `<select class="select" id="auditEvent"><option>Deleted GMP record</option><option>Failed login attempt</option><option>Changed product specification</option><option>Viewed report only</option></select><button class="btn btn-primary" onclick="runAuditDemo()">Classify Risk</button><div id="auditOut" class="demo-output">Select an event and classify.</div>`;
  if(id==='temp') return `<select class="select" id="roomType"><option>Cold Room 2–8°C</option><option>Freezer -20°C</option><option>CRT Warehouse</option></select><select class="select" id="riskLevel"><option>High product risk</option><option>Medium product risk</option><option>Low product risk</option></select><button class="btn btn-primary" onclick="runTempDemo()">Generate Plan</button><div id="tempOut" class="demo-output">Generate a starter plan.</div>`;
  if(id==='capa') return `<textarea id="deviationText" class="input" rows="4" style="width:100%" placeholder="Example: Audit trail review showed deleted result without documented investigation..."></textarea><button class="btn btn-primary" onclick="runCapaDemo()">Structure Investigation</button><div id="capaOut" class="demo-output">Enter a deviation description.</div>`;
  return `<input class="input" id="certLookup" placeholder="Enter certificate ID"/><button class="btn btn-primary" onclick="runCertDemo()">Verify</button><div id="certOut" class="demo-output">Try an ID from your dashboard certificates.</div>`;
}
window.runAuditDemo=function(){
  const e=document.getElementById('auditEvent').value;
  let risk=e.includes('Deleted')||e.includes('specification')?'Critical':'Moderate';
  if(e.includes('Viewed')) risk='Low';
  document.getElementById('auditOut').innerHTML=`<b>${risk} Risk.</b> Recommendation: ${risk==='Critical'?'QA review required immediately; assess product impact and open deviation if unexplained.':risk==='Moderate'?'Trend and review per procedure; escalate if repeated.':'Routine review acceptable.'}`;
}
window.runTempDemo=function(){
  const r=document.getElementById('roomType').value, risk=document.getElementById('riskLevel').value;
  const sensors=r.includes('Warehouse')?'zoned grid with extra sensors near doors, walls, ceiling, HVAC outlets, and representative racks':'high/low corners, center, door influence, HVAC discharge/return, and monitoring sensor adjacency';
  document.getElementById('tempOut').innerHTML=`<b>${r} · ${risk}</b><br/>Suggested approach: ${sensors}. Include empty/load challenge, door-open recovery, calibrated loggers, acceptance criteria, discrepancy handling, and report recommending permanent monitoring locations.`;
}
window.runCapaDemo=function(){
  const t=document.getElementById('deviationText').value.trim();
  document.getElementById('capaOut').innerHTML=t?`<b>Investigation structure:</b><br/>Problem: ${t}<br/>Containment: protect product/data and notify QA.<br/>RCA: verify evidence, interview process owner, review SOP/training/system logs.<br/>Impact: product, patient, process, data integrity, regulatory risk.<br/>CAPA: procedure update, retraining, system control, effectiveness metric.`:'Enter a deviation first.';
}
window.runCertDemo=function(){
  const id=document.getElementById('certLookup').value.trim().toUpperCase();
  const c=getStore(LS.certificates).find(x=>x.id===id);
  document.getElementById('certOut').innerHTML=c?`✅ Verified: ${c.name} completed <b>${c.course}</b> with ${c.score}% on ${c.date}.`:`No certificate found in this browser demo database.`;
}
function posts(){
  shell(`${pageHero('Compliance Posts','SEO-ready educational articles for Part 11, data integrity, aseptic processing, temperature mapping, validation, and QA systems.',`<button class="btn btn-outline" onclick="navigate('book')">View Book</button>`)}<section class="section"><div class="container"><div class="grid grid-2">${DATA.posts.map(p=>postCard(p)).join('')}</div></div></section>`)
}
function postCard(p){return `<article class="card post-card" onclick="navigate('post','${p.id}')"><span class="tag blue">${p.tag}</span><h3>${p.title}</h3><p>${p.excerpt}</p><div class="card-meta"><span class="tag dark">${p.date}</span><span class="tag green">${p.read}</span></div></article>`}
function post(id){
  const p=DATA.posts.find(x=>x.id===id)||DATA.posts[0];
  shell(`${pageHero(p.title,p.excerpt,`<button class="btn btn-outline" onclick="navigate('posts')">Back to Posts</button>`)}<section class="section"><div class="container split"><article class="panel post-body"><span class="tag blue">${p.tag}</span><p><b>${p.date}</b> · ${p.read}</p>${p.body.split('\n\n').map(x=>`<p>${x}</p>`).join('')}<h3>Training takeaway</h3><p>Convert this topic into a course activity: review a scenario, identify the compliance risk, choose the right documentation, and define a corrective action.</p></article><aside class="sticky-side panel"><h3>Related Resources</h3><div class="list"><button class="btn btn-outline" onclick="navigate('courses')">Course Catalog</button><button class="btn btn-outline" onclick="navigate('guides')">Templates</button><button class="btn btn-outline" onclick="navigate('certifications')">Certification Quizzes</button></div></aside></div></section>`)
}
function games(){
  shell(`${pageHero('Compliance Games','Interactive retention tools to make GMP concepts memorable: scenario decisions, risk scoring, and data integrity matching.',`<button class="btn btn-green" onclick="startMemoryGame()">Start Memory Game</button>`)}<section class="section"><div class="container"><div class="grid grid-2"><div class="card"><div class="card-icon">🎯</div><h3>GMP Risk Radar</h3><p>Classify each scenario as acceptable or risky. Immediate feedback builds pattern recognition.</p><div id="riskGame" class="game-grid" style="margin-top:16px">${riskScenarios().map((s,i)=>`<div class="scenario" id="scenario${i}"><b>${s.text}</b><div class="guide-tools"><button class="btn btn-green" onclick="answerRisk(${i},true)">Acceptable</button><button class="btn btn-danger" onclick="answerRisk(${i},false)">Risky</button></div></div>`).join('')}</div><div class="demo-output">Score: <span id="riskScore">0</span> / ${riskScenarios().length}</div></div><div class="card"><div class="card-icon">🧠</div><h3>Data Integrity Memory</h3><p>Match ALCOA+ principles with practical behaviors.</p><div id="memoryGame" class="memory-grid" style="margin-top:16px"></div><div class="guide-tools"><button class="btn btn-primary" onclick="startMemoryGame()">Reset Game</button></div><div class="demo-output" id="memoryStatus">Click Start Memory Game.</div></div></div></div></section>`);
  setTimeout(startMemoryGame,100);
}
function riskScenarios(){return [
  {text:'Record a pH result immediately in the approved worksheet.', correct:true},
  {text:'Backdate a training record after the employee already performed the task.', correct:false},
  {text:'Escalate an unexplained OOT trend per procedure.', correct:true},
  {text:'Ignore a glove contact with sterile stopper track if the batch is almost finished.', correct:false},
  {text:'Retain raw data or verified copies for reconstruction.', correct:true},
  {text:'Use one shared login for all operators on a validated system.', correct:false}
]}
window.answerRisk=function(i,ans){const s=riskScenarios()[i];const el=document.getElementById(`scenario${i}`);if(!el||el.dataset.done)return;el.dataset.done='1';if(ans===s.correct){state.gameScore++;el.classList.add('good');el.innerHTML+=`<p>✅ Correct.</p>`}else{el.classList.add('bad');el.innerHTML+=`<p>❌ Incorrect. Correct answer: ${s.correct?'Acceptable':'Risky'}.</p>`}document.getElementById('riskScore').textContent=state.gameScore}
window.startMemoryGame=function(){
  const pairs=[['Attributable','Who did it?'],['Legible','Readable record'],['Contemporaneous','At the time'],['Original','First capture']];
  const cards=pairs.flatMap((p,idx)=>[{text:p[0],pair:idx},{text:p[1],pair:idx}]).sort(()=>Math.random()-.5);
  state.memoryCards=cards;state.memoryFlipped=[];
  const grid=document.getElementById('memoryGame'); if(!grid) return;
  grid.innerHTML=cards.map((c,i)=>`<button class="memory-card" id="mem${i}" onclick="flipMemory(${i})">?</button>`).join('');
  document.getElementById('memoryStatus').textContent='Find matching principle/behavior pairs.';
}
window.flipMemory=function(i){
  const card=document.getElementById(`mem${i}`); if(!card||card.classList.contains('matched')||state.memoryFlipped.includes(i))return;
  card.textContent=state.memoryCards[i].text; card.classList.add('flipped'); state.memoryFlipped.push(i);
  if(state.memoryFlipped.length===2){
    const [a,b]=state.memoryFlipped;
    if(state.memoryCards[a].pair===state.memoryCards[b].pair){document.getElementById(`mem${a}`).classList.add('matched');document.getElementById(`mem${b}`).classList.add('matched');document.getElementById('memoryStatus').textContent='Match found.';state.memoryFlipped=[]}
    else{setTimeout(()=>{[a,b].forEach(x=>{const el=document.getElementById(`mem${x}`);el.textContent='?';el.classList.remove('flipped')});state.memoryFlipped=[];document.getElementById('memoryStatus').textContent='Try again.'},900)}
  }
}
function phases(){
  shell(`${pageHero('Build & Test Phases','A practical roadmap to build Global Pharma University without overwhelming the development team. Start with this static MVP, then add backend, commerce, and compliance controls.',`<button class="btn btn-primary" onclick="navigate('courses')">Test MVP Features</button>`)}<section class="section"><div class="container"><div class="grid grid-2">${DATA.phases.map(p=>`<div class="card phase-card"><span class="phase-badge">${p.phase} · ${p.status}</span><h3>${p.title}</h3><p><b>Estimated duration:</b> ${p.duration}</p><div class="list" style="margin-top:16px">${p.features.map(f=>`<div class="list-item"><span class="check">✓</span><span>${f}</span></div>`).join('')}</div></div>`).join('')}</div><div class="panel" style="margin-top:24px"><h3>Recommended technical stack for production</h3><div class="grid grid-3"><div><b>Frontend</b><p>React/Next.js, Tailwind CSS, component library.</p></div><div><b>Backend</b><p>Supabase or Django/FastAPI + PostgreSQL.</p></div><div><b>Deploy</b><p>Vercel/Netlify for frontend; AWS/GCP for enterprise.</p></div><div><b>Auth</b><p>Role-based access, SSO/SAML for corporate clients.</p></div><div><b>Certificates</b><p>Database-backed certificate ID, QR verification, expiry logic.</p></div><div><b>Compliance</b><p>Audit logs, change control, CSV docs, backups, monitoring.</p></div></div></div></div></section>`)
}
function login(){
  shell(`<section class="auth-wrap"><div class="auth-card"><h1>Login</h1><p class="section-desc" style="margin-top:0">Use admin@gpu.com / Admin@123 for admin demo, or create a student account.</p><form class="form" onsubmit="event.preventDefault();doLogin()"><label>Email<input class="input" id="loginEmail" type="email" required placeholder="you@example.com"/></label><label>Password<input class="input" id="loginPassword" type="password" required placeholder="Password"/></label><button class="btn btn-primary" type="submit">Login</button><button class="btn btn-outline" type="button" onclick="navigate('signup')">Create Student Account</button><div id="authMsg"></div></form></div></section>`)
}
window.doLogin=function(){
  const email=document.getElementById('loginEmail').value.trim().toLowerCase();
  const password=document.getElementById('loginPassword').value;
  const user=getUsers().find(u=>u.email===email&&u.password===password);
  if(!user){document.getElementById('authMsg').innerHTML='<div class="notice error">Invalid login.</div>';return}
  setCurrent({name:user.name,email:user.email,role:user.role});toast('Login successful.');navigate('dashboard');
}
function signup(){
  shell(`<section class="auth-wrap"><div class="auth-card"><h1>Create Account</h1><p class="section-desc" style="margin-top:0">New users are created as students. Admin users are managed in production backend during Phase 2.</p><form class="form" onsubmit="event.preventDefault();doSignup()"><label>Full Name<input class="input" id="signupName" required placeholder="Your full name"/></label><label>Email<input class="input" id="signupEmail" type="email" required placeholder="you@example.com"/></label><label>Password<input class="input" id="signupPassword" type="password" required minlength="6" placeholder="Minimum 6 characters"/></label><button class="btn btn-green" type="submit">Create Account</button><button class="btn btn-outline" type="button" onclick="navigate('login')">Already have an account?</button><div id="authMsg"></div></form></div></section>`)
}
window.doSignup=function(){
  const name=document.getElementById('signupName').value.trim();
  const email=document.getElementById('signupEmail').value.trim().toLowerCase();
  const password=document.getElementById('signupPassword').value;
  const users=getUsers();
  if(users.some(u=>u.email===email)){document.getElementById('authMsg').innerHTML='<div class="notice error">Email already exists.</div>';return}
  const user={name,email,password,role:'student',created:new Date().toISOString()};users.push(user);saveUsers(users);setCurrent({name,email,role:'student'});toast('Account created.');navigate('dashboard');
}
window.logout=function(){setCurrent(null);toast('Logged out.');navigate('home')}
function dashboard(){
  if(!state.user){navigate('login');return}
  if(state.user.role==='admin') return adminDashboard();
  const enrolls=getEnrollments().filter(e=>e.email===userKey()).map(e=>({...e,course:DATA.courses.find(c=>c.id===e.courseId)}));
  const certs=userCertificates();
  shell(`${pageHero(`Welcome, ${state.user.name}`,'Your learner dashboard tracks demo enrollments, progress, and earned certificates stored in this browser.',`<button class="btn btn-primary" onclick="navigate('courses')">Enroll in More Courses</button><button class="btn btn-green" onclick="navigate('certifications')">Take Quiz</button>`)}<section class="section"><div class="container dashboard-layout"><aside class="sidebar"><button class="btn btn-ghost" onclick="setDash('overview')">Overview</button><button class="btn btn-ghost" onclick="setDash('courses')">My Courses</button><button class="btn btn-ghost" onclick="setDash('certificates')">Certificates</button><button class="btn btn-ghost" onclick="setDash('profile')">Profile</button></aside><div id="dashboardContent">${dashboardOverview(enrolls,certs)}</div></div></section>`)
}
function dashboardOverview(enrolls,certs){return `<div class="grid grid-3"><div class="stat"><strong>${enrolls.length}</strong><span>Courses enrolled</span></div><div class="stat"><strong>${certs.length}</strong><span>Certificates earned</span></div><div class="stat"><strong>${enrolls.reduce((a,e)=>a+(e.progress||0),0)||0}%</strong><span>Total progress points</span></div></div><div class="panel" style="margin-top:20px"><h3>Recommended next step</h3><p>Complete GMP Foundations first, then proceed to Part 11 & CSV and Deviation/CAPA for a strong regulated-industry profile.</p><button class="btn btn-primary" onclick="navigate('courses')">Continue Learning</button></div>`}
window.setDash=function(tab){
  const enrolls=getEnrollments().filter(e=>e.email===userKey()).map(e=>({...e,course:DATA.courses.find(c=>c.id===e.courseId)}));
  const certs=userCertificates();
  const content=document.getElementById('dashboardContent');
  if(tab==='overview') content.innerHTML=dashboardOverview(enrolls,certs);
  if(tab==='courses') content.innerHTML=`<div class="panel"><h3>My Courses</h3>${enrolls.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Course</th><th>Track</th><th>Progress</th><th>Action</th></tr></thead><tbody>${enrolls.map(e=>`<tr><td>${e.course?.title}</td><td>${e.course?.track}</td><td>${e.progress}%</td><td><button class="btn btn-primary" onclick="navigate('course','${e.courseId}')">Open</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No enrollments yet.</div>'}</div>`;
  if(tab==='certificates') content.innerHTML=`<div class="panel"><h3>Certificates</h3>${certs.length?`<div class="table-wrap"><table class="table"><thead><tr><th>Certificate</th><th>Course</th><th>Score</th><th>Action</th></tr></thead><tbody>${certs.map(c=>`<tr><td>${c.id}</td><td>${c.course}</td><td>${c.score}%</td><td><button class="btn btn-primary" onclick="renderCertificate('${c.id}')">View</button></td></tr>`).join('')}</tbody></table></div>`:'<div class="empty">No certificates yet. Pass a quiz to generate one.</div>'}</div>`;
  if(tab==='profile') content.innerHTML=`<div class="panel"><h3>Profile</h3><p><b>Name:</b> ${state.user.name}</p><p><b>Email:</b> ${state.user.email}</p><p><b>Role:</b> ${state.user.role}</p><p class="notice">Production version should include editable profiles, company affiliation, job role, learning goals, and training matrix.</p></div>`;
}
function adminDashboard(){
  const users=getUsers(); const certs=getStore(LS.certificates); const enrolls=getEnrollments();
  shell(`${pageHero('Admin Dashboard','Demo admin console for users, enrollments, certificates, content roadmap, and platform metrics.',`<button class="btn btn-outline" onclick="navigate('phases')">Build Phases</button>`)}<section class="section"><div class="container"><div class="grid grid-4"><div class="stat"><strong>${users.length}</strong><span>Users</span></div><div class="stat"><strong>${enrolls.length}</strong><span>Enrollments</span></div><div class="stat"><strong>${certs.length}</strong><span>Certificates</span></div><div class="stat"><strong>${DATA.courses.length}</strong><span>Courses</span></div></div><div class="grid grid-2" style="margin-top:24px"><div class="panel"><h3>User Management</h3><div class="table-wrap"><table class="table"><thead><tr><th>Name</th><th>Email</th><th>Role</th></tr></thead><tbody>${users.map(u=>`<tr><td>${u.name}</td><td>${u.email}</td><td>${u.role}</td></tr>`).join('')}</tbody></table></div></div><div class="panel"><h3>Content Operations</h3><div class="list">${['Create/edit courses in CMS','Approve quizzes and certificate rules','Publish posts and guides','Review certificate verification logs','Assign corporate learning paths','Export training records'].map(x=>`<div class="list-item"><span class="check">✓</span><span>${x}</span></div>`).join('')}</div><p class="notice" style="margin-top:18px">This is a static MVP admin view. Phase 2 connects these actions to a real database and API.</p></div></div></div></section>`)
}
function notFound(){shell(`${pageHero('Page not found','The route does not exist in this MVP.',`<button class="btn btn-primary" onclick="navigate('home')">Go Home</button>`)}`)}
window.openModal=function(id){document.getElementById(id).style.display='grid'}
window.closeModal=function(id){document.getElementById(id).style.display='none'}

function render(){
  state.user=getCurrent();
  const r=state.route;
  if(r==='home') return home();
  if(r==='courses') return courses();
  if(r==='course') return courseDetail(state.params);
  if(r==='certifications') return certifications();
  if(r==='quiz') return quiz(state.params);
  if(r==='guides') return guides();
  if(r==='book') return book();
  if(r==='demos') return demos();
  if(r==='posts') return posts();
  if(r==='post') return post(state.params);
  if(r==='games') return games();
  if(r==='phases') return phases();
  if(r==='login') return login();
  if(r==='signup') return signup();
  if(r==='dashboard') return dashboard();
  return notFound();
}
seed();
window.addEventListener('hashchange',parseHash);
parseHash();
