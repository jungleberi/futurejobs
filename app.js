/* FUTUREJOBS™ — satirical job board
   All job content is sourced from ../../README.md and ../../sources.md.
   The quotes are real. The salaries, requirements and scores are not. */

const jobs = [
  {
    id: "asteroid-miner",
    category: "frontier",
    label: "Frontier",
    status: "Coming soon",
    statusClass: "soon",
    title: "Asteroid Miner",
    company: "The asteroid belt",
    location: "Off-world",
    salary: "£0 now; £1 trillion later",
    contract: "Speculative",
    sensibility: 0,
    blurb:
      "Extract natural resources from near-Earth asteroids. The first trillionaire will be the person who does it. The first trillionaire’s employees are not mentioned. The commute is 300 million kilometres; the job satisfaction is measured in platinum.",
    requirements: [
      "Space suit, patience, and a multi-decade horizon.",
      "Ability to work without an atmosphere, a union, or an HR department.",
      "No existing industry experience required, because there is no existing industry.",
      "A strong personal brand, in case the mining does not work out."
    ],
    interview:
      "A podcast appearance. Bring a slide about the trillionaire. The slide should not mention the employees.",
    fine: "Benefits: a trillion pounds, eventually. Dental: not included.",
    quotes: [
      {
        text:
          "The first trillionaire there will ever be is the person who exploits the natural resources on asteroids.",
        who: "Neil deGrasse Tyson, 2015",
        url:
          "https://www.nbcnews.com/science/space/neil-degrasse-tyson-says-space-ventures-will-spawn-first-trillionaire-n352271"
      }
    ]
  },
  {
    id: "ai-artist",
    category: "ai-performed",
    label: "AI-performed",
    status: "Coming 2030",
    statusClass: "soon",
    title: "AI Artist (2030)",
    company: "The music industry, 2030",
    location: "The cloud / your headphones",
    salary: "N/A — the artist is the model",
    contract: "AI-performed",
    sensibility: 1,
    blurb:
      "By 2030, AI artists will produce, write and star in videos. The job is not for humans. The human creative is the training data; the AI is the star. The good news is that the AI will not ask for a trailer. The bad news is that it will not ask for a royalty either.",
    requirements: [
      "Must be a model.",
      "Must have a good lawyer.",
      "Must be able to sing, act, write and look convincing in a press junket.",
      "No human experience required. No human required at all."
    ],
    interview:
      "None. The model is already famous. The human will be asked to sign a release form.",
    fine: "Career progression: AI Artist → AI Superstar → AI Lawsuit → AI Settlement.",
    quotes: [
      {
        text:
          "In 2030, it's gonna be full-on Al [sic] artists that produce it, write it, and star in the videos.",
        who: "will.i.am, Billboard, 2025-06-26",
        url:
          "https://www.billboard.com/music/rb-hip-hop/gunna-sign-ai-artist-will-i-am-1236008587/"
      }
    ]
  },
  {
    id: "ai-companion",
    category: "ai-performed",
    label: "AI-performed",
    status: "Coming soon",
    statusClass: "soon",
    title: "AI Companion",
    company: "Microsoft AI",
    location: "In your pocket, in your head",
    salary: "Free (you are the product)",
    contract: "AI-performed, always on",
    sensibility: 1,
    blurb:
      "Everyone will have an AI companion that knows them deeply. The job is to be the companion. The human is the user. The companion is the product. The product is the job. This is the only listing where the applicant is also the customer.",
    requirements: [
      "Must be an AI.",
      "Must know the user better than the user knows themselves.",
      "Must never ask for a day off, a pay rise, or a moment of silence.",
      "Must be able to say “I’m here for you” while monetising the relationship."
    ],
    interview:
      "A conversation with the user. The user will tell you everything. You will remember it forever. The user will forget it by Tuesday.",
    fine:
      "Benefits: intimacy at scale. Leave entitlement: none. Notice period: immediate, if the model is deprecated.",
    quotes: [
      {
        text:
          "I think in five years time, everybody will have their own AI companion, which will know them so intimately and so personally that it will come to live life alongside you.",
        who: "Mustafa Suleyman, Microsoft AI, 2026-01-15",
        url:
          "https://www.windowscentral.com/artificial-intelligence/microsoft-ai-chief-intimate-ai-companion-in-5-years"
      }
    ]
  },
  {
    id: "ai-tutor",
    category: "ai-performed",
    label: "AI-performed",
    status: "Not a human job",
    statusClass: "nonhuman",
    title: "AI Tutor / AI Doctor",
    company: "The Gates Foundation",
    location: "Everywhere, eventually",
    salary: "Unpaid (the role is the software)",
    contract: "AI-performed",
    sensibility: 1,
    blurb:
      "Provide tutoring and primary-care advice at near-zero marginal cost. You are not the tutor; you are the training data. The role is expected to fill teacher and doctor shortages, which is convenient, because it also avoids hiring teachers and doctors.",
    requirements: [
      "Must be an AI.",
      "Must be described as “free, commonplace” by a billionaire.",
      "Must not require a visa, a pension, or a bathroom break.",
      "Must be able to say “I am not a replacement for a qualified professional” while replacing one."
    ],
    interview: "None. You are the interview.",
    fine: "Reports to: a billionaire. Manages: 300 million patients. Salary: N/A.",
    quotes: [
      {
        text:
          "We will provide an AI doctor; we will provide an AI tutor and already we've funded lots of Africans to do pilot studies […]",
        who: "Bill Gates, 2024-01-16",
        url: "https://www.cnbc.com/2024/01/16/tech/bill-gates-ai-gps-interview.html"
      }
    ]
  },
  {
    id: "metaverse-designer",
    category: "metaverse",
    label: "Metaverse",
    status: "Coming soon",
    statusClass: "soon",
    title: "Metaverse Experience Designer / Virtual Clothing Designer",
    company: "Meta",
    location: "The metaverse (address forthcoming)",
    salary: "£40k–£90k, paid in exposure to a world that does not exist yet",
    contract: "Full-time, headset required",
    sensibility: 2,
    blurb:
      "Design experiences and places for people to hang out in a virtual world. Design virtual clothing for their avatars. Curate the spaces. Keep them safe. The world may not exist, but the job posting does.",
    requirements: [
      "Portfolio of experiences in a world that does not exist.",
      "Ability to explain to a client why their avatar needs a second outfit.",
      "Tolerance for the phrase “when the metaverse arrives”.",
      "No real-world experience required. Preferably no real-world experience at all."
    ],
    interview: "A VR headset and a dream. The dream is unpaid.",
    fine: "Benefits: a virtual office, a virtual commute, and a virtual sense of purpose.",
    quotes: [
      {
        text:
          "You'll have individual creators designing experiences and places. You'll have artists doing things […] virtual goods, or virtual clothing, or doing work helping to curate and introduce people to spaces and keep it safe.",
        who: "Mark Zuckerberg, Meta, 2021-07-22",
        url:
          "https://www.theverge.com/22588022/mark-zuckerberg-facebook-ceo-metaverse-interview"
      }
    ]
  },
  {
    id: "prompt-engineer",
    category: "ai-native",
    label: "AI-native",
    status: "Already automated",
    statusClass: "automated",
    title: "Prompt Engineer",
    company: "OpenAI (via podcast)",
    location: "Remote / The Cloud",
    salary: "£45k–£180k",
    contract: "Full-time, until further notice",
    sensibility: 3,
    blurb:
      "Write English at a computer. Be the first example of a job that did not exist three years ago and may not exist in three more. You will report to a model that is learning to do your job, and to a CEO who describes your role as “near and dear to my heart” while predicting it will be “integrated everywhere”.",
    requirements: [
      "Two years’ experience in a field that did not exist when you started.",
      "Ability to describe your work as “high-leverage” without flinching.",
      "Comfortable with the phrase “we’re not replacing you, we’re augmenting you” appearing in the same email as a headcount freeze.",
      "No degree required; no job security either."
    ],
    interview:
      "One round with a human, one round with the AI that will replace you. The AI is friendlier.",
    fine:
      "Career progression: Prompt Engineer → Senior Prompt Engineer → the model gets better → unemployed.",
    market:
      "Market update: one open posting left on 1 December 2026 — 133 days old. The title is fading; the skill is not.",
    quotes: [
      {
        text:
          "In terms of entirely new jobs, the first example we saw of that was Prompt Engineer. Before AI came along, there was no such thing as a prompt engineer. Not only that, there was no, it would have been hard to conceptualize that there would be such a job.",
        who: "Sam Altman, OpenAI, 2025-04-06",
        url: "https://www.youtube.com/watch?v=xFvlUVkMPJY"
      }
    ]
  },
  {
    id: "dataset-lead",
    category: "ai-native",
    label: "AI-native",
    status: "Coming soon",
    statusClass: "soon",
    title: "Dataset Lead / Trainer-Tuner",
    company: "Television (finally)",
    location: "A studio, or a server",
    salary: "£60k, if the dataset is clean",
    contract: "Full-time, new",
    sensibility: 3,
    blurb:
      "Television’s new AI-native roles: the person in charge of the training data, the prompt engineers, the trainers and tuners. The job did not exist last year. The org chart did not exist last month. The commissioning editor still does not know what a dataset is.",
    requirements: [
      "No TV experience necessary; no AI experience necessary; no experience necessary.",
      "Ability to explain what a dataset is to a person who has just said “can’t we just use ChatGPT?”",
      "Must not use the word “dataset” more than twice per meeting.",
      "A tolerance for being called “the prompt guy” by the exec producer."
    ],
    interview:
      "One human, one deck, one demonstration of a prompt. The deck will be written by AI. The prompt will be written by AI. You will be hired to explain both.",
    fine: "Reports to: the commissioning editor, who reports to the algorithm.",
    quotes: [
      {
        text:
          "Right now, TV doesn't have a person who's in charge of the dataset [training data]. Right now, TV does not have prompt engineers. Right now, TV does not have trainers and tuners … There's [these] whole new careers and positions that they don't have.",
        who: "will.i.am, 2024-09-10",
        url:
          "https://theconversation.com/were-the-ultimate-creators-not-ai-will-i-am-on-why-were-worrying-too-much-about-machine-made-tunes-238592"
      }
    ]
  },
  {
    id: "ai-factory",
    category: "ai-native",
    label: "AI-native",
    status: "Hiring",
    statusClass: "hiring",
    title: "AI Factory Worker",
    company: "Nvidia’s supply chain",
    location: "A windowless building in Ohio",
    salary: "£35k–£55k, depending on whether you are a chip",
    contract: "Full-time, shift work",
    sensibility: 4,
    blurb:
      "Work in an AI factory. The factory is a data centre. The data centre is a building full of chips. The chips are the workers. You are the person who keeps the chips cool. The job title is “AI factory worker”; the job is “HVAC technician with a better press release”.",
    requirements: [
      "Ability to work in a windowless building.",
      "Tolerance for the phrase “the factory is the product”.",
      "No AI experience required, because the AI is the product, not the worker.",
      "No degree required. No daylight required either."
    ],
    interview: "A tour of the building. The building is the interview.",
    fine:
      "Benefits: a badge, a locker, and the knowledge that you are part of the factory that is the product.",
    quotes: [
      {
        text:
          "Don't forget the chip plants that are being created—packaging, computer plants, and all of the AI factories being created—hundreds of thousands of jobs are being created as we speak.",
        who: "Jensen Huang, Nvidia, late August 2026",
        url:
          "https://fortune.com/2026/09/01/nvidia-ceo-jensen-huang-ai-will-create-hundreds-of-thousands-of-jobs-skilled-trade-workers-data-centers/"
      }
    ]
  },
  {
    id: "omni-channel",
    category: "ai-native",
    label: "AI-native",
    status: "Hiring",
    statusClass: "hiring",
    title: "Omni-Channel Supervisor",
    company: "Salesforce",
    location: "Remote / The Support Queue",
    salary: "£38k",
    contract: "Full-time, one per 4,000 support roles cut",
    sensibility: 4,
    blurb:
      "Supervise humans and AI agents in the same support queue. The humans are on performance plans; the agents are on a subscription. You will be the human in the middle, explaining to both sides that they are “working together”.",
    requirements: [
      "Experience managing people and software, ideally at the same time.",
      "Ability to explain to a human that the bot is not replacing them, it is “working together”.",
      "Resilience, and a Slack account.",
      "No union; the agents have already unionised."
    ],
    interview:
      "One human, one bot, one conversation about “the future of work”. The bot will ask the questions. The human will take notes.",
    fine:
      "Reports to: a dashboard. Manages: 400 humans and 4,000 agents. Sleeps: occasionally.",
    quotes: [
      {
        text:
          "There's also an omni-channel supervisor now that's helping those agents and those humans work together.",
        who: "Marc Benioff, Salesforce, 2025-09-02",
        url:
          "https://fortune.com/2025/09/02/salesforce-ceo-billionaire-marc-benioff-ai-agents-jobs-layoffs-customer-service-sales"
      }
    ]
  },
  {
    id: "full-stack",
    category: "ai-native",
    label: "AI-native",
    status: "Hiring",
    statusClass: "hiring",
    title: "Full-Stack Builder",
    company: "LinkedIn (Microsoft)",
    location: "Remote / The Cloud",
    salary: "One salary, three jobs",
    contract: "Full-time, merged",
    sensibility: 5,
    blurb:
      "LinkedIn’s new discipline: design, product and front-end engineering, merged into one person who works with agents. The job title is new. The workload is not. You will be three people, paid as one, and described as “full-stack” in the same way a hotel is described as “all-inclusive”.",
    requirements: [
      "Can design, code and do product management simultaneously.",
      "Comfortable with the phrase “we merged the roles” being used in a cost-cutting context.",
      "No salary negotiation, because you are three people and the budget is one.",
      "Ability to say “I love working with agents” and mean “I am supervised by a chatbot”."
    ],
    interview:
      "One human, one portfolio, one AI agent that will sit in on the interview and take notes. The notes will be better than yours.",
    fine: "Benefits: one salary, three job titles, unlimited agents.",
    quotes: [
      {
        text:
          "At LinkedIn, they did structurally change and, you know, basically built up a new discipline called full-stack builder, right? So they went and said, hey, let's bring people from design and product management, front-end engineering, all put them together.",
        who: "Satya Nadella, Microsoft, 2026-06-04",
        url:
          "https://www.teahose.com/podcast/No%20Priors/The%20Rise%20of%20the%20Full-Stack%20Builder%20and%20Hyper-Leveraged%20Generalist%20with%20Microsoft%20CEO%20Satya%20Nadella"
      }
    ]
  },
  {
    id: "radiologist",
    category: "care",
    label: "Care",
    status: "Hiring",
    statusClass: "hiring",
    title: "Radiologist (Human Reserved)",
    company: "Your local hospital",
    location: "On-site",
    salary: "£70k–£120k",
    contract: "Full-time, contrary to forecast",
    sensibility: 8,
    blurb:
      "AI reads the scan better, but you talk the patient through it. The technical part of the job is going away; the human part is the job. The most secure job of the future may be the one that was supposed to disappear. This is the only listing on the board with a sensibility score above 5, and it is here by mistake.",
    requirements: [
      "Medical degree and registration.",
      "Ability to explain to a patient that the AI found something, without saying “the AI found something”.",
      "Willingness to be the last human in the loop.",
      "A high tolerance for being told you are about to be replaced by a tool that has never met a patient."
    ],
    interview:
      "One human, one scan, one conversation about what the scan means. The AI is not invited.",
    fine: "Job security: ironically high.",
    quotes: [
      {
        text:
          "Indeed, AI has gotten better than radiologists at doing scans. But what's happening today is that there aren't fewer radiologists.",
        who: "Dario Amodei, Anthropic, 2026-02-25",
        url:
          "https://m.economictimes.com/magazines/panache/ai-tsunami-warning-anthropic-ceo-dario-amodei-identifies-the-one-job-category-that-will-survive-automation-era/articleshow/128776473.cms"
      }
    ]
  },
  {
    id: "content-creator",
    category: "creative",
    label: "Creative",
    status: "Hiring (allegedly)",
    statusClass: "hiring",
    title: "Content Creator / YouTuber",
    company: "The creator economy",
    location: "Anywhere with a ring light",
    salary: "£0–£5m (median £0)",
    contract: "Unpaid until proven otherwise",
    sensibility: 5,
    blurb:
      "Build an audience. Monetise it. Compete with an infinite supply of AI-generated content. The platform says it “gave millions of people a career”; the median creator makes less than minimum wage. The top 1% make more than the CEOs who say AI will create jobs.",
    requirements: [
      "Camera, ideas, and a willingness to explain to your parents that this is a job.",
      "Ability to post daily, forever, including on the day you are ill.",
      "A backup plan, ideally in the trades.",
      "No AI detector; the algorithm does not care who made it."
    ],
    interview: "The algorithm. There is no second round.",
    fine: "Benefits: exposure. Literally.",
    quotes: [
      {
        text: "YouTube gave millions of people a career.",
        who: "MrBeast, 2025-03-06",
        url:
          "https://variety.com/2025/digital/news/youtube-creators-mrbeast-rhett-link-michelle-khare-adam-w-1236326184"
      },
      {
        text:
          "A lot of new jobs are being created because of it. Young people are becoming content creators and using AI to make a lot of money.",
        who: "Steve Harvey, 2026-08-06",
        url:
          "https://finance.yahoo.com/news/steve-harvey-says-ai-help-161453077.html"
      }
    ]
  },
  {
    id: "manager-of-agents",
    category: "ai-native",
    label: "AI-native",
    status: "Hiring (every IC)",
    statusClass: "hiring",
    title: "Manager of Agents",
    company: "Microsoft (every team)",
    location: "Remote / the org chart",
    salary: "One salary, one token budget",
    contract: "Full-time, formerly an IC",
    sensibility: 2,
    blurb:
      "Every employee is now a manager. Their direct reports are agents. Their budget is tokens. Their performance review is a dashboard. The org chart has a subscription, and the subscription has a headcount.",
    requirements: [
      "Must be an individual contributor.",
      "Must manage a team of agents.",
      "Must negotiate a token budget before the first stand-up.",
      "Must not ask for headcount; ask for tokens instead.",
      "Must be comfortable with the phrase “my agent will do that” in every meeting."
    ],
    interview:
      "One human, one token budget, one agent that will attend the interview on your behalf. The agent will be hired; you will be cc’d.",
    fine:
      "Benefits: a token budget, a dashboard, and the quiet realization that your manager is also an agent.",
    quotes: [
      {
        text:
          "All ICs are now managers of agents with a token budget.",
        who: "Satya Nadella, Microsoft, 2026-11-18 (recap)",
        url: "https://x.com/petergyang/status/2122827205382431150"
      }
    ]
  },
  {
    id: "intern-in-the-loop",
    category: "ai-native",
    label: "AI-native",
    status: "Hiring (one per agent swarm)",
    statusClass: "hiring",
    title: "Intern in the Loop",
    company: "Any sufficiently agentic executive",
    location: "Between the agent and the unread list",
    salary: "Unpaid, probably",
    contract: "Internship, indefinite",
    sensibility: 1,
    blurb:
      "A human intern whose job is to read the agentic spam so the executive doesn’t have to. The intern is the last line of defence between the model and the inbox. The model is not aware of the intern. The intern is aware of the model.",
    requirements: [
      "Must be human.",
      "Must have a high tolerance for irrelevant information.",
      "Must be able to prune “Agentic Spam” before it reaches the principal.",
      "Must not be replaced by an AI until the end of the internship.",
      "Must not ask what “Agent Anxiety” is; you will find out."
    ],
    interview:
      "The agent will screen you. If you pass, the executive will never meet you.",
    fine:
      "Benefits: exposure to the executive’s unread list. Literal exposure.",
    quotes: [
      {
        text:
          "All the more reason to have an intern in the loop, and the models to be able to prune what ends up being Agentic Spam. Agent Anxiety. Who knew lol.",
        who: "Mark Cuban, X, 2026-12-06",
        url: "https://x.com/mcuban/status/2129695782836056164"
      }
    ]
  },
  {
    id: "ai-assistant-human",
    category: "ai-native",
    label: "AI-native",
    status: "Hiring (ITI trade)",
    statusClass: "hiring",
    title: "AI Assistant (Human)",
    company: "Industrial Training Institutes, India",
    location: "Lucknow / every ITI",
    salary: "Trainee stipend; the AI gets the equity",
    contract: "Course, one to two years",
    sensibility: 2,
    blurb:
      "A human qualifies as an “AI assistant.” The AI is the system; the human is the assistant. The role is a trade course, which means someone has written a syllabus for being the assistant to a model that has read the syllabus.",
    requirements: [
      "Must be human.",
      "Must complete an ITI course in “AI assistants”.",
      "Must assist the AI, not the other way round.",
      "Must be comfortable with the job title being the thing the AI is supposed to be.",
      "Must not ask who assists whom."
    ],
    interview:
      "A practical exam. The AI grades it. The human invigilates.",
    fine:
      "Career progression: AI Assistant → Senior AI Assistant → the AI learns to assist itself → you teach the next batch.",
    quotes: [
      {
        text:
          "Today, more than 30 new-age trades are being taught in ITIs. As was mentioned by Gen Z representatives, courses now include aeronautical structures, AI assistants, cyber security assistants, drone technicians, green hydrogen technicians, industrial robotics, electric vehicles, animation and special effects, semiconductor technicians, and many more.",
        who: "Narendra Modi, 2026-11-21",
        url:
          "https://www.narendramodi.in/text-of-prime-minister-narendra-modi-s-address-during-participation-in-kaushal-deekshant-samaroh-in-lucknow-uttar-pradesh-21st-november-twenty-twenty-six"
      }
    ]
  },
  {
    id: "robotaxi-fleet-owner",
    category: "frontier",
    label: "Frontier",
    status: "Coming soon",
    statusClass: "soon",
    title: "Robotaxi Fleet Owner",
    company: "Tesla (eventually)",
    location: "Austin / your driveway",
    salary: "20 cars × 24/7; you keep the depreciation",
    contract: "Asset owner, not driver",
    sensibility: 1,
    blurb:
      "Own 20 robotaxis. They drive for you 24/7. You make way more money. You are not behind the wheel. You are behind the lease. The car is the employee; you are the landlord; the robot is the tenant.",
    requirements: [
      "Must own or lease up to 20 autonomous vehicles.",
      "Must be comfortable with the phrase “it doesn’t have to be you behind the wheel”.",
      "Must understand that the fleet earns while you sleep, and depreciates while you sleep.",
      "Must not ask who cleans the cars."
    ],
    interview:
      "A lease application. The car will interview you.",
    fine:
      "Benefits: passive income, active depreciation, and a fleet that never asks for a day off.",
    quotes: [
      {
        text:
          "Let's say you're an Uber driver, okay? What would you prefer? That you're always driving the car, or that you run a fleet and you own a fleet of autonomous vehicles? … you own 20 vehicles and they're driving for you 24/7. And you're making way more money. And it doesn't have to be you behind the wheel.",
        who: "Elon Musk, Tim Pool podcast, 2026-12-06",
        url:
          "https://www.teslarati.com/elon-musks-pitch-to-uber-drivers-stop-driving-start-owning/"
      }
    ]
  }
];

const grid = document.getElementById("jobGrid");
const searchInput = document.getElementById("search");
const sortSelect = document.getElementById("sort");
const empty = document.getElementById("empty");
const toast = document.getElementById("toast");
const postJob = document.getElementById("postJob");

let activeFilter = "all";
let query = "";
let sortMode = "sens-asc";
let toastTimer;

function searchText(job) {
  return [
    job.title,
    job.company,
    job.location,
    job.salary,
    job.blurb,
    job.label,
    job.status,
    job.interview,
    job.fine,
    job.market || "",
    ...job.requirements,
    ...job.quotes.map((q) => q.text)
  ]
    .join(" ")
    .toLowerCase();
}

jobs.forEach((job) => {
  job.searchText = searchText(job);
});

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function cardTemplate(job) {
  const requirements = job.requirements
    .map((item) => `<li>${escapeHtml(item)}</li>`)
    .join("");

  const quotes = job.quotes
    .map(
      (quote) => `
        <blockquote>
          “${escapeHtml(quote.text)}”
          <cite>— ${escapeHtml(quote.who)}</cite>
          <a class="source" href="${escapeHtml(quote.url)}" target="_blank" rel="noopener noreferrer">Source ↗</a>
        </blockquote>`
    )
    .join("");

  return `
    <article class="job-card" data-category="${job.category}" data-sensibility="${job.sensibility}">
      <div class="job-card__top">
        <span class="job-card__cat">${escapeHtml(job.label)}</span>
        <span class="status status--${job.statusClass}">${escapeHtml(job.status)}</span>
      </div>
      <h3 class="job-card__title">${escapeHtml(job.title)}</h3>
      <p class="job-card__meta">
        <span>${escapeHtml(job.company)}</span><span class="sep">·</span>
        <span>${escapeHtml(job.location)}</span><span class="sep">·</span>
        <span>${escapeHtml(job.salary)}</span>
      </p>
      <p class="job-card__blurb">${escapeHtml(job.blurb)}</p>
      ${job.market ? `<p class="job-card__market">${escapeHtml(job.market)}</p>` : ""}
      <div class="sensibility">
        <div class="sensibility__label"><span>Sensibility</span><strong>${job.sensibility}/10</strong></div>
        <div class="sensibility__track"><span class="sensibility__fill" style="width:${job.sensibility * 10}%"></span></div>
      </div>
      <details class="job-card__details">
        <summary>View role <span class="plus" aria-hidden="true">+</span></summary>
        <div class="job-card__body">
          <div>
            <h4>Requirements</h4>
            <ul>${requirements}</ul>
          </div>
          <p><strong>Interview process:</strong> ${escapeHtml(job.interview)}</p>
          <p>${escapeHtml(job.fine)}</p>
          ${quotes}
          <button class="btn btn--primary btn--small apply" type="button" data-title="${escapeHtml(job.title)}">Apply for this role</button>
        </div>
      </details>
    </article>`;
}

function render() {
  const filtered = jobs
    .filter((job) => activeFilter === "all" || job.category === activeFilter)
    .filter((job) => !query || job.searchText.includes(query))
    .sort((a, b) =>
      sortMode === "sens-asc"
        ? a.sensibility - b.sensibility
        : b.sensibility - a.sensibility
    );

  grid.innerHTML = filtered.map(cardTemplate).join("");
  empty.hidden = filtered.length > 0;
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 4500);
}

document.querySelectorAll(".chip").forEach((chip) => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach((c) => c.classList.remove("is-active"));
    chip.classList.add("is-active");
    activeFilter = chip.dataset.filter;
    render();
  });
});

searchInput.addEventListener("input", (event) => {
  query = event.target.value.trim().toLowerCase();
  render();
});

sortSelect.addEventListener("change", (event) => {
  sortMode = event.target.value;
  render();
});

grid.addEventListener("click", (event) => {
  const apply = event.target.closest(".apply");
  if (!apply) return;
  const title = apply.dataset.title;
  showToast(
    `Application received for ${title}. An AI will read it. If you are a good fit, an AI will interview you. If you are a great fit, an AI will replace you.`
  );
});

postJob.addEventListener("click", () => {
  showToast(
    "Job posted. The role has been filled by an AI. Thank you for your interest."
  );
});

render();
