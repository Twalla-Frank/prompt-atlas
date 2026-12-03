
import React, { useState } from "react";
import "./App.css";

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
  {
    id: 1,
    title: "Master a New Skill",
    category: "Learning",
    description: "Build a structured learning journey for any skill.",
    prompt: "Act as an expert learning coach. Help me master [SKILL]. Create a progressive learning roadmap with essential concepts, practical exercises, resources, milestones and ways to measure my progress."
  },
  {
    id: 2,
    title: "Discover Your Potential",
    category: "Personal Growth",
    description: "Explore your strengths and unlock your potential.",
    prompt: "Act as a personal development strategist. Help me identify my strengths, weaknesses, opportunities and unexplored potential. Ask thoughtful questions and develop an actionable growth plan."
  },
  {
    id: 3,
    title: "Generate Creative Ideas",
    category: "Creativity",
    description: "Transform ordinary thoughts into original ideas.",
    prompt: "Act as a creative thinking partner. Generate original and unconventional ideas around [TOPIC]. Explain the value of each idea and suggest practical ways to develop it."
  },
  {
    id: 4,
    title: "Build a Career Roadmap",
    category: "Career",
    description: "Plan your professional growth strategically.",
    prompt: "Act as a career strategist. Help me build a career roadmap based on my interests, strengths and ambitions. Identify skills, opportunities, milestones and practical next steps."
  },
  {
    id: 5,
    title: "Develop a Business Idea",
    category: "Business",
    description: "Turn a promising idea into a business plan.",
    prompt: "Act as a business strategist. Evaluate my business idea: [IDEA]. Identify the target audience, customer problems, value proposition, revenue model, risks and a low-cost validation strategy."
  },
  {
    id: 6,
    title: "Understand Complex Technology",
    category: "Technology",
    description: "Make difficult technical concepts easier to understand.",
    prompt: "Act as an experienced technology educator. Explain [TECHNOLOGY] from fundamental principles to advanced applications. Use examples, practical demonstrations and a progressive learning path."
  },
  {
    id: 7,
    title: "Write With Clarity",
    category: "Writing",
    description: "Improve your communication and writing.",
    prompt: "Act as a professional writing editor. Help me communicate [IDEA] clearly and persuasively. Improve structure, vocabulary, clarity and flow while preserving my intended meaning."
  },
  {
    id: 8,
    title: "Design Your Productivity System",
    category: "Productivity",
    description: "Build a practical system for managing your time.",
    prompt: "Act as a productivity strategist. Design a realistic productivity system around my goals, responsibilities and available time. Include priorities, routines and progress tracking."
  },
  {
    id: 9,
    title: "Understand Human Behaviour",
    category: "Relationships",
    description: "Explore communication and human behaviour.",
    prompt: "Act as a communication coach. Help me understand [SITUATION]. Explore different perspectives, communication patterns and constructive ways to respond."
  },
  {
    id: 10,
    title: "Create a Balanced Lifestyle",
    category: "Wellbeing",
    description: "Build sustainable everyday wellbeing habits.",
    prompt: "Act as a general wellbeing coach. Help me develop sustainable habits for a balanced lifestyle, including rest, movement, personal organisation and reflection."
  }
];

function App() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedPrompt, setSelectedPrompt] = useState(null);
  const [customPrompt, setCustomPrompt] = useState("");
  const [generatorGoal, setGeneratorGoal] = useState("");
  const [generatedPrompt, setGeneratedPrompt] = useState("");
  const [generatorCategory, setGeneratorCategory] = useState("Personal Growth");

  const filteredPrompts = prompts.filter((item) => {
    const matchesCategory =
      activeCategory === "All" ||
      item.category === activeCategory;

    const matchesSearch =
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.description.toLowerCase().includes(search.toLowerCase()) ||
      item.category.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  const copyPrompt = async (prompt) => {
    try {
      await navigator.clipboard.writeText(prompt);
      alert("Prompt copied successfully!");
    } catch {
      alert("Copy failed. Please select and copy the prompt manually.");
    }
  };
const generatePrompt = () => {
  if (!generatorGoal.trim()) {
    alert("Please describe what you want AI to do.");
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
  return (
    <div className="app">
      <nav className="navbar">
        <h2>✦ PROMPT ATLAS</h2>
        <div>
          <a href="#explore">Discover</a>
          <a href="#categories">Categories</a>
          <a href="#library">Library</a>
          <button onClick={() => document.getElementById("library")?.scrollIntoView({ behavior: "smooth" })}>
            Explore Atlas
          </button>
        </div>
      </nav>

      <main className="hero">
        <span className="tag">
          YOUR AI PROMPT DISCOVERY PLATFORM
        </span>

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
          <button onClick={() => document.getElementById("library")?.scrollIntoView({ behavior: "smooth" })}>
            Discover →
          </button>
        </div>

        <div className="stats">
          <div><strong>42+</strong><small>Curated prompts planned</small></div>
          <div><strong>10</strong><small>Life Explorer categories</small></div>
          <div><strong>∞</strong><small>Possibilities</small></div>
        </div>
      </main>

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
          <h2>Discover prompts</h2>
          <p>Curated starting points for better thinking and better results.</p>
        </div>

        <div className="prompt-grid">
          {filteredPrompts.map((item) => (
            <article className="prompt-card" key={item.id}>
              <span className="prompt-category">{item.category}</span>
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
</div>

            </article>
          ))}
        </div>

        {filteredPrompts.length === 0 && (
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
      </div>
  );
}

export default App;
