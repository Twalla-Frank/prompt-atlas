import React, { useState, useEffect } from "react";
import "./App.css";
import "./features.css";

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

const bgImages = [
  "https://picsum.photos/seed/atlas-peaks/1600/900",
  "https://picsum.photos/seed/atlas-coast/1600/900",
  "https://picsum.photos/seed/atlas-forest/1600/900",
  "https://picsum.photos/seed/atlas-city/1600/900",
  "https://picsum.photos/seed/atlas-desert/1600/900",
  "https://picsum.photos/seed/atlas-sky/1600/900"
];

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

function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [generatorGoal, setGeneratorGoal] = useState("");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [generatorCategory, setGeneratorCategory] = useState("Personal Growth");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showFavourites, setShowFavourites] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [toast, setToast] = useState("");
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

  const toggleFavourite = (id) => {
    setFavourites((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  const allPrompts = [...myPrompts, ...prompts];

  const filteredPrompts = allPrompts.filter((item) => {
    const matchesCategory =
      activeCategory === "All" || item.category === activeCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    return (
      matchesCategory &&
      matchesSearch &&
      (!showFavourites || favourites.includes(item.id))
    );
  });

  const sortedPrompts = [...filteredPrompts];
  if (settings.sort === "az") {
    sortedPrompts.sort((a, b) => a.title.localeCompare(b.title));
  } else if (settings.sort === "za") {
    sortedPrompts.sort((a, b) => b.title.localeCompare(a.title));
  }

  const copyPrompt = async (prompt) => {
    try {
      await navigator.clipboard.writeText(prompt);
      setToast("Prompt copied");
    } catch {
      setToast("Copy failed. Select the text and copy it manually.");
    }
  };

  const generatePrompt = () => {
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
    const goal = generatorGoal.trim();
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

  return (
    <div className="app">
      <div className="bg-layer" aria-hidden="true">
        {bgImages.map((url, i) => (
          <div
            key={url}
            className={i === bgIndex ? "bg-slide active" : "bg-slide"}
            style={{ backgroundImage: `url(${url})` }}
          />
        ))}
        <div className="bg-overlay" style={{ opacity: settings.dim }} />
      </div>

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
              document.getElementById("library")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Explore Atlas
          </button>
        </div>
      </nav>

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
      </main>

      <section id="generator" className="generator-section">
        <div className="section-heading">
          <span className="tag">YOUR PERSONAL AI PROMPT BUILDER</span>
          <h2>Turn your ideas into powerful prompts.</h2>
          <p>Describe what you want to achieve. Prompt Atlas will structure your idea into a ready-to-use prompt.</p>
        </div>

        <div className="generator-box">
          <label>Choose a category</label>
          <select
            value={generatorCategory}
            onChange={(e) => setGeneratorCategory(e.target.value)}
          >
            {categories.filter((category) => category !== "All").map((category) => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>

          <label>What do you want AI to help you achieve?</label>
          <textarea
            value={generatorGoal}
            onChange={(e) => setGeneratorGoal(e.target.value)}
            placeholder="Example: Help me create a business plan for an online clothing store..."
            rows="5"
          />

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
          <p>Choose an area and discover new possibilities.</p>
        </div>

        <div className="category-list">
          {categories.map((category) => (
            <button
              key={category}
              className={activeCategory === category ? "category active" : "category"}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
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

        <div className="prompt-grid">
          {sortedPrompts.map((item) => (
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
                <button
                  className="copy-button"
                  onClick={() => copyPrompt(item.prompt)}
                >
                  Copy prompt ↗
                </button>

                <button
                  className="studio-button"
                  onClick={() => {
                    setSelectedPrompt(item);
                    setCustomPrompt(item.prompt);
                  }}
                >
                  Open Studio ✦
                </button>

                {item.mine && (
                  <button
                    className="delete-button"
                    onClick={() => deleteMine(item.id)}
                  >
                    Delete
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        {sortedPrompts.length === 0 && (
          <p className="empty">No prompts found. Try another search.</p>
        )}
      </section>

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
                onClick={() => setCustomPrompt(selectedPrompt.prompt)}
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
                      style={{ backgroundImage: `url(${url})` }}
                      onClick={() => chooseBackground(i)}
                      aria-label={`Background ${i + 1}`}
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