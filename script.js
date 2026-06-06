const e = React.createElement;

// ── Icons (inline SVG helpers) ──────────────────────────────────────────────
const Icon = {
  arrow: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor" },
    e("path", { fillRule:"evenodd", d:"M17 10a.75.75 0 01-.75.75H5.56l3.72 3.72a.75.75 0 11-1.06 1.06l-5-5a.75.75 0 010-1.06l5-5a.75.75 0 111.06 1.06L5.56 9.25H16.25A.75.75 0 0117 10z", clipRule:"evenodd" })),
  dashboard: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { d:"M2 11a1 1 0 011-1h2a1 1 0 011 1v5a1 1 0 01-1 1H3a1 1 0 01-1-1v-5zm6-4a1 1 0 011-1h2a1 1 0 011 1v9a1 1 0 01-1 1H9a1 1 0 01-1-1V7zm6-3a1 1 0 011-1h2a1 1 0 011 1v12a1 1 0 01-1 1h-2a1 1 0 01-1-1V4z" })),
  users: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { d:"M9 6a3 3 0 11-6 0 3 3 0 016 0zm8 0a3 3 0 11-6 0 3 3 0 016 0zM9.24 8.82A7 7 0 002 15h10a7 7 0 00-7.24-6.18H9.24zM14 15h6a5 5 0 00-5.12-4.99L14 15z" })),
  upload: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM6.293 6.707a1 1 0 010-1.414l3-3a1 1 0 011.414 0l3 3a1 1 0 01-1.414 1.414L11 5.414V13a1 1 0 11-2 0V5.414L7.707 6.707a1 1 0 01-1.414 0z", clipRule:"evenodd" })),
  briefcase: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M6 3.75A2.75 2.75 0 018.75 1h2.5A2.75 2.75 0 0114 3.75v.443c.572.055 1.14.122 1.706.2C17.053 4.582 18 5.75 18 7.07v3.469c0 1.126-.694 2.191-1.83 2.54-1.952.599-4.024.921-6.17.921s-4.219-.322-6.17-.921C2.694 12.73 2 11.665 2 10.539V7.07c0-1.321.947-2.489 2.294-2.676A41.047 41.047 0 016 4.193V3.75zm6.5 0v.325a41.622 41.622 0 00-5 0V3.75c0-.69.56-1.25 1.25-1.25h2.5c.69 0 1.25.56 1.25 1.25zM10 10a1 1 0 00-1 1v.01a1 1 0 001 1h.01a1 1 0 001-1V11a1 1 0 00-1-1H10z", clipRule:"evenodd" })),
  check: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z", clipRule:"evenodd" })),
  chart: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { d:"M15.5 2A1.5 1.5 0 0014 3.5v13a1.5 1.5 0 003 0v-13A1.5 1.5 0 0015.5 2zM9.5 6A1.5 1.5 0 008 7.5v9a1.5 1.5 0 003 0v-9A1.5 1.5 0 009.5 6zM3.5 10A1.5 1.5 0 002 11.5v5a1.5 1.5 0 003 0v-5A1.5 1.5 0 003.5 10z" })),
  doc: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M4.5 2A1.5 1.5 0 003 3.5v13A1.5 1.5 0 004.5 18h11a1.5 1.5 0 001.5-1.5V7.621a1.5 1.5 0 00-.44-1.06l-4.12-4.122A1.5 1.5 0 0011.378 2H4.5zm2.25 8.5a.75.75 0 000 1.5h6.5a.75.75 0 000-1.5h-6.5zm0 3a.75.75 0 000 1.5h6.5a.75.75 0 000-1.5h-6.5z", clipRule:"evenodd" })),
  star: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M10.868 2.884c-.321-.772-1.415-.772-1.736 0l-1.83 4.401-4.753.381c-.833.067-1.171 1.107-.536 1.651l3.62 3.102-1.106 4.637c-.194.813.691 1.456 1.405 1.02L10 15.591l4.069 2.485c.713.436 1.598-.207 1.404-1.02l-1.106-4.637 3.62-3.102c.635-.544.297-1.584-.536-1.65l-4.752-.382-1.831-4.401z", clipRule:"evenodd" })),
  game: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { d:"M6.5 5.5a1 1 0 00-1 1v1H4a1 1 0 000 2h1.5v1a1 1 0 002 0v-1H9a1 1 0 000-2H7.5v-1a1 1 0 00-1-1zM12.5 9a1 1 0 100 2 1 1 0 000-2zm2 2a1 1 0 100 2 1 1 0 000-2z" }),
    e("path", { fillRule:"evenodd", d:"M3.5 3A3.5 3.5 0 000 6.5v7A3.5 3.5 0 003.5 17h13a3.5 3.5 0 003.5-3.5v-7A3.5 3.5 0 0016.5 3h-13zm0 1.5h13A2 2 0 0118.5 6.5v7a2 2 0 01-2 2h-13a2 2 0 01-2-2v-7a2 2 0 012-2z", clipRule:"evenodd" })),
  logout: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M3 4.25A2.25 2.25 0 015.25 2h5.5A2.25 2.25 0 0113 4.25v2a.75.75 0 01-1.5 0v-2a.75.75 0 00-.75-.75h-5.5a.75.75 0 00-.75.75v11.5c0 .414.336.75.75.75h5.5a.75.75 0 00.75-.75v-2a.75.75 0 011.5 0v2A2.25 2.25 0 0110.75 18h-5.5A2.25 2.25 0 013 15.75V4.25z", clipRule:"evenodd" }),
    e("path", { fillRule:"evenodd", d:"M6 10a.75.75 0 01.75-.75h9.546l-1.048-.943a.75.75 0 111.004-1.114l2.5 2.25a.75.75 0 010 1.114l-2.5 2.25a.75.75 0 11-1.004-1.114l1.048-.943H6.75A.75.75 0 016 10z", clipRule:"evenodd" })),
  home: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M9.293 2.293a1 1 0 011.414 0l7 7A1 1 0 0117 11h-1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-3a1 1 0 00-1-1H9a1 1 0 00-1 1v3a1 1 0 01-1 1H5a1 1 0 01-1-1v-6H3a1 1 0 01-.707-1.707l7-7z", clipRule:"evenodd" })),
  chat: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M10 2c-2.236 0-4.43.18-6.57.524C1.993 2.755 1 4.014 1 5.426v5.148c0 1.413.993 2.67 2.43 2.902.848.137 1.705.248 2.57.331v3.443a.75.75 0 001.28.53l3.58-3.579A14.844 14.844 0 0010 14c2.236 0 4.43-.18 6.57-.524C17.993 13.245 19 11.986 19 10.574V5.426c0-1.413-.993-2.67-2.43-2.902A41.102 41.102 0 0010 2zm0 1.5c2.135 0 4.235.175 6.274.5C17.38 4.228 17.5 4.82 17.5 5.426v5.148c0 .606-.12 1.198-1.226 1.426A39.54 39.54 0 0110 12.5c-.754 0-1.5-.04-2.233-.117l-.04-.004-3.48 3.48v-2.87l-.23-.02a37.834 37.834 0 01-1.797-.29C1.62 12.394 1.5 11.799 1.5 11.2V5.426c0-.606.12-1.198 1.226-1.426A39.54 39.54 0 0110 3.5z", clipRule:"evenodd" })),
  building: () => e("svg", { viewBox:"0 0 20 20", fill:"currentColor", width:16, height:16 },
    e("path", { fillRule:"evenodd", d:"M4 16.5v-13h-.25a.75.75 0 010-1.5h12.5a.75.75 0 010 1.5H16v13h.25a.75.75 0 010 1.5H3.75a.75.75 0 010-1.5H4zm2-13v13h2.5v-2.25a.75.75 0 01.75-.75h1.5a.75.75 0 01.75.75v2.25H14v-13H6zm6.5 4a.5.5 0 11-1 0 .5.5 0 011 0zm-2.5.5a.5.5 0 100-1 .5.5 0 000 1zm-2 0a.5.5 0 100-1 .5.5 0 000 1zm6 2a.5.5 0 11-1 0 .5.5 0 011 0zm-2.5.5a.5.5 0 100-1 .5.5 0 000 1zm-2 0a.5.5 0 100-1 .5.5 0 000 1z", clipRule:"evenodd" })),
};

// ── Utilities ────────────────────────────────────────────────────────────────
function stringToSkills(v) { if (Array.isArray(v)) return v; return String(v||"").replaceAll(","," ").split(" ").map(x=>x.trim()).filter(Boolean); }
function safeSkills(v) { return Array.isArray(v) ? v.join(", ") : (v||""); }
function normalizeSkills(v) { return stringToSkills(v).map(x=>String(x).toLowerCase().trim()).filter(Boolean); }
function downloadFile(content,filename,type) { const blob=new Blob([content],{type}); const url=URL.createObjectURL(blob); const a=document.createElement("a"); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url); }
function emptyStudent() { return {registerNo:"",name:"",department:"",year:"",percentage:"",skills:"",email:"",phone:"",placementStatus:"Not Placed",placedCompany:"",package:"",companyLogo:""}; }
function emptyDrive() { return {companyName:"",companyLogo:"",jobRole:"",package:"",location:"",minimumPercentage:"",requiredSkills:"",driveDate:"",lastDateToApply:"",applyLink:"",status:"Upcoming"}; }
function finput(placeholder, value, onChange, type="text") { return e("input",{type,placeholder,value,onChange:ev=>onChange(ev.target.value)}); }

// ── Back Button ──────────────────────────────────────────────────────────────
function BackButton({ onClick, label="Back" }) {
  return e("button", { className:"arrow-back", onClick },
    e(Icon.arrow), label
  );
}

// ── Company Logo ─────────────────────────────────────────────────────────────
function CompanyLogo({ logo, name }) {
  const [error, setError] = React.useState(false);
  if (!logo || error) return e("div",{className:"logo-fallback"}, name ? name.charAt(0).toUpperCase() : "C");
  return e("img",{className:"logo-img",src:logo,alt:name||"Logo",onError:()=>setError(true)});
}

// ── Stat Card ────────────────────────────────────────────────────────────────
function StatCard({ title, value, icon, color }) {
  return e("div",{className:"card stat-card"},
    icon && e("div",{className:"stat-icon",style:{background:color||"var(--primary-glow)"}}, icon),
    e("h3",null,title),
    e("div",{className:"stat-value"},value)
  );
}

// ── App Root ─────────────────────────────────────────────────────────────────
function App() {
  const [mode, setMode] = React.useState("access");
  const [admin, setAdmin] = React.useState(false);
  const [page, setPage] = React.useState("dashboard");
  const [students, setStudents] = React.useState([]);
  const [drives, setDrives] = React.useState([]);
  const [selectedCompany, setSelectedCompany] = React.useState("");

  React.useEffect(()=>{ loadStudents(); loadDrives(); },[]);

  async function loadStudents() {
    try { const snap=await db.collection("students").get(); setStudents(snap.docs.map(d=>d.data())); }
    catch(err) { alert("Error loading students: "+err.message); }
  }
  async function loadDrives() {
    try { const snap=await db.collection("drives").get(); setDrives(snap.docs.map(d=>({id:d.id,...d.data()}))); }
    catch(err) { alert("Error loading drives: "+err.message); }
  }

  if (mode==="access") return e(AccessPage, { openStudent:()=>{setMode("student");setPage("student-home");}, openAdmin:()=>setMode("admin-login") });
  if (mode==="admin-login") return e(AdminLogin, { onLogin:()=>{setAdmin(true);setMode("admin");setPage("dashboard");}, back:()=>setMode("access") });
  if (mode==="student") return e(StudentApp, {students,drives,page,setPage,selectedCompany,setSelectedCompany,back:()=>setMode("access")});
  if (mode==="admin"&&admin) return e(AdminApp, {students,drives,page,setPage,loadStudents,loadDrives,logout:()=>{setAdmin(false);setMode("access");}});
}

// ── Access Page ──────────────────────────────────────────────────────────────
function AccessPage({ openStudent, openAdmin }) {
  return e("div",{className:"access-page"},
    e("div",{className:"access-card"},
      e("div",{className:"brand-badge"}, "🎓 AASC Placement Cell"),
      e("h1",{className:"brand-title"},"Alpha Career Connect"),
      e("p",{className:"brand-subtitle"},"Alpha Arts and Science College — Placement Training & Management Portal"),
      e("div",{className:"access-grid"},
        e("div",{className:"access-box"},
          e("h2",null,"👨‍🎓 Student Portal"),
          e("p",null,"Access placement training, company-wise updates, aptitude practice, resume tips, interview preparation and daily challenges."),
          e("button",{onClick:openStudent},"Open Student Dashboard")
        ),
        e("div",{className:"access-box"},
          e("h2",null,"🔐 Admin Access"),
          e("p",null,"Restricted access for the placement cell to manage students, placement drives, company profiles, analytics and detailed reports."),
          e("button",{onClick:openAdmin},"Admin Login")
        )
      )
    )
  );
}

// ── Admin Login ──────────────────────────────────────────────────────────────
function AdminLogin({ onLogin, back }) {
  const [username, setUsername] = React.useState("");
  const [password, setPassword] = React.useState("");
  function login() { username==="admin"&&password==="admin@2026" ? onLogin() : alert("Invalid credentials"); }
  return e("div",{className:"access-page"},
    e("div",{className:"access-card",style:{maxWidth:"440px"}},
      e(BackButton,{onClick:back,label:"Back to Home"}),
      e("div",{className:"brand-badge"},"🔐 Admin Only"),
      e("h1",{className:"brand-title"},"Admin Access"),
      e("p",{className:"brand-subtitle"},"Secure Placement Cell Login"),
      e("input",{placeholder:"Username",value:username,onChange:ev=>setUsername(ev.target.value)}),
      e("input",{type:"password",placeholder:"Password",value:password,onChange:ev=>setPassword(ev.target.value),onKeyDown:ev=>ev.key==="Enter"&&login()}),
      e("button",{onClick:login,style:{width:"100%",marginTop:"8px"}},"Sign In")
    )
  );
}

// ── Admin Sidebar ────────────────────────────────────────────────────────────
function AdminApp({ students, drives, page, setPage, loadStudents, loadDrives, logout }) {
  const navItems = [
    { id:"dashboard", label:"Dashboard",    icon:Icon.dashboard },
    { id:"students",  label:"Students",      icon:Icon.users },
    { id:"bulk",      label:"Bulk Import",   icon:Icon.upload },
    { id:"drives",    label:"Drives",        icon:Icon.briefcase },
    { id:"eligibility",label:"Eligibility", icon:Icon.check },
    { id:"analysis",  label:"Analytics",    icon:Icon.chart },
  ];
  return e("div",{className:"app"},
    e("div",{className:"sidebar"},
      e("div",{className:"sidebar-brand"},
        e("h2",null,"Alpha Career Connect"),
        e("p",null,"AASC Admin Portal")
      ),
      e("div",{className:"sidebar-section"},"Navigation"),
      e("nav",null,
        ...navItems.map(n=>e("button",{key:n.id, className:page===n.id?"active":"", onClick:()=>setPage(n.id)}, e(n.icon), n.label)),
        e("div",{className:"sidebar-spacer"}),
        e("button",{className:"danger",onClick:logout}, e(Icon.logout)," Logout")
      )
    ),
    e("div",{className:"main"},
      page==="dashboard"   && e(AdminDashboard,  {students,drives,setPage}),
      page==="students"    && e(StudentManagement,{students,loadStudents,setPage}),
      page==="bulk"        && e(BulkImport,       {loadStudents,setPage}),
      page==="drives"      && e(DriveManagement,  {drives,loadDrives,setPage}),
      page==="eligibility" && e(EligibilityChecker,{students,drives,setPage}),
      page==="analysis"    && e(DataAnalysis,     {students,drives,setPage})
    )
  );
}

// ── Student Sidebar ──────────────────────────────────────────────────────────
function StudentApp({ students, drives, page, setPage, selectedCompany, setSelectedCompany, back }) {
  const navItems = [
    { id:"student-home",    label:"Overview",        icon:Icon.home },
    { id:"experiences",     label:"Company Reviews",  icon:Icon.chat },
    { id:"resume",          label:"Resume Tips",     icon:Icon.doc },
    { id:"resume-checker",  label:"Resume Checker",  icon:Icon.star },
    { id:"interview",       label:"Interview Tips",  icon:Icon.check },
    { id:"aptitude",        label:"Aptitude",        icon:Icon.chart },
    { id:"game",            label:"Daily Challenge", icon:Icon.game },
  ];
  return e("div",{className:"app"},
    e("div",{className:"sidebar"},
      e("div",{className:"sidebar-brand"},
        e("h2",null,"Alpha Career Connect"),
        e("p",null,"Student Training Portal")
      ),
      e("div",{className:"sidebar-section"},"Navigation"),
      e("nav",null,
        ...navItems.map(n=>e("button",{key:n.id, className:page===n.id?"active":"", onClick:()=>setPage(n.id)}, e(n.icon), n.label)),
        e("div",{className:"sidebar-spacer"}),
        e("button",{className:"danger",onClick:back}, e(Icon.logout)," Exit Portal")
      )
    ),
    e("div",{className:"main"},
      page==="student-home"    && e(StudentHome,         {students,drives,back,setPage,setSelectedCompany}),
      page==="company-students"&& e(CompanyStudentsPage,  {students,selectedCompany,setPage}),
      page==="experiences"     && e(InterviewExperiences, {drives,setPage}),
      page==="resume"          && e(ResumeTips,           {setPage}),
      page==="resume-checker"  && e(ResumeChecker,        {setPage}),
      page==="interview"       && e(InterviewTips,        {setPage}),
      page==="aptitude"        && e(AptitudePractice,     {setPage}),
      page==="game"            && e(DailyGame,            {setPage})
    )
  );
}

// ── Admin Dashboard ──────────────────────────────────────────────────────────
function AdminDashboard({ students, drives, setPage }) {
  const total = students.length;
  const placed = students.filter(s=>s.placementStatus==="Placed").length;
  const pkgs = students.map(s=>parseFloat(s.package)).filter(n=>!isNaN(n));
  const highest = pkgs.length ? Math.max(...pkgs) : 0;
  const average = pkgs.length ? (pkgs.reduce((a,b)=>a+b,0)/pkgs.length).toFixed(1) : 0;
  return e("div",null,
    e("div",{className:"page-header"},
      e("h1",null,"Admin Dashboard"),
      e("p",{className:"muted"},"Placement cell overview and quick tools")
    ),
    e("div",{className:"cards"},
      e(StatCard,{title:"Total Students",    value:total,    icon:"👥"}),
      e(StatCard,{title:"Total Placed",      value:placed,   icon:"✅"}),
      e(StatCard,{title:"Not Placed",        value:total-placed,icon:"⏳"}),
      e(StatCard,{title:"Placement Rate",    value:total?((placed/total)*100).toFixed(1)+"%":"0%",icon:"📊"}),
      e(StatCard,{title:"Highest Package",   value:highest+" LPA",icon:"💰"}),
      e(StatCard,{title:"Average Package",   value:average+" LPA",icon:"📈"}),
      e(StatCard,{title:"Upcoming Drives",   value:drives.filter(d=>d.status==="Upcoming").length,icon:"📅"})
    ),
    e("div",{className:"panel"},
      e("h2",null,"Quick Actions"),
      e("button",{onClick:()=>setPage("students")},"Manage Students"),
      e("button",{onClick:()=>setPage("bulk")},"Bulk Import"),
      e("button",{onClick:()=>setPage("drives")},"Placement Drives"),
      e("button",{onClick:()=>setPage("analysis")},"View Analytics")
    ),
    e(CompanyAnalytics,{students})
  );
}

// ── Company Analytics ────────────────────────────────────────────────────────
function CompanyAnalytics({ students, setPage, setSelectedCompany }) {
  const map = {};
  students.filter(s=>s.placementStatus==="Placed"&&s.placedCompany).forEach(s=>{
    if(!map[s.placedCompany]) map[s.placedCompany]={company:s.placedCompany,logo:s.companyLogo||"",count:0,packages:[]};
    map[s.placedCompany].count++;
    const pkg=parseFloat(s.package); if(!isNaN(pkg)) map[s.placedCompany].packages.push(pkg);
  });
  const companies = Object.values(map);
  return e("div",null,
    e("h2",null,"Company-wise Placements"),
    companies.length===0 && e("p",{className:"muted"},"No placement data available."),
    e("div",{className:"cards"},
      companies.map(c=>{
        const avg = c.packages.length ? (c.packages.reduce((a,b)=>a+b,0)/c.packages.length).toFixed(1) : 0;
        const clickable = !!(setSelectedCompany&&setPage);
        return e("div",{className:clickable?"card company-click":"card",key:c.company,onClick:()=>{if(clickable){setSelectedCompany(c.company);setPage("company-students");}}},
          e("div",{className:"company-card"},
            e(CompanyLogo,{logo:c.logo,name:c.company}),
            e("div",null, e("h3",null,c.company), e("p",{style:{fontWeight:700,color:"var(--primary)",fontSize:"18px",margin:"2px 0"}},c.count+" Placed"))
          ),
          e("div",{className:"muted",style:{marginTop:8}},"Avg Package: "+avg+" LPA"),
          clickable && e("div",{className:"muted",style:{fontSize:12,marginTop:4}},"Click to view students →")
        );
      })
    )
  );
}

// ── Student Management ───────────────────────────────────────────────────────
function StudentManagement({ students, loadStudents, setPage }) {
  const [form, setForm] = React.useState(emptyStudent());
  const [search, setSearch] = React.useState("");
  const [filter, setFilter] = React.useState("All");
  const data = students.filter(s=>{
    const q=search.toLowerCase();
    const match = !q||(s.name||"").toLowerCase().includes(q)||(s.registerNo||"").toLowerCase().includes(q)||(s.department||"").toLowerCase().includes(q);
    const fmatch = filter==="All"||(filter==="Placed"&&s.placementStatus==="Placed")||(filter==="Not Placed"&&s.placementStatus!=="Placed");
    return match&&fmatch;
  });

  async function addStudent() {
    try {
      const reg=form.registerNo.trim(); if(!reg){alert("Register number required");return;}
      const exists=await db.collection("students").doc(reg).get();
      if(exists.exists){alert("Student already exists");return;}
      await db.collection("students").doc(reg).set({...form,skills:stringToSkills(form.skills),percentage:Number(form.percentage)||0});
      alert("Student added"); setForm(emptyStudent()); loadStudents();
    } catch(err){alert("Error: "+err.message);}
  }
  async function markPlaced(s) {
    const company=prompt("Company name:",s.placedCompany||""); if(!company)return;
    const pkg=prompt("Package (LPA):",s.package||""); if(!pkg)return;
    const logo=prompt("Company logo URL (optional):",s.companyLogo||"");
    try{ await db.collection("students").doc(s.registerNo).update({placementStatus:"Placed",placedCompany:company,package:pkg,companyLogo:logo||""}); alert("Marked as placed"); loadStudents(); }
    catch(err){alert("Error: "+err.message);}
  }
  async function deleteStudent(id) {
    if(!confirm("Delete this student?"))return;
    try{ await db.collection("students").doc(id).delete(); alert("Deleted"); loadStudents(); }
    catch(err){alert("Error: "+err.message);}
  }
  function exportCSV(){
    let csv="Register No,Name,Department,Year,Percentage,Skills,Email,Phone,Placement Status,Placed Company,Package,Company Logo URL\n";
    students.forEach(s=>csv+=`${s.registerNo},${s.name},${s.department},${s.year},${s.percentage},"${safeSkills(s.skills)}",${s.email},${s.phone},${s.placementStatus},${s.placedCompany||""},${s.package||""},${s.companyLogo||""}\n`);
    downloadFile(csv,"alpha_students.csv","text/csv");
  }
  function exportXML(){
    let xml="<students>\n";
    students.forEach(s=>xml+=`<student><registerNo>${s.registerNo}</registerNo><name>${s.name}</name><department>${s.department}</department><year>${s.year}</year><percentage>${s.percentage}</percentage><skills>${safeSkills(s.skills)}</skills><email>${s.email}</email><phone>${s.phone}</phone><placementStatus>${s.placementStatus}</placementStatus><placedCompany>${s.placedCompany||""}</placedCompany><package>${s.package||""}</package><companyLogo>${s.companyLogo||""}</companyLogo></student>\n`);
    xml+="</students>"; downloadFile(xml,"alpha_students.xml","text/xml");
  }
  function copyData(){
    navigator.clipboard.writeText(students.map(s=>`${s.registerNo}\t${s.name}\t${s.department}\t${s.year}\t${s.percentage}\t${safeSkills(s.skills)}\t${s.email}\t${s.phone}\t${s.placementStatus}\t${s.placedCompany||""}\t${s.package||""}\t${s.companyLogo||""}`).join("\n")); alert("Data copied to clipboard");
  }

  const fields = [
    ["Register No","registerNo"],["Name","name"],["Department","department"],["Year","year"],
    ["Percentage","percentage"],["Skills (e.g. HTML CSS JS)","skills"],["Email","email"],["Phone","phone"],
    ["Placement Status","placementStatus"],["Placed Company","placedCompany"],["Package (LPA)","package"],["Company Logo URL","companyLogo"]
  ];

  return e("div",null,
    e("div",{className:"page-header"},
      e("h1",null,"Student Management"),
      e("p",{className:"muted"},"Add, search, and manage student placement records")
    ),
    e("div",{className:"panel"},
      e("h2",null,"Add Student"),
      e("div",{className:"grid-2"},
        ...fields.map(([ph,key])=>e("div",{key},finput(ph,form[key],v=>setForm({...form,[key]:v}))))
      ),
      e("button",{onClick:addStudent},"Save Student")
    ),
    e("div",{className:"panel"},
      e("div",{style:{display:"flex",gap:12,flexWrap:"wrap",alignItems:"center",marginBottom:12}},
        e("input",{placeholder:"🔍 Search by name, reg no, department…",value:search,onChange:ev=>setSearch(ev.target.value),style:{flex:1,minWidth:"200px",margin:0}}),
        e("select",{value:filter,onChange:ev=>setFilter(ev.target.value),style:{width:"160px",margin:0}},
          e("option",null,"All"),e("option",null,"Placed"),e("option",null,"Not Placed")
        )
      ),
      e("div",{style:{display:"flex",gap:8,flexWrap:"wrap"}},
        e("button",{onClick:exportCSV},"Export CSV"),
        e("button",{onClick:exportXML},"Export XML"),
        e("button",{onClick:copyData},"Copy Data")
      )
    ),
    e("div",{className:"table-wrap"},
      e("table",null,
        e("thead",null,e("tr",null,["Reg No","Name","Dept","Year","%","Skills","Status","Company","Logo","Package","Action"].map(h=>e("th",{key:h},h)))),
        e("tbody",null,
          data.map(s=>e("tr",{key:s.registerNo},
            e("td",null,s.registerNo), e("td",null,s.name), e("td",null,s.department),
            e("td",null,s.year), e("td",null,s.percentage+"%"), e("td",null,safeSkills(s.skills)),
            e("td",null,e("span",{className:"badge "+(s.placementStatus==="Placed"?"placed":"notplaced")},s.placementStatus)),
            e("td",null,s.placedCompany||"-"),
            e("td",null,e(CompanyLogo,{logo:s.companyLogo,name:s.placedCompany||s.name})),
            e("td",null,s.package?s.package+" LPA":"-"),
            e("td",null,
              e("button",{className:"success",onClick:()=>markPlaced(s)},"✓ Place"),
              e("button",{className:"danger",onClick:()=>deleteStudent(s.registerNo)},"Delete")
            )
          ))
        )
      )
    )
  );
}

// ── Bulk Import ──────────────────────────────────────────────────────────────
function BulkImport({ loadStudents, setPage }) {
  const [text, setText] = React.useState("");
  async function importData(){
    const lines=text.trim().split("\n"); let ok=0,dup=0,err=0;
    for(let line of lines){
      const sep=line.includes("\t")?"\t":","; const p=line.split(sep).map(x=>x.trim());
      if(p.length<8){err++;continue;}
      const exists=await db.collection("students").doc(p[0]).get();
      if(exists.exists){dup++;continue;}
      await db.collection("students").doc(p[0]).set({registerNo:p[0],name:p[1],department:p[2],year:p[3],percentage:Number(p[4])||0,skills:stringToSkills(p[5]),email:p[6],phone:p[7],placementStatus:p[8]||"Not Placed",placedCompany:p[9]||"",package:p[10]||"",companyLogo:p[11]||""});
      ok++;
    }
    alert(`Imported: ${ok}\nDuplicates skipped: ${dup}\nErrors: ${err}`); setText(""); loadStudents();
  }
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"Bulk Data Import"),e("p",{className:"muted"},"Paste Excel rows to import multiple students at once")),
    e("div",{className:"panel"},
      e("p",{className:"muted",style:{marginBottom:12}},"Format: Register No, Name, Department, Year, Percentage, Skills, Email, Phone, Status, Company, Package, Logo URL"),
      e("textarea",{value:text,onChange:ev=>setText(ev.target.value),placeholder:"Paste rows here…"}),
      e("button",{onClick:importData},"Import Data")
    )
  );
}

// ── Drive Management ─────────────────────────────────────────────────────────
function DriveManagement({ drives, loadDrives, setPage }) {
  const [form, setForm] = React.useState(emptyDrive());
  async function addDrive(){
    try{
      await db.collection("drives").add({...form,minimumPercentage:Number(form.minimumPercentage)||0,requiredSkills:stringToSkills(form.requiredSkills),status:form.status||"Upcoming"});
      alert("Drive added"); setForm(emptyDrive()); loadDrives();
    }catch(err){alert("Error: "+err.message);}
  }
  async function deleteDrive(id){
    if(!confirm("Delete this drive?"))return;
    try{await db.collection("drives").doc(id).delete();alert("Deleted");loadDrives();}catch(err){alert("Error: "+err.message);}
  }
  const fields=[["Company Name","companyName"],["Company Logo URL","companyLogo"],["Job Role","jobRole"],["Package (LPA)","package"],["Location","location"],["Minimum Percentage","minimumPercentage"],["Required Skills","requiredSkills"],["Apply Link","applyLink"]];
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"Placement Drives"),e("p",{className:"muted"},"Manage and publish campus recruitment drives")),
    e("div",{className:"panel"},
      e("h2",null,"Add New Drive"),
      e("div",{className:"grid-2"},
        ...fields.map(([ph,key])=>e("div",{key},finput(ph,form[key],v=>setForm({...form,[key]:v})))),
        e("div",null,e("label",{style:{fontSize:13,color:"var(--muted)",display:"block",marginBottom:4}},"Drive Date"),finput("Drive Date",form.driveDate,v=>setForm({...form,driveDate:v}),"date")),
        e("div",null,e("label",{style:{fontSize:13,color:"var(--muted)",display:"block",marginBottom:4}},"Last Date to Apply"),finput("Last Date",form.lastDateToApply,v=>setForm({...form,lastDateToApply:v}),"date")),
        e("div",null,e("select",{value:form.status,onChange:ev=>setForm({...form,status:ev.target.value})},e("option",null,"Upcoming"),e("option",null,"Completed")))
      ),
      e("button",{onClick:addDrive},"Add Drive")
    ),
    e("div",{className:"cards"},
      drives.map(d=>e("div",{className:"card",key:d.id},
        e("div",{className:"company-card"},
          e(CompanyLogo,{logo:d.companyLogo,name:d.companyName}),
          e("div",null,e("h3",null,d.companyName),e("p",{style:{fontWeight:700,fontSize:16,margin:"2px 0",color:"var(--text)"}},d.jobRole))
        ),
        e("div",{style:{marginTop:10,display:"flex",flexDirection:"column",gap:4}},
          e("div",{className:"muted"},"💰 "+d.package+" LPA"),
          e("div",{className:"muted"},"📋 Min: "+d.minimumPercentage+"%"),
          e("div",{className:"muted"},"🛠 "+safeSkills(d.requiredSkills)),
          e("div",{className:"muted"},"📅 "+d.driveDate)
        ),
        e("div",{style:{marginTop:12,display:"flex",gap:8,alignItems:"center"}},
          e("span",{className:"badge warning"},d.status),
          e("button",{className:"danger",onClick:()=>deleteDrive(d.id),style:{padding:"6px 14px",fontSize:12}},"Delete")
        )
      ))
    )
  );
}

// ── Eligibility Checker ──────────────────────────────────────────────────────
function EligibilityChecker({ students, drives, setPage }) {
  const [driveId, setDriveId] = React.useState("");
  const drive = drives.find(d=>d.id===driveId);
  function check(s){ const ss=normalizeSkills(s.skills); const req=normalizeSkills(drive.requiredSkills); const missing=req.filter(x=>!ss.includes(x)); return {eligible:Number(s.percentage)>=Number(drive.minimumPercentage)&&missing.length===0,missing}; }
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"Eligibility Checker"),e("p",{className:"muted"},"Check which students qualify for a placement drive")),
    e("div",{className:"panel"},
      e("select",{value:driveId,onChange:ev=>setDriveId(ev.target.value),style:{maxWidth:400}},
        e("option",{value:""},"Select a Placement Drive…"),
        drives.map(d=>e("option",{key:d.id,value:d.id},d.companyName+" — "+d.jobRole))
      )
    ),
    drive && e("div",{className:"table-wrap"},
      e("table",null,
        e("thead",null,e("tr",null,["Reg No","Name","Percentage","Skills","Result","Missing Skills"].map(h=>e("th",{key:h},h)))),
        e("tbody",null,
          students.map(s=>{
            const r=check(s);
            return e("tr",{key:s.registerNo},
              e("td",null,s.registerNo), e("td",null,s.name),
              e("td",null,s.percentage+"%"), e("td",null,safeSkills(s.skills)),
              e("td",null,e("span",{className:"badge "+(r.eligible?"placed":"notplaced")},r.eligible?"✓ Eligible":"✗ Not Eligible")),
              e("td",null,r.missing.length?r.missing.join(", "):e("span",{style:{color:"var(--success)"}},"-"))
            );
          })
        )
      )
    )
  );
}

// ── Data Analysis ────────────────────────────────────────────────────────────
function DataAnalysis({ students, drives, setPage }) {
  const total=students.length, placed=students.filter(s=>s.placementStatus==="Placed"), notPlaced=students.filter(s=>s.placementStatus!=="Placed");
  const deptMap={};
  students.forEach(s=>{ const d=s.department||"Unknown"; if(!deptMap[d])deptMap[d]={total:0,placed:0}; deptMap[d].total++; if(s.placementStatus==="Placed")deptMap[d].placed++; });
  const compMap={};
  placed.forEach(s=>{ if(s.placedCompany)compMap[s.placedCompany]=(compMap[s.placedCompany]||0)+1; });
  const pkgs=placed.map(s=>Number(s.package)).filter(n=>!isNaN(n));
  const highest=pkgs.length?Math.max(...pkgs):0;
  const average=pkgs.length?(pkgs.reduce((a,b)=>a+b,0)/pkgs.length).toFixed(1):0;
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"Data Analysis"),e("p",{className:"muted"},"Placement statistics and department-wise breakdown")),
    e("div",{className:"cards"},
      e(StatCard,{title:"Total",value:total,icon:"👥"}),
      e(StatCard,{title:"Placed",value:placed.length,icon:"✅"}),
      e(StatCard,{title:"Not Placed",value:notPlaced.length,icon:"⏳"}),
      e(StatCard,{title:"Placement Rate",value:total?((placed.length/total)*100).toFixed(1)+"%":"0%",icon:"📊"}),
      e(StatCard,{title:"Highest Package",value:highest+" LPA",icon:"💰"}),
      e(StatCard,{title:"Average Package",value:average+" LPA",icon:"📈"})
    ),
    e("div",{className:"analysis-grid"},
      e("div",{className:"panel"},
        e("h2",null,"Department-wise Placement"),
        Object.keys(deptMap).map(dept=>{
          const d=deptMap[dept]; const pct=d.total?((d.placed/d.total)*100).toFixed(1):0;
          return e("div",{className:"bar-box",key:dept},
            e("div",{className:"bar-label"},e("span",null,dept),e("span",null,pct+"%")),
            e("div",{className:"bar"},e("div",{className:"bar-fill",style:{width:pct+"%"}}))
          );
        })
      ),
      e("div",{className:"panel"},
        e("h2",null,"Company-wise Count"),
        Object.keys(compMap).map(c=>e("div",{className:"bar-box",key:c},
          e("div",{className:"bar-label"},e("span",null,c),e("span",null,compMap[c]+" students")),
          e("div",{className:"bar"},e("div",{className:"bar-fill",style:{width:Math.min(100,(compMap[c]/Math.max(...Object.values(compMap)))*100)+"%"}}))
        ))
      )
    )
  );
}

// ── Student Home ─────────────────────────────────────────────────────────────
function StudentHome({ students, drives, back, setPage, setSelectedCompany }) {
  const placed = students.filter(s=>s.placementStatus==="Placed");
  const latest = placed.slice(-5).reverse();
  return e("div",null,
    e("div",{className:"page-header"},
      e("h1",null,"Placement Dashboard"),
      e("p",{className:"muted"},"Welcome to Alpha Arts and Science College — stay prepared, stay ahead.")
    ),
    e("div",{className:"cards"},
      e(StatCard,{title:"Students Placed",value:placed.length,icon:"🎓"}),
      e(StatCard,{title:"Upcoming Drives",value:drives.filter(d=>d.status==="Upcoming").length,icon:"📅"}),
      e(StatCard,{title:"Training Modules",value:"4",icon:"📚"}),
      e(StatCard,{title:"Daily Challenge",value:"5 Qs",icon:"🏆"})
    ),
    e(CompanyAnalytics,{students,setPage,setSelectedCompany}),
    e("h2",{style:{marginBottom:12,marginTop:8}},"🌟 Recently Placed Students"),
    latest.length===0 && e("p",{className:"muted"},"No placement data yet."),
    e("div",{className:"cards"},
      latest.map(s=>e("div",{className:"card",key:s.registerNo},
        e("div",{className:"company-card"},
          e(CompanyLogo,{logo:s.companyLogo,name:s.placedCompany||s.name}),
          e("div",null,
            e("h3",null,s.department),
            e("p",{style:{fontWeight:700,fontSize:15,margin:"2px 0",color:"var(--text)"}},s.name)
          )
        ),
        e("div",{className:"muted",style:{marginTop:8}},"🏢 "+( s.placedCompany||"Placed")),
        e("div",{className:"muted"},"💰 "+(s.package||"-")+" LPA")
      ))
    ),
    e("h2",{style:{marginBottom:12}},"📢 Upcoming Placement Drives"),
    drives.filter(d=>d.status==="Upcoming").length===0 && e("p",{className:"muted"},"No upcoming drives."),
    e("div",{className:"cards"},
      drives.filter(d=>d.status==="Upcoming").map(d=>e("div",{className:"card",key:d.id},
        e("div",{className:"company-card"},
          e(CompanyLogo,{logo:d.companyLogo,name:d.companyName}),
          e("div",null,e("h3",null,d.companyName),e("p",{style:{fontWeight:700,fontSize:15,margin:"2px 0",color:"var(--text)"}},d.jobRole))
        ),
        e("div",{style:{marginTop:10,display:"flex",flexDirection:"column",gap:4}},
          e("div",{className:"muted"},"💰 "+d.package+" LPA"),
          e("div",{className:"muted"},"📋 Min "+d.minimumPercentage+"%"),
          e("div",{className:"muted"},"🛠 "+safeSkills(d.requiredSkills)),
          e("div",{className:"muted"},"📅 "+d.driveDate)
        )
      ))
    )
  );
}

// ── Company Students Page ────────────────────────────────────────────────────
function CompanyStudentsPage({ students, selectedCompany, setPage }) {
  const list = students.filter(s=>s.placementStatus==="Placed"&&s.placedCompany===selectedCompany);
  return e("div",null,
    e(BackButton,{onClick:()=>setPage("student-home"),label:"Back to Overview"}),
    e("div",{className:"page-header"},e("h1",null,selectedCompany+" — Placed Students"),e("p",{className:"muted"},list.length+" student(s) placed")),
    e("div",{className:"table-wrap"},
      e("table",null,
        e("thead",null,e("tr",null,["Register No","Name","Department","Year","Percentage","Package"].map(h=>e("th",{key:h},h)))),
        e("tbody",null,
          list.map(s=>e("tr",{key:s.registerNo},
            e("td",null,s.registerNo),e("td",null,s.name),e("td",null,s.department),
            e("td",null,s.year),e("td",null,s.percentage+"%"),e("td",null,(s.package||"-")+" LPA")
          ))
        )
      )
    )
  );
}

// ── Resume Tips ──────────────────────────────────────────────────────────────
function ResumeTips({ setPage }) {
  function tipPanel(title, items) {
    return e("div",{className:"panel"},
      e("h2",null,title),
      e("ul",{className:"tip-list"},items.map(item=>e("li",{key:item},item)))
    );
  }
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"📄 Resume Tips for Freshers"),e("p",{className:"muted"},"Build a resume that stands out")),
    tipPanel("Best Resume Format",["Keep it to one page.","Use clean section headings.","Add GitHub and LinkedIn profile links.","Use a readable professional font."]),
    tipPanel("Project Section",["Clearly mention your project title.","List all technologies used.","Explain the problem your project solved.","Highlight your specific contribution."]),
    tipPanel("ATS Optimization Tips",["Use keywords from the job description.","Avoid heavy graphics and tables.","Submit in PDF format.","Proofread carefully for spelling errors."])
  );
}

// ── Resume Checker ───────────────────────────────────────────────────────────
function ResumeChecker({ setPage }) {
  const [text, setText] = React.useState("");
  const [result, setResult] = React.useState(null);
  function analyzeResume(){
    const lower=text.toLowerCase(); let score=0; const tips=[];
    if(lower.includes("@"))score+=10; else tips.push("Add a professional email address.");
    if(/[6-9]\d{9}/.test(text))score+=10; else tips.push("Add a valid 10-digit phone number.");
    const skills=["html","css","javascript","react","python","sql","java","excel","power bi","firebase","mongodb","node","express"];
    const foundSkills=skills.filter(s=>lower.includes(s)); score+=Math.min(foundSkills.length*4,25);
    if(foundSkills.length<4)tips.push("Add more job-related technical skills.");
    if(lower.includes("project"))score+=20; else tips.push("Add a project section with technologies and your contribution.");
    if(lower.includes("education")||lower.includes("bca")||lower.includes("b.sc")||lower.includes("msc")||lower.includes("degree"))score+=15; else tips.push("Add your education details clearly.");
    if(lower.includes("linkedin")||lower.includes("github"))score+=10; else tips.push("Add a LinkedIn or GitHub profile link.");
    if(lower.includes("certificate")||lower.includes("certification")||lower.includes("certified"))score+=10; else tips.push("Add certifications or completed courses.");
    if(score>100)score=100; setResult({score,foundSkills,tips});
  }
  const scoreColor = result ? (result.score>=70?"var(--success)":result.score>=40?"var(--accent)":"var(--danger)") : "var(--primary)";
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"📊 Resume Score Analyzer"),e("p",{className:"muted"},"Paste your resume text to get an instant score and improvement tips")),
    e("div",{className:"panel"},
      e("textarea",{placeholder:"Paste your resume content here…",value:text,onChange:ev=>setText(ev.target.value)}),
      e("button",{onClick:analyzeResume},"Analyze Resume")
    ),
    result && e("div",{className:"panel"},
      e("div",{className:"score-ring-wrap"},
        e("div",{className:"score-number",style:{color:scoreColor}},result.score),
        e("div",null,
          e("div",{style:{fontWeight:700,fontSize:18,color:"var(--text)"}},result.score>=70?"Great Resume!":result.score>=40?"Good Start":"Needs Work"),
          e("div",{className:"score-label"},"out of 100")
        )
      ),
      e("div",{className:"bar",style:{marginBottom:20}},
        e("div",{className:"bar-fill",style:{width:result.score+"%",background:scoreColor}})
      ),
      e("h2",{style:{marginBottom:8}},"Skills Detected"),
      e("p",null,result.foundSkills.length?result.foundSkills.map(s=>e("span",{key:s,style:{display:"inline-block",padding:"4px 10px",margin:"3px",background:"var(--primary-glow)",border:"1px solid var(--primary-light)",borderRadius:"999px",fontSize:13,color:"var(--primary)"}},s)):e("span",{className:"muted"},"No major skills found")),
      result.tips.length>0 && e("div",null,
        e("h2",{style:{marginTop:20,marginBottom:8}},"Improvement Tips"),
        e("ul",{className:"tip-list"},result.tips.map(tip=>e("li",{key:tip},tip)))
      )
    )
  );
}

// ── Interview Tips ───────────────────────────────────────────────────────────
function InterviewTips({ setPage }) {
  function tipPanel(title, items) {
    return e("div",{className:"panel"},
      e("h2",null,title),
      e("ul",{className:"tip-list"},items.map(item=>e("li",{key:item},item)))
    );
  }
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"🎯 Interview Tips"),e("p",{className:"muted"},"Prepare confidently for campus interviews")),
    tipPanel("Self Introduction",["Start with your name and educational background.","Mention your key technical skills.","Briefly describe your best project.","End with your career interests."]),
    tipPanel("Common HR Questions",["Tell me about yourself — keep it concise and relevant.","Why should we hire you? — highlight unique strengths.","Your biggest strength and one area to improve.","Where do you see yourself in 5 years?"]),
    tipPanel("Body Language & Communication",["Sit upright and appear confident.","Speak clearly at a measured pace.","Maintain comfortable eye contact.","Be honest — never bluff on technical questions."])
  );
}

// ── Aptitude Practice ────────────────────────────────────────────────────────
const aptitudeQuestions = [
  {topic:"Percentage",     question:"What is 20% of 250?",                    options:["25","40","50","60"],      answer:"50",   explanation:"10% of 250 is 25, so 20% is 50."},
  {topic:"Profit & Loss",  question:"Bought for ₹500, sold for ₹600. Profit %?",options:["10%","15%","20%","25%"],answer:"20%",  explanation:"Profit = 100. Profit% = 100/500 × 100 = 20%."},
  {topic:"Ratio",          question:"A:B = 2:3, total = 50. Find A.",          options:["10","20","30","40"],      answer:"20",   explanation:"Total parts = 5. A = 2/5 × 50 = 20."},
  {topic:"Time & Work",    question:"A finishes work in 10 days. One-day work?",options:["1/5","1/10","1/15","1/20"],answer:"1/10",explanation:"One day = 1 ÷ total days."},
  {topic:"Number Series",  question:"2, 4, 8, 16, ?",                          options:["18","24","30","32"],      answer:"32",   explanation:"Each number is multiplied by 2."},
  {topic:"Simple Interest",question:"SI for P=1000, R=10%, T=2 yrs?",          options:["100","150","200","250"],  answer:"200",  explanation:"SI = PRT/100 = 1000×10×2/100 = 200."},
];
function getDailyQuestions() { const t=new Date(); const seed=t.getFullYear()+t.getMonth()+t.getDate(); return [...aptitudeQuestions].sort((a,b)=>((a.question.length+seed)%7)-((b.question.length+seed)%7)).slice(0,5); }

function AptitudePractice({ setPage }) {
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"🔢 Aptitude Practice"),e("p",{className:"muted"},"Review these common placement aptitude problems")),
    aptitudeQuestions.map((q,i)=>e("div",{className:"panel",key:i},
      e("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}},
        e("span",{style:{background:"var(--primary-glow)",color:"var(--primary)",padding:"4px 12px",borderRadius:"999px",fontSize:12,fontWeight:700}},q.topic),
        e("span",{className:"muted",style:{fontSize:13}},"Q"+(i+1))
      ),
      e("p",{style:{fontWeight:600,fontSize:15,marginBottom:12}},q.question),
      e("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8,marginBottom:12}},
        q.options.map(o=>e("div",{key:o,style:{padding:"10px 14px",background:o===q.answer?"var(--success-soft)":"#f8fafc",border:"1.5px solid "+(o===q.answer?"#6ee7b7":"var(--border)"),borderRadius:10,fontSize:14,fontWeight:o===q.answer?700:400,color:o===q.answer?"var(--success)":"var(--text)"}},o))
      ),
      e("div",{className:"answer-box"},"💡 "+q.explanation)
    ))
  );
}

// ── Daily Game ───────────────────────────────────────────────────────────────
function DailyGame({ setPage }) {
  const today=new Date().toISOString().slice(0,10); const key="daily-score-"+today;
  const [answers,setAnswers]=React.useState({});
  const [score,setScore]=React.useState(localStorage.getItem(key));
  const daily=getDailyQuestions();
  function submit(){ let s=0; daily.forEach((q,i)=>{ if(answers[i]===q.answer)s++; }); localStorage.setItem(key,s); setScore(s); }
  function msg(){ if(score==5)return"🏆 Placement Champion!"; if(score>=3)return"👍 Good Preparation"; return"📚 Keep Practising"; }
  return e("div",null,
    e("div",{className:"page-header"},e("h1",null,"🏆 Daily Placement Challenge"),e("p",{className:"muted"},"5 questions per day — track your streak!")),
    score!==null && e("div",{className:"panel",style:{textAlign:"center",padding:"32px"}},
      e("div",{style:{fontSize:56,fontWeight:800,color:"var(--primary)"}},score+"/5"),
      e("div",{style:{fontSize:18,fontWeight:600,marginTop:8,color:"var(--text2)"}},msg()),
      e("div",{className:"muted",style:{marginTop:6}},"Come back tomorrow for new questions!")
    ),
    daily.map((q,i)=>e("div",{className:"panel",key:i},
      e("p",{style:{fontWeight:600,fontSize:15,marginBottom:12}},"Q"+(i+1)+". "+q.question),
      q.options.map(opt=>e("label",{className:"quiz-option",key:opt},
        e("input",{type:"radio",name:"q"+i,checked:answers[i]===opt,onChange:()=>setAnswers({...answers,[i]:opt})}),
        opt
      ))
    )),
    e("button",{onClick:submit,style:{width:"100%",padding:"15px",fontSize:16,marginTop:8}},"Submit Challenge")
  );
}

// ── Interview Experiences ────────────────────────────────────────────────────
function InterviewExperiences({ drives, setPage }) {
  const [experiences, setExperiences] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [showForm, setShowForm] = React.useState(false);
  const [filterCompany, setFilterCompany] = React.useState("All");
  const [filterDiff, setFilterDiff] = React.useState("All");
  const [submitting, setSubmitting] = React.useState(false);
  const emptyForm = { name:"", registerNo:"", department:"", year:"", company:"", jobRole:"", driveDate:"", difficulty:"Medium", result:"Selected", rounds:"", overallExp:"", technicalQs:"", hrQs:"", tips:"", rating:"5" };
  const [form, setForm] = React.useState(emptyForm);

  React.useEffect(() => { loadExperiences(); }, []);

  async function loadExperiences() {
    setLoading(true);
    try {
      const snap = await db.collection("experiences").orderBy("createdAt","desc").get();
      setExperiences(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    } catch(err) {
      // fallback if no index: unordered
      try {
        const snap = await db.collection("experiences").get();
        setExperiences(snap.docs.map(d => ({ id: d.id, ...d.data() })).reverse());
      } catch(e) { alert("Error loading experiences: " + e.message); }
    }
    setLoading(false);
  }

  async function submitExperience() {
    if (!form.name.trim() || !form.company.trim() || !form.overallExp.trim()) {
      alert("Please fill Name, Company and Overall Experience fields."); return;
    }
    setSubmitting(true);
    try {
      await db.collection("experiences").add({ ...form, rating: Number(form.rating) || 5, createdAt: new Date().toISOString() });
      alert("Experience shared successfully! Thank you 🎉");
      setForm(emptyForm); setShowForm(false); loadExperiences();
    } catch(err) { alert("Error: " + err.message); }
    setSubmitting(false);
  }

  const companies = ["All", ...Array.from(new Set(experiences.map(x => x.company).filter(Boolean)))];
  const filtered = experiences.filter(x => {
    const cMatch = filterCompany === "All" || x.company === filterCompany;
    const dMatch = filterDiff === "All" || x.difficulty === filterDiff;
    return cMatch && dMatch;
  });

  function StarRating({ rating }) {
    const r = Number(rating) || 0;
    return e("div", { style: { display:"flex", gap:2 } },
      [1,2,3,4,5].map(i => e("span", { key:i, style:{ fontSize:16, color: i<=r ? "#f59e0b" : "#d1d5db" } }, "★"))
    );
  }

  function DiffBadge({ d }) {
    const colors = { Easy:"#d1fae5|#059669", Medium:"#fef3c7|#92400e", Hard:"#fee2e2|#dc2626" };
    const [bg, col] = (colors[d] || "var(--border)|var(--muted)").split("|");
    return e("span", { style:{ background:bg, color:col, padding:"3px 10px", borderRadius:"999px", fontSize:12, fontWeight:700 } }, d);
  }

  function ResultBadge({ r }) {
    const ok = r === "Selected";
    return e("span", { className: "badge " + (ok ? "placed" : "notplaced") }, ok ? "✓ Selected" : "✗ Not Selected");
  }

  const fset = (k,v) => setForm(f => ({...f, [k]: v}));

  return e("div", null,
    // ── Header
    e("div", { className:"page-header", style:{ display:"flex", alignItems:"flex-start", justifyContent:"space-between", flexWrap:"wrap", gap:12 } },
      e("div", null,
        e("h1", null, "🏢 Company Interview Experiences"),
        e("p", { className:"muted" }, "Real interview experiences shared by AASC students — learn what to expect")
      ),
      e("button", { onClick:()=>setShowForm(!showForm), style:{ flexShrink:0 } }, showForm ? "✕ Close Form" : "+ Share Your Experience")
    ),

    // ── Share Form
    showForm && e("div", { className:"panel exp-form-panel" },
      e("h2", { style:{ marginBottom:16 } }, "📝 Share Your Interview Experience"),
      e("div", { className:"exp-form-grid" },
        // Personal details
        e("div", { className:"exp-section" },
          e("div", { className:"exp-section-title" }, "👤 Your Details"),
          e("div", { className:"grid-2" },
            e("div", null, e("label", { className:"field-label" }, "Your Name *"), e("input", { placeholder:"e.g. Priya S.", value:form.name, onChange:ev=>fset("name",ev.target.value) })),
            e("div", null, e("label", { className:"field-label" }, "Register No"), e("input", { placeholder:"e.g. 21CS001", value:form.registerNo, onChange:ev=>fset("registerNo",ev.target.value) })),
            e("div", null, e("label", { className:"field-label" }, "Department"), e("input", { placeholder:"e.g. BCA", value:form.department, onChange:ev=>fset("department",ev.target.value) })),
            e("div", null, e("label", { className:"field-label" }, "Year"), e("input", { placeholder:"e.g. 3rd Year", value:form.year, onChange:ev=>fset("year",ev.target.value) }))
          )
        ),
        // Company details
        e("div", { className:"exp-section" },
          e("div", { className:"exp-section-title" }, "🏢 Company Details"),
          e("div", { className:"grid-2" },
            e("div", null, e("label", { className:"field-label" }, "Company Name *"),
              e("input", { list:"company-list", placeholder:"e.g. TCS", value:form.company, onChange:ev=>fset("company",ev.target.value) }),
              e("datalist", { id:"company-list" }, drives.map(d=>e("option",{key:d.id,value:d.companyName})))
            ),
            e("div", null, e("label", { className:"field-label" }, "Job Role"), e("input", { placeholder:"e.g. Software Engineer", value:form.jobRole, onChange:ev=>fset("jobRole",ev.target.value) })),
            e("div", null, e("label", { className:"field-label" }, "Drive Date"), e("input", { type:"date", value:form.driveDate, onChange:ev=>fset("driveDate",ev.target.value) })),
            e("div", null, e("label", { className:"field-label" }, "No. of Rounds"), e("input", { placeholder:"e.g. 3 (Aptitude, Tech, HR)", value:form.rounds, onChange:ev=>fset("rounds",ev.target.value) })),
            e("div", null, e("label", { className:"field-label" }, "Difficulty"),
              e("select", { value:form.difficulty, onChange:ev=>fset("difficulty",ev.target.value) },
                e("option",null,"Easy"), e("option",null,"Medium"), e("option",null,"Hard")
              )
            ),
            e("div", null, e("label", { className:"field-label" }, "Result"),
              e("select", { value:form.result, onChange:ev=>fset("result",ev.target.value) },
                e("option",null,"Selected"), e("option",null,"Not Selected")
              )
            )
          )
        ),
        // Experience
        e("div", { className:"exp-section" },
          e("div", { className:"exp-section-title" }, "💬 Your Experience"),
          e("label", { className:"field-label" }, "Overall Interview Experience *"),
          e("textarea", { placeholder:"Describe the interview process, atmosphere, how rounds went, what they focused on…", value:form.overallExp, onChange:ev=>fset("overallExp",ev.target.value), style:{ minHeight:120 } }),
          e("label", { className:"field-label", style:{ marginTop:8 } }, "Technical Questions Asked"),
          e("textarea", { placeholder:"List the technical questions / coding problems you were asked…", value:form.technicalQs, onChange:ev=>fset("technicalQs",ev.target.value), style:{ minHeight:90 } }),
          e("label", { className:"field-label", style:{ marginTop:8 } }, "HR Questions Asked"),
          e("textarea", { placeholder:"List the HR / behavioral questions asked…", value:form.hrQs, onChange:ev=>fset("hrQs",ev.target.value), style:{ minHeight:90 } }),
          e("label", { className:"field-label", style:{ marginTop:8 } }, "Tips for Future Students"),
          e("textarea", { placeholder:"What would you advise students who are preparing for this company?", value:form.tips, onChange:ev=>fset("tips",ev.target.value), style:{ minHeight:80 } }),
          e("div", { style:{ display:"flex", alignItems:"center", gap:16, marginTop:12 } },
            e("label", { className:"field-label", style:{ margin:0 } }, "Your Rating:"),
            e("select", { value:form.rating, onChange:ev=>fset("rating",ev.target.value), style:{ width:120, margin:0 } },
              ["5","4","3","2","1"].map(v=>e("option",{key:v,value:v},v+" ★ "+( v==="5"?"Excellent":v==="4"?"Good":v==="3"?"Average":v==="2"?"Below Avg":"Poor" )))
            )
          )
        )
      ),
      e("button", { onClick:submitExperience, disabled:submitting, style:{ marginTop:16, minWidth:200 } }, submitting ? "Submitting…" : "🚀 Submit Experience")
    ),

    // ── Filters
    e("div", { className:"panel", style:{ padding:"16px 20px" } },
      e("div", { style:{ display:"flex", gap:12, flexWrap:"wrap", alignItems:"center" } },
        e("span", { style:{ fontWeight:600, fontSize:14, color:"var(--text2)" } }, "Filter:"),
        e("select", { value:filterCompany, onChange:ev=>setFilterCompany(ev.target.value), style:{ width:"180px", margin:0 } },
          companies.map(c=>e("option",{key:c,value:c},c==="All"?"All Companies":c))
        ),
        e("select", { value:filterDiff, onChange:ev=>setFilterDiff(ev.target.value), style:{ width:"150px", margin:0 } },
          ["All","Easy","Medium","Hard"].map(d=>e("option",{key:d,value:d},d==="All"?"All Difficulty":d))
        ),
        e("span", { className:"muted", style:{ marginLeft:"auto", fontSize:13 } }, filtered.length + " experience(s)")
      )
    ),

    // ── Cards
    loading && e("div", { style:{ textAlign:"center", padding:"48px", color:"var(--muted)" } }, "Loading experiences…"),
    !loading && filtered.length === 0 && e("div", { className:"panel", style:{ textAlign:"center", padding:"48px" } },
      e("div", { style:{ fontSize:48, marginBottom:12 } }, "📭"),
      e("h2", null, "No experiences yet"),
      e("p", { className:"muted" }, "Be the first to share your interview experience!")
    ),
    !loading && e("div", { className:"exp-cards-grid" },
      filtered.map(x => e("div", { key:x.id, className:"exp-card panel" },
        // Card Header
        e("div", { className:"exp-card-header" },
          e("div", { className:"exp-company-info" },
            e("div", { className:"logo-fallback", style:{ width:44, height:44, fontSize:18, flexShrink:0 } }, (x.company||"?").charAt(0).toUpperCase()),
            e("div", null,
              e("div", { style:{ fontWeight:800, fontSize:16, color:"var(--text)" } }, x.company || "Company"),
              e("div", { style:{ fontSize:13, color:"var(--muted)", marginTop:2 } }, x.jobRole || "Role not specified")
            )
          ),
          e("div", { style:{ display:"flex", flexDirection:"column", alignItems:"flex-end", gap:6 } },
            e(ResultBadge, { r: x.result }),
            e(DiffBadge, { d: x.difficulty })
          )
        ),
        // Meta row
        e("div", { className:"exp-meta" },
          x.name && e("span", null, "👤 " + x.name + (x.department ? " · " + x.department : "") + (x.year ? " · " + x.year : "")),
          x.rounds && e("span", null, "🔄 " + x.rounds),
          x.driveDate && e("span", null, "📅 " + x.driveDate)
        ),
        e(StarRating, { rating: x.rating }),
        // Experience sections
        e("div", { className:"exp-section-body" },
          x.overallExp && e("div", { className:"exp-block" },
            e("div", { className:"exp-block-title" }, "💬 Overall Experience"),
            e("p", { className:"exp-block-text" }, x.overallExp)
          ),
          x.technicalQs && e("div", { className:"exp-block" },
            e("div", { className:"exp-block-title" }, "💻 Technical Questions"),
            e("p", { className:"exp-block-text" }, x.technicalQs)
          ),
          x.hrQs && e("div", { className:"exp-block" },
            e("div", { className:"exp-block-title" }, "🤝 HR Questions"),
            e("p", { className:"exp-block-text" }, x.hrQs)
          ),
          x.tips && e("div", { className:"exp-block exp-tips" },
            e("div", { className:"exp-block-title" }, "💡 Tips for You"),
            e("p", { className:"exp-block-text" }, x.tips)
          )
        )
      ))
    )
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(e(App));
