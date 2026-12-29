import arcImage from './assets/arc.png'
import codeEvolverImage from './assets/codeevolver.png'
import codeToConceptImage from './assets/code-to-concept.png'
import medbotImage from './assets/medbot.png'
import quicktaImage from './assets/quickta.png'
import voiceexImage from './assets/voiceex.png'
import arcPublications from '@/Papers/Projects/arc_papers.json'
import voiceexPublications from '@/Papers/Projects/voiceex_papers.json'
import numiPublications from '@/Papers/Projects/numi_papers.json'
import quicktaPublications from '@/Papers/Projects/quickta_papers.json'
import codeToConceptPublications from '@/Papers/Projects/code-to-concept_papers.json'
import marginPublications from '@/Papers/Projects/margin_papers.json'
import mosaicPublications from '@/Papers/Projects/mosaic_papers.json'
import sqamPublications from '@/Papers/Projects/sqam_papers.json'
import medbotPublications from '@/Papers/Projects/medbot_papers.json'
import requestPublications from '@/Papers/Projects/request_papers.json'
import duetPublications from '@/Papers/Projects/duet_papers.json'
import { isAlumni, isCollaborator, membersBySlug } from '@/data/members'
import { postersBySlug } from '@/data/publications'

export const projectsSection = {
  title: 'Projects',
  // For search results and link previews; the page itself opens with `intro`.
  description:
    'Scalable, adaptive systems that use artificial intelligence to personalize learning, built and studied by the CORE Lab.',
  // The page's preamble, shown under the title and above the project table.
  intro: [
    'This page highlights some of the systems and studies the CORE Lab is building! We build scalable, adaptive systems that use artificial intelligence to personalize learning and the student experience. Each one starts as a question about how people learn in computing, engineering, and other computationally driven fields, from asking good questions and writing clearly to explaining their own reasoning and mastering concepts. That question then becomes a tool deployed in real courses and studied at scale.',
    'Our systems share one approach: ground every interaction in the learning sciences, adapt to the individual learner rather than the average one, and instrument everything so that teaching and research improve together. Alongside them, we study how people can work with AI safely and stay accountable for the results. If one could help in a course you teach, or you want to study learning on a platform already in classrooms, we would love to hear from you!',
  ],
  contact: { label: 'Get in touch', href: 'mailto:corelab.utm@utoronto.ca' },
}

// Active projects carry no label; the others say where they stand, in the
// project list and on the project's own page.
export const projectStatusLabels = {
  'in-development': 'In development',
  past: 'Past project',
}

/**
 * The sections of the projects page's theme view, in page order. Every project
 * and every smaller tool names one of these keys as its `theme`; an unknown
 * key fails the build. `shortTitle` labels the theme's chip on small screens.
 */
const themeEntries = [
  {
    key: 'tutoring',
    title: 'Tutoring and Practice',
    shortTitle: 'Tutoring',
    description: 'Tools that coach students and adapt practice to what each one needs.',
  },
  {
    key: 'feedback',
    title: 'Feedback and Grading',
    shortTitle: 'Feedback',
    description: 'Faster, more specific feedback on queries, diagrams, and writing.',
  },
  {
    key: 'explaining',
    title: 'Explaining and Visualizing',
    shortTitle: 'Explaining',
    description: 'Helping students see how code runs and put their understanding into words.',
  },
  {
    key: 'conversations',
    title: 'Practice Conversations',
    shortTitle: 'Conversations',
    description: 'Simulated patients and clients for rehearsing professional interviews.',
  },
  {
    key: 'safety',
    title: 'AI Safety and Security',
    shortTitle: 'Safety',
    description: 'Building secure software, and keeping people in control of AI.',
  },
  {
    key: 'research',
    title: 'Tools for Researchers',
    shortTitle: 'Research',
    description: 'Support for reading, writing, analysis, and running experiments.',
  },
]

/**
 * A project names its people by team slug rather than by name, so a project
 * card links straight to the member page and can never drift from it. Papers
 * come from `Papers/Projects/<slug>_papers.json`, which the publication sync
 * fills from the selectors in `Papers/semantic-scholar.config.json`.
 * `image` is optional: a project without one gets a text-only card.
 * `posters` is optional too: poster slugs from `posterItems` in
 * `data/publications`, listed under the project's papers.
 * `acronym` is also optional: the name spelled out with its letters in
 * brackets, which the project page underlines in its tagline and description.
 */
const projectEntries = [
  {
    slug: 'numi',
    name: 'NUMI',
    status: 'active',
    theme: 'tutoring',
    tagline: 'Mastery learning for middle-school math, with an AI tutor that coaches through mistakes instead of giving answers.',
    summary:
      'A lab-built K–12 math practice platform studied with nearly 7,000 students in 20 schools: mastery requirements boosted practice, and the AI tutor improved recovery after errors.',
    description: [
      'Computer-assisted learning in mathematics works best when students persist to mastery and learn from their mistakes. Most platforms let students stop early, and general-purpose AI tutors tend to hand over answers, which recent large-scale studies show can hurt learning.',
      'NUMI delivers weekly, curriculum-aligned modules (a short video, exercises, an exit ticket, immediate feedback and worked solutions) with a mastery rule of three correct in a row and a guardrailed tutor beside every exercise. The tutor never gives the final answer. It offers a reasoning check to get started and, after a mistake, walks the student through the solution step by step, surfacing likely misconceptions. Student inputs are not stored by any external AI provider.',
      'In a pre-registered experiment with 6,997 grade 6–8 students across 20 schools, the mastery requirement raised the share of students reaching mastery by 28.7 percentage points. The AI tutor raised the chance of answering correctly right after a mistake by 8.5 points on a 31.7% base. On a delayed test a week later, the tutor helped most when paired with a requirement to persist. Larger trials across grades 4–9 are under way.',
    ],
    links: [
      { label: 'Paper (NBER Working Paper 35621)', href: 'https://doi.org/10.3386/w35621' },
      { label: 'Trial registration (AEARCTR-0018643)', href: 'https://www.socialscienceregistry.org/trials/18643' },
    ],
    people: [
      'philip_oreopoulos',
      'michael_liut',
      'rhett_amin',
      'josh_barkovic',
      'matt_wittmann',
      'jingcheng_liang',
      'zain_mustafa',
      'ana_mayer',
      'yuvaansh_kapila',
    ],
    leads: ['philip_oreopoulos'],
    publications: numiPublications,
  },
  {
    slug: 'quickta',
    name: 'QuickTA',
    status: 'active',
    theme: 'tutoring',
    tagline: 'An LLM teaching assistant that hints, checks understanding, and never hands over the answer, at any hour and at scale.',
    summary:
      'Course-aware chat tutoring with pedagogical guardrails and guided reflection, used by more than 15,000 post-secondary students across six disciplines and studied in randomized field experiments.',
    description: [
      'One-to-one tutoring produces some of the largest learning gains known, and it has never been affordable at scale. In a course of a thousand students, help arrives late, unevenly, and mostly in office hours. Generic chatbots fill the gap by handing over answers.',
      'QuickTA is a course-aware conversational tutor built on large language models with pedagogical guardrails: it withholds complete solutions, stays on the assignment’s topic, and follows a hint-then-check structure drawn from worked-example and metacognitive-questioning research. After assignments it runs LLM-guided reflection to support self-regulated learning, and every interaction is logged for research. A campus-hosted version runs on small language models with retrieval-augmented generation, so student questions never leave university hardware.',
      'More than 15,000 post-secondary students have used QuickTA in different capacities, in courses spanning computer science, mathematics, statistics, chemistry, engineering, and writing. Across deployments in introductory databases and CS1 courses at the University of Toronto, 54% of students’ first queries were conceptual rather than solution-seeking. Brief guidance on how to use the tutor cut verbatim copy-pasting, trust in the tutor rose over the term, and guided reflection raised self-reported confidence, although exam-score differences were not statistically significant. In a cluster-randomized study in a 774-student mathematical statistics course, giving the tutor access to course materials did not change tutorial scores, but international students and students with lower final grades were more likely to find it useful.',
    ],
    image: quicktaImage,
    imageAlt:
      'QuickTA chat: a student asks for a full SQL query and the tutor replies with a hint and a check question, beside its guardrails of hinting, checking understanding, reflecting, and running on campus.',
    links: [
      {
        label: 'Feature: “Education is evolving in the age of AI” (U of T Magazine, 2023)',
        href: 'https://www.utm.utoronto.ca/main-news/education-evolving-age-ai',
      },
      { label: 'Paper (CSCW 2024)', href: 'https://doi.org/10.1145/3687038' },
      { label: 'Paper (L@S 2024)', href: 'https://doi.org/10.1145/3657604.3662042' },
      { label: 'Paper (LAK 2023 workshop)', href: 'https://utoronto.scholaris.ca/items/19ccce7d-2cbc-4095-9a3c-da2038f68d80' },
    ],
    people: [
      'michael_liut',
      'ilya_musabirov',
      'suqing_liu',
      'zezhu_sam_yu',
      'yousef_bulbulia',
      'ruiwei_xiao',
      'andi_bergen',
      'john_stamper',
      'marko_choi',
      'nathan_taback',
      'paul_denny',
    ],
    publications: quicktaPublications,
  },
  {
    slug: 'voiceex',
    name: 'VoiceEx',
    status: 'active',
    theme: 'explaining',
    tagline:
      'Exploring how voice-based reflection can make self-explanation more natural, expressive, and effective for learners.',
    summary:
      'A voice-first reflection environment for studying how students explain their thinking, revisit difficult concepts, and respond to guided follow-up questions.',
    description: [
      'Explaining an idea in their own words deepens students’ understanding of it, but many students struggle to reflect or self-explain effectively. In flipped courses, where students prepare before class, the lab’s early work found that students who reflected on lecture concepts did better on the homework that covered them and on later assessments.',
      'VoiceEx supports self-explanation in flipped computing courses. Students can listen to a reflection prompt, record or upload a spoken response, and continue with guided follow-up questions that encourage them to examine how they approached a problem and where their understanding could improve. It has been used by more than 5,000 students across 12 courses.',
      'The research behind VoiceEx compares voice and text as reflection media. In a field study with 247 students, most initially preferred text, but voice responses were longer and contained more topic-related language, and among students given a choice, the share choosing voice rose from 10% to 46% over time. Interviews showed how social presence, confidence, cognitive load, and performance anxiety shape that choice, pointing toward tools that let students mix voice and text. A later study added LLM-guided follow-up that helps students find gaps in their explanations; women and non-native English speakers reported greater comfort with it and found it more valuable.',
    ],
    image: voiceexImage,
    imageAlt:
      'VoiceEx reflection flow (listen to a prompt, explain by voice, answer a follow-up question) beside a chart showing the share of students choosing voice rising from 10% to 46%.',
    links: [
      {
        label: 'Paper (DIS 2024)',
        href: 'https://doi.org/10.1145/3643834.3661596',
      },
      {
        label: 'Paper (DataEd 2024)',
        href: 'https://doi.org/10.1145/3663649.3664374',
      },
    ],
    people: [
      'angela_zavaleta_bernuy',
      'naaz_sibia',
      'harry_ye',
      'jessica_wen',
      'michael_liut',
      'andrew_petersen',
      'viktoria_pammer_schindler',
    ],
    publications: voiceexPublications,
  },
  {
    slug: 'code-to-concept',
    name: 'Code to Concept',
    status: 'active',
    theme: 'explaining',
    tagline: 'See code, memory, and a metaphor move together: interactive multi-view visualizations for CS1 and CS2.',
    summary:
      'Synchronized code, memory, and analogy views for novice programmers, tested in a randomized trial with 829 CS1 students and extended to CS2 data structures.',
    description: [
      'Novices must build an accurate model of what a program does as it runs from static code alone. Single-view tools such as Python Tutor show memory state, but students still struggle to connect code, state, and concept, and a systematic review of 90 visualization-tool papers found the field long on tools and short on rigorous evaluation.',
      'Code to Concept is an open-source web tool with three synchronized panes: the Python code, a diagram of variables and runtime memory, and an instructor-written metaphor, such as a conveyor belt for iteration or a relay race for linked lists. Shared stepping controls keep the views coordinated, and a CS2 variant swaps the metaphor for an abstract structural view aimed at recursion and linked data structures.',
      'In a 12-week randomized trial in a 1,080-student CS1 course (829 consenting), the multi-view tool produced higher end-of-term engagement than Python Tutor with no increase in cognitive load. Students reporting language barriers preferred multiple visuals, and eye-tracking showed code anchoring attention while memory views peaked on linked lists.',
    ],
    image: codeToConceptImage,
    imageAlt:
      'Code to Concept views side by side: in CS1, code, memory, and a labelled-box metaphor update together as b is set to 6; in CS2, code, call-stack memory, and a tree diagram trace deleting 70 from a tree.',
    links: [
      { label: 'Code (GitHub)', href: 'https://github.com/CORE-Research-Lab/Interactive-Viz-IntroProgramming' },
      { label: 'Paper (ICER 2026)', href: 'https://doi.org/10.1145/3765964.3811662' },
      { label: 'Paper (Koli Calling 2025)', href: 'https://doi.org/10.1145/3769994.3769998' },
    ],
    people: [
      'naaz_sibia',
      'jessica_wen',
      'amber_richardson',
      'yashika_jain',
      'khushi_malik',
      'valeria_osorio_ramirez',
      'angela_zavaleta_bernuy',
      'bogdan_simion',
      'andrew_petersen',
      'michael_liut',
      'carolina_nobre',
    ],
    publications: codeToConceptPublications,
  },
  {
    slug: 'arc',
    name: 'ARC',
    status: 'active',
    theme: 'research',
    tagline: 'Designing for strategic exploration and responsible AI in systematic literature reviews.',
    summary:
      'An integrated environment for systematic literature reviews, built around transparent iterative search and verifiable AI-assisted screening.',
    description: [
      'Systematic literature reviews are fundamental to scientific progress, but the work is spread across a fragmented tool ecosystem that imposes a high cognitive load and suppresses the iterative, exploratory side of scholarship. An exploratory design study with 20 experienced researchers surfaced three friction points: refining queries across multiple databases, the scale and pace of modern publishing, and the tension between automation and scholarly agency.',
      'ARC is a design probe built from those findings. It brings multi-database search, a transparent record of how a query evolved, and verifiable AI-assisted screening into a single environment. In a comparative study with 8 researchers, that integration moved effort away from administrative overhead and toward strategic exploration, using external representations and visible AI reasoning to keep expert judgement in the loop.',
    ],
    image: arcImage,
    imageAlt:
      'ARC interface overview: search bar, search history with comparisons, search results table, and LLM-powered relevance filtering.',
    links: [
      { label: 'Paper (IUI 2026)', href: 'https://doi.org/10.1145/3742413.3789079' },
    ],
    people: [
      'harry_ye',
      'naaz_sibia',
      'angela_zavaleta_bernuy',
      'michael_liut',
      'tingting_zhu',
      'carolina_nobre',
      'viktoria_pammer_schindler',
    ],
    publications: arcPublications,
  },
  {
    slug: 'margin',
    name: 'Margin',
    status: 'active',
    theme: 'feedback',
    tagline: 'Criterion-based feedback on technical writing in hours, not weeks, from language models that run on campus hardware.',
    summary:
      'A retrieval-augmented feedback pipeline for computing writing assignments. Students rated its feedback above TA feedback, and a cohort was processed in 1.8 hours instead of about 40.',
    description: [
      'Writing is central to computing careers, but feedback on design documents, bug reports, and READMEs is slow, uneven, and expensive. In a class of 200, TA feedback can take weeks and tens of hours, and by the time it arrives students have moved on.',
      'Margin is named for the margin of a draft, where a good reviewer’s comments have always gone. It is a retrieval-augmented generation pipeline that produces rubric-aligned, criterion-level comments rather than grades. It runs on small language models hosted on institutional hardware, so student work never leaves campus and there is no per-use API cost, building on the local small-model pipelines first developed for QuickTA.',
      'In blinded, within-subjects studies, students rated the local model’s feedback 5.73 out of 7 in CS2 (n = 176), against 5.48 for GPT-4o and 3.62 for TA feedback. In Operating Systems (n = 80) the local model again led, and the pipeline processed the cohort in 1.8 hours instead of about 40 hours of TA grading and training.',
    ],
    links: [
      { label: 'Paper (AIED 2026)', href: 'https://doi.org/10.1007/978-3-032-29760-0_57' },
    ],
    people: ['suqing_liu', 'harry_ye', 'bogdan_simion', 'michael_liut', 'rhett_amin', 'christopher_eaton'],
    publications: marginPublications,
  },
  {
    slug: 'mosaic',
    name: 'MOSAIC',
    status: 'active',
    theme: 'tutoring',
    tagline: 'Turning one static worksheet into a personalized learning path, shaped by each student’s knowledge, motivation, and skills.',
    summary:
      'LLM-personalized learning materials built on the FACET framework. In CS1 they lifted completion above 99% and raised correctness 18% for the students most at risk.',
    description: [
      'Introductory programming classes span students who have coded for years and students who have never seen a loop, and motivation varies as much as knowledge. A single static worksheet bores some and loses others: without personalization, 25–30% of low-knowledge students never finished.',
      'MOSAIC builds on FACET, developed by Gonnermann-Müller and colleagues at the Weizenbaum Institute, which uses LLMs to generate differentiated worksheets from an instructor’s own materials. MOSAIC extends it into a richer learner model that combines knowledge, motivation, and skills, and varies scaffolding, explicitness, and tone for each student while the instructor keeps control of the content.',
      'In a first study with 409 CS1 students learning regular expressions, personalized worksheets lifted completion above 99% in every profile. The low-knowledge, low-motivation group gained 18.2% in correctness, a statistically significant result, while perceived challenge stayed the same: personalization acted as a retention scaffold, not a shortcut. The project is now extending its learner model to neurodivergent learners.',
    ],
    links: [
      { label: 'Paper (ITiCSE 2026)', href: 'https://doi.org/10.1145/3803400.3809330' },
    ],
    people: [
      'franco_ortiz',
      'harry_ye',
      'michael_liut',
      'andrew_petersen',
      'bogdan_simion',
      'aayush_patel',
      'kaiden_rai',
    ],
    publications: mosaicPublications,
  },
  {
    slug: 'sqam',
    name: 'SQAM',
    status: 'active',
    theme: 'feedback',
    tagline: 'An SQL automarker that grades queries by what they return, with partial credit, plus scaffolded schema and data tasks.',
    summary:
      'SQAM grades SQL by result set with partial credit, and weekly schema and data tasks with instant feedback (9,071 submissions from 669 students) build full data skills.',
    description: [
      'Database courses often reduce to writing SELECT queries, graded all-or-nothing by string matching. Students who are nearly right get nothing and learn little from the mark, and they rarely practise defining schemas or managing data, the skills industry says it needs most.',
      'SQAM, the SQL AutoMarker, grades a query by what it returns rather than how it is written, awarding partial credit and personalized feedback. Across five course offerings its marks matched TA marks wherever TAs gave partial credit, and averaged 14.5 points above a binary automarker.',
      'Weekly scaffolded schema and data exercises with immediate feedback now make data definition and manipulation a core, assessed part of a third-year database course. Across three offerings (669 students, 9,071 submissions), students needed fewer attempts on schema and data tasks than on queries, and early schema performance predicted later SQL performance.',
    ],
    links: [
      { label: 'Paper (ITiCSE 2026)', href: 'https://doi.org/10.1145/3803400.3809307' },
      { label: 'Paper (Koli Calling 2021)', href: 'https://doi.org/10.1145/3488042.3489970' },
    ],
    people: [
      'naaz_sibia',
      'jessica_wen',
      'zeling_zoey_zhang',
      'harry_ye',
      'ilya_musabirov',
      'bogdan_simion',
      'andrew_petersen',
      'angela_zavaleta_bernuy',
      'michael_liut',
      'paul_vrbik',
      'carlos_anibal_suarez',
    ],
    publications: sqamPublications,
  },
  {
    slug: 'medbot',
    name: 'MedBot',
    status: 'active',
    theme: 'conversations',
    tagline: 'Practise history taking and hard conversations with an AI simulated patient, and get rubric-based feedback immediately.',
    summary:
      'A voice-enabled simulated patient for medical learners, co-developed with clinicians, that scores each encounter against instructor rubrics and gives feedback.',
    description: [
      'Clinical interviewing (taking a history, reasoning toward a diagnosis, delivering difficult news) is learned through practice with patients, standardized actors, and OSCE-style assessment. Those opportunities are scarce, expensive, and arrive late, so learners get few repetitions and little immediate, specific feedback.',
      'Some of the hardest conversations in clinical practice go beyond diagnosis: disclosing a serious or stigmatized diagnosis, discussing goals of care with an older adult and their family, or staying calm with a patient who is angry, frightened, or confused by dementia. These skills are central to OSCEs and to everyday care, yet they are among the hardest to rehearse, because a convincing practice partner has to react emotionally, and those reactions have to change with how the learner communicates.',
      'MedBot is an adaptive simulated patient. Learners interview it by text or voice, and each encounter is assessed against an instructor’s rubric with automated, criterion-level feedback. The first published case teaches recognition of falls and geriatric syndromes in older adults. New cases in development extend MedBot to difficult conversations, with patients whose mood and openness shift in response to how the learner communicates. Co-developed with Dr. Nihal Haque (Scarborough Health Network; Temerty Faculty of Medicine).',
    ],
    image: medbotImage,
    imageAlt:
      'MedBot encounter: a learner interviews a guarded older patient about a recent fall, beside rubric feedback marking each criterion as met or partial.',
    links: [
      { label: 'Paper (AIME 2026)', href: 'https://doi.org/10.1007/978-3-032-30813-9_19' },
    ],
    people: ['nihal_haque', 'michael_liut', 'marko_choi'],
    publications: medbotPublications,
    posters: ['medbot-geriatric-medicine-chatbot'],
  },
  {
    slug: 'duet',
    name: 'DUET',
    acronym: '[D]iagrammatic [U]ML & [E]R [T]utor',
    status: 'in-development',
    theme: 'feedback',
    tagline: 'Diagrammatic UML & ER Tutor: upload a diagram, hand-drawn or digital, and get reflective feedback while there is still time to revise it.',
    summary:
      'Formative LLM feedback on UML class and ER diagrams, deployed in an introductory programming course where 135 students uploaded 530 diagrams and half revised at least once.',
    description: [
      'UML class diagrams and entity-relationship (ER) diagrams are foundational in computing, but they ask learners to think abstractly and to master both syntax and semantics. Assessing them means interpreting each student’s individual design, so in large courses feedback often arrives only after grading, reduced to brief, rubric-oriented comments.',
      'DUET, the Diagrammatic UML & ER Tutor, gives formative feedback while students are still working. Students upload a diagram as an image, hand-drawn or digital. A multimodal language model pipeline converts it to PlantUML, compares its structure with an instructor’s reference solution, and phrases the differences as neutral, reflective prompts that encourage revision without revealing the solution. Students can rate each message and resubmit, and educators manage assignments and editable reference solutions.',
      'Interviews with educators shaped the design. In an introductory object-oriented programming course, 135 students then voluntarily uploaded 530 UML class diagrams while preparing for a graded modelling assignment. Half revised their diagram at least once, typically within minutes of receiving feedback, and 74% of submissions received feedback based on a faithful conversion of the drawing. Students found the feedback supportive and manageable but often doubted its correctness, while their confidence in class diagram modelling tended to increase. The team has released the tool, its prompts, and the study data.',
    ],
    links: [
      { label: 'Paper (Koli Calling 2026)', href: 'https://doi.org/10.1145/3856208.3856211' },
      { label: 'Paper (arXiv 2025)', href: 'https://doi.org/10.48550/arxiv.2507.23470' },
    ],
    people: ['sebastian_gurtl', 'naaz_sibia', 'michael_liut', 'alexander_steinmaurer'],
    publications: duetPublications,
  },
  {
    slug: 'codewalkthrough',
    name: 'CodeWalkthrough',
    status: 'in-development',
    theme: 'explaining',
    tagline: 'Students explain their own code, by text or voice, until they show they understand what the assignment was meant to teach.',
    summary:
      'A conversational code walkthrough for large courses: students explain their submitted code and answer follow-up questions until they meet the instructor’s learning objectives.',
    description: [
      'Working code is not proof of understanding. In large programming courses, students can submit a correct assignment without being able to explain how it works, and generative AI has widened that gap. An oral code walkthrough reveals what a student actually understands, but no instructor can hold one with every student in a class of hundreds.',
      'CodeWalkthrough brings the walkthrough to scale. Instructors list the intended learning objectives (ILOs) for an assignment and provide its files and details. Students upload their code and explain their understanding of the relevant topics by text or voice, with follow-up questions and conversation until they have demonstrated the full set of objectives.',
      'The design draws on learning-sciences research and on the lab’s VoiceEx work on spoken self-explanation: productive friction that asks students to think before they are helped, adaptive supports such as hints, and prompts to reflect and self-explain. Each walkthrough ends with post-assessment questions, giving instructors and researchers a measure of what students learned.',
    ],
    people: ['angela_zavaleta_bernuy', 'michael_liut', 'khayla_salim', 'deluckshan_murugesu'],
  },
  {
    slug: 'request',
    name: 'ReQuest',
    status: 'in-development',
    theme: 'conversations',
    tagline: 'Practise requirements interviews with a simulated stakeholder and get feedback on the questions you ask.',
    summary:
      'An AI-supported trainer for requirements elicitation. Learners interview a simulated client, then receive feedback on question quality, coverage, and follow-up.',
    description: [
      'Requirements elicitation is where software projects most often go wrong, and it depends on a skill that is rarely taught explicitly: asking good questions. Students read about open and closed questions, probing, and follow-up, but get few chances to practise with a stakeholder and almost no feedback on the questions themselves.',
      'ReQuest turns question asking into a skill learners can practise and be assessed on. Learners run an elicitation interview and receive formative feedback on their questions: type, coverage of the problem space, sequencing, and missed follow-ups. Repeated rounds give researchers fine-grained data on how novices’ questioning strategies develop.',
    ],
    links: [
      { label: 'Paper (Koli Calling 2026)', href: 'https://doi.org/10.1145/3856208.3856261' },
    ],
    people: [
      'angela_zavaleta_bernuy',
      'caroline_pechenik',
      'valeria_osorio_ramirez',
      'zezhu_sam_yu',
      'rita_garcia',
    ],
    publications: requestPublications,
    posters: ['request-requirements-elicitation-training'],
  },
  {
    slug: 'amber',
    name: 'AMBER',
    status: 'in-development',
    theme: 'feedback',
    tagline: 'Adaptive Model-Blended Editing and Reflection: revise with feedback blended from several AI models, then reflect on what changed.',
    summary:
      'AMBER blends feedback from multiple AI models, adapts it to each writer, and pairs every round of editing with guided reflection.',
    description: [
      'Writing improves through cycles of feedback and revision, but every single source of feedback (one TA, one instructor, one AI model) has blind spots. Students often accept or ignore suggestions without asking why, so revision becomes compliance rather than learning.',
      'AMBER combines feedback from several language models into one set of suggestions, adapted to the writer’s level and the task. Learners edit their drafts in response, then reflect on each change: what they revised, why, and what they would do differently next time.',
    ],
    people: ['angela_zavaleta_bernuy', 'amber_richardson'],
  },
  {
    slug: 'cul-sec',
    name: 'Cul-Sec',
    status: 'in-development',
    theme: 'safety',
    tagline: 'Culture of Security-by-Design: seamlessly integrating security into software development.',
    summary:
      'Building security into software from the first design decision, starting with SbDMLOps: security-by-design for trustworthy machine learning pipelines.',
    description: [
      'Most breaches trace back to decisions made long before deployment, and machine learning has widened the gap. ML pipelines face risks that traditional security practices were not built for, including data poisoning, adversarial manipulation, drift, and privacy leakage during data ingestion and training. Current practices either target single threats, lack traceability across the pipeline, or slow down the delivery they are meant to protect.',
      'Cul-Sec is led and coordinated by Nan Messe at IRIT and Université Toulouse–Jean Jaurès, with funding from the French National Research Agency (ANR). It aims to make security-by-design a seamless part of how software is built. Its first strand, SbDMLOps, embeds security requirements into machine learning workflows from data ingestion to deployment, continuously enforces and monitors them across every pipeline stage, and explores AI-driven automation of security checks and adversarial testing, so that security keeps pace with continuous delivery. The approach will be validated through industrial case studies.',
    ],
    // Separate projects with a shared thread; each page links to the other.
    related: ['codeevolver'],
    people: ['michael_liut', 'nan_messe', 'barthelemy_matakon'],
    // Marked "Project lead" on their card and listed first in their group.
    leads: ['nan_messe'],
  },
  {
    slug: 'assured-oversight',
    name: 'Assured Oversight',
    status: 'in-development',
    theme: 'safety',
    tagline: 'Keeping people and the software they rely on safe when AI does more of the work, and showing that the safeguards hold.',
    summary:
      'An AI safety project spanning people, everyday software, and safety-critical systems: how human oversight of AI fails, which designs strengthen it, and what evidence shows that it works.',
    description: [
      'AI systems now give advice, write code, and act on people’s behalf. The usual safeguard is a person who checks the result. Yet people can over-trust a fluent answer or approve an action they do not fully understand, and an AI system that is mistaken or has been manipulated may also supply the explanation they rely on.',
      'Assured Oversight studies this problem at three levels. For people, it asks how interfaces shape trust, attention, and judgment. For software systems of any kind, it examines whether developers and users catch unsafe AI behaviour, from honest mistakes to the effects of prompt-injection attacks. For safety-critical systems, where failure can cause serious harm, it asks what evidence is needed before human oversight can be relied on.',
      'The project will combine human-computer interaction studies with methods from software engineering and safety assurance. Its goal is practical: interface designs that help people notice and stop unsafe behaviour, open study materials for testing them, and a clear way to show when human oversight is working and when it is not.',
    ],
    related: ['cul-sec'],
    people: ['harry_ye', 'michael_liut', 'john_stamper', 'ruiwei_xiao'],
  },
  {
    slug: 'vis-pipeline',
    name: 'Vis Pipeline',
    status: 'in-development',
    theme: 'explaining',
    tagline: 'Generate many versions of a visualization, check each one against what the code actually does, and learn which version helps which learner.',
    summary:
      'Coding agents generate families of visualizations for programs, databases, and computer systems; each is verified against execution traces, and an adaptive policy chooses a design for each learner.',
    description: [
      'Visualizations of memory, query execution, and process scheduling are standard tools for understanding computation, yet each one is designed and evaluated on its own. The lab’s Code to Concept studies found that a single fixed design does not serve everyone: prior programming experience, spatial ability, and language background predicted outcomes more than the visualization did, and stronger students used the extra views as a productive challenge while struggling students ignored them. The open question is not whether a visualization works, but which representation, and how much effort it asks of the learner, works for whom.',
      'Vis Pipeline treats that design space as something to generate and compare rather than build one tool at a time. A coding agent produces visualization variants for introductory programming, databases, and computer systems, varying how many views appear at once, how they are linked, whether learners predict the next state before it is revealed, and whether views fade from concrete to abstract over the term. Because a wrong diagram can mislead, a checker replays the execution trace and compares every rendered state (variable values, table rows, process states) with it; variants that fail are repaired or discarded before anyone sees them, and instructors review the analogies that no trace can check.',
      'The variants will be deployed as practice activities in real courses, first with random assignment to map which designs help which learners, then with a contextual bandit that chooses a design for each learner from their behaviour and consented profile. The policy is constrained so it cannot widen the gap between less and more experienced learners. The pipeline, a benchmark of programs, queries, and system traces, and de-identified data will be released openly.',
    ],
    people: ['naaz_sibia', 'angela_zavaleta_bernuy', 'michael_liut'],
  },
  {
    slug: 'codeevolver',
    name: 'CodeEvolver',
    status: 'in-development',
    theme: 'safety',
    tagline: 'Small, local models that find security flaws in code, cite the weakness they break, and suggest the fix.',
    summary:
      'A three-stage vulnerability review pipeline: a fine-tuned code classifier detects the flaw, retrieval grounds it in MITRE CWE guidance, and a small language model writes a report with line numbers and fixes.',
    description: [
      'Security flaws such as SQL injection are easy to write and easy to miss, especially for students and early-career developers. Static analysers flag patterns without explaining them, and general-purpose AI assistants can explain but require sending code to a third-party service and rarely ground their advice in an accepted standard.',
      'CodeEvolver reviews a source file in three stages, using only small models that run on a single GPU. A GraphCodeBERT model, fine-tuned on labelled vulnerable and safe code, decides whether the file contains a given class of vulnerability. If it does, a retrieval-augmented generation step pulls the most relevant entries from a knowledge base of MITRE CWE records. Gemma 3 12B, quantised to 4-bit, then writes an HTML report: the line, the offending snippet, an explanation, and a suggested fix.',
      'The team scraped 754 CWE and CVE vulnerability labels and grouped them into 10 families, from memory-bounds errors to injection and access-control flaws. The first classifier, trained on about 10,500 SQL-injection snippets, reached 0.999 F1 in five-fold cross-validation. Current work extends the classifiers to the remaining families, removes duplicate findings from reports, and benchmarks the pipeline against frontier language models.',
    ],
    image: codeEvolverImage,
    imageAlt:
      'CodeEvolver pipeline: a Java file with a SQL injection passes through detect, retrieve, and explain stages to produce a security report with a suggested fix.',
    people: ['aaditya_dhingra', 'akhil_choraria', 'michael_liut'],
  },
  {
    slug: 'security-tutor',
    name: 'Security Tutor',
    status: 'in-development',
    theme: 'safety',
    tagline: 'An AI tutor that teaches computing students to spot, explain, and fix the security risks in code they write with AI.',
    summary:
      'Adaptive security practice being built on QuickTA: students will see how attacks work, find and fix the flaws that allow them, and practise until they master each kind of vulnerability, starting with SQL injection.',
    description: [
      'Students increasingly write software with generative AI, and code that runs correctly can still be insecure. Recognizing the risk takes practice that many computing courses have little room for, and generic security training gives everyone the same advice, whatever they already understand.',
      'Security Tutor builds on QuickTA, the lab’s AI teaching assistant, to make that practice part of learning to develop software. Students will work both sides of a vulnerability: seeing how an attack succeeds in a contained practice environment, then finding the flaw in the code and fixing it. They will also sketch simple models of a system, marking what needs protecting and where trust changes hands, and reason about how an attacker might get in. Exercises will build from recognizing a simple attack to reasoning about subtle, multi-step ones. Their difficulty and feedback will adapt to the reasoning each student shows, and ideas will return in new forms until they are mastered.',
      'The first module will cover SQL injection (CWE-89), but the goal is broader security awareness. Later modules will draw on MITRE’s CWE Top 25, including cross-site scripting (XSS), OS command injection, path traversal, unsafe deserialization, server-side request forgery (SSRF), and missing authorization checks. They will also cover attacks that target people rather than code: phishing and spear phishing, pretexting, and attempts to steal credentials or multi-factor authentication codes.',
      'The tutor is meant to build students’ own judgment, not to automate security analysis for them. The team plans to compare it with conventional teaching and with training that does not adapt to the learner.',
    ],
    // The platform it runs on, then the lab's other security projects.
    related: ['quickta', 'cul-sec', 'codeevolver'],
    people: [
      'michael_liut',
      'nan_messe',
      'afek_amiri',
      'barthelemy_matakon',
      'marko_choi',
      'andi_bergen',
    ],
  },
]

export const otherToolsSection = {
  title: 'Other tools',
  description:
    'Systems that CORE Lab members helped design, build, deploy, or evaluate, many in partnership with collaborators at other institutions. Each links to the paper that describes it.',
}

/**
 * Smaller systems that have a paper but no project page of their own. Each
 * links straight to its paper; `venue` is the label shown beside it. The
 * groups here are for the full list; the theme view places each by `theme`.
 */
export const otherTools = [
  {
    title: 'Learning tools',
    items: [
      {
        name: 'OnTrack',
        theme: 'tutoring',
        description: 'Reminder emails whose wording and timing are chosen by multi-armed bandits, tested in large courses.',
        venue: 'SIGITE 2022',
        href: 'https://doi.org/10.1145/3537674.3554740',
      },
      {
        name: 'Pedagogical Prompting',
        theme: 'tutoring',
        description: 'Teaches students to prompt LLMs in ways that support learning, tested in an RCT in CS1.',
        venue: 'arXiv 2026',
        href: 'https://doi.org/10.48550/arxiv.2602.16033',
      },
      {
        name: 'CodeAid',
        theme: 'tutoring',
        description: 'A classroom LLM programming assistant that scaffolds rather than solves.',
        venue: 'CHI 2024',
        href: 'https://doi.org/10.1145/3613904.3642773',
      },
      {
        name: 'Codetierlist',
        theme: 'tutoring',
        description: 'A competitive, tier-list gamification platform for programming courses.',
        venue: 'ACE 2025',
        href: 'https://doi.org/10.1145/3716640.3716646',
      },
      {
        name: 'ShapeCreator Mobile',
        theme: 'tutoring',
        description: 'At-home coding practice designed for low-resource settings.',
        venue: 'ITiCSE 2025',
        href: 'https://doi.org/10.1145/3724389.3731253',
      },
      {
        name: 'SSDVis',
        theme: 'explaining',
        description: 'Interactive visualization of operating-systems and SSD concepts.',
        venue: 'ITiCSE 2026',
        href: 'https://doi.org/10.1145/3803400.3809309',
      },
      {
        name: 'AI-Generated Traces',
        theme: 'explaining',
        description: 'LLM-generated execution traces for novice programmers, studied across institutions.',
        venue: 'ITiCSE 2026',
        href: 'https://doi.org/10.1145/3803400.3809346',
      },
      {
        name: 'On-Demand Hints',
        theme: 'feedback',
        description: 'Hints and progress feedback on programming exercises, compared in large courses.',
        venue: 'ITiCSE 2025',
        href: 'https://doi.org/10.1145/3724389.3730787',
      },
      {
        name: 'Humanized Programming Feedback',
        theme: 'feedback',
        description: 'Generative models fine-tuned on student-written feedback to sound more like a person.',
        venue: 'arXiv 2025',
        href: 'https://doi.org/10.48550/arxiv.2509.10647',
      },
      {
        name: 'Adaptive Experiments Platform',
        theme: 'research',
        description: 'Infrastructure for running adaptive experiments inside course platforms.',
        venue: 'LAK 2025',
        href: 'https://doi.org/10.1145/3706468.3706471',
      },
    ],
  },
  {
    title: 'Research and writing tools',
    items: [
      {
        name: 'Reflexis',
        theme: 'research',
        description: 'Collaborative qualitative analysis that supports researcher reflexivity.',
        venue: 'CHI 2026',
        href: 'https://doi.org/10.1145/3772318.3791275',
      },
      {
        name: 'ScholarMate',
        theme: 'research',
        description: 'A mixed-initiative sensemaking tool for research literature.',
        venue: 'CHIWORK 2025',
        href: 'https://doi.org/10.1145/3707640.3731913',
      },
      {
        name: 'TreeReader',
        theme: 'research',
        description: 'An LLM-powered hierarchical reader for research papers.',
        venue: 'VL/HCC 2025',
        href: 'https://doi.org/10.1109/vl-hcc65237.2025.00039',
      },
      {
        name: 'TreeWriter',
        theme: 'research',
        description: 'Hierarchical AI planning and drafting for long documents.',
        venue: 'arXiv 2026',
        href: 'https://doi.org/10.48550/arxiv.2601.12740',
      },
      {
        name: 'ABScribe',
        theme: 'research',
        description: 'Human–AI co-writing that lets writers explore many variations at once.',
        venue: 'CHI 2024',
        href: 'https://doi.org/10.1145/3613904.3641899',
      },
      {
        name: 'CopilotLens',
        theme: 'safety',
        description: 'A transparency layer that explains what AI coding agents did and why.',
        venue: 'arXiv 2025',
        href: 'https://doi.org/10.48550/arxiv.2506.20062',
      },
    ],
  },
]

const resolvePerson = (slug, projectName, leads = []) => {
  const person = membersBySlug[slug]

  // Fail at build time rather than quietly dropping someone from a project.
  if (!person) {
    throw new Error(
      `Project "${projectName}" lists an unknown team slug: "${slug}". Add the person to data/members or fix the slug.`
    )
  }

  return {
    name: person.name,
    slug: person.slug,
    link: person.link,
    image: person.image,
    position: person.position,
    institution: person.institution,
    isCollaborator: isCollaborator(person),
    isAlumni: isAlumni(person),
    isLead: leads.includes(slug),
  }
}

/**
 * Current CORE Lab members, external collaborators, then past contributors
 * (lab alumni), each with its leads first and otherwise in listed order.
 */
const resolvePeople = (project) => {
  const unknownLead = (project.leads || []).find(slug => !project.people.includes(slug))
  if (unknownLead) {
    throw new Error(`Project "${project.name}" names "${unknownLead}" as a lead, but they are not in its people.`)
  }

  // A project's leads come first in their group; everyone else keeps the
  // order they are listed in.
  const people = project.people
    .map(slug => resolvePerson(slug, project.name, project.leads))
    .sort((a, b) => Number(b.isLead) - Number(a.isLead))

  return {
    core: people.filter(person => !person.isCollaborator && !person.isAlumni),
    collaborators: people.filter(person => person.isCollaborator),
    past: people.filter(person => person.isAlumni),
  }
}

/**
 * A project's `related` slugs, plus every project that lists it, so naming
 * the connection on either side shows it on both pages. An unknown slug fails
 * the build, like an unknown person does.
 */
const resolveRelated = (project) => {
  const slugs = new Set([
    ...(project.related || []),
    ...projectEntries.filter(other => other.related?.includes(project.slug)).map(other => other.slug),
  ])

  return [...slugs].map(slug => {
    const other = projectEntries.find(entry => entry.slug === slug)
    if (!other) {
      throw new Error(`Project "${project.name}" lists an unknown related project: "${slug}".`)
    }
    return { slug: other.slug, name: other.name, tagline: other.tagline, link: `/projects/${other.slug}` }
  })
}

/** A project's `posters` slugs; an unknown slug fails the build. */
const resolvePosters = (project) =>
  (project.posters || []).map(slug => {
    const poster = postersBySlug[slug]
    if (!poster) {
      throw new Error(`Project "${project.name}" lists an unknown poster: "${slug}". Add it to posterItems in data/publications or fix the slug.`)
    }
    return poster
  })

export const projects = projectEntries.map(project => ({
  ...project,
  people: resolvePeople(project),
  relatedProjects: resolveRelated(project),
  posters: resolvePosters(project),
  link: `/projects/${project.slug}`,
}))

export const projectsBySlug = Object.fromEntries(
  projects.map(project => [project.slug, project])
)

/** Each theme with its projects and smaller tools, in listed order. */
export const projectThemes = themeEntries.map(theme => ({
  ...theme,
  projects: projects.filter(project => project.theme === theme.key),
  tools: otherTools.flatMap(group => group.items).filter(tool => tool.theme === theme.key),
}))

// Fail at build time rather than quietly dropping something from the page.
for (const { name, theme } of [...projects, ...otherTools.flatMap(group => group.items)]) {
  if (!themeEntries.some(({ key }) => key === theme)) {
    throw new Error(`"${name}" has an unknown theme: "${theme}". Use a key from themeEntries.`)
  }
}

/** The projects a team member is listed on, in project order; empty if none. */
export const getMemberProjects = (memberSlug) =>
  projects.filter(({ people }) =>
    Object.values(people).flat().some(person => person.slug === memberSlug)
  )
