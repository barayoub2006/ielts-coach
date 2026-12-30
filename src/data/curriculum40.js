// Complete 40-Day Curriculum (STRICT Max 120 min/day Normal Mode | 15 min Maintenance Mode)
// Integrated with Cambridge 15-20 (local zip), IELTS.zip usable Writing videos, and built-in app labs!

export const PHASES = [
  {
    id: 1,
    range: 'Days 1–10',
    title: 'Foundation & Diagnostics',
    arTitle: 'الأساس والتشخيص (بناء اللغة من A2/3.5 + فهم ميكانيك الامتحان)',
    color: 'from-sky-500 to-indigo-600',
  },
  {
    id: 2,
    range: 'Days 11–20',
    title: 'Skill Mechanics (All 42 Types)',
    arTitle: 'إتقان جميع أنواع الأسئلة (14 Reading + 11 Listening + 14 Writing + 3 Speaking)',
    color: 'from-indigo-500 to-purple-600',
  },
  {
    id: 3,
    range: 'Days 21–30',
    title: 'Timed Execution & Error Elimination',
    arTitle: 'التدريب بالوقت وتصفية الأخطاء المتكررة',
    color: 'from-amber-500 to-orange-600',
  },
  {
    id: 4,
    range: 'Days 31–40',
    title: 'Full Mocks & Final Calibration',
    arTitle: 'امتحانات كاملة + محاكاة + الجاهزية النهائية',
    color: 'from-emerald-500 to-teal-600',
  },
];

function makeDay(day, phase, focus, arFocus, resource, blocks, deliverable, maintenance, targetTab, secondaryTab = null) {
  return { day, phase, focus, arFocus, resource, blocks, deliverable, maintenance, targetTab, secondaryTab };
}

export const CURRICULUM_40 = [
  // ================= PHASE 1: DAYS 1–10 (Foundation & Diagnostics) =================
  makeDay(
    1, 1,
    'Baseline Diagnostics + Core Tenses',
    'تشخيص مستواك الحقيقي + أساسيات الأزمنة وListening/Reading Part 1',
    'Built-in Labs + Cambridge 15 Test 1 (local) + IELTS.zip Unit 1 #2',
    [
      { min: 20, label: 'Grammar: Present Simple / Past / S-V-O', tab: 'foundation' },
      { min: 25, label: 'Listening: Form Completion & distractors (Cam 15 T1 P1)', tab: 'listening' },
      { min: 30, label: 'Reading: Scanning drills (Cam 15 T1 P1)', tab: 'reading' },
      { min: 20, label: 'Writing: Watch IELTS.zip #2 Overview + #4 Planning', tab: 'writing' },
      { min: 25, label: 'Deliverable: 100-word diagnostic + 5 collocations', tab: 'writing' },
    ],
    'Complete Grammar Lesson 1 quiz, log Cam 15 T1 Part 1/Passage 1 scores, and write a 100-word opinion paragraph.',
    '15 min: 10 Spelling dictation words + 1 quick Grammar quiz (Present/Past).',
    'foundation', 'listening'
  ),
  makeDay(
    2, 1,
    'Present Perfect vs Past Simple + Listening Numbers/Spelling',
    'الفرق بين الماضي البسيط وPresent Perfect + الأرقام والإملاء في الاستماع',
    'Foundation Lab + Listening Set 1 + Spelling Dictation',
    [
      { min: 25, label: 'Grammar: Present Perfect vs Past Simple + Quiz', tab: 'foundation' },
      { min: 30, label: 'Listening: Built-in Form & Note Completion drill', tab: 'listening' },
      { min: 25, label: 'Spelling Dictation: 15 tricky IELTS words', tab: 'foundation' },
      { min: 20, label: 'Vocab: Education collocations (8 words)', tab: 'foundation' },
      { min: 20, label: 'Speaking: 5 Part 1 answers recorded aloud', tab: 'speaking' },
    ],
    'Score 4/5+ on Grammar Lesson 2, finish 15 spelling words, and submit/check Listening Set 1.',
    '15 min: 8 Education vocab flashcards + 5 Part 1 sentences aloud.',
    'foundation', 'listening'
  ),
  makeDay(
    3, 1,
    'Articles (a/an/the) & Uncountable Nouns + Skimming vs Scanning',
    'أدوات التعريف والأسماء غير المعدودة + Skimming vs Scanning',
    'Foundation Lab + Strategy Guide + Reading Pass 1',
    [
      { min: 25, label: 'Grammar: Articles & Countable/Uncountable nouns', tab: 'foundation' },
      { min: 20, label: 'Strategy: Study Skimming vs Scanning + Paraphrasing', tab: 'strategy' },
      { min: 35, label: 'Reading: Built-in Passage 1 (T/F/NG + Sentence Comp.)', tab: 'reading' },
      { min: 20, label: 'Vocab: Health collocations + quiz', tab: 'foundation' },
      { min: 20, label: 'Error review: Write 3 evidence quotes from Passage 1', tab: 'tracker' },
    ],
    'Complete Grammar Lesson 4 quiz + finish Reading Passage 1 with evidence review.',
    '15 min: Read 3 paraphrasing examples + 1 T/F/NG micro-drill.',
    'strategy', 'reading'
  ),
  makeDay(
    4, 1,
    'Future Forms & Conditionals + Writing Task 1 Basics',
    'أزمنة المستقبل والشرط (Conditionals) + أساسيات Writing Task 1',
    'Foundation Lab + IELTS.zip Unit 2 #6 & #8 + Writing Lab',
    [
      { min: 25, label: 'Grammar: Conditionals (0, 1st, 2nd, 3rd) + Quiz', tab: 'foundation' },
      { min: 25, label: 'Writing: Watch IELTS.zip #6 Intro & #8 Overview', tab: 'writing' },
      { min: 30, label: 'Writing Drill: Write Intro + Overview for Line Graph', tab: 'writing' },
      { min: 20, label: 'Vocab: Technology collocations', tab: 'foundation' },
      { min: 20, label: 'Speaking: Part 1 Daily Routine + Hobbies', tab: 'speaking' },
    ],
    'Write an Intro + Overview (60–80 words) for a Line Graph and run the strict analyzer.',
    '15 min: Write 1 Task 1 Overview sentence + review Conditional 1st rule.',
    'writing', 'foundation'
  ),
  makeDay(
    5, 1,
    'Passive Voice + Listening Distractors Mastery',
    'المبني للمجهول (مهم جداً لـ Process!) + صيد المشتتات في Listening',
    'Foundation Lab + Cam 15 Test 1 P2 + Listening Lab',
    [
      { min: 25, label: 'Grammar: Passive Voice rules + quiz', tab: 'foundation' },
      { min: 30, label: 'Listening: Distractor drill (Cam 15 T1 P2 or Set 2)', tab: 'listening' },
      { min: 25, label: 'Tapescript shadowing: read aloud with audio', tab: 'listening' },
      { min: 20, label: 'Vocab: Environment collocations', tab: 'foundation' },
      { min: 20, label: 'Spelling: 10 double-letter IELTS words', tab: 'foundation' },
    ],
    'Log 3 distractors you caught (or missed) in Error Log + score 80%+ on Passive quiz.',
    '15 min: 10 double-letter spelling words + 3 passive sentences.',
    'foundation', 'listening'
  ),
  makeDay(
    6, 1,
    'Prepositions (Time, Place & Trends) + Reading MCQ',
    'حروف الجر (increase by/to/between) + Multiple Choice في Reading',
    'Foundation Lab + Strategy Guide + Reading Lab',
    [
      { min: 25, label: 'Grammar: Prepositions of time, place & graph trends', tab: 'foundation' },
      { min: 30, label: 'Reading: MCQ elimination practice (built-in or Cam 15)', tab: 'reading' },
      { min: 25, label: 'Writing: Watch IELTS.zip #9 Body Para + write 1 body', tab: 'writing' },
      { min: 20, label: 'Vocab: Work & Career collocations', tab: 'foundation' },
      { min: 20, label: 'Speaking: Describe a simple past experience (90 sec)', tab: 'speaking' },
    ],
    'Finish Prepositions quiz + explain why 2 wrong MCQ options were distractors.',
    '15 min: 5 trend-preposition fill-ins (by / to / of / at / between).',
    'foundation', 'reading'
  ),
  makeDay(
    7, 1,
    'Subject–Verb Agreement & Sentence Structure',
    'توافق الفاعل والفعل + كتابة جمل صحيحة بلا أخطاء مبتدئين',
    'Foundation Lab + Writing Lab + Speaking Studio',
    [
      { min: 30, label: 'Grammar: Subject–Verb Agreement & fixing run-ons', tab: 'foundation' },
      { min: 25, label: 'Writing: Fix 5 weak sentences into clean B2 sentences', tab: 'writing' },
      { min: 25, label: 'Vocab: Family & Society + Spelling review', tab: 'foundation' },
      { min: 25, label: 'Reading: Short Answer + Note Completion (word limits!)', tab: 'reading' },
      { min: 15, label: 'Weekly Review: Check Error Log', tab: 'tracker' },
    ],
    'Zero word-limit errors on Note Completion + pass Agreement quiz.',
    '15 min: Review top 5 errors from your Error Log.',
    'foundation', 'tracker'
  ),
  makeDay(
    8, 1,
    'Linking Words & Complex Sentences',
    'أدوات الربط والجمل المعقدة (although, whereas, which...)',
    'Foundation Lab + IELTS.zip #14 Complex Sentences',
    [
      { min: 25, label: 'Grammar: Linking words & Relative clauses', tab: 'foundation' },
      { min: 25, label: 'Writing: Watch IELTS.zip #14 Complex Sentences', tab: 'writing' },
      { min: 30, label: 'Listening: Built-in Set 2 (MCQ + Table Completion)', tab: 'listening' },
      { min: 20, label: 'Vocab: Travel & Cities collocations', tab: 'foundation' },
      { min: 20, label: 'Speaking: Part 1 using "because / although / for example"', tab: 'speaking' },
    ],
    'Write 5 original complex sentences using although, whereas, while, which, despite.',
    '15 min: Combine 3 pairs of short sentences using although/because/which.',
    'foundation', 'writing'
  ),
  makeDay(
    9, 1,
    'Comparatives & Trend Language + Reading Summary Intro',
    'المقارنات ولغة الأرقام + مقدمة Summary Completion في Reading',
    'Foundation Lab + IELTS.zip #11 Task 1 Vocab + Reading Lab',
    [
      { min: 25, label: 'Grammar: Comparatives, superlatives & adverbs', tab: 'foundation' },
      { min: 25, label: 'Writing: Watch IELTS.zip #11 Task 1 Vocab', tab: 'writing' },
      { min: 30, label: 'Reading: Summary Completion basics (identify word type)', tab: 'reading' },
      { min: 20, label: 'Vocab: Media & Society collocations', tab: 'foundation' },
      { min: 20, label: 'Spelling: Test all 20 tricky words so far', tab: 'foundation' },
    ],
    'Write 6 accurate trend sentences (verb+adverb AND adj+noun styles).',
    '15 min: Review 10 Task 1 trend words + 5 spelling words.',
    'writing', 'reading'
  ),
  makeDay(
    10, 1,
    'Phase 1 Checkpoint Mini-Mock',
    'اختبار تقييم نهاية المرحلة الأولى (قياس التطور من Day 1!)',
    'Cambridge 15 Test 2 (Part 1 + Passage 1) + App Labs',
    [
      { min: 20, label: 'Listening: Cam 15 T2 Part 1 + quick review', tab: 'listening' },
      { min: 25, label: 'Reading: Cam 15 T2 Passage 1 (timed 20 min!)', tab: 'reading' },
      { min: 25, label: 'Writing: 150-word Task 1 (Line or Bar chart)', tab: 'writing' },
      { min: 20, label: 'Speaking: Mini Part 1 (6 Qs) + Part 2 (1 min talk)', tab: 'speaking' },
      { min: 30, label: 'Audit: Log scores in Cam 15–20 Tracker + pick top 3 gaps', tab: 'tracker' },
    ],
    'Update Cambridge Tracker with Day 10 checkpoint scores and run Writing Analyzer.',
    '15 min: Quick review of all 10 grammar rules missed so far.',
    'tracker', 'writing'
  ),

  // ================= PHASE 2: DAYS 11–20 (Skill Mechanics — ALL 42 Types) =================
  makeDay(
    11, 2,
    'Reading Deep-Dive: T/F/NG vs Y/N/NG',
    'إتقان T/F/NG (حقائق) مقابل Y/N/NG (آراء) — بدون تخمين!',
    'Strategy Guide + Reading Lab Set 1 & 2',
    [
      { min: 20, label: 'Strategy: Master T/F/NG vs Y/N/NG traps', tab: 'strategy' },
      { min: 35, label: 'Reading: Complete Passage 1 & 2 T/F/NG & Y/N/NG', tab: 'reading' },
      { min: 25, label: 'Evidence audit: Explain EVERY "Not Given" answer', tab: 'reading' },
      { min: 20, label: 'Writing T1: Line Graph full essay (160–180 words)', tab: 'writing' },
      { min: 20, label: 'Vocab: Review 12 learned words (flashcards)', tab: 'foundation' },
    ],
    'Score 70%+ on T/F/NG & Y/N/NG + submit Line Graph in Writing Lab.',
    '15 min: 5 T/F/NG logic checks + review NG rule.',
    'reading', 'writing'
  ),
  makeDay(
    12, 2,
    'Writing Task 1: Bar Chart & Pie Chart',
    'إتقان Bar Chart وPie Chart ولغة النسب والمقارنات',
    'Writing Lab (Bar + Pie) + Strategy Guide',
    [
      { min: 20, label: 'Strategy: Bar Chart & Pie Chart structures', tab: 'strategy' },
      { min: 35, label: 'Writing T1: Write Bar Chart response (20m) + Analyze', tab: 'writing' },
      { min: 30, label: 'Writing T1: Write Pie Chart Intro + Overview + Body 1', tab: 'writing' },
      { min: 20, label: 'Grammar: Fix 5 comparative mistakes', tab: 'foundation' },
      { min: 15, label: 'Spelling: 10 Pie/Chart terms (percentage, proportion...)', tab: 'foundation' },
    ],
    'Complete Bar Chart (150+ words) with zero missing overview.',
    '15 min: Write 4 proportion sentences (quarter, third, accounted for, made up).',
    'writing', 'strategy'
  ),
  makeDay(
    13, 2,
    'Listening Deep-Dive: Map & Plan Labeling',
    'إتقان خرائط والمخططات في Listening (الاتجاهات وحروف الجر المكانية)',
    'Strategy Guide + Built-in Map Listening Set',
    [
      { min: 20, label: 'Strategy: Map & Plan compass/preposition language', tab: 'strategy' },
      { min: 35, label: 'Listening: Built-in Map Labeling drill + transcript', tab: 'listening' },
      { min: 25, label: 'Writing T1: Map (before/after) practice paragraph', tab: 'writing' },
      { min: 20, label: 'Watch IELTS.zip #12 (Process & Map Vocab)', tab: 'writing' },
      { min: 20, label: 'Speaking: Describe your neighborhood / city directions', tab: 'speaking' },
    ],
    'Complete Map Labeling drill + write 5 location-change passive sentences.',
    '15 min: Review 10 map prepositions (opposite, adjacent, northwest...).',
    'listening', 'writing'
  ),
  makeDay(
    14, 2,
    'Reading Deep-Dive: Matching Headings & Matching Info',
    'إتقان Matching Headings (الفكرة العامة) وMatching Information',
    'Strategy Guide + Built-in Reading Set 3',
    [
      { min: 20, label: 'Strategy: Headings vs Specific Info differences', tab: 'strategy' },
      { min: 40, label: 'Reading: Matching Headings + Info drill (with evidence)', tab: 'reading' },
      { min: 25, label: 'Writing T1: Table data comparison practice', tab: 'writing' },
      { min: 20, label: 'Vocab: Academic synonyms (increase, show, important)', tab: 'foundation' },
      { min: 15, label: 'Error Log update', tab: 'tracker' },
    ],
    'Mark Matching Headings & Matching Info mastered in Strategy Guide.',
    '15 min: Skim 2 paragraphs and write 3-word titles for each.',
    'reading', 'strategy'
  ),
  makeDay(
    15, 2,
    'Writing Task 1: Process Diagram & Mixed Charts',
    'إتقان Process (Passive Voice) وMixed Charts (رسمين معاً)',
    'Writing Lab (Process + Mixed) + IELTS.zip #12 & #17',
    [
      { min: 20, label: 'Strategy: Process Diagram + Mixed Charts templates', tab: 'strategy' },
      { min: 35, label: 'Writing T1: Full Process Diagram (150+ words, passive!)', tab: 'writing' },
      { min: 25, label: 'Writing T1: Mixed Chart Intro + Overview plan', tab: 'writing' },
      { min: 20, label: 'Grammar: Passive Voice quick check', tab: 'foundation' },
      { min: 20, label: 'Watch IELTS.zip #17 Simple Writing Analysis', tab: 'writing' },
    ],
    'Write a Process Diagram using at least 6 passive verbs + sequence markers.',
    '15 min: Write 5 passive process sentences (First, ... is harvested).',
    'writing', 'foundation'
  ),
  makeDay(
    16, 2,
    'Reading Deep-Dive: Summary Completion (Word Bank!), Features & Endings',
    'إتقان Summary بـ Word Bank + Matching Features & Sentence Endings',
    'Strategy Guide + Reading Lab Set 2 & 3',
    [
      { min: 20, label: 'Strategy: Word-bank grammar elimination method', tab: 'strategy' },
      { min: 40, label: 'Reading: Summary Completion + Features + Endings', tab: 'reading' },
      { min: 25, label: 'Listening: Matching Questions + Flow-chart', tab: 'listening' },
      { min: 20, label: 'Vocab: Education & Technology synonyms', tab: 'foundation' },
      { min: 15, label: 'Log tricky synonym traps in Error Log', tab: 'tracker' },
    ],
    'Complete Summary Completion with word bank and log 3 synonym pairs.',
    '15 min: Match 6 academic synonyms + 1 sentence-ending grammar check.',
    'reading', 'listening'
  ),
  makeDay(
    17, 2,
    'Writing Task 2: Opinion & Discussion Essays',
    'إتقان مقال الرأي (Opinion) ومقال المناقشة (Discussion + Opinion)',
    'Writing Lab + IELTS.zip #19, #21, #24',
    [
      { min: 25, label: 'Watch IELTS.zip #19 Overview, #21 Intro, #24 Conclusion', tab: 'writing' },
      { min: 20, label: 'Strategy: 4-paragraph PEEL structure (note missing Body videos!)', tab: 'strategy' },
      { min: 40, label: 'Writing T2: Full Opinion Essay (250+ words, timed 40m)', tab: 'writing' },
      { min: 20, label: 'Strict Analysis: Fix top 2 errors from analyzer', tab: 'writing' },
      { min: 15, label: 'Speaking: Turn your Opinion essay into a 90s answer', tab: 'speaking' },
    ],
    'Write a full 250+ word Opinion Essay and save it in Writing History.',
    '15 min: Write 1 clean Intro + Thesis + Topic Sentence for a Discussion essay.',
    'writing', 'strategy'
  ),
  makeDay(
    18, 2,
    'Writing Task 2: Advantages/Disadvantages & Problem/Solution',
    'مقال الإيجابيات والسلبيات + مقال المشاكل والحلول',
    'Writing Lab + IELTS.zip #26 Tips',
    [
      { min: 15, label: 'Strategy: "Outweigh" verdict & matching Problem→Solution', tab: 'strategy' },
      { min: 40, label: 'Writing T2: Full Problem/Solution Essay (250+ words)', tab: 'writing' },
      { min: 25, label: 'Plan Outline for an Advantages/Disadvantages essay', tab: 'writing' },
      { min: 20, label: 'Listening: Sentence/Summary Completion drill', tab: 'listening' },
      { min: 20, label: 'Vocab: Health & Environment B2 collocations', tab: 'foundation' },
    ],
    'Complete Problem/Solution Essay with concrete government/individual solutions.',
    '15 min: Brainstorm 2 problems + 2 realistic solutions for traffic congestion.',
    'writing', 'listening'
  ),
  makeDay(
    19, 2,
    'Writing Task 2: Causes/Solutions & Direct/Two-Part Questions',
    'مقال الأسباب والحلول + الأسئلة المباشرة والمركّبة',
    'Writing Lab + IELTS.zip #31 GRA & #32 Sample',
    [
      { min: 20, label: 'Watch IELTS.zip #31 GRA Descriptor & #32 Sample', tab: 'writing' },
      { min: 40, label: 'Writing T2: Causes & Solutions OR Direct Questions (250w)', tab: 'writing' },
      { min: 25, label: 'Reading: Table, Flow-chart & Diagram Label Completion', tab: 'reading' },
      { min: 20, label: 'Speaking: Part 2 Cue Card storytelling (2 min)', tab: 'speaking' },
      { min: 15, label: 'Spelling: 10 Task 2 essay words', tab: 'foundation' },
    ],
    'Ensure ALL 7 Task 1 + 7 Task 2 types are checked off in Strategy Guide.',
    '15 min: Plan Body 1 & Body 2 for a Two-Part Question essay.',
    'writing', 'reading'
  ),
  makeDay(
    20, 2,
    'Speaking Full Mechanics (Part 1 + 2 + 3) + Phase 2 Audit',
    'محاكاة Speaking كاملة (11–14 دقيقة) + مراجعة إتقان الـ 42 نوع',
    'Speaking Studio + Strategy Guide Checklist',
    [
      { min: 25, label: 'Speaking: Full Part 1 + 2 + 3 simulation (recorded!)', tab: 'speaking' },
      { min: 20, label: 'Self-audit: Replay audio, count fillers & short answers', tab: 'speaking' },
      { min: 30, label: 'Listening: Full Section 3+4 practice (Cam 16 T1 or Set)', tab: 'listening' },
      { min: 25, label: 'Reading: Cam 16 T1 Passage 2 (20m timed)', tab: 'reading' },
      { min: 20, label: 'Audit: Check all 42 question types mastered!', tab: 'strategy' },
    ],
    'Save 1 full Speaking session + update Strategy Guide mastery checklist.',
    '15 min: Answer 4 Part 1 questions with A-R-E (Answer + Reason + Example).',
    'speaking', 'strategy'
  ),

  // ================= PHASE 3: DAYS 21–30 (Timed Execution & Error Elimination) =================
  makeDay(
    21, 3,
    'Timed Sprint: Cam 16 Test 1 (Listening + Reading P1/P2)',
    'بداية السرعة بالوقت الحقيقي: Cambridge 16 Test 1',
    'Cambridge 16 Test 1 (local) + Tracker',
    [
      { min: 35, label: 'Listening: Full Cam 16 T1 (30m exam + 5m check)', tab: 'listening' },
      { min: 45, label: 'Reading: Cam 16 T1 Passages 1 & 2 (40m strict!)', tab: 'reading' },
      { min: 25, label: 'Error analysis: Log EVERY wrong Q + trap reason', tab: 'tracker' },
      { min: 15, label: 'Vocab: Learn 5 missed synonyms from today’s test', tab: 'foundation' },
    ],
    'Record Cam 16 T1 Listening & Reading raw scores + log at least 5 errors.',
    '15 min: Re-listen to 1 missed Listening clip + check spelling.',
    'listening', 'tracker'
  ),
  makeDay(
    22, 3,
    'Timed Writing Cycle + Paragraph Upgrade Lab',
    'امتحان كتابة كامل بالوقت (60 دقيقة) + ترقية أضعف فقرة',
    'Writing Lab (Strict Exam Mode)',
    [
      { min: 20, label: 'Writing T1: Timed 20 min (no dictionary!)', tab: 'writing' },
      { min: 40, label: 'Writing T2: Timed 40 min (250+ words!)', tab: 'writing' },
      { min: 25, label: 'Run Analyzer + Copy prompt for deep AI grading', tab: 'writing' },
      { min: 20, label: 'Rewrite 1 weak paragraph fixing ALL flagged errors', tab: 'writing' },
      { min: 15, label: 'Speaking: Part 3 abstract questions (5 Qs)', tab: 'speaking' },
    ],
    'Complete 60-min timed Task 1 + Task 2 + 1 rewritten Band 7+ paragraph.',
    '15 min: Rewrite 3 grammar errors from yesterday’s essay.',
    'writing', 'speaking'
  ),
  makeDay(
    23, 3,
    'Reading Speed Lab (Full 60 min — Cam 16 T1/T2)',
    'تدريب سرعة القراءة الكاملة (3 نصوص في 60 دقيقة!)',
    'Cambridge 16 Test 2 Reading (local) + Tracker',
    [
      { min: 60, label: 'Reading: FULL 3-passage test (strict 60m timer!)', tab: 'reading' },
      { min: 30, label: 'Deep review: Mark paragraph evidence for wrong Qs', tab: 'tracker' },
      { min: 15, label: 'Vocab: Extract 6 useful paraphrasing pairs', tab: 'foundation' },
      { min: 15, label: 'Spelling: 10 weak words review', tab: 'foundation' },
    ],
    'Log full /40 Reading score + identify weakest question type.',
    '15 min: Drill 5 questions of your weakest Reading type.',
    'reading', 'tracker'
  ),
  makeDay(
    24, 3,
    'Listening Precision + Part 3/4 Academic Lectures',
    'الاستماع الأكاديمي السريع (Part 3 & 4) وتفادي أخطاء الإملاء',
    'Cambridge 16 Test 2 Listening (local) + Set 4',
    [
      { min: 35, label: 'Listening: Full Cam 16 T2 (30m + check)', tab: 'listening' },
      { min: 30, label: 'Re-listen ONLY to Part 3 & 4 with Tapescript', tab: 'listening' },
      { min: 25, label: 'Speaking: Part 2 Cue Card + Part 3 follow-ups', tab: 'speaking' },
      { min: 15, label: 'Grammar: Weakest rule quiz retry', tab: 'foundation' },
      { min: 15, label: 'Log scores in Tracker', tab: 'tracker' },
    ],
    'Log Cam 16 T2 Listening score + note every missed plural `-s` or spelling error.',
    '15 min: Listen to 1 short academic clip & list 5 keywords.',
    'listening', 'speaking'
  ),
  makeDay(
    25, 3,
    'Speaking Precision Studio (Eliminate Fillers & Short Answers)',
    'تنظيف الكلام من "um/uh/like" وتطويل إجابات Part 1 وPart 3',
    'Speaking Studio',
    [
      { min: 30, label: 'Speaking: Full 14-min simulated test (recorded)', tab: 'speaking' },
      { min: 25, label: 'Replay recording: count fillers & check tense accuracy', tab: 'speaking' },
      { min: 25, label: 'Redo Part 2 Cue Card cleaner & smoother (2 min)', tab: 'speaking' },
      { min: 25, label: 'Writing T2: Practice Discussion Essay Intro + Body 1', tab: 'writing' },
      { min: 15, label: 'Vocab: Idiomatic/natural B2 connectors', tab: 'foundation' },
    ],
    'Lower filler count compared to Day 20 + record upgraded Part 2 talk.',
    '15 min: Record 1 clean 90-second Cue Card without "um/uh".',
    'speaking', 'writing'
  ),
  makeDay(
    26, 3,
    'Targeted Weak-Type Sprint #1 (Cam 17 T1)',
    'هجوم مباشر على أضعف نوع أسئلة في Reading وListening',
    'Cambridge 17 Test 1 + Error Log',
    [
      { min: 30, label: 'Listening: Cam 17 T1 full audio (exam conditions)', tab: 'listening' },
      { min: 40, label: 'Reading: Cam 17 T1 P2 & P3 (40m strict)', tab: 'reading' },
      { min: 25, label: 'Error Log sprint: Fix top 2 recurring traps', tab: 'tracker' },
      { min: 25, label: 'Writing T1: Weakest chart type (Process / Map / Mixed)', tab: 'writing' },
    ],
    'Update Cam 17 T1 Tracker + complete weakest Task 1 chart essay.',
    '15 min: Redo 5 missed questions from Error Log.',
    'tracker', 'writing'
  ),
  makeDay(
    27, 3,
    'Timed Writing Cycle #2 (Focus on CC & GRA)',
    'امتحان كتابة كامل #2 (التركيز على الترابط وقلة الأخطاء النحوية)',
    'Writing Lab (Strict Exam Mode)',
    [
      { min: 20, label: 'Writing T1: Timed 20 min', tab: 'writing' },
      { min: 40, label: 'Writing T2: Timed 40 min', tab: 'writing' },
      { min: 30, label: 'Strict check + Grammar error hunt line by line', tab: 'writing' },
      { min: 15, label: 'Spelling: Drill 15 missed words from all essays', tab: 'foundation' },
      { min: 15, label: 'Vocab review', tab: 'foundation' },
    ],
    'Zero repeated spelling/grammar errors from Day 22 essay!',
    '15 min: Self-edit 1 old paragraph for articles & plural `-s`.',
    'writing', 'foundation'
  ),
  makeDay(
    28, 3,
    'Cam 17 Test 2: Full Listening + Reading Speed',
    'تثبيت الإيقاع السريع: Cambridge 17 Test 2 كامل',
    'Cambridge 17 Test 2 (local) + Tracker',
    [
      { min: 30, label: 'Listening: Full Cam 17 T2', tab: 'listening' },
      { min: 60, label: 'Reading: Full Cam 17 T2 (3 passages, 60m!)', tab: 'reading' },
      { min: 30, label: 'Check raw scores, convert to Band, log errors', tab: 'tracker' },
    ],
    'Complete Cam 17 T2 L+R within strict 90-minute exam block.',
    '15 min: Review 1 Reading passage’s wrong answers only.',
    'reading', 'listening'
  ),
  makeDay(
    29, 3,
    'Full Speaking Simulation #2 + Error Elimination',
    'محاكاة Speaking كاملة #2 مع تطوير إجابات Part 3',
    'Speaking Studio + Foundation Lab',
    [
      { min: 25, label: 'Speaking: Full 3-part mock (recorded + transcribed)', tab: 'speaking' },
      { min: 25, label: 'Analyze transcript: upgrade 5 basic words to B2', tab: 'speaking' },
      { min: 30, label: 'Writing T2: Rewrite your lowest-scoring essay', tab: 'writing' },
      { min: 20, label: 'Grammar: Re-test lowest 2 grammar quizzes', tab: 'foundation' },
      { min: 20, label: 'Review Error Log (mark fixed items reviewed!)', tab: 'tracker' },
    ],
    'Save Speaking Mock #2 + show improvement in Word Count/Fillers/Grammar.',
    '15 min: Practice 3 abstract Part 3 questions aloud.',
    'speaking', 'tracker'
  ),
  makeDay(
    30, 3,
    'Phase 3 Review & Readiness Check',
    'مراجعة شاملة لنهاية المرحلة 3 — خطة الهجوم لآخر 10 أيام',
    'Tracker Analytics + Cam 17 Review',
    [
      { min: 30, label: 'Audit Tracker: Calculate current L/R/W/S averages', tab: 'tracker' },
      { min: 30, label: 'Redo 10 previously missed Reading questions', tab: 'reading' },
      { min: 30, label: 'Re-listen to toughest Part 3/4 audio segment', tab: 'listening' },
      { min: 30, label: 'Polish your Task 1 + Task 2 personal checklists', tab: 'strategy' },
    ],
    'List your #1 weak skill and #1 recurring mistake to crush in Days 31–40.',
    '15 min: Read your Error Log summary + 10 tricky spellings.',
    'tracker', 'strategy'
  ),

  // ================= PHASE 4: DAYS 31–40 (Full Mocks & Final Calibration) =================
  makeDay(
    31, 4,
    'Full Mock #1 — Cam 18 Test 1 (L + R)',
    'امتحان تجريبي رسمي #1 — Cambridge 18 Test 1 (Listening + Reading)',
    'Cambridge 18 Test 1 (local)',
    [
      { min: 32, label: 'Listening: FULL exam mode (no pause!)', tab: 'listening' },
      { min: 60, label: 'Reading: FULL 60-min exam mode', tab: 'reading' },
      { min: 28, label: 'Score, convert to Band, log every trap', tab: 'tracker' },
    ],
    'Record Cam 18 T1 L & R scores cleanly in Tracker.',
    '15 min: Spelling & plural check on today’s Listening answers.',
    'tracker', 'listening'
  ),
  makeDay(
    32, 4,
    'Full Mock #1 — Cam 18 Test 1 (W + S)',
    'إكمال امتحان #1 — Writing (60m) + Speaking (14m)',
    'Writing Lab + Speaking Studio',
    [
      { min: 60, label: 'Writing: Cam 18 T1 Task 1 + Task 2 (strict 60m)', tab: 'writing' },
      { min: 15, label: 'Speaking: Full 3-part simulation', tab: 'speaking' },
      { min: 25, label: 'Strict diagnostic check + copy AI Examiner prompt', tab: 'writing' },
      { min: 20, label: 'Log Mock #1 Overall Band in Tracker', tab: 'tracker' },
    ],
    'Calculate FULL Mock #1 Overall Band (L+R+W+S).',
    '15 min: Check word count/overview/position rules.',
    'writing', 'speaking'
  ),
  makeDay(
    33, 4,
    'Weak-Spot Repair Clinic (Based on Mock #1)',
    'تصحيح نقاط الضعف التي ظهرت في Mock #1 بدقة جراحية',
    'Error Log + Targeted Built-in Labs',
    [
      { min: 35, label: 'Drill weakest Reading type (e.g., Summary/Y-N-NG)', tab: 'reading' },
      { min: 30, label: 'Drill weakest Listening type (e.g., Map/MCQ)', tab: 'listening' },
      { min: 30, label: 'Rewrite weak Body paragraph from Mock #1', tab: 'writing' },
      { min: 25, label: 'Vocab & Spelling repair (missed words only)', tab: 'foundation' },
    ],
    'Mark at least 5 Mock #1 errors as reviewed & understood.',
    '15 min: Redo 1 weak grammar quiz.',
    'tracker', 'reading'
  ),
  makeDay(
    34, 4,
    'Full Mock #2 — Cam 19 Test 1 (L + R)',
    'امتحان تجريبي رسمي #2 — Cambridge 19 Test 1 (أقرب لنظام 2027!)',
    'Cambridge 19 Test 1 (local)',
    [
      { min: 32, label: 'Listening: FULL exam mode (no pause!)', tab: 'listening' },
      { min: 60, label: 'Reading: FULL 60-min exam mode', tab: 'reading' },
      { min: 28, label: 'Mark, log Band & compare vs Mock #1', tab: 'tracker' },
    ],
    'Log Cam 19 T1 L & R scores and verify upward trend.',
    '15 min: Review 3 Reading evidence highlights.',
    'tracker', 'reading'
  ),
  makeDay(
    35, 4,
    'Full Mock #2 — Cam 19 Test 1 (W + S)',
    'إكمال امتحان #2 — Writing + Speaking كاملين',
    'Writing Lab + Speaking Studio',
    [
      { min: 60, label: 'Writing: Cam 19 T1 Task 1 + Task 2 (60m strict)', tab: 'writing' },
      { min: 15, label: 'Speaking: Full 3-part simulation', tab: 'speaking' },
      { min: 25, label: 'Line-by-line grammar & spelling correction', tab: 'writing' },
      { min: 20, label: 'Log Mock #2 Overall Band', tab: 'tracker' },
    ],
    'Compare Mock #2 vs Mock #1 across all 4 criteria.',
    '15 min: Record 1 clean Part 2 Cue Card.',
    'writing', 'speaking'
  ),
  makeDay(
    36, 4,
    'Weak-Type Final Sprint (High-Yield Marks)',
    'جولة إنقاذ النقاط السهلة (Part 1 Listening + Passage 1 + Overview)',
    'Cambridge 18/19 weak parts + App Labs',
    [
      { min: 30, label: 'Listening Part 1 & 2 accuracy sprint (target 16+/20)', tab: 'listening' },
      { min: 30, label: 'Reading Passage 1 speed sprint (target 11+/13 in 16m)', tab: 'reading' },
      { min: 30, label: 'Writing: 2 Task 1 Overviews + 2 Task 2 Intros', tab: 'writing' },
      { min: 30, label: 'Spelling Dictation: Final 20-word mastery test', tab: 'foundation' },
    ],
    'Score 85%+ on final Spelling mastery test.',
    '15 min: 10 tricky spellings + 2 Task 1 overview lines.',
    'foundation', 'listening'
  ),
  makeDay(
    37, 4,
    'Full Mock #3 — Cam 20 Test 1 (L + R — Final Official Style!)',
    'امتحان تجريبي نهائي #3 — Cambridge 20 Test 1 (أحدث كتاب!)',
    'Cambridge 20 Test 1 (local)',
    [
      { min: 32, label: 'Listening: FULL exam mode', tab: 'listening' },
      { min: 60, label: 'Reading: FULL 60-min exam mode', tab: 'reading' },
      { min: 28, label: 'Exact Band conversion & final trap review', tab: 'tracker' },
    ],
    'Log Cam 20 T1 L & R scores in Tracker.',
    '15 min: Scan Error Log for any repeated trap.',
    'tracker', 'reading'
  ),
  makeDay(
    38, 4,
    'Full Mock #3 — Cam 20 Test 1 (W + S)',
    'إكمال امتحان #3 — Writing + Speaking بأجواء الامتحان الحقيقية',
    'Writing Lab + Speaking Studio',
    [
      { min: 60, label: 'Writing: Cam 20 T1 Task 1 + Task 2 (60m strict)', tab: 'writing' },
      { min: 15, label: 'Speaking: Full 3-part simulation', tab: 'speaking' },
      { min: 25, label: 'Strict Examiner diagnostic review', tab: 'writing' },
      { min: 20, label: 'Update Tracker with Mock #3 Overall Band', tab: 'tracker' },
    ],
    'Review your 3-mock trajectory (Mock 1 → Mock 2 → Mock 3).',
    '15 min: Review your best essay structure.',
    'writing', 'tracker'
  ),
  makeDay(
    39, 4,
    'Final Calibration & Light Polish',
    'مراجعة هادئة + تثبيت القوالب والثقة (ممنوع الإرهاق!)',
    'Strategy Guide + Error Log + Top Vocab',
    [
      { min: 25, label: 'Review Error Log: Top 10 traps to avoid tomorrow', tab: 'tracker' },
      { min: 25, label: 'Review Writing templates (Task 1 all 7 + Task 2 all 7)', tab: 'strategy' },
      { min: 20, label: 'Warm-up Speaking: 6 easy Part 1 Qs (smile & relax)', tab: 'speaking' },
      { min: 20, label: 'Light vocab/collocation scan (no new hard words!)', tab: 'foundation' },
    ],
    'Stop early! Zero stress, prepare ID/materials, confirm exam time.',
    '15 min: Light read of templates + early sleep.',
    'strategy', 'speaking'
  ),
  makeDay(
    40, 4,
    'Exam-Day Readiness Audit & Victory Warm-Up',
    'يوم الامتحان / المراجعة الخفيفة النهائية — بالتوفيق!',
    'Exam Day Checklist',
    [
      { min: 10, label: '5-minute English ear warm-up (easy English audio)', tab: 'listening' },
      { min: 10, label: 'Skim 1 clean Task 1 Overview + 1 Task 2 Thesis', tab: 'writing' },
      { min: 5, label: 'Remember: Word limits! Plural -s! Never leave blanks!', tab: 'strategy' },
    ],
    'You finished 40 days! Stay calm, manage time strictly, check spelling, and never leave a blank answer.',
    '15 min: Calm warm-up + trust your preparation!',
    'dashboard', 'tracker'
  ),
];
