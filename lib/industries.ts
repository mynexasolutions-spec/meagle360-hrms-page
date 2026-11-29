// Industry landing pages (/industries/[slug]). Copy is kept short on purpose:
// the pages lean on interactive blocks and images rather than long text.
// Every capability mentioned here must exist in lib/features-data.ts.

export type IndustryIconKey = "factory" | "hospital" | "store" | "laptop" | "truck" | "hotel";

export type Industry = {
  slug: string;
  name: string; // short name, used in nav and cards
  icon: IndustryIconKey;
  seoTitle: string; // <= 60 chars, rendered as an absolute title
  description: string; // <= 160 chars
  h1: string;
  lead: string; // one sentence under the H1
  chips: string[];
  cardLine: string; // one line on the /industries hub card
  heroAlt: string;
  sceneAlt: string;
  mock: { title: string; rows: { label: string; value: string; tone?: "ok" | "warn" | "info" }[] };
  challenges: { label: string; pain: string; fix: string; link: { href: string; label: string } }[];
  day: { time: string; title: string; text: string }[];
  modules: { href: string; label: string; line: string }[];
  defaultHeadcount: number;
  faqs: { q: string; a: string }[];
  related: { href: string; label: string }[];
};

const F = {
  attendance: "/features/attendance-management-software",
  payroll: "/features/payroll-software",
  leave: "/features/leave-management-software",
  shifts: "/features/shift-management-software",
  ess: "/features/employee-self-service",
  database: "/features/employee-database-software",
  expense: "/features/expense-management",
  reports: "/features/hr-reports-analytics",
  hiring: "/features/hiring-management-software",
  performance: "/features/performance-management-software",
  onboarding: "/features/employee-onboarding-software",
  workforce: "/features/workforce-management-software",
};

export const INDUSTRIES: Industry[] = [
  {
    slug: "manufacturing",
    name: "Manufacturing",
    icon: "factory",
    seoTitle: "HRMS for Manufacturing in India: Shifts, Overtime & Payroll",
    description:
      "HR software for factories and plants: rotating shifts, biometric and mobile attendance, overtime and PF/ESI payroll in one system. ₹149 per user per month.",
    h1: "HRMS for Manufacturing Companies",
    lead: "Shifts, gate punches, overtime and PF/ESI payroll in one system, so month-end stops being a reconciliation job.",
    chips: ["Rotating shifts", "Biometric + mobile punches", "Overtime into payroll"],
    cardLine: "Rotating shifts, gate punches, overtime and PF/ESI payroll.",
    heroAlt: "Factory supervisor in a hard hat checking the weekly shift roster in Meagle 360 on a tablet on the shop floor",
    sceneAlt: "Factory workers in hard hats queueing to check in on a biometric attendance device at the factory gate",
    mock: {
      title: "Plant 1 · Today",
      rows: [
        { label: "Shift A · 06:00–14:00", value: "46 / 48 in", tone: "ok" },
        { label: "Shift B · 14:00–22:00", value: "Starts in 2h", tone: "info" },
        { label: "Overtime this week", value: "38 hrs", tone: "warn" },
        { label: "Payroll", value: "PF / ESI ready", tone: "ok" },
      ],
    },
    challenges: [
      {
        label: "Rotating shifts",
        pain: "The shift roster lives on a whiteboard and changes every week.",
        fix: "Set fixed or rotating patterns once. They repeat on their own, and every worker can see their roster.",
        link: { href: F.shifts, label: "Shift management" },
      },
      {
        label: "Overtime",
        pain: "OT hours are added up by hand from registers before payroll.",
        fix: "Overtime and late marks come from actual punches and carry straight into payroll.",
        link: { href: F.attendance, label: "Attendance" },
      },
      {
        label: "Gate punches",
        pain: "Biometric exports and manual registers never match.",
        fix: "Biometric punches and mobile check-ins land in one attendance record.",
        link: { href: F.attendance, label: "Attendance" },
      },
      {
        label: "PF & ESI",
        pain: "A large, changing workforce makes PF and ESI easy to get wrong.",
        fix: "PF, ESI, professional tax and TDS are calculated inside every payroll run.",
        link: { href: F.payroll, label: "Payroll" },
      },
    ],
    day: [
      { time: "06:00", title: "Shift A punches in", text: "Workers punch at the gate and attendance updates live." },
      { time: "10:30", title: "Coverage check", text: "The supervisor spots a short line and approves a shift swap." },
      { time: "14:00", title: "Shift change", text: "Shift B starts. Anyone who stayed back has overtime recorded." },
      { time: "Month-end", title: "Payroll run", text: "Attendance, overtime and leave flow into payroll with PF and ESI." },
    ],
    modules: [
      { href: F.shifts, label: "Shift Management", line: "Fixed and rotating patterns, swaps and coverage gaps." },
      { href: F.attendance, label: "Attendance", line: "Biometric and mobile punches, late marks and overtime." },
      { href: F.payroll, label: "Payroll", line: "PF, ESI, PT and TDS in every run." },
      { href: F.workforce, label: "Workforce Management", line: "Plants, departments and roles in one setup." },
    ],
    defaultHeadcount: 150,
    faqs: [
      {
        q: "Can Meagle 360 handle rotating shifts in a factory?",
        a: "Yes. You set fixed or rotating shift patterns once and assign workers to them. The pattern repeats automatically, and shift swaps and coverage requests are handled inside the system.",
      },
      {
        q: "Does it work with our biometric machines?",
        a: "Meagle 360 is built to bring biometric punches into the same attendance record as mobile check-ins. Share your device model on the demo call and we will confirm the setup for your machines.",
      },
      {
        q: "Is overtime calculated automatically?",
        a: "Overtime and late marks are worked out from actual punches against each worker's shift rules, and carried into payroll when the attendance cycle is finalised.",
      },
      {
        q: "Do workers need to install an app?",
        a: "No. Workers can see payslips, leave balances and their roster in their phone's browser, and shop-floor staff can keep punching on the biometric device.",
      },
    ],
    related: [
      { href: "/blog/attendance-policy-small-companies", label: "How to write an attendance policy" },
      { href: "/blog/labour-codes-hr-checklist-small-business", label: "Labour codes HR checklist" },
      { href: "/tools/gratuity-calculator", label: "Gratuity calculator" },
    ],
  },
  {
    slug: "healthcare",
    name: "Hospitals & Clinics",
    icon: "hospital",
    seoTitle: "HRMS for Hospitals & Clinics in India: Rosters & Payroll",
    description:
      "HR software for hospitals and clinics: 24x7 rosters for nurses and doctors, shift swaps, night-shift pay and PF/ESI payroll in one place. ₹149 per user/month.",
    h1: "HRMS for Hospitals and Clinics",
    lead: "Round-the-clock rosters, shift swaps and night-shift pay in one system, so wards stay covered and payroll stays right.",
    chips: ["24x7 rosters", "Shift swaps", "Night-shift pay"],
    cardLine: "24x7 rosters, shift swaps and night-shift pay.",
    heroAlt: "Nurse in-charge updating the ward duty roster on a tablet at the nurses' station",
    sceneAlt: "Two nurses doing a shift handover with a checklist in a hospital ward corridor",
    mock: {
      title: "Ward 3 · Tonight",
      rows: [
        { label: "Night · 20:00–08:00", value: "9 / 10 staffed", tone: "warn" },
        { label: "Swap requests", value: "2 pending", tone: "info" },
        { label: "On leave today", value: "4", tone: "info" },
        { label: "Night-shift pay", value: "Auto-applied", tone: "ok" },
      ],
    },
    challenges: [
      {
        label: "24x7 rosters",
        pain: "Building a round-the-clock roster for every department takes days.",
        fix: "Create rotating patterns per department once. They roll forward automatically.",
        link: { href: F.shifts, label: "Shift management" },
      },
      {
        label: "Coverage gaps",
        pain: "A ward finds out it is short-staffed only after the shift has started.",
        fix: "Managers see understaffed shifts ahead of time and approve swaps in the system.",
        link: { href: F.shifts, label: "Shift management" },
      },
      {
        label: "Night & weekend pay",
        pain: "Night-duty allowances are checked by hand every month.",
        fix: "Shift-based pay rules are applied automatically from the shift each person actually worked.",
        link: { href: F.payroll, label: "Payroll" },
      },
      {
        label: "Staff records",
        pain: "Registrations, joining documents and contracts sit in different folders.",
        fix: "Each employee's documents live in one record, with role-based access.",
        link: { href: F.database, label: "Employee database" },
      },
    ],
    day: [
      { time: "08:00", title: "Day shift starts", text: "Staff check in and the roster shows who is on each ward." },
      { time: "13:00", title: "Swap request", text: "A nurse asks for a swap and the in-charge approves it in the system." },
      { time: "20:00", title: "Night shift", text: "Night duty is recorded against the shift for differential pay." },
      { time: "Month-end", title: "Payroll run", text: "Shifts, leave and allowances flow into payroll with PF and ESI." },
    ],
    modules: [
      { href: F.shifts, label: "Shift Management", line: "Department rosters, swaps and coverage gaps." },
      { href: F.attendance, label: "Attendance", line: "Check-ins matched to each person's shift." },
      { href: F.payroll, label: "Payroll", line: "Night and weekend pay rules applied automatically." },
      { href: F.database, label: "Employee Database", line: "Documents and contracts in one record." },
    ],
    defaultHeadcount: 120,
    faqs: [
      {
        q: "Can each department run its own roster?",
        a: "Yes. Shift patterns can be set by team or location, so ICU, wards, OPD and support staff each run their own roster.",
      },
      {
        q: "How is night-shift pay handled?",
        a: "If night or weekend shifts carry a different rate, the rule is applied automatically based on the shift each person was assigned to, rather than looked up by hand at payroll time.",
      },
      {
        q: "Can we manage more than one hospital or clinic?",
        a: "Yes. Add each hospital or clinic as a location with its own shifts and check-in radius, and see attendance and payroll by location.",
      },
      {
        q: "Can staff see their roster on their phone?",
        a: "Yes. Staff open their roster, leave balance and payslips in their phone's browser. There is no app to install.",
      },
    ],
    related: [
      { href: "/blog/hr-software-for-healthcare-india", label: "HR software for healthcare in India" },
      { href: "/features/shift-management-software", label: "Shift management software" },
      { href: "/blog/leave-policy-small-companies", label: "How to write a leave policy" },
    ],
  },
  {
    slug: "retail",
    name: "Retail",
    icon: "store",
    seoTitle: "Retail HR Software India: Store Attendance, Shifts & Payroll",
    description:
      "HR software for retail chains and stores: geofenced attendance at every outlet, weekly rosters, leave and payroll in one system. ₹149 per user per month.",
    h1: "HR Software for Retail Stores",
    lead: "Every outlet's attendance, rosters and leave in one view, with payroll that runs from what actually happened on the shop floor.",
    chips: ["Multi-store view", "Geofenced check-in", "Weekend rosters"],
    cardLine: "Attendance, rosters and leave across every outlet.",
    heroAlt: "Store manager checking today's staff attendance in Meagle 360 on a phone inside a clothing store",
    sceneAlt: "Retail store team in uniform at a pre-opening briefing, with the store lead holding a tablet",
    mock: {
      title: "All stores · Today",
      rows: [
        { label: "Store 12 · Andheri", value: "8 / 8 in", tone: "ok" },
        { label: "Store 7 · Pune", value: "1 late", tone: "warn" },
        { label: "Weekend roster", value: "Published", tone: "ok" },
        { label: "Leave requests", value: "3 to approve", tone: "info" },
      ],
    },
    challenges: [
      {
        label: "Many outlets",
        pain: "Every store manager reports attendance in a different way.",
        fix: "Each outlet is a location with its own check-in radius, and you see all of them in one dashboard.",
        link: { href: F.workforce, label: "Workforce management" },
      },
      {
        label: "Proxy attendance",
        pain: "Staff mark the register for each other.",
        fix: "Phone check-in records the location at the moment of punch, inside the store's geofence.",
        link: { href: F.attendance, label: "Attendance" },
      },
      {
        label: "Weekend rosters",
        pain: "Peak-day rosters are made on WhatsApp and change by the hour.",
        fix: "Publish the roster in Meagle 360. Staff see their shifts and request swaps there.",
        link: { href: F.shifts, label: "Shift management" },
      },
      {
        label: "High churn",
        pain: "New joiners take days to set up for payroll.",
        fix: "Offer letter to employee record in one flow, payroll-ready from day one.",
        link: { href: F.onboarding, label: "Onboarding" },
      },
    ],
    day: [
      { time: "09:30", title: "Store opens", text: "Staff check in from inside the store's geofence." },
      { time: "12:00", title: "Live view", text: "The area manager sees who is in at every outlet." },
      { time: "16:00", title: "Leave request", text: "A cashier applies for leave and the store manager approves it." },
      { time: "Month-end", title: "Payroll run", text: "Attendance and leave from every store flow into one payroll run." },
    ],
    modules: [
      { href: F.attendance, label: "Attendance", line: "Geofenced phone check-in at each store." },
      { href: F.shifts, label: "Shift Management", line: "Weekday and weekend rosters with swaps." },
      { href: F.workforce, label: "Workforce Management", line: "Stores, regions and store-manager roles." },
      { href: F.onboarding, label: "Onboarding", line: "New joiners payroll-ready from day one." },
    ],
    defaultHeadcount: 80,
    faqs: [
      {
        q: "Can store managers approve only their own team?",
        a: "Yes. Roles and permissions let a store manager approve leave and attendance for their own store, while HR sees every outlet.",
      },
      {
        q: "How does geofenced attendance work?",
        a: "You set each store's location and a check-in radius. Mobile check-ins are only accepted from inside that radius, and the time and location are recorded with each punch.",
      },
      {
        q: "Do store staff need to install an app?",
        a: "No. Staff check in, see their roster and download payslips from their phone's browser.",
      },
      {
        q: "How is Meagle 360 priced for a retail chain?",
        a: "₹149 per user per month, before GST, with every module included. There is no setup fee and no minimum number of users.",
      },
    ],
    related: [
      { href: "/blog/staff-management-software", label: "What staff management software does" },
      { href: "/blog/attendance-policy-small-companies", label: "How to write an attendance policy" },
      { href: "/features/workforce-management-software", label: "Workforce management software" },
    ],
  },
  {
    slug: "it-companies",
    name: "IT & Software",
    icon: "laptop",
    seoTitle: "HRMS for IT Companies in India: Hybrid Attendance & Payroll",
    description:
      "HR software for IT and software companies: hybrid attendance, leave, performance reviews, onboarding and payroll with TDS in one place. ₹149 per user per month.",
    h1: "HRMS for IT and Software Companies",
    lead: "Hybrid attendance, leave, reviews and payroll with TDS in one place, built for teams that hire fast.",
    chips: ["Hybrid attendance", "Performance reviews", "Fast onboarding"],
    cardLine: "Hybrid attendance, reviews, onboarding and TDS payroll.",
    heroAlt: "Software team working on laptops in an open office, with a sprint plan on the whiteboard",
    sceneAlt: "Engineering manager going through a performance review with a team member",
    mock: {
      title: "Engineering · This week",
      rows: [
        { label: "In office today", value: "18", tone: "info" },
        { label: "Remote today", value: "24", tone: "info" },
        { label: "Q4 review cycle", value: "62% done", tone: "warn" },
        { label: "New joiners", value: "5 onboarding", tone: "ok" },
      ],
    },
    challenges: [
      {
        label: "Hybrid work",
        pain: "Nobody knows who worked from the office and who was remote.",
        fix: "Office check-ins are geofenced, remote check-ins record location, and both land in one record.",
        link: { href: F.attendance, label: "Attendance" },
      },
      {
        label: "Hiring sprees",
        pain: "Ten joiners on Monday means ten piles of paperwork.",
        fix: "Offer letters, documents with e-sign and checklists get every hire payroll-ready.",
        link: { href: F.onboarding, label: "Onboarding" },
      },
      {
        label: "Appraisals",
        pain: "Review cycles run on spreadsheets and long email chains.",
        fix: "Run goals, 360° feedback and ratings linked to increments in one cycle.",
        link: { href: F.performance, label: "Performance management" },
      },
      {
        label: "Payroll & TDS",
        pain: "TDS gets recalculated by hand whenever salaries change.",
        fix: "TDS, PF and professional tax are calculated as part of every payroll run.",
        link: { href: F.payroll, label: "Payroll" },
      },
    ],
    day: [
      { time: "Monday", title: "Joiners onboard", text: "New hires sign documents online and get their logins." },
      { time: "10:00", title: "Hybrid check-in", text: "Office and remote check-ins land in one attendance record." },
      { time: "Mid-quarter", title: "Review cycle", text: "Managers rate goals and peers add 360° feedback." },
      { time: "Month-end", title: "Payroll run", text: "Payroll runs with TDS, PF and professional tax." },
    ],
    modules: [
      { href: F.performance, label: "Performance", line: "Goals, KPIs, 360° feedback and increments." },
      { href: F.onboarding, label: "Onboarding", line: "Offer letter to first login, with e-sign." },
      { href: F.hiring, label: "Hiring", line: "Job posts, candidate pipeline and interviews." },
      { href: F.payroll, label: "Payroll", line: "TDS, PF and PT in every run." },
    ],
    defaultHeadcount: 60,
    faqs: [
      {
        q: "Does Meagle 360 support hybrid and remote attendance?",
        a: "Yes. Office check-ins can be limited to a geofence around the office, while remote check-ins capture location at the moment of punch. Both appear in the same attendance record.",
      },
      {
        q: "Can we run 360° performance reviews?",
        a: "Yes. Review cycles support goals and KPIs with weights, self, manager and peer feedback, and ratings that link to increments.",
      },
      {
        q: "Is there a hiring module?",
        a: "Yes. Job posts, the candidate pipeline, interview feedback and offer letters are included, and a hire moves straight into onboarding.",
      },
      {
        q: "Is every module included in the price?",
        a: "Yes. ₹149 per user per month, before GST, covers every module with no per-module add-ons and no setup fee.",
      },
    ],
    related: [
      { href: "/blog/hrms-for-startups-first-10-hires", label: "HRMS for your first 10 hires" },
      { href: "/tools/ctc-to-in-hand-calculator", label: "CTC to in-hand calculator" },
      { href: "/features/performance-management-software", label: "Performance management software" },
    ],
  },
  {
    slug: "logistics",
    name: "Logistics",
    icon: "truck",
    seoTitle: "Logistics HR Software India: Field Attendance & Payroll",
    description:
      "HR software for logistics, transport and delivery teams: geo-tagged attendance for field staff, shifts across hubs, expense claims and payroll. ₹149 per user.",
    h1: "HR Software for Logistics and Field Teams",
    lead: "Drivers, riders and hub staff check in from wherever work starts, and their shifts and claims reach payroll without phone calls.",
    chips: ["Field check-in", "Multi-hub shifts", "Expense claims"],
    cardLine: "Field check-ins, hub shifts and fuel and toll claims.",
    heroAlt: "Hub supervisor checking in delivery staff on a phone at a logistics warehouse",
    sceneAlt: "Delivery executive checking a tablet beside a loaded van at a distribution hub",
    mock: {
      title: "Hubs · Today",
      rows: [
        { label: "Delhi hub", value: "32 / 35 in", tone: "warn" },
        { label: "Field staff checked in", value: "54", tone: "ok" },
        { label: "Fuel & toll claims", value: "12 pending", tone: "info" },
        { label: "Night shift", value: "Rostered", tone: "ok" },
      ],
    },
    challenges: [
      {
        label: "Field attendance",
        pain: "Drivers and riders phone in their attendance.",
        fix: "They check in from their phone, and the location is captured at the moment of punch.",
        link: { href: F.attendance, label: "Attendance" },
      },
      {
        label: "Many hubs",
        pain: "Every warehouse keeps its own attendance sheet.",
        fix: "Each hub is a location with its own shifts, and HR sees all of them together.",
        link: { href: F.workforce, label: "Workforce management" },
      },
      {
        label: "Fuel & toll claims",
        pain: "Receipts pile up and get reimbursed months late.",
        fix: "Staff submit claims with a photo of the receipt, and approved amounts go into the next payroll.",
        link: { href: F.expense, label: "Expense management" },
      },
      {
        label: "Night shifts",
        pain: "Night-shift pay is worked out by hand.",
        fix: "Shift-based pay rules are applied automatically from the shift each person worked.",
        link: { href: F.shifts, label: "Shift management" },
      },
    ],
    day: [
      { time: "06:00", title: "Hub shift starts", text: "Loaders punch in inside the hub's geofence." },
      { time: "08:30", title: "Field check-in", text: "Drivers and riders check in from the road, with location recorded." },
      { time: "15:00", title: "Fuel claim", text: "A driver snaps the fuel receipt and submits the claim." },
      { time: "Month-end", title: "Payroll run", text: "Attendance, shifts and approved claims flow into payroll." },
    ],
    modules: [
      { href: F.attendance, label: "Attendance", line: "Geo-tagged check-in for field and hub staff." },
      { href: F.expense, label: "Expense Management", line: "Receipt photos, approvals and payroll sync." },
      { href: F.shifts, label: "Shift Management", line: "Day and night shifts across hubs." },
      { href: F.workforce, label: "Workforce Management", line: "Hubs, regions and roles in one setup." },
    ],
    defaultHeadcount: 100,
    faqs: [
      {
        q: "How do field staff mark attendance?",
        a: "They check in from their phone's browser. The location is captured at the moment of punch, so managers see who checked in and from where, in real time.",
      },
      {
        q: "Can drivers claim fuel and toll expenses?",
        a: "Yes. Staff submit a claim with a photo of the receipt. It goes to the right approver, and once approved it can be paid in the next payroll cycle.",
      },
      {
        q: "Can we manage several warehouses and hubs?",
        a: "Yes. Add each hub as a location with its own shifts and check-in radius, and give hub managers access to their own site only.",
      },
      {
        q: "How much does it cost?",
        a: "₹149 per user per month, before GST, with every module included. There is no setup fee and no minimum number of users.",
      },
    ],
    related: [
      { href: "/features/expense-management", label: "Expense management software" },
      { href: "/blog/staff-management-software", label: "What staff management software does" },
      { href: "/blog/how-to-run-payroll-india", label: "How to run payroll in India" },
    ],
  },
  {
    slug: "hospitality",
    name: "Hotels & Restaurants",
    icon: "hotel",
    seoTitle: "HR Software for Hotels & Restaurants: Shifts & Payroll",
    description:
      "HR software for hotels, restaurants and cloud kitchens: shift rosters, weekly offs, outlet attendance and payroll in one system. ₹149 per user per month.",
    h1: "HR Software for Hotels and Restaurants",
    lead: "Rosters, weekly offs and outlet attendance in one place, so the roster and the payroll finally agree.",
    chips: ["Shift rosters", "Weekly offs", "Multi-outlet"],
    cardLine: "Rosters, weekly offs and attendance across outlets.",
    heroAlt: "Restaurant manager reviewing the weekly staff roster in Meagle 360 on a tablet in a busy kitchen",
    sceneAlt: "Hotel front desk staff and kitchen team preparing for the evening shift",
    mock: {
      title: "Outlet · Tonight",
      rows: [
        { label: "Dinner · 18:00–23:30", value: "11 / 12 in", tone: "warn" },
        { label: "Weekly offs", value: "Approved", tone: "ok" },
        { label: "Swap requests", value: "1 pending", tone: "info" },
        { label: "Overtime this week", value: "6 hrs", tone: "info" },
      ],
    },
    challenges: [
      {
        label: "Shift rosters",
        pain: "Breakfast, lunch and dinner shifts don't fit a simple 9-to-6 system.",
        fix: "Set the shift patterns each outlet runs and they repeat automatically.",
        link: { href: F.shifts, label: "Shift management" },
      },
      {
        label: "Weekly offs",
        pain: "Weekly offs are swapped verbally and then forgotten.",
        fix: "Staff request leave and swaps in the system, and managers approve with full visibility.",
        link: { href: F.leave, label: "Leave management" },
      },
      {
        label: "Outlet attendance",
        pain: "Registers at each outlet are easy to fill in later.",
        fix: "Geofenced phone check-in at each outlet, with time and location recorded.",
        link: { href: F.attendance, label: "Attendance" },
      },
      {
        label: "Seasonal hiring",
        pain: "Peak-season staff join in a rush and paperwork falls behind.",
        fix: "Onboarding checklists get every new joiner payroll-ready from day one.",
        link: { href: F.onboarding, label: "Onboarding" },
      },
    ],
    day: [
      { time: "07:00", title: "Breakfast shift", text: "Kitchen staff check in at the outlet's geofence." },
      { time: "11:30", title: "Lunch rush", text: "A steward requests a swap and the manager approves it." },
      { time: "18:00", title: "Dinner shift", text: "Extra hours for anyone who stays back are recorded." },
      { time: "Month-end", title: "Payroll run", text: "Shifts, weekly offs and overtime flow into payroll." },
    ],
    modules: [
      { href: F.shifts, label: "Shift Management", line: "Meal-period shifts, swaps and coverage." },
      { href: F.leave, label: "Leave Management", line: "Weekly offs and leave with approvals." },
      { href: F.attendance, label: "Attendance", line: "Geofenced check-in at every outlet." },
      { href: F.ess, label: "Employee Self-Service", line: "Roster and payslips in the phone's browser." },
    ],
    defaultHeadcount: 50,
    faqs: [
      {
        q: "Can each outlet run its own roster?",
        a: "Yes. Shift patterns are set per outlet or team, and they repeat automatically until you change them.",
      },
      {
        q: "How are weekly offs managed?",
        a: "Staff request leave or swaps in Meagle 360 and managers approve them, so the roster, leave balances and payroll stay in sync.",
      },
      {
        q: "Can we stop proxy attendance?",
        a: "Mobile check-ins can be limited to a radius around each outlet, and every punch records the time and location.",
      },
      {
        q: "Do staff need to install an app?",
        a: "No. Staff see their roster, leave balance and payslips in their phone's browser.",
      },
    ],
    related: [
      { href: "/blog/leave-policy-small-companies", label: "How to write a leave policy" },
      { href: "/features/shift-management-software", label: "Shift management software" },
      { href: "/blog/hr-policies-small-company", label: "HR policies for a small company" },
    ],
  },
];

// Images live on ImageKit (folder /meagle360-industries/), named <slug>-hero.webp (4:3) and <slug>-scene.webp (16:9).
const IMAGE_BASE = "https://ik.imagekit.io/njhzvqrx2/meagle360-industries";
export const HERO_SIZE = { width: 1448, height: 1086 };
export const SCENE_SIZE = { width: 1672, height: 941 };

export function industryImage(slug: string, kind: "hero" | "scene") {
  return `${IMAGE_BASE}/${slug}-${kind}.webp`;
}

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}
