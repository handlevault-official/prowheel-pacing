const PRO_WHEELS_INDEX = [
  {
    id: 'pantry-freshness',
    number: '01',
    title: 'Pantry & Stock Freshness Wheel',
    category: 'Operations & Stock',
    summary: 'Tracks FIFO usage, mid-life check, use-soon window, and cut-off from receive date.',
    anchorType: 'date',
    defaultOffsetDays: 0,
    segments: ['FIFO First-Use', 'Mid-Life Check', 'Use-Soon Window', 'Expiry Cut-Off']
  },
  {
    id: 'bill-cadence',
    number: '02',
    title: 'Bill & Subscription Cadence Wheel',
    category: 'Schedule & Cadence',
    summary: 'Paces set-aside funds, pre-due check, payment approval, and post-pay buffer.',
    anchorType: 'date',
    defaultOffsetDays: 15,
    segments: ['Set-Aside', 'Pre-Due Check', 'Pay Window', 'Post-Pay Buffer']
  },
  {
    id: 'travel-buffer',
    number: '03',
    title: 'Travel & Commute Buffer Wheel',
    category: 'Schedule & Cadence',
    summary: 'Counts backward from arrival or meeting time to departure and delay buffer.',
    anchorType: 'datetime',
    defaultOffsetDays: 0,
    segments: ['Delay Buffer', 'Departure', 'Prep & Pack', 'Wrap-Up']
  },
  {
    id: 'habit-ramp-up',
    number: '04',
    title: 'Habit / Ramp-Up Cadence Wheel',
    category: 'Schedule & Cadence',
    summary: 'Builds routines gradually from micro-start to full pace without burnout.',
    anchorType: 'date',
    defaultOffsetDays: 0,
    segments: ['Micro-Start', 'Base Rhythm', 'Consistency Check', 'Full Pace']
  },
  {
    id: 'project-reverse-pacer',
    number: '05',
    title: 'Project & Event Reverse-Pacer',
    category: 'Client & Delivery',
    summary: 'Works backward from launch or event date across scope, build, QA, and dry-run.',
    anchorType: 'date',
    defaultOffsetDays: 14,
    segments: ['Final Dry-Run', 'Review & QA', 'Core Build/Prep', 'Scope Lock']
  },
  {
    id: 'client-turnaround',
    number: '06',
    title: 'Client & Deliverable Turnaround Wheel',
    category: 'Client & Delivery',
    summary: 'Maps client delivery dates into brief, first draft, revisions, and sign-off.',
    anchorType: 'date',
    defaultOffsetDays: 7,
    segments: ['Final Sign-Off', 'Revision Round', 'First Draft', 'Brief & Outline']
  },
  {
    id: 'content-release',
    number: '07',
    title: 'Content / Release Cadence Wheel',
    category: 'Client & Delivery',
    summary: 'Structures publish dates into drafting, editing/assets, scheduling, and review.',
    anchorType: 'date',
    defaultOffsetDays: 5,
    segments: ['Post-Publish Review', 'Scheduling', 'Editing & Assets', 'Drafting']
  },
  {
    id: 'maintenance-renewal',
    number: '08',
    title: 'Maintenance & Renewal Wheel',
    category: 'Operations & Stock',
    summary: 'Schedules renewals and upkeep across notice, inspection/quote, action, and grace.',
    anchorType: 'date',
    defaultOffsetDays: 30,
    segments: ['Grace Buffer', 'Renewal Action', 'Inspection/Quote', 'Early Notice']
  },
  {
    id: 'sprint-deep-work',
    number: '09',
    title: 'Sprint / Deep-Work Block Wheel',
    category: 'Schedule & Cadence',
    summary: 'Divides focused work blocks into setup, deep focus, reset break, and debrief.',
    anchorType: 'time',
    defaultOffsetDays: 0,
    segments: ['Setup', 'Deep Focus', 'Reset/Break', 'Debrief/Log']
  },
  {
    id: 'invoice-collection',
    number: '10',
    title: 'Invoice & Collection Follow-Up Wheel',
    category: 'Client & Delivery',
    summary: 'Tracks post-invoice stages from sent log to friendly reminder and follow-up.',
    anchorType: 'date',
    defaultOffsetDays: 14,
    segments: ['Sent & Logged', 'Friendly Reminder', 'Due-Date Check', 'Overdue Follow-Up']
  }
];
