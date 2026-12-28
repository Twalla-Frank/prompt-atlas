import React, { useState, useEffect } from "react";
import "./App.css";
import "./features.css";
import "./extras.css";

const categories = [
  "All",
  "Personal Growth",
  "Learning",
  "Creativity",
  "Career",
  "Business",
  "Technology",
  "Writing",
  "Productivity",
  "Relationships",
  "Wellbeing"
];
const prompts = [
  { id: 1, title: "Master a New Skill", category: "Learning", description: "Build a structured learning journey for any skill.", prompt: "Act as an expert learning coach. Help me master [SKILL]. Create a progressive learning roadmap with essential concepts, practical exercises, resources, milestones and ways to measure my progress." },
  { id: 2, title: "Discover Your Potential", category: "Personal Growth", description: "Explore your strengths and unlock your potential.", prompt: "Act as a personal development strategist. Help me identify my strengths, weaknesses, opportunities and unexplored potential. Ask thoughtful questions and develop an actionable growth plan." },
  { id: 3, title: "Generate Creative Ideas", category: "Creativity", description: "Transform ordinary thoughts into original ideas.", prompt: "Act as a creative thinking partner. Generate original and unconventional ideas around [TOPIC]. Explain the value of each idea and suggest practical ways to develop it." },
  { id: 4, title: "Build a Career Roadmap", category: "Career", description: "Plan your professional growth strategically.", prompt: "Act as a career strategist. Help me build a career roadmap based on my interests, strengths and ambitions. Identify skills, opportunities, milestones and practical next steps." },
  { id: 5, title: "Develop a Business Idea", category: "Business", description: "Turn a promising idea into a business plan.", prompt: "Act as a business strategist. Evaluate my business idea: [IDEA]. Identify the target audience, customer problems, value proposition, revenue model, risks and a low-cost validation strategy." },
  { id: 6, title: "Understand Complex Technology", category: "Technology", description: "Make difficult technical concepts easier to understand.", prompt: "Act as an experienced technology educator. Explain [TECHNOLOGY] from fundamental principles to advanced applications. Use examples, practical demonstrations and a progressive learning path." },
  { id: 7, title: "Write With Clarity", category: "Writing", description: "Improve your communication and writing.", prompt: "Act as a professional writing editor. Help me communicate [IDEA] clearly and persuasively. Improve structure, vocabulary, clarity and flow while preserving my intended meaning." },
  { id: 8, title: "Design Your Productivity System", category: "Productivity", description: "Build a practical system for managing your time.", prompt: "Act as a productivity strategist. Design a realistic productivity system around my goals, responsibilities and available time. Include priorities, routines and progress tracking." },
  { id: 9, title: "Understand Human Behaviour", category: "Relationships", description: "Explore communication and human behaviour.", prompt: "Act as a communication coach. Help me understand [SITUATION]. Explore different perspectives, communication patterns and constructive ways to respond." },
  { id: 10, title: "Create a Balanced Lifestyle", category: "Wellbeing", description: "Build sustainable everyday wellbeing habits.", prompt: "Act as a general wellbeing coach. Help me develop sustainable habits for a balanced lifestyle, including rest, movement, personal organisation and reflection." },
  { id: 11, title: "Build Unshakeable Confidence", category: "Personal Growth", description: "Develop confidence through practical daily actions.", prompt: "Act as a confidence coach. Help me build genuine confidence through practical exercises, self-awareness and measurable weekly challenges." },
  { id: 12, title: "Learn Faster and Smarter", category: "Learning", description: "Create a personalised learning system.", prompt: "Act as a learning scientist. Design a study system using active recall, spaced repetition and focused practice for [SUBJECT]." },
  { id: 13, title: "Create a Brand Identity", category: "Creativity", description: "Develop a distinctive and memorable brand.", prompt: "Act as a brand strategist. Develop a brand identity for [BUSINESS], including positioning, personality, audience and messaging." },
  { id: 14, title: "Prepare for a Job Interview", category: "Career", description: "Practise interviews and communicate your value.", prompt: "Act as an experienced hiring manager. Prepare me for an interview for [ROLE], with realistic questions and strong answer frameworks." },
  { id: 15, title: "Find a Business Opportunity", category: "Business", description: "Identify customer problems worth solving.", prompt: "Act as a market research strategist. Identify business opportunities around [INDUSTRY], evaluating customer demand, competition and startup costs." },
  { id: 16, title: "Understand Artificial Intelligence", category: "Technology", description: "Explore AI concepts and real-world applications.", prompt: "Act as an AI educator. Explain [AI TOPIC] using simple language, examples, applications and practical projects." },
  { id: 17, title: "Write a Compelling Story", category: "Writing", description: "Turn an idea into an engaging story.", prompt: "Act as a professional storyteller. Develop a story about [IDEA], with compelling characters, conflict and a memorable ending." },
  { id: 18, title: "Plan Your Perfect Week", category: "Productivity", description: "Organise priorities and make time count.", prompt: "Act as a productivity coach. Build a realistic weekly schedule around my responsibilities, priorities and goals." },
  { id: 19, title: "Master Difficult Conversations", category: "Relationships", description: "Communicate calmly through challenging situations.", prompt: "Act as a communication specialist. Help me prepare for a difficult conversation about [SITUATION], with respectful talking points and constructive responses." },
  { id: 20, title: "Build Better Daily Habits", category: "Wellbeing", description: "Create sustainable routines that support your goals.", prompt: "Act as a habit-building coach. Help me create a realistic daily routine around [GOAL], with small actions and progress tracking." },
  { id: 21, title: "Create a Winning Marketing Plan", category: "Business", description: "Build a practical strategy to attract customers.", prompt: "Act as a marketing strategist. Create a marketing plan for [BUSINESS], including target audience, positioning, channels, content ideas and measurable goals." },
  { id: 22, title: "Develop Public Speaking Skills", category: "Personal Growth", description: "Speak confidently and communicate clearly.", prompt: "Act as a public speaking coach. Help me prepare a presentation about [TOPIC], improve my delivery and overcome nervousness with practical exercises." },
  { id: 23, title: "Master a New Language", category: "Learning", description: "Build a structured language-learning routine.", prompt: "Act as a language tutor. Create a practical learning plan for [LANGUAGE] based on my current level, daily study time and goals." },
  { id: 24, title: "Design an Engaging Social Media Strategy", category: "Creativity", description: "Create content that attracts and engages an audience.", prompt: "Act as a social media strategist. Build a content strategy for [PLATFORM] and [NICHE], including content pillars, post ideas and an achievable publishing schedule." },
  { id: 25, title: "Build a Strong Professional CV", category: "Career", description: "Present your experience and skills effectively.", prompt: "Act as a professional CV writer. Help me create a compelling CV for [ROLE], highlighting my experience, skills and achievements." },
  { id: 26, title: "Launch a Digital Product", category: "Business", description: "Turn your knowledge into a product people can buy.", prompt: "Act as a digital business consultant. Help me develop and launch a digital product based on [SKILL OR IDEA], including product format, audience, pricing and launch strategy." },
  { id: 27, title: "Understand Coding Step by Step", category: "Technology", description: "Learn programming through practical projects.", prompt: "Act as a patient programming tutor. Teach me [PROGRAMMING LANGUAGE] from my current level using simple explanations, practical examples and progressively challenging projects." },
  { id: 28, title: "Write Persuasive Content", category: "Writing", description: "Make your writing clearer and more convincing.", prompt: "Act as a persuasive copywriter. Help me write compelling content for [PURPOSE], using a clear message, engaging opening and strong call to action." },
  { id: 29, title: "Organise and Simplify Your Life", category: "Productivity", description: "Reduce clutter and create better systems.", prompt: "Act as an organisation coach. Help me simplify my tasks, digital workspace and daily responsibilities with practical systems I can maintain." },
  { id: 30, title: "Improve Your Emotional Intelligence", category: "Relationships", description: "Understand emotions and respond thoughtfully.", prompt: "Act as an emotional intelligence coach. Help me improve self-awareness, empathy and emotional regulation through realistic scenarios and practical exercises." },
  { id: 31, title: "Start an Online Business", category: "Business", description: "Build an online business from the ground up.", prompt: "Act as an online business mentor. Help me start an online business with limited resources, including choosing a business model, finding customers and creating a launch plan." },
  { id: 32, title: "Create Amazing AI Images", category: "Creativity", description: "Turn creative ideas into detailed image prompts.", prompt: "Act as an expert AI image prompt designer. Transform my idea into a detailed visual prompt covering subject, composition, lighting, colours, atmosphere and style." },
  { id: 33, title: "Build a Personal Brand", category: "Career", description: "Become recognisable and trusted in your field.", prompt: "Act as a personal branding strategist. Help me build a memorable personal brand around [SKILL OR INTEREST], including positioning, audience and content strategy." },
  { id: 34, title: "Analyse Any Complex Topic", category: "Learning", description: "Break difficult subjects into understandable ideas.", prompt: "Act as an expert educator. Break down [TOPIC] into simple concepts, practical examples, key lessons and questions that test my understanding." },
  { id: 35, title: "Create a Professional Website", category: "Technology", description: "Plan and build a website for your idea.", prompt: "Act as a senior web developer and UX designer. Help me build a professional website for [PROJECT], including structure, design, functionality and step-by-step implementation." },
  { id: 36, title: "Become Financially Organised", category: "Personal Growth", description: "Develop healthier money-management habits.", prompt: "Act as a personal finance educator. Help me organise my income, expenses, savings goals and budget using practical steps appropriate to my circumstances." },
  { id: 37, title: "Generate Creative Business Ideas", category: "Business", description: "Discover ideas that solve real problems.", prompt: "Act as an innovation consultant. Generate practical business ideas based on [INTEREST OR SKILL], identifying customer problems, potential solutions and ways to validate demand." },
  { id: 38, title: "Write a Professional Email", category: "Writing", description: "Communicate clearly and professionally.", prompt: "Act as a professional business communication writer. Draft an email about [SUBJECT] with an appropriate tone, clear message and effective closing." },
  { id: 39, title: "Develop a Powerful Morning Routine", category: "Wellbeing", description: "Start each day with purpose and consistency.", prompt: "Act as a habit and productivity coach. Design a realistic morning routine around my schedule, energy levels and personal goals." },
  { id: 40, title: "Plan a Successful Project", category: "Productivity", description: "Turn an idea into an organised action plan.", prompt: "Act as an experienced project manager. Break [PROJECT] into milestones, tasks, deadlines, resources and measurable outcomes." },
  { id: 41, title: "Think More Critically", category: "Learning", description: "Improve reasoning and decision-making.", prompt: "Act as a critical thinking coach. Help me evaluate [QUESTION OR CLAIM] by examining evidence, assumptions, alternative explanations and logical conclusions." },
  { id: 42, title: "Build a Meaningful Life Vision", category: "Personal Growth", description: "Turn your long-term aspirations into practical goals.", prompt: "Act as a personal development coach. Help me define a meaningful life vision, identify my priorities and translate them into realistic goals and weekly actions." }
];

/* ---------- Category pictures and one-line descriptions ---------- */
const categoryMeta = {
  "Personal Growth": { q: "mountain,sunrise", tagline: "Know yourself and grow with intention" },
  "Learning": { q: "library,books", tagline: "Learn faster, remember more" },
  "Creativity": { q: "painting,art", tagline: "Ideas, stories and images that stand out" },
  "Career": { q: "office,professional", tagline: "CVs, interviews and your next move" },
  "Business": { q: "market,entrepreneur", tagline: "Plans, customers and smart decisions" },
  "Technology": { q: "technology,circuit", tagline: "Understand code, AI and the web" },
  "Writing": { q: "writing,pen", tagline: "Clear, persuasive words" },
  "Productivity": { q: "desk,planner", tagline: "Time, focus and better systems" },
  "Relationships": { q: "friends,conversation", tagline: "Communicate with empathy" },
  "Wellbeing": { q: "meditation,nature", tagline: "Habits for a balanced life" }
};

/* ---------- Background pictures: your originals + cities and places ---------- */
const places = [
  { name: "Kampala, Uganda", q: "kampala,uganda" },
  { name: "Nairobi, Kenya", q: "nairobi,skyline" },
  { name: "Cairo and the Pyramids, Egypt", q: "pyramids,giza" },
  { name: "Victoria Falls", q: "victoriafalls,waterfall" },
  { name: "Mount Kilimanjaro, Tanzania", q: "kilimanjaro,mountain" },
  { name: "Cape Town, South Africa", q: "capetown,tablemountain" },
  { name: "London, England", q: "london,skyline" },
  { name: "Paris, France", q: "paris,eiffeltower" },
  { name: "New York, USA", q: "newyork,skyline" },
  { name: "Dubai, UAE", q: "dubai,skyline" },
  { name: "Tokyo, Japan", q: "tokyo,city" },
  { name: "Taj Mahal, India", q: "tajmahal" },
  { name: "Sydney, Australia", q: "sydney,operahouse" },
  { name: "Rio de Janeiro, Brazil", q: "rio,christredeemer" }
];

const bgImages = [
  "https://picsum.photos/seed/atlas-peaks/1600/900",
  "https://picsum.photos/seed/atlas-coast/1600/900",
  "https://picsum.photos/seed/atlas-forest/1600/900",
  "https://picsum.photos/seed/atlas-city/1600/900",
  "https://picsum.photos/seed/atlas-desert/1600/900",
  "https://picsum.photos/seed/atlas-sky/1600/900",
  ...places.map((p, i) => `https://loremflickr.com/1600/900/${p.q}?lock=${i + 30}`)
];

// Names shown in the small caption (the first six pictures have no caption)
const bgNames = ["", "", "", "", "", "", ...places.map((p) => p.name)];

const thumb = (url) => url.replace("/1600/900", "/240/140");

const defaultSettings = {
  autoBg: true,
  interval: 20,
  dim: 0.6,
  theme: "dark",
  sort: "default",
  bg: 0
};

function loadSettings() {
  try {
    return {
      ...defaultSettings,
      ...JSON.parse(localStorage.getItem("prompt-atlas-settings") || "{}")
    };
  } catch {
    return defaultSettings;
  }
}

function readCategoryFromHash() {
  try {
    const h = decodeURIComponent(window.location.hash);
    return h.startsWith("#cat-") ? h.slice(5) : null;
  } catch {
    return null;
  }
}

/* ---------- Opinion generator: builds a long, structured prompt ---------- */
const purposes = {
  debate: {
    label: "Debate and argument",
    role: "a veteran debate coach and critical-thinking mentor",
    objective: "Help me defend this opinion in a real debate, and be honest about where it is weak.",
    deliverable: "A one-minute opening statement, three rebuttals to the strongest counter-arguments, and two questions to ask the other side."
  },
  essay: {
    label: "Essay or speech",
    role: "an experienced editor who coaches argumentative essays and speeches",
    objective: "Turn this opinion into a persuasive piece that respects the reader and answers objections.",
    deliverable: "A thesis sentence, an outline with one piece of evidence per section, and a full first draft of the introduction and conclusion."
  },
  business: {
    label: "Business decision",
    role: "a senior strategy advisor who has seen many businesses succeed and fail",
    objective: "Decide whether acting on this opinion is a good business move, and what to do about it.",
    deliverable: "A decision memo with a clear recommendation, the numbers I should collect first, and a small low-cost test I can run in 30 days."
  },
  learning: {
    label: "Learning and study",
    role: "a patient tutor who teaches by asking questions before giving answers",
    objective: "Use this opinion as a starting point to help me understand the topic more deeply.",
    deliverable: "A reading list by type of source, five questions that test my understanding, and a one-page summary of what experts agree and disagree on."
  },
  product: {
    label: "Product or app idea",
    role: "a product strategist and user researcher",
    objective: "Pressure-test this opinion as the basis for a product or app idea.",
    deliverable: "The riskiest assumptions ranked, five interview questions for real users, and the smallest version of the product I could build first."
  }
};

const tones = {
  plain: "Use plain, friendly language and short sentences. Explain any technical word the first time you use it.",
  professional: "Use a clear, professional tone suitable for work. Be direct and structured.",
  academic: "Use a precise, academic tone. Name the relevant theories, schools of thought and kinds of evidence."
};

function buildOpinionPrompt(o) {
  const p = purposes[o.purpose];
  const steps = [
    "Restate my opinion in its strongest and fairest form. List the hidden assumptions it depends on.",
    "Make the best case for it: the strongest reasons, the kinds of evidence that support it, and two concrete examples.",
    "Give the three strongest objections from three different points of view. At least one must come from someone who is affected differently than I am.",
    "Stress-test it: name any biases or logical fallacies in my reasoning, describe the situations where the opinion fails, and say what evidence would change your conclusion.",
    "Synthesise: write a refined version of my opinion that survives the objections, and rate your confidence in it from 1 to 10 with a reason."
  ];
  if (o.depth !== "standard") {
    steps.push("Run three scenarios (best case, most likely, worst case) if I act on this opinion, and describe the second-order consequences of each.");
    steps.push("Compare my opinion with the nearest opposite view and explain which values or priorities cause the disagreement.");
  }
  if (o.depth === "expert") {
    steps.push("Before finalising, list up to three questions you would ask me to remove uncertainty, then answer on the most likely assumptions.");
    steps.push("Finish with the single strongest argument against your own conclusion.");
  }
  const topic = o.topic.trim() ? ` about ${o.topic.trim()}` : "";
  const audience = o.audience.trim() ? `The result is for: ${o.audience.trim()}.\n` : "";
  const extra = o.extra.trim() ? `\n- Also: ${o.extra.trim()}` : "";
  return [
    `ROLE\nYou are ${p.role}. You reason carefully, disagree respectfully and never flatter me.`,
    `CONTEXT\nI hold the following opinion${topic}:\n"${o.text.trim()}"\n${audience}Treat my opinion as a serious position to examine, not as a fact and not as something to attack.`,
    `OBJECTIVE\n${p.objective}`,
    `THINK THROUGH THESE STEPS IN ORDER\n${steps.map((s, i) => `${i + 1}. ${s}`).join("\n")}`,
    `FINAL DELIVERABLE\n${p.deliverable}`,
    `STYLE\n${tones[o.tone]} Use a heading for each step so I can scan the answer.`,
    `RULES\n- Separate facts from opinions and label anything uncertain.\n- Do not invent statistics, quotes or sources. If you are not sure, say so.\n- If key information is missing, ask me at most three questions first, then continue with clearly stated assumptions.${extra}`,
    "SELF-CHECK\nBefore you answer, check that you have not simply agreed with me, that each objection is something a thoughtful person would really say, and that the final deliverable is something I can use today."
  ].join("\n\n");
}

/* ---------- Picture that falls back to a colour if it cannot load ---------- */
function CoverImage({ query, w, h, lock }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <div className="cat-cover fallback" />;
  return (
    <img
      className="cat-cover"
      src={`https://loremflickr.com/${w}/${h}/${query}?lock=${lock}`}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

function App() {
  const [search, setSearch] = useState("");
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [fillValues, setFillValues] = useState({});
  const [generatorGoal, setGeneratorGoal] = useState("");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [generatorCategory, setGeneratorCategory] = useState("Personal Growth");
  const [generatorMode, setGeneratorMode] = useState("simple");
  const [opinion, setOpinion] = useState({
    text: "",
    topic: "",
    audience: "",
    purpose: "debate",
    tone: "plain",
    depth: "deep",
    extra: ""
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFavourites, setShowFavourites] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [toast, setToast] = useState("");
  const [openCategory, setOpenCategory] = useState(readCategoryFromHash);
  const [settings, setSettings] = useState(loadSettings);
  const [bgIndex, setBgIndex] = useState(() => loadSettings().bg || 0);
  const [favourites, setFavourites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("prompt-atlas-favourites") || "[]");
    } catch {
      return [];
    }
  });
  const [myPrompts, setMyPrompts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("prompt-atlas-my-prompts") || "[]");
    } catch {
      return [];
    }
  });

  const updateSetting = (key, value) =>
    setSettings((current) => ({ ...current, [key]: value }));

  const setOp = (key, value) => setOpinion((current) => ({ ...current, [key]: value }));

  useEffect(() => {
    localStorage.setItem("prompt-atlas-favourites", JSON.stringify(favourites));
  }, [favourites]);

  useEffect(() => {
    localStorage.setItem("prompt-atlas-my-prompts", JSON.stringify(myPrompts));
  }, [myPrompts]);

  useEffect(() => {
    localStorage.setItem("prompt-atlas-settings", JSON.stringify(settings));
    document.documentElement.setAttribute("data-theme", settings.theme);
  }, [settings]);

  useEffect(() => {
    if (!settings.autoBg) return;
    const timer = setInterval(
      () => setBgIndex((i) => (i + 1) % bgImages.length),
      settings.interval * 1000
    );
    return () => clearInterval(timer);
  }, [settings.autoBg, settings.interval]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Category pages use the address bar (#cat-Learning) so the Back button
  // and shared links work.
  useEffect(() => {
    const onHash = () => {
      const category = readCategoryFromHash();
      setOpenCategory(category);
      if (category) {
        window.scrollTo(0, 0);
      } else {
        const id = window.location.hash.slice(1);
        setTimeout(() => {
          if (id) document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
          else window.scrollTo(0, 0);
        }, 60);
      }
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const toggleFavourite = (id) => {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const allPrompts = [...myPrompts, ...prompts];

  const filteredPrompts = allPrompts.filter((item) => {
    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (!showFavourites || favourites.includes(item.id));
  });

  const sortList = (list) => {
    const sorted = [...list];
    if (settings.sort === "az") {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    } else if (settings.sort === "za") {
      sorted.sort((a, b) => b.title.localeCompare(a.title));
    }
    return sorted;
  };

  const sortedPrompts = sortList(filteredPrompts);

  const copyPrompt = async (prompt) => {
    try {
      await navigator.clipboard.writeText(prompt);
      setToast("Prompt copied");
    } catch {
      setToast("Copy failed. Select the text and copy it manually.");
    }
  };

  const copyPageLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setToast("Page link copied");
    } catch {
      setToast("Copy failed. Copy the address from your browser bar.");
    }
  };

  const generatePrompt = () => {
    if (generatorMode === "opinion") {
      if (opinion.text.trim().length < 9) {
        setToast("Write your opinion in at least one full sentence first.");
        return;
      }
      setGeneratedPrompt(buildOpinionPrompt(opinion));
      return;
    }
    if (!generatorGoal.trim()) {
      setToast("Describe what you want AI to do first.");
      return;
    }
    const result = `Act as an expert in ${generatorCategory}.

Your task:

${generatorGoal}

Instructions:

1. Understand the objective clearly.

2. Provide accurate and practical guidance.

3. Organise the response into clear sections.

4. Include useful examples where necessary.

5. Make the response detailed and actionable.

Expected result:

Deliver a high-quality response that directly achieves my objective.`;
    setGeneratedPrompt(result);
  };

  const saveGenerated = () => {
    const goal = (generatorMode === "opinion" ? opinion.text : generatorGoal).trim();
    const title = goal.length > 45 ? goal.slice(0, 45) + "…" : goal || "My prompt";
    setMyPrompts((current) => [
      {
        id: `my-${Date.now()}`,
        title,
        category: generatorCategory,
        description: "Saved by you",
        prompt: generatedPrompt,
        mine: true
      },
      ...current
    ]);
    setToast("Saved to your library");
  };

  const deleteMine = (id) => {
    setMyPrompts((current) => current.filter((item) => item.id !== id));
    setFavourites((current) => current.filter((item) => item !== id));
    setToast("Prompt removed");
  };

  const chooseBackground = (index) => {
    setBgIndex(index);
    updateSetting("bg", index);
  };

  /* Studio: fill-in boxes for [PLACEHOLDERS] */
  const openStudio = (item) => {
    setSelectedPrompt(item);
    setCustomPrompt(item.prompt);
    setFillValues({});
  };

  const studioFields = selectedPrompt
    ? [...new Set([...selectedPrompt.prompt.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]))]
    : [];

  const updateFill = (key, value) => {
    const next = { ...fillValues, [key]: value };
    setFillValues(next);
    setCustomPrompt(
      selectedPrompt.prompt.replace(/\[([^\]]+)\]/g, (match, k) =>
        next[k] && next[k].trim() ? next[k].trim() : match
      )
    );
  };

  const renderCard = (item) => (
    <article className="prompt-card" key={item.id}>
      <div className="prompt-card-top">
        <span className="prompt-category">{item.category}</span>
        <button
          className={favourites.includes(item.id) ? "favorite-button saved" : "favorite-button"}
          onClick={() => toggleFavourite(item.id)}
          aria-label={favourites.includes(item.id) ? "Remove favourite" : "Add favourite"}
          title={favourites.includes(item.id) ? "Remove favourite" : "Add favourite"}
        >
          {favourites.includes(item.id) ? "♥" : "♡"}
        </button>
      </div>
      <h3>{item.title}</h3>
      <p>{item.description}</p>
      <div className="prompt-actions">
        <button className="copy-button" onClick={() => copyPrompt(item.prompt)}>
          Copy prompt ↗
        </button>
        <button className="studio-button" onClick={() => openStudio(item)}>
          Open Studio ✦
        </button>
        {item.mine && (
          <button className="delete-button" onClick={() => deleteMine(item.id)}>
            Delete
          </button>
        )}
      </div>
    </article>
  );

  const categoryNames = categories.filter((c) => c !== "All");
  const categoryIsValid = openCategory && categoryNames.includes(openCategory);
  const categoryPrompts = categoryIsValid
    ? sortList(allPrompts.filter((item) => item.category === openCategory))
    : [];
  const meta = categoryIsValid ? categoryMeta[openCategory] || { q: "landscape", tagline: "" } : null;

  const prevBg = (bgIndex - 1 + bgImages.length) % bgImages.length;
  const nextBg = (bgIndex + 1) % bgImages.length;

  return (
    <div className="app">
      <div className="bg-layer" aria-hidden="true">
        {bgImages.map((url, i) =>
          i === bgIndex || i === prevBg || i === nextBg ? (
            <div
              key={url}
              className={i === bgIndex ? "bg-slide active" : "bg-slide"}
              style={{ backgroundImage: `url(${url})` }}
            />
          ) : null
        )}
        <div className="bg-overlay" style={{ opacity: settings.dim }} />
      </div>

      {bgNames[bgIndex] && <div className="bg-caption">📍 {bgNames[bgIndex]}</div>}

      <nav className="navbar">
        <h2>✦ PROMPT ATLAS</h2>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
        <div className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#explore" onClick={() => setMenuOpen(false)}>Discover</a>
          <a href="#categories" onClick={() => setMenuOpen(false)}>Categories</a>
          <a href="#library" onClick={() => setMenuOpen(false)}>Library</a>
          <a href="#generator" onClick={() => setMenuOpen(false)}>Generator</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <button
            className="settings-toggle"
            onClick={() => {
              setMenuOpen(false);
              setShowSettings(true);
            }}
          >
            ⚙ Settings
          </button>
          <button
            onClick={() => {
              setMenuOpen(false);
              window.location.hash = "#library";
              document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Atlas
          </button>
        </div>
      </nav>

      {openCategory ? (
        <section className="category-page">
          {categoryIsValid ? (
            <>
              <div className="category-banner">
                <CoverImage query={meta.q} w={1600} h={600} lock={categoryNames.indexOf(openCategory) + 60} />
                <div className="category-banner-text">
                  <a className="back-link" href="#categories">← All categories</a>
                  <span className="tag">CATEGORY</span>
                  <h1>{openCategory}</h1>
                  <p>{meta.tagline}</p>
                  <div className="result-actions">
                    <button onClick={copyPageLink}>Copy page link</button>
                    <a className="gen-link" href="#generator">Build your own prompt</a>
                  </div>
                </div>
              </div>
              <div className="category-body">
                <div className="prompt-grid">{categoryPrompts.map(renderCard)}</div>
                {categoryPrompts.length === 0 && (
                  <p className="empty">No prompts in this category yet.</p>
                )}
                <div className="more-categories">
                  <h3>More categories</h3>
                  <div className="category-list">
                    {categoryNames
                      .filter((c) => c !== openCategory)
                      .map((c) => (
                        <a key={c} className="category" href={`#cat-${encodeURIComponent(c)}`}>
                          {c}
                        </a>
                      ))}
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="category-body">
              <h2>Category not found</h2>
              <p className="empty">That category does not exist.</p>
              <a className="back-link" href="#categories">← Back to all categories</a>
            </div>
          )}
        </section>
      ) : (
        <>
          <main className="hero">
            <span className="tag">YOUR AI PROMPT DISCOVERY PLATFORM</span>
            <h1>
              Discover the power of
              <br />
              <span>better prompting.</span>
            </h1>
            <p>
              Explore powerful AI prompts, unlock creativity
              and transform the way you think, learn and create.
            </p>
            <div className="search">
              <input
                type="text"
                placeholder="What do you want to discover today?"
                value={search}
                onChange={(e) => {
                  setSearch(e.target.value);
                  document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
                }}
              />
              <button
                onClick={() =>
                  document.getElementById("library")?.scrollIntoView({ behavior: "smooth" })
                }
              >
                Discover →
              </button>
            </div>
            <div className="stats">
              <div><strong>{allPrompts.length}</strong><small>Ready-to-use prompts</small></div>
              <div><strong>10</strong><small>Life Explorer categories</small></div>
              <div><strong>∞</strong><small>Possibilities</small></div>
            </div>
            <div className="byline">
              Created by <strong>Twalla Frank Cheruto</strong>
            </div>
          </main>

          <section id="generator" className="generator-section">
            <div className="section-heading">
              <span className="tag">YOUR PERSONAL AI PROMPT BUILDER</span>
              <h2>Turn your ideas into powerful prompts.</h2>
              <p>Describe what you want to achieve, or share an opinion and get a deep, structured prompt built around it.</p>
            </div>
            <div className="generator-box">
              <div className="segmented mode-switch">
                <button
                  className={generatorMode === "simple" ? "seg active" : "seg"}
                  onClick={() => setGeneratorMode("simple")}
                >
                  Quick prompt
                </button>
                <button
                  className={generatorMode === "opinion" ? "seg active" : "seg"}
                  onClick={() => setGeneratorMode("opinion")}
                >
                  From my opinion
                </button>
              </div>

              <label>Choose a category</label>
              <select
                value={generatorCategory}
                onChange={(e) => setGeneratorCategory(e.target.value)}
              >
                {categories.filter((category) => category !== "All").map((category) => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>

              {generatorMode === "simple" ? (
                <>
                  <label>What do you want AI to help you achieve?</label>
                  <textarea
                    value={generatorGoal}
                    onChange={(e) => setGeneratorGoal(e.target.value)}
                    placeholder="Example: Help me create a business plan for an online clothing store..."
                    rows="5"
                  />
                </>
              ) : (
                <>
                  <label>Your opinion</label>
                  <textarea
                    value={opinion.text}
                    onChange={(e) => setOp("text", e.target.value)}
                    placeholder="Example: Small shops in Kampala should accept mobile money only and stop handling cash."
                    rows="5"
                  />
                  <div className="op-grid">
                    <div>
                      <label>Topic (optional)</label>
                      <input
                        type="text"
                        value={opinion.topic}
                        onChange={(e) => setOp("topic", e.target.value)}
                        placeholder="e.g. mobile money for small shops"
                      />
                    </div>
                    <div>
                      <label>Who is it for? (optional)</label>
                      <input
                        type="text"
                        value={opinion.audience}
                        onChange={(e) => setOp("audience", e.target.value)}
                        placeholder="e.g. my class, my customers, myself"
                      />
                    </div>
                    <div>
                      <label>What do you want to do with it?</label>
                      <select value={opinion.purpose} onChange={(e) => setOp("purpose", e.target.value)}>
                        {Object.entries(purposes).map(([key, value]) => (
                          <option key={key} value={key}>{value.label}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label>Tone</label>
                      <select value={opinion.tone} onChange={(e) => setOp("tone", e.target.value)}>
                        <option value="plain">Plain and friendly</option>
                        <option value="professional">Professional</option>
                        <option value="academic">Academic</option>
                      </select>
                    </div>
                    <div>
                      <label>How deep?</label>
                      <select value={opinion.depth} onChange={(e) => setOp("depth", e.target.value)}>
                        <option value="standard">Standard (5 steps)</option>
                        <option value="deep">Deep (7 steps)</option>
                        <option value="expert">Expert (9 steps)</option>
                      </select>
                    </div>
                    <div>
                      <label>Extra instruction (optional)</label>
                      <input
                        type="text"
                        value={opinion.extra}
                        onChange={(e) => setOp("extra", e.target.value)}
                        placeholder="e.g. use examples from East Africa"
                      />
                    </div>
                  </div>
                </>
              )}

              <button className="generate-button" onClick={generatePrompt}>
                ✦ Generate my prompt
              </button>

              {generatedPrompt && (
                <div className="generated-result">
                  <h3>Your generated prompt</h3>
                  <pre>{generatedPrompt}</pre>
                  <div className="result-actions">
                    <button onClick={() => copyPrompt(generatedPrompt)}>
                      Copy generated prompt ↗
                    </button>
                    <button className="studio-button" onClick={saveGenerated}>
                      Save to my library
                    </button>
                  </div>
                </div>
              )}
            </div>
          </section>

          <section id="explore">
            <span className="tag">DISCOVER → SHAPE → TAKE ACTION</span>
            <h2>Ideas deserve better prompts.</h2>
            <p>Find the right starting point for your next great idea.</p>
          </section>

          <section id="categories" className="library">
            <div className="section-heading">
              <span className="tag">EXPLORE YOUR WORLD</span>
              <h2>Explore by category</h2>
              <p>Choose an area to open its own page of prompts.</p>
            </div>

            <div className="category-grid">
              {categoryNames.map((category, i) => {
                const m = categoryMeta[category] || { q: "landscape", tagline: "" };
                const count = allPrompts.filter((item) => item.category === category).length;
                return (
                  <a
                    key={category}
                    className="cat-box"
                    href={`#cat-${encodeURIComponent(category)}`}
                  >
                    <CoverImage query={m.q} w={720} h={900} lock={i + 10} />
                    <div className="cat-box-label">
                      <h3>{category}</h3>
                      <p>{m.tagline}</p>
                      <span className="cat-count">{count} prompts</span>
                    </div>
                  </a>
                );
              })}
            </div>

            <div id="library" className="section-heading prompt-heading">
              <h2>{showFavourites ? "Your Favourite Prompts" : "Discover prompts"}</h2>
              <p>Curated starting points for better thinking and better results.</p>
              <button
                className={showFavourites ? "favourites-filter active" : "favourites-filter"}
                onClick={() => setShowFavourites(!showFavourites)}
              >
                ♥ Favourites ({favourites.length})
              </button>
            </div>

            <div className="prompt-grid">{sortedPrompts.map(renderCard)}</div>

            {sortedPrompts.length === 0 && (
              <p className="empty">No prompts found. Try another search.</p>
            )}
          </section>

          <section id="about" className="about-section">
            <div className="section-heading">
              <span className="tag">ABOUT PROMPT ATLAS</span>
              <h2>A free library of prompts, built to be used.</h2>
              <p>Prompt Atlas helps you start better conversations with AI: find a prompt, shape it to your situation and paste it into the AI tool you use.</p>
            </div>
            <div className="about-grid">
              <div className="about-card creator-card">
                <div className="avatar" aria-hidden="true">TF</div>
                <h3>Twalla Frank Cheruto</h3>
                <p className="role">Creator and developer of Prompt Atlas</p>
                <p>
                  <a href="https://github.com/Twalla-Frank" target="_blank" rel="noreferrer">
                    github.com/Twalla-Frank
                  </a>
                </p>
                {/* To add your email or social links, add a line like this:
                    <p><a href="mailto:you@example.com">you@example.com</a></p> */}
              </div>
              <div className="about-card">
                <h3>How to use it</h3>
                <ol>
                  <li>Search or open a category.</li>
                  <li>Tap Open Studio and fill in the boxes for your details.</li>
                  <li>Copy the prompt and paste it into your AI tool.</li>
                </ol>
              </div>
              <div className="about-card">
                <h3>Tips for better answers</h3>
                <ul>
                  <li>Give the AI your real situation: place, budget, audience.</li>
                  <li>Ask it to show its steps, then ask follow-up questions.</li>
                  <li>Check facts, numbers and sources before you rely on them.</li>
                </ul>
              </div>
              <div className="about-card">
                <h3>Good to know</h3>
                <ul>
                  <li>Favourites, saved prompts and settings are kept on this device only.</li>
                  <li>Change the theme and background in Settings.</li>
                  <li>The generator runs in your browser and sends nothing anywhere.</li>
                </ul>
              </div>
            </div>
          </section>
        </>
      )}

      <footer className="site-footer">
        <p>✦ Prompt Atlas · Created by <strong>Twalla Frank Cheruto</strong></p>
        <p>
          <a href="https://github.com/Twalla-Frank/prompt-atlas" target="_blank" rel="noreferrer">Source on GitHub</a>
        </p>
      </footer>

      {selectedPrompt && (
        <div className="studio-overlay">
          <div className="studio-panel">
            <button
              className="close-studio"
              onClick={() => setSelectedPrompt(null)}
            >
              ✕
            </button>
            <span className="tag">PROMPT ATLAS STUDIO</span>
            <h2>{selectedPrompt.title}</h2>
            <p>
              Personalise this prompt to match your goals.
              Shape your ideas into powerful instructions.
            </p>
            {studioFields.length > 0 && (
              <>
                <label>FILL IN THE BLANKS</label>
                <div className="fill-grid">
                  {studioFields.map((key) => (
                    <input
                      key={key}
                      type="text"
                      value={fillValues[key] || ""}
                      onChange={(e) => updateFill(key, e.target.value)}
                      placeholder={key}
                      aria-label={key}
                    />
                  ))}
                </div>
              </>
            )}
            <label>YOUR CUSTOM PROMPT</label>
            <textarea
              value={customPrompt}
              onChange={(e) => setCustomPrompt(e.target.value)}
              rows={10}
            />
            <div className="studio-actions">
              <button onClick={() => copyPrompt(customPrompt)}>
                Copy customised prompt
              </button>
              <button
                className="studio-button"
                onClick={() => {
                  setCustomPrompt(selectedPrompt.prompt);
                  setFillValues({});
                }}
              >
                Reset
              </button>
            </div>
            <small>DISCOVER. SHAPE. TAKE ACTION.</small>
          </div>
        </div>
      )}

      {showSettings && (
        <div className="settings-overlay" onClick={() => setShowSettings(false)}>
          <aside
            className="settings-panel"
            role="dialog"
            aria-label="Settings"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-studio"
              onClick={() => setShowSettings(false)}
              aria-label="Close settings"
            >
              ✕
            </button>
            <h2>Settings</h2>
            <div className="setting-row">
              <label>Theme</label>
              <div className="segmented">
                <button
                  className={settings.theme === "dark" ? "seg active" : "seg"}
                  onClick={() => updateSetting("theme", "dark")}
                >
                  Dark
                </button>
                <button
                  className={settings.theme === "light" ? "seg active" : "seg"}
                  onClick={() => updateSetting("theme", "light")}
                >
                  Light
                </button>
              </div>
            </div>
            <div className="setting-row">
              <label className="check-label">
                <input
                  type="checkbox"
                  checked={settings.autoBg}
                  onChange={(e) => updateSetting("autoBg", e.target.checked)}
                />
                Change background picture automatically
              </label>
            </div>
            {settings.autoBg ? (
              <div className="setting-row">
                <label>Change every</label>
                <select
                  value={settings.interval}
                  onChange={(e) => updateSetting("interval", Number(e.target.value))}
                >
                  <option value={10}>10 seconds</option>
                  <option value={20}>20 seconds</option>
                  <option value={30}>30 seconds</option>
                  <option value={60}>1 minute</option>
                </select>
              </div>
            ) : (
              <div className="setting-row">
                <label>Choose a background</label>
                <div className="bg-thumbs">
                  {bgImages.map((url, i) => (
                    <button
                      key={url}
                      className={i === bgIndex ? "bg-thumb active" : "bg-thumb"}
                      style={{ backgroundImage: `url(${thumb(url)})` }}
                      onClick={() => chooseBackground(i)}
                      aria-label={bgNames[i] ? `Background: ${bgNames[i]}` : `Background ${i + 1}`}
                      title={bgNames[i] || `Background ${i + 1}`}
                    />
                  ))}
                </div>
              </div>
            )}
            <div className="setting-row">
              <label>
                Background dimming ({Math.round(settings.dim * 100)}%)
              </label>
              <input
                type="range"
                min="0.2"
                max="0.9"
                step="0.05"
                value={settings.dim}
                onChange={(e) => updateSetting("dim", Number(e.target.value))}
              />
              <small className="setting-hint">
                Higher keeps the text easier to read over the pictures.
              </small>
            </div>
            <div className="setting-row">
              <label>Sort prompts</label>
              <select
                value={settings.sort}
                onChange={(e) => updateSetting("sort", e.target.value)}
              >
                <option value="default">Default</option>
                <option value="az">A to Z</option>
                <option value="za">Z to A</option>
              </select>
            </div>
            <button
              className="studio-button reset-settings"
              onClick={() => {
                setSettings(defaultSettings);
                setBgIndex(0);
              }}
            >
              Reset settings
            </button>
          </aside>
        </div>
      )}

      {toast && (
        <div className="toast" role="status">
          {toast}
        </div>
      )}
    </div>
  );
}

export default App;