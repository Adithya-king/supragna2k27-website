import type { CompetitionEvent, DepartmentItem } from './engineeringDepartments';

const TBA = 'To be announced';
const SOURCES = {
  mba: 'SOM Events  2K27.docx',
  arts: 'LIST OF EVENTS FOR SUPRAGNA (1).docx',
  cse: 'SUPRAGNA-2K27-CSE-Events-Table-Format.docx',
  mca: 'LIST OF EVENTS FOR SUPRAGNA-MCA-27.pdf',
  eee: 'SUPRAGNA 2027 Events & timing.pdf',
  me: 'SUPRAGNA 2K27 EVENTS AND RULES FROM MECHANICAL.docx',
  eie: 'EIE Department events 07.12.2026.pdf',
  ce: 'LIST OF EVENTS FOR SUPRAGNA.pdf',
  ece: 'ECE-EVENTS LIST-SUPRAGNA 2027 09.12.2026.docx',
};
const faculty = (name: string, contact = '') => ({ name, contact, role: 'Faculty coordinator' });
const student = (name: string, contact: string) => ({ name, contact, role: 'Student coordinator' });
const event = (sourceDocument: string, id: string, name: string, about: string, details: Partial<CompetitionEvent> = {}): CompetitionEvent => ({
  id, name, about, sourceDocument, category: 'Technical', tagline: '',
  prizePool: TBA, schedule: TBA, venue: TBA, teamSize: TBA, eligibility: 'Open to all students', rules: [], coordinators: [], ...details,
});

/** Supplied document facts, with the organiser's open-to-all default for unspecified eligibility. */
export const OFFICIAL_DEPARTMENTS: Record<string, Partial<DepartmentItem> & { events: CompetitionEvent[] }> = {
  'arts-commerce-dept': {
    domain: 'Visual Challenges, Creative Video & Mystery Solving',
    description: 'Pictionary, creative video making and a campus mystery challenge for students from all branches.',
    events: [
      event(SOURCES.arts, 'ac-1', "Pictionary", "A picture will be displayed on the LCD screen, and participants must identify it as quickly as possible. The participant who correctly identifies the picture first will be declared the winner and awarded the First Prize.", { schedule: '20 February 2027, 11:30 AM', venue: "CE-104", eligibility: 'Students from all branches', category: 'Cultural', coordinators: [faculty("Dr B Arun Kumar", "9618306661")], awards: "First prize" }),
      event(SOURCES.arts, 'ac-2', "THINK CREATE WIN", "Participants will submit one creative video each. All videos will be screened in front of the judges, who will select the best three videos and award First, Second, and Third Prizes.", { schedule: '20 February 2027, 11:30 AM', venue: "CE-105", eligibility: 'Students from all branches', category: 'Cultural', coordinators: [faculty("Dr B Arun Kumar", "9618306661")], awards: "First, second and third prizes" }),
      event(SOURCES.arts, 'ac-3', "The Missing File", "A thrilling mystery-solving game where participants follow hidden clues across the university campus to discover a secret room. Inside, they solve puzzles and decode messages to find the missing file. The team that finds the file in the shortest time will be declared the winner.", { schedule: '20 February 2027, 11:30 AM', venue: "CE-106", eligibility: 'Students from all branches', category: 'Cultural', coordinators: [faculty("Dr Aisha Ibrahim Mohammed", "9656520462")] }),
    ],
  },
  cse: {
    domain: 'Computing, Creativity & Team Challenges',
    description: 'Ten technical and non-technical events covering machine learning, coding, website refinement, AI advertisements, simulations, puzzles and festival coverage.',
    events: [
      event(SOURCES.cse, 'cse-1', "RAPID ML", "Teams receive one common dataset, supporting CSV files, and a defined prediction task. They build a reproducible model, validate it correctly, and present a short explanation of their choices.", {
        eligibility: 'Students from all branches', teamSize: "3-4 members", category: "Technical", format: "Technical",
        rules: ["Recommended duration: 3 hours.", "Organizers provide the same data, task, software environment, and scoring metric to every team.", "Provide a labeled training file and a separate hidden test file; teams must not use the hidden labels.", "Allow only the listed offline tools and preinstalled libraries. No external data, internet lookup, or pretrained model unless explicitly supplied to every team.", "Require a saved prediction file, runnable notebook or script, and a brief report describing the validation split, metric, and main approach.", "Score primarily on hidden-test performance, then reproducibility and explanation. Penalize data leakage or missing submissions."],
      }),
      event(SOURCES.cse, 'cse-2', "MONOPOLY", "A team-based virtual stock-market game. Teams of four manage a virtual ₹10 lakh starting portfolio across four or five fictional companies. A live market board shows prices, followed by three news-driven market rounds with price falls and recoveries. The team with the highest final portfolio value wins.", {
        eligibility: 'Students from all branches', teamSize: "4 members", category: "Technical", format: "Technical",
        rules: ["Use fictional companies and virtual credits only; there is no real-money payment, prize trading, or investment account.", "Give every team the same starting capital, opening prices, public information, and trade windows. Display one shared market board.", "Suggested flow: 10–15 minutes of opening observation and initial trading, then three rounds of news, a timed trade window, and a recovery or settlement update.", "Use the website for the live prices, trade submissions, transaction log, portfolio values, and leaderboard. Moderators publish the same news and pre-set price changes for every team.", "Teams may buy or sell only during open windows. No borrowing, short selling, or negative cash balance. Set a maximum holding per company to discourage all-in bets.", "Final score = remaining virtual cash + the marked-to-market value of shares. Use a published tie-breaker, such as fewer rule violations, then higher cash balance."],
      }),
      event(SOURCES.cse, 'cse-3', "CODE QUEST", "A three-stage coding contest that moves from quick concept checks to debugging and then original coding. Early rounds qualify teams for the final so participants need both breadth and hands-on skill.", {
        eligibility: 'Students from all branches', teamSize: "2-3 members", category: "Technical", format: "Technical",
        rules: ["Round 1 — MCQs (25 minutes): individual or team answers on programming fundamentals, data structures, and logic. Use this round to select qualifiers.", "Round 2 — Debugging (45 minutes): teams fix short programs with seeded bugs; score on passing tests and time.", "Round 3 — Coding (50 minutes): solve one or two problems with visible and hidden test cases.", "Publish permitted languages, scoring, penalties, and qualification cutoffs before the event. Provide identical machines or a controlled online judge."],
      }),
      event(SOURCES.cse, 'cse-4', "WEBSITE REVAMP", "Teams receive the same rough AI-generated website and a short user brief. They refine the interface and implementation so the result is clearer, more usable, and visually consistent while still meeting the brief.", {
        eligibility: 'Students from all branches', teamSize: "2-3 members", category: "Technical", format: "Technical",
        rules: ["Recommended duration: 2–3 hours.", "Provide identical starter files, a local development environment, and the same design brief.", "Keep the scope to front-end refinement; define in advance whether teams may use AI tools, external assets, or internet access.", "Require a working local page and a short explanation of key design decisions.", "Judge against a common rubric: usability and brief fit, visual hierarchy, responsiveness, accessibility basics, and working interactions.", "Test every entry using the same screen sizes and checklist."],
      }),
      event(SOURCES.cse, 'cse-5', "AI ADVERTISEMENT DEVELOPMENT", "Teams use AI-assisted tools to create a 45–60 second advertisement for a product supplied by the organizers. The final video should communicate one clear idea, fit the intended audience, and feel like a complete ad.", {
        eligibility: 'Students from all branches', teamSize: "3-4 members", category: "Technical", format: "Technical",
        rules: ["Recommended duration: 2–3 hours.", "Give each team the same product facts and audience brief; do not require claims that are not in the brief.", "Announce the approved tools and export format before the event. Teams may use tools such as Google Flow if organizers provide access.", "Submit one 45–60 second video and a brief note listing the tools and assets used.", "Judge concept and product fit, storytelling, visual and sound quality, originality, and adherence to the brief.", "Use only assets the organizers approve for the event and screening."],
      }),
      event(SOURCES.cse, 'cse-6', "IPL AUCTION", "Teams act as franchise owners and build a balanced squad by bidding on a shared player list.", {
        eligibility: 'Students from all branches', teamSize: "4-5 members", category: "Management", format: "Non-technical",
        rules: ["Recommended duration: 60–90 minutes.", "Give each team the same virtual purse; use a fixed player pool and published base prices.", "Set roster size and role requirements (for example, batters, bowlers, all-rounders, and wicketkeepers) before bidding.", "Run a live auction with fixed bid increments and one auctioneer or web-based interface. Teams cannot exceed their purse or roster limit.", "Score on completing a valid squad, role balance, and remaining purse under a rubric announced in advance. The auction is simulated; no real transactions."],
      }),
      event(SOURCES.cse, 'cse-7', "WHISPER CHALLENGE", "A player wearing headphones tries to identify a phrase spoken by a teammate. Teams earn points for accurate guesses within timed turns.", {
        eligibility: 'Students from all branches', teamSize: "2 members", category: "Cultural", format: "Non-technical",
        rules: ["Provide the same headphone setting and a phrase list of comparable difficulty.", "The speaker may repeat the phrase but may not spell it, gesture, or use another clue.", "Set a fixed time per turn and award one point per exact or pre-approved close answer.", "Rotate speaker and guesser between turns; highest score wins, with a tie-break phrase if needed."],
      }),
      event(SOURCES.cse, 'cse-8', "CYBER MYSTERY", "Teams investigate a prepared fictional room or evidence scene, find linked clues, and solve a final mystery. The challenge rewards observation, teamwork, and sound reasoning.", {
        eligibility: 'Students from all branches', teamSize: "3-5 members", category: "Cultural", format: "Non-technical",
        rules: ["Recommended duration: 30–45 minutes.", "Use a staged, safe environment with clues that lead in a clear sequence. Do not use real personal data, real credentials, or hazardous props.", "Give all teams the same starting brief and access to the same clue set. Use hint cards so teams can request help at a published time or point cost.", "Teams submit a final answer plus the evidence trail that supports it.", "Rank first by correct solution and required evidence, then by completion time; apply a published penalty for hints. Record start and finish times."],
      }),
      event(SOURCES.cse, 'cse-9', "SUPRAGNA 2K27 SHOOT", "Teams film highlights from Day 1, edit a short recap, and submit it for screening and winner announcement on Day 2.", {
        eligibility: 'Students from all branches', teamSize: "2-4 members", category: "Cultural", format: "Non-technical",
        rules: ["Organizers announce filming zones, submission format, and the Day 2 deadline before filming starts.", "Capture event highlights without disrupting competitions. Obtain consent before close-up interviews or identifiable participant features.", "Submit one edited recap with clear titles and audible dialogue or music.", "Judge event coverage, storytelling, editing and sound, factual accuracy, and audience impact. Screen entries and announce the winner on Day 2."],
      }),
      event(SOURCES.cse, 'cse-10', "TREASURE HUNT", "Teams follow a chain of clues around approved campus locations and solve a final puzzle to find the treasure.", {
        eligibility: 'Students from all branches', teamSize: "3-5 members", category: "Cultural", format: "Non-technical",
        rules: ["Recommended duration: 60–90 minutes.", "Use only organizer-approved, accessible locations; no running into roads, restricted areas, or active event spaces.", "Give every team the same first clue and equivalent clue paths. Use sealed clue stations or a check-in marshal at each checkpoint.", "Teams may request a limited number of hints; record each hint and completion time.", "Require teams to solve the final clue and check in with the marshal. Rank by correct completion time, with hint penalties and a clear tie-breaker."],
      }),
    ],
  },
  mba: {
    name: 'Business Management',
    domain: 'Management, Markets & Leadership',
    description: 'Formal and informal management events covering business knowledge, stock trading, product ideas, leadership, auctions and cinema quizzes.',
    publishedContacts: [faculty('Dr. N. Sailaja', '9985363456'), faculty('Mr. Ch. Akshay Kumar', '9642417937'), student('P. Ajay', '7702510288'), student('P. Sujan', '6300372930')],
    events: [
      event(SOURCES.mba, 'mba-1', 'Corporate Chanakya', 'Test your knowledge of core management concepts, contemporary corporate affairs, business economics, finance, marketing, human resources, entrepreneurship and general aptitude.', {
        schedule: '19 February 2027, 11:30 AM', venue: 'ME 124',
        category: 'Management', format: 'Formal', eligibility: 'Graduates and postgraduates', teamSize: '2-3 members',
        coordinators: [faculty('Ms. Ruchi Shukla', '7782837151'), faculty('Dr. B. Hari Babu', '9985466701')],
      }),
      event(SOURCES.mba, 'mba-2', 'What’s Your Worth', 'Simulate real-time stock trading using the open outcry system, vocally bidding and asking for stock prices.', {
        schedule: '19 February 2027, 11:30 AM', venue: 'ME 304',
        category: 'Management', format: 'Formal', eligibility: 'Graduates and postgraduates', teamSize: '2-3 members', coordinators: [faculty('Dr. K. Raghuveer', '9441064888')],
      }),
      event(SOURCES.mba, 'mba-3', 'Market Mania', 'An industry such as technology, healthcare, FMCG or sustainability is assigned on the spot. Brainstorm and finalise a business or product idea.', {
        schedule: '19 February 2027, 11:30 AM', venue: 'ME 205',
        category: 'Management', format: 'Formal', eligibility: 'Graduates and postgraduates', teamSize: '2-3 members', coordinators: [faculty('Dr. T. Prameela', '8333883586')],
      }),
      event(SOURCES.mba, 'mba-4', 'Next-Gen Manager', 'Tackle real-world business scenarios that test your ability to innovate, strategise and lead in a rapidly evolving corporate environment.', {
        schedule: '19 February 2027, 11:30 AM', venue: 'ME 305',
        category: 'Management', format: 'Formal', eligibility: 'Graduates and postgraduates', teamSize: 'Individual', coordinators: [faculty('Dr. Swarnamai Tiwari', '7005038606')],
      }),
      event(SOURCES.mba, 'mba-5', 'University Premier League (IPL Auction)', 'Build team spirit and group dynamism through financial decision-making, investment decisions and bidding techniques.', {
        schedule: '19 February 2027, 11:30 AM', venue: 'ME 110',
        category: 'Management', format: 'Informal', eligibility: 'Graduates and postgraduates', teamSize: '2-3 members', coordinators: [faculty('Mr. Ch. Akshay Kumar', '9642417937')],
      }),
      event(SOURCES.mba, 'mba-6', 'Chitralahari', 'A fun, interactive meme and movie quiz testing cinema knowledge, observation, teamwork, quick decision-making and speed through visual and meme questions.', {
        schedule: '19 February 2027, 2:00 PM', venue: 'ME 205',
        category: 'Cultural', format: 'Informal', eligibility: 'Graduates and postgraduates', teamSize: '2-3 members', coordinators: [faculty('Dr. Shahnazuddin', '7661025903'), faculty('Mr. Ch. Akshay Kumar', '9642417937')],
      }),
    ],
  },
  mca: {
    domain: 'Research, Programming & Entrepreneurship',
    description: 'Computer Applications events bring together original research, debugging, coding challenges and startup ideas for undergraduate and postgraduate students.',
    events: [
      event(SOURCES.mca, 'mca-1', 'MedhaX', 'Showcase original research ideas, discoveries and innovative solutions. MedhaX promotes scientific exploration, knowledge sharing, interdisciplinary collaboration, critical thinking and technological advancement, helping young researchers make meaningful contributions to society.', {
        eligibility: 'Any UG/PG students', coordinators: [faculty('Mrs. M. Prasanna Lakshmi', '9491753743'), faculty('Mrs. M. Sai Kumari', '9247783043')],
      }),
      event(SOURCES.mca, 'mca-2', 'Debug Quest', 'Identify coding errors, analyse program behaviour and develop effective debugging solutions. This interactive challenge develops programming knowledge, logical reasoning, analytical thinking, coding accuracy and practical problem-solving skills.', {
        eligibility: 'Any UG/PG students', coordinators: [faculty('Dr. K. Parish Venkata Kumar', '8885546985'), faculty('Mrs. T. Hema Latha', '7995363768')],
      }),
      event(SOURCES.mca, 'mca-3', 'Code Storm', 'Showcase programming skills, logical thinking and coding creativity by solving coding challenges, exploring innovative ideas and developing technical solutions. Compete and collaborate to turn ideas into technological innovations.', {
        eligibility: 'Any UG/PG students', coordinators: [faculty('Dr. K. Anji Reddy', '9949085558'), faculty('Mr. J. Hari Krishna', '9849311247')],
      }),
      event(SOURCES.mca, 'mca-4', 'StartUp Spark', 'Transform creative ideas into innovative business concepts and entrepreneurial ventures. Showcase startup ideas, develop business models and present solutions to real-world challenges.', {
        category: 'Management', eligibility: 'Any UG/PG students', coordinators: [faculty('Dr. B. Srinivas', '9293704159')],
      }),
    ],
  },
  ce: {
    events: [
      event(SOURCES.ce, 'ce-1', 'Bridge It', 'Build a bridge of specified dimensions using the supplied materials, such as ice-cream sticks, within the allotted time. The bridge that bears the highest load wins.', {
        schedule: '19 February 2027, 11:30 AM & 20 February 2027, 2:00 PM', venue: 'Transportation Lab',
        category: 'Design & Build', eligibility: 'Students from all branches', coordinators: [faculty('Dr. PSR Ravi Teja', '9959032163')],
      }),
      event(SOURCES.ce, 'ce-2', 'Seismic Table', 'Build a frame using the supplied materials, such as bamboo sticks, within the allotted time. Frames are tested on a shake table at increasing frequencies; the frame that withstands seismic loads for the longest time wins.', {
        schedule: '19 February 2027, 2:30 PM & 20 February 2027, 2:30 PM', venue: 'Strength of Materials Lab',
        category: 'Design & Build', eligibility: 'Students from all branches', coordinators: [faculty('Dr. K. Hanuma', '9030206395')],
      }),
      event(SOURCES.ce, 'ce-3', 'Auto CAD', 'Fastest fingers first: design a plan from the supplied line diagram according to the given specifications. The participant who finishes within the stipulated time wins.', {
        schedule: '20 February 2027, 11:30 AM', venue: 'CE-105',
        category: 'Design & Build', eligibility: 'Civil, Mechanical and Electrical students', coordinators: [faculty('Dr. P. K. Prasanna', '9440174488')],
      }),
      event(SOURCES.ce, 'ce-4', 'CIVIL QUEST', 'A fun, intellectually stimulating Civil Engineering quiz testing technical knowledge, creativity and problem-solving through engaging technical challenges and healthy competition.', {
        schedule: '20 February 2027, 9:30 AM', venue: 'CE-217',
        eligibility: 'Civil Engineering students', coordinators: [faculty('Dr. Ch. R. V. Prasad', '9441009894')],
      }),
    ],
  },
  eee: {
    publishedContacts: [student('P. Mamatha Reddy', '9505974222'), student('T. Jawaharnadh', '9505558810')],
    events: [
      event(SOURCES.eee, 'eee-1', 'Circuit Warriors', 'Identify and correct errors in electrical circuits within the given time.', {
        schedule: '19 February 2027, 11:00 AM', venue: 'Room 210 B',
        eligibility: 'EEE, ECE and EIE students', awards: 'First and second prizes',
        rules: ['The event may have two rounds.', 'Identify errors and suggest or implement solutions.', 'Mobile phones and external references are not allowed.', 'Follow the given time limit.'],
        coordinators: [faculty('Dr. S. Manmadharao'), faculty('Dr. J. Vimal Kumari'), student('Shiva Naga Lakshmi', '9493998408'), student('Bhargav Srinivas Reddy', '6303969123')],
      }),
      event(SOURCES.eee, 'eee-2', 'IOT Race to Innovation', 'Develop an IoT-based solution for a real-world problem using the available resources.', {
        schedule: '20 February 2027, 11:00 AM', venue: 'Room 210 B',
        eligibility: 'All UG students', awards: 'First and second prizes',
        rules: ['The event has two rounds.', 'Develop a working prototype or simulation.', 'Internet use is allowed only for project development.', 'Complete the project within the given time.'],
        coordinators: [faculty('Sr. Ravindranadth Chowdary'), faculty('Dr. T. Naveen Kumar'), student('Sri Nadh Reddy', '9110704365'), student('G. Subbarao', '9014659725')],
      }),
      event(SOURCES.eee, 'eee-3', 'The Mystery Quest', 'Solve clues and riddles to reach the final treasure.', {
        schedule: '19 February 2027, 2:00 PM', venue: 'Room 210 A',
        eligibility: 'All UG students', awards: 'First prize only',
        rules: ['Follow the clues in sequence.', 'Do not use mobile phones or the internet unless permitted.', 'Do not damage college property or disturb other events.', 'Misconduct leads to disqualification.', 'Return all clues and treasure to the organisers.'],
        coordinators: [faculty('Dr. B. Venkateswarao'), faculty('Sri. P. Venkatesh'), student('K. Karthikeya', '9652429955'), student('M. Rudranil', '6295829551')],
      }),
      event(SOURCES.eee, 'eee-4', 'Lens & Legends', 'Capture and edit a creative video showcasing the college campus and its activities.', {
        schedule: '20 February 2027, 2:00 PM', venue: 'Room 210 A',
        category: 'Cultural', eligibility: 'All UG students', teamSize: 'Individual or teams of two', awards: 'First and second prizes',
        rules: ['Shoot and edit videos within the campus.', 'Video duration: 8-10 minutes.', 'Shooting and editing time: 60-90 minutes.', 'Pre-recorded footage and ready-made templates are not allowed.', 'Submit videos within the given time.'],
        coordinators: [faculty('Dr. G. Srinivasa Rao'), faculty('Dr. K. Dhananjaya Rao'), student('P. Ummarkhan', '9866049577'), student('K. Phanidra', '8179142379')],
      }),
    ],
  },
  ece: {
    events: [
      event(SOURCES.ece, "ece-1", "Vidya Circuit", "An MCQ screening round tests basic electronics, components, circuit analysis and troubleshooting. Shortlisted participants advance to practical circuit design and debugging, identifying and correcting intentional faults within a fixed time.", {
        schedule: "19 February 2027, 10:30 AM - 11:30 AM", venue: "ECE-329", eligibility: "ECE, EIE and EEE students", teamSize: "1-2 members", category: "Technical", format: "Technical",
        rules: ["Complete Round 1 to qualify for Round 2.", "Each team may have 1-2 members. No extra time is provided.", "Hints are available only in Round 2; excessive dependency may affect evaluation.", "Mobile phones, smart devices and electronic gadgets are prohibited.", "Use only components and tools provided by organisers.", "Judges’ decisions are final and binding."],
        coordinators: [faculty("Mr. G. Hema Kumar", "9985680669"), faculty("Dr. A. Ravi Raja", "9493149772"), student("Nikhila", "9963397122"), student("Akshaya", "9381516858"), student("Sri Mahitha", "9676885066")],
      }),
      event(SOURCES.ece, "ece-2", "Brain Bid", "A two-round technical quiz combines aptitude, technical knowledge and strategic point management. Round 1 has 15 written MCQs: 8 aptitude and 7 technical. Qualified teams enter a 15-question interactive round, starting with 250 points and gaining 50 for a correct answer or losing 50 for a wrong answer.", {
        schedule: "19 February 2027, 11:30 AM - 12:30 PM", venue: "ECE-309A", eligibility: "Students from all branches", teamSize: "1-2 members", category: "Technical", format: "Technical",
        rules: ["Teams may have 1-2 members; no team-composition changes are allowed after the event starts.", "Round 1: 15 written MCQs (8 aptitude and 7 technical); top teams qualify for Round 2.", "Round 2: 15 questions, 250 initial points, +50 correct and -50 wrong. Highest score wins.", "Mobile phones, smartwatches, electronic gadgets and external devices are prohibited; possession or use leads to immediate disqualification.", "Judges’ and coordinators’ decisions are final and binding."],
        coordinators: [faculty("Dr. B. L. Sirisha", "8099081212"), faculty("Dr. B. Alekhya", "9542735073"), student("Tabassum", "9052098478"), student("Pranathi", "6300720767"), student("Spoorthi", "9494383024")],
      }),
      event(SOURCES.ece, "ece-3", "Bit Blitz", "Analyse Boolean expressions and combinational logic circuits, then complete truth tables accurately within a fixed time. Challenges cover number formats and conversions, combinational and sequential circuits, and truth tables. Correct solutions completed in the shortest time win.", {
        schedule: "19 February 2027, 12:00 PM - 1:00 PM", venue: "ECE-309B", eligibility: "ECE, EIE and EEE students", teamSize: "1-2 members", category: "Technical", format: "Technical",
        rules: ["Three rounds of logic-based problems involving Boolean expressions and AND, OR, NOT, NAND, NOR and XOR gates.", "Follow the announced time limit in every round.", "Calculators, mobile phones, notes and external help are prohibited.", "Only completely correct truth-table solutions are valid.", "Ties may be resolved by an additional question or timing review.", "Judges’ and organisers’ decisions are final and binding."],
        coordinators: [faculty("Dr. S. Teena Mrudula", "8374961268"), faculty("Dr. Pratikhya Raut", "8249387167"), student("Ganesh", "7569476297"), student("Likitha", "9618977807"), student("Hepsiba", "9347321788")],
      }),
      event(SOURCES.ece, "ece-4", "Puzzle Pursuit", "Teams solve a sequence of classroom clues, logical puzzles and numerical problems in a fixed order. Each correct clue unlocks the next challenge, with increasing complexity. The team completing all clues correctly in the shortest time wins.", {
        schedule: "19 February 2027, 2:00 PM - 3:00 PM", venue: "ECE-310", eligibility: "Everyone", teamSize: "2-3 members", category: "Technical", format: "Non-technical",
        rules: ["Each team must have 2-3 members.", "All clues, hints and tasks are hidden or displayed within the classroom.", "Solve clues in the prescribed sequence and within the allotted time.", "Mobile phones, smartwatches and electronic gadgets are prohibited.", "Shortcuts and external help are not allowed.", "Coordinators’ and judges’ decisions are final and binding."],
        coordinators: [faculty("Smt. K. Sneha", "9640028639"), faculty("Smt. B. K. L. Aruna", "9247868214"), student("Afreen", "8019364660"), student("Nandhini", "9110384861")],
      }),
    ],
  },
  eie: {
    events: [
      event(SOURCES.eie, 'eie-1', 'CIRCUITRIX', 'Design, simulate and troubleshoot electronic circuits using simulation software. Demonstrate circuit design skills, analytical thinking and problem-solving through simulation-based tasks.', {
        schedule: '19 February 2027, 3:00 PM - 4:30 PM', venue: 'EIE-429, VL Dutt Block',
        eligibility: 'ECE, EIE and EEE students',
        tagline: 'Circuit Design & Simulation - Think It. Design It. Solve It.', coordinators: [faculty('Mrs. Ch. Jaya Lakshmi', '7661004666'), student('K. Sai Krishna', '7893766462'), student('Ch. Harsha Vardhan', '9440197271')],
      }),
      event(SOURCES.eie, 'eie-2', 'REVERSE X', 'Explore the technology behind everyday gadgets and machines. Identify components, understand their functions and discover how products work through reverse engineering and analytical thinking.', {
        schedule: '20 February 2027, 10:00 AM - 11:00 AM', venue: 'EIE-450B, VL Dutt Block',
        eligibility: 'All UG branches',
        tagline: 'Reverse Engineering - Think Backwards. Discover Forwards.', coordinators: [faculty('Dr. M. Kranthi', '8121242816'), student('S. Kartheek Naga', '7032381600'), student('B. Durga Prasad', '9182097518')],
      }),
      event(SOURCES.eie, 'eie-3', 'TECH RUSH', 'A fast-paced technical competition featuring quizzes, visual identification, logical puzzles, brain teasers and rapid-fire questions across multiple engineering disciplines. Test your technical knowledge, speed and accuracy.', {
        schedule: '20 February 2027, 11:30 AM - 1:00 PM', venue: 'EIE-424 Seminar Hall, VL Dutt Block',
        eligibility: 'All UG branches',
        tagline: 'The Ultimate Technical Quiz - Think Fast. Answer Smart. Win Big.', coordinators: [faculty('Dr. S. Kalpana', '9550117226'), student('P. Amrutha Chowdary', '9490169405'), student('Shaik Akhil', '8919667466')],
      }),
      event(SOURCES.eie, 'eie-4', 'REEL ROULETTE', 'Turn randomly assigned themes, genres and surprise elements into an engaging original 60-second reel. Showcase creativity, storytelling and video-making skills.', {
        schedule: '19 February 2027, 2:00 PM - 3:00 PM', venue: 'EIE-424 Seminar Hall, VL Dutt Block',
        category: 'Cultural', eligibility: 'All UG branches', tagline: 'The 60-Second Reel Competition - Pick It. Shoot It. Reel It!', coordinators: [faculty('Dr. P. Sushma Chowdary', '8885521234'), student('P. Sai Siva Ram', '7306454546'), student('Mahesh Babu', '8977243363')],
      }),
    ],
  },
  me: {
    domain: 'Technical Knowledge, Drafting & Manufacturing',
    description: 'Mechanical Engineering competitions cover technical quizzes, AutoCAD drafting, engine assembly, impromptu speaking and lathe machining.',
    events: [
      event(SOURCES.me, 'me-1', 'Technical Quiz', 'A team quiz testing retained knowledge, academic fundamentals and awareness of the world around you.', {
        teamSize: 'Up to 3 members', rules: [
          'A filtering exam on basics and general subjects precedes the quiz.',
          'Round 1 is a pass round with three sub-rounds; each team receives three questions.',
          'Round 2 is a non-pass round with two sub-rounds.',
          'Each question in rounds 1 and 2 has a one-minute limit.',
          'Round 3 is a rapid round: one member from each team answers ten questions in two minutes.',
          'Scoring: a correct answer earns 2 marks; a wrong answer loses 1 mark. Direct questions earn 2 marks and passed questions earn 1 mark.',
        ],
      }),
      event(SOURCES.me, 'me-2', '2D Drafting (AutoCAD)', 'Draft the supplied engineering drawings in AutoCAD. Two rounds test drafting speed, accuracy and the ability to solve an on-the-spot design problem.', {
        category: 'Design & Build', teamSize: 'Individual', rules: [
          'AutoCAD is the only permitted drafting software.',
          'Round 1 tests speed and accuracy. Draw as many of the specified features of the supplied 2D engineering drawings as possible within the time limit.',
          'Qualified participants advance to round 2; its problem statement is announced at the event.',
          'Each participant is evaluated individually.',
          'Coordinators may disqualify participants for misbehaviour.',
        ],
      }),
      event(SOURCES.me, 'me-3', 'Screw It', 'Put your automobile knowledge and mechanical skills to the test by assembling the supplied engine parts.', {
        category: 'Design & Build', teamSize: 'Up to 3 members', rules: ['Assemble the supplied engine parts within 15 minutes.', 'The team completing the task in the least time wins.', 'The judge’s decision is final.'],
      }),
      event(SOURCES.me, 'me-4', 'JAM (Just A Minute)', 'Speak for sixty seconds without hesitation, repetition or deviation in this impromptu speaking challenge.', {
        category: 'Cultural', teamSize: 'Individual', rules: ['Select a topic by drawing a chit from a bowl.', 'Preparation time: 30 seconds.', 'Speaking time: exactly one minute.', 'Cover as many relevant points as possible without deviating from the topic.', 'Judging considers confidence, voice clarity, relevance, body language and eye contact.', 'The jury’s decision is final.'],
      }),
      event(SOURCES.me, 'me-5', 'Lathe War', 'Demonstrate machining skills through lathe operations such as turning, facing and tapering.', {
        category: 'Design & Build', teamSize: 'Up to 2 members', rules: ['Machine the material provided by the organisers.', 'Complete the job within 15 minutes; accuracy is also assessed.', 'The judges’ decision is final.'],
      }),
    ],
  },
};

export const OFFICIAL_CENTRAL_EVENTS: Record<string, CompetitionEvent> = {
  pitchcraft: event(SOURCES.eie, 'pitchcraft', 'PitchCraft', 'Founders pitch a startup idea to a panel and defend the numbers.', {
    category: 'Management', tagline: 'Pitch the panel', schedule: '19 February 2027, 11:30 AM - 1:30 PM', venue: 'EIE-433, VL Dutt Block',
  }),
  gatequest: event(SOURCES.ece, 'gatequest', 'GateQuest', 'Teams are locked in a room and solve puzzles to find the final key and unlock the door. The first team to solve all puzzles and unlock the room within the given time wins.', {
        schedule: '19 February 2027, 11:00 AM - 12:30 PM', venue: 'ECE-324',
    tagline: 'Think Fast - Solve Smart - Unlock the Future', eligibility: 'ECE, EIE and EEE students', teamSize: '2-3 members',
    rules: ['Solve Boolean algebra, logic-gate puzzles, digital circuit design problems and truth-table challenges.', 'Each correct answer unlocks a clue leading to the next puzzle.', 'Use all clues to progress towards the final key.', 'Skipping a puzzle incurs a time penalty that affects the final time.', 'External devices, including mobile phones and calculators, are strictly prohibited.', 'Do not damage items in the room.'],
    coordinators: [faculty('Dr. T. Venkata Sainath Gupta', '8149215112'), faculty('Dr. R. V. H. Prasad', '8142234445'), student('Nirajan Kumar', '9063950454'), student('Daya Kiran', '8328470699')],
  }),
  'robo-war': event(SOURCES.me, 'robo-war', 'Robo War', 'Design a manually controlled robot capable of fighting and knocking out the opponent robot in a two-minute combat round.', {
    category: 'Robotics / Combat', tagline: 'Design, control and compete', teamSize: 'Up to 5 members; mixed-college teams permitted',
    rules: [
      'Movement: wheels only. Jumping, hopping and flying are not allowed.',
      'Dimensions: the robot must fit within 55 × 55 × 60 cm (length × breadth × height), excluding the external remote.',
      'Weight: the sheet specifies a 45 kg limit for wireless robots and a 0.6 × actual-weight calculation for robots with “no-board power supply”, excluding adaptors/remotes. Confirm the applicable weighing method with organisers before building.',
      'Wired and wireless control are allowed; off-board power supplies are permitted.',
      'For wired robots, keep the cable slack at all times, bundle all outgoing wires as one unit and use rated wires. Loose connections may lead to disqualification before the event.',
      'Wireless robots must have at least a four-frequency control circuit or two interchangeable dual-control circuits to avoid interference.',
      'Cutting an opponent’s control wire results in disqualification.',
      'Electrical power only. IC engines and pneumatics are prohibited.',
      'Onboard batteries must be sealed, immobilised-electrolyte types, such as gel cells, lithium, Ni-Cd, NiMH or dry cells.',
      'Voltage between any two points must not exceed 24 V DC at any time.',
      'Step-up and step-down transformers are not permitted.',
      'Protect battery terminals against short circuits and battery fires; failure leads to disqualification.',
      'Weapon examples include magnetic weapons, cutters, flippers, saws, lifting devices and spinning hammers, subject to the prohibitions below.',
      'Prohibited: liquid projectiles, flammable liquids, flame-based weapons, explosives and intentionally ignited or potentially ignitable solids.',
      'Prohibited: nets, traps, glue and other entanglement devices; high-power magnets and electromagnets; radio jamming, Tesla coils and other high-voltage devices; tethered and untethered projectiles.',
      'Spinning weapons are permitted only if they do not contact the arena at any point.',
      'Victory: immobilise the opponent. A robot is immobile if it cannot demonstrate at least one inch of linear movement within 30 seconds.',
      'A robot with one side of its drivetrain disabled is not counted out if it can demonstrate controlled movement.',
      'If both robots remain mobile at the end of the round, the judges decide the winner subjectively.',
      'Scoring: total points = 100 × number of attacks. A direct body-to-body hit does not count; the hit must use the weapon system.',
      'For cutters, disengage from the opponent for at least three seconds before a second attack can count.',
      'Multiple attack systems on the same motor count as only one attack.',
      'Each fight lasts two minutes. Falling or being knocked off the surface incurs a 50-point deduction.',
      'Teams may have up to five members, who need not be from the same college. The judges’ decision is final.',
    ],
  }),
};

export function applyOfficialDepartment(department: DepartmentItem): DepartmentItem {
  const official = OFFICIAL_DEPARTMENTS[department.id];
  return official ? { ...department, ...official } : department;
}
