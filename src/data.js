// ===== Prompt Atlas data =====
// To add a prompt: copy one { id, title, tags, text } block inside a category.
// Anything inside [square brackets] becomes a fill-in box on the site.
// To change a category picture: edit its "q" keywords (e.g. "library,books").

export const CATEGORIES = [
  {
    id: 'writing', name: 'Writing', tagline: 'Blogs, emails and edits that sound like you',
    q: 'writing,desk', color: '#E4572E', best: 'Claude, ChatGPT, Gemini',
    prompts: [
      { id: 'w1', title: 'Blog post people finish reading', tags: ['blog', 'content'],
        text: 'Write a blog post about [topic] for [audience]. Open with a specific scene or surprising fact, not a definition. Use short paragraphs and one clear idea per section. End with one action the reader can take today. Length: about [word count] words. Tone: [tone].' },
      { id: 'w2', title: 'Edit my draft, keep my voice', tags: ['editing'],
        text: 'Edit the text below. Fix grammar and cut filler, but keep my voice and sentence rhythm. List every change in a short table with the reason for each. Text: [paste your text]' },
      { id: 'w3', title: 'Turn rough notes into a clear email', tags: ['email', 'work'],
        text: 'Turn these rough notes into an email to [recipient]. Goal: [goal]. Keep it under [number] words, put the request in the first two lines, and end with a clear next step and deadline. Notes: [paste notes]' },
    ],
  },
  {
    id: 'coding', name: 'Coding', tagline: 'Understand, fix and plan code',
    q: 'laptop,programming', color: '#2BB3A3', best: 'Claude, ChatGPT',
    prompts: [
      { id: 'c1', title: 'Explain this code line by line', tags: ['learning', 'beginner'],
        text: 'Explain the following [language] code to a beginner. Go line by line: say what each part does and why it is there. Then summarize it in two sentences and point out any bug or bad habit you notice. Code: [paste code]' },
      { id: 'c2', title: 'Find and fix a bug', tags: ['debugging'],
        text: 'My [language] code should [expected behavior] but instead [actual behavior]. First explain the cause in plain words. Then show the fixed code. Then tell me how to avoid this bug next time. Code: [paste code] Error message: [paste error]' },
      { id: 'c3', title: 'Plan a small web app', tags: ['planning', 'web'],
        text: 'I want to build [app idea] using [tech stack]. Break it into milestones I can finish in one evening each. For every milestone give the files to create, the main functions, and how to test that it works.' },
    ],
  },
  {
    id: 'business', name: 'Business', tagline: 'Plans, prices and customer replies',
    q: 'market,entrepreneur', color: '#F2B134', best: 'Claude, ChatGPT, Gemini',
    prompts: [
      { id: 'b1', title: 'One-page business plan', tags: ['startup', 'plan'],
        text: 'Create a one-page plan for a business that [what it sells] to [customer] in [city or country]. Include the problem, the solution, who the customers are, how it earns money, start-up costs in [currency], the first 30 days of action, and the three biggest risks with a fix for each.' },
      { id: 'b2', title: 'Reply that keeps the customer', tags: ['customers', 'email'],
        text: 'A customer wrote: [paste message]. Write a reply that is calm, owns what we got wrong, offers [solution], and keeps the relationship. Under [number] words.' },
      { id: 'b3', title: 'Pricing sanity check', tags: ['pricing', 'money'],
        text: 'I sell [product or service] and charge [price]. My costs per sale are [costs]. My customers are [customer]. Tell me whether my price is too low or too high, show the math, and suggest three pricing options with the trade-offs of each.' },
    ],
  },
  {
    id: 'learning', name: 'Learning', tagline: 'Tutors, study plans and simple explanations',
    q: 'library,books', color: '#6C8EF5', best: 'Claude, ChatGPT, Gemini',
    prompts: [
      { id: 'l1', title: 'Teach me like a tutor', tags: ['tutor', 'interactive'],
        text: 'Teach me [topic]. Start by asking me 3 questions to find out what I already know. Then explain in small steps, check my understanding after each step, and finish with one practice problem.' },
      { id: 'l2', title: 'Study plan that fits my time', tags: ['planning', 'exams'],
        text: 'I have [number] weeks to learn [subject] for [exam or goal]. I can study [hours] hours per day. Make a weekly plan with topics, practice tasks, and a self-test at the end of each week.' },
      { id: 'l3', title: 'Explain it three ways', tags: ['explain'],
        text: 'Explain [concept] three ways: to a 10-year-old, to a university student, and to an expert. After each one, give a real-life example from [place or industry].' },
    ],
  },
  {
    id: 'career', name: 'Career', tagline: 'CVs, interviews and cover letters',
    q: 'office,interview', color: '#9B5DE5', best: 'Claude, ChatGPT',
    prompts: [
      { id: 'k1', title: 'CV bullets that show results', tags: ['cv', 'jobs'],
        text: 'Rewrite these job duties as CV bullet points. Start each with a strong verb and show a result with a number where possible. Role: [job title]. Duties: [paste duties]' },
      { id: 'k2', title: 'Mock interview with feedback', tags: ['interview', 'interactive'],
        text: 'Act as an interviewer for a [job title] role at a [company type]. Ask me one question at a time. After each answer, give feedback on clarity, evidence and confidence, then ask the next question. Do 8 questions.' },
      { id: 'k3', title: 'Cover letter that sounds human', tags: ['cover letter', 'jobs'],
        text: 'Write a cover letter for the [job title] role at [company]. My background: [paste background]. Match it to this job post: [paste job post]. Maximum 250 words, and avoid clichés like "passionate team player".' },
    ],
  },
  {
    id: 'images', name: 'Image creation', tagline: 'Scenes, logos and posters for image AI',
    q: 'painting,art', color: '#EF476F', best: 'Midjourney, DALL-E, Gemini, Firefly',
    prompts: [
      { id: 'i1', title: 'Photorealistic scene', tags: ['photo'],
        text: 'A photorealistic photo of [subject] in [place], [time of day] light, shot on a 35mm lens, shallow depth of field, natural colors, fine detail, no text.' },
      { id: 'i2', title: 'Simple logo concept', tags: ['logo', 'branding'],
        text: 'Design a simple logo for [brand name], a [type of business]. Style: [flat, minimal or hand-drawn]. Colors: [colors]. Show it on a plain white background. No gradients and no extra text.' },
      { id: 'i3', title: 'Event poster', tags: ['poster', 'events'],
        text: 'A bold event poster for [event] in [city]. Main colors: [colors]. Strong central image of [image idea], a large readable title area at the top, and space at the bottom for the date and venue.' },
    ],
  },
  {
    id: 'thinking', name: 'Debate & thinking', tagline: 'Test opinions before you defend them',
    q: 'debate,conference', color: '#118AB2', best: 'Claude, ChatGPT',
    prompts: [
      { id: 't1', title: 'Steelman my opinion', tags: ['opinion', 'critical thinking'],
        text: 'Here is my opinion: [your opinion]. First restate it in its strongest, fairest form. Then give the three best objections from people who disagree, and tell me what would have to be true for my opinion to be wrong.' },
      { id: 't2', title: 'Both sides, no side picked', tags: ['debate'],
        text: 'Present both sides of [issue] in equal depth. For each side give its best argument, its best evidence, and its weakest point. Do not tell me which side to pick.' },
      { id: 't3', title: 'Spot the flaw in an argument', tags: ['logic'],
        text: 'Read this argument: [paste argument]. List the logical fallacies and weak assumptions. For each one, explain why it is a problem and how to repair the argument.' },
    ],
  },
  {
    id: 'life', name: 'Daily life', tagline: 'Meals, schedules and hard messages',
    q: 'kitchen,home', color: '#06A77D', best: 'Any AI',
    prompts: [
      { id: 'd1', title: 'Meal plan on a budget', tags: ['food', 'budget'],
        text: 'Plan [number] days of meals for [number] people with a budget of [amount] per day in [country]. Use food that is easy to find locally: [foods]. Give a shopping list and quick cooking steps.' },
      { id: 'd2', title: 'Plan my week', tags: ['time', 'planning'],
        text: 'Here are my tasks and fixed commitments: [paste them]. Build a realistic weekly schedule with breaks. Put the hardest task at my best energy time ([morning or evening]) and leave one free block for surprises.' },
      { id: 'd3', title: 'Message to a friend after a fight', tags: ['relationships'],
        text: 'Help me write a short, honest message to [name] after we argued about [reason]. I want to [goal]. Keep it warm, with no blame and no long speech.' },
    ],
  },
]

// Background places that rotate behind the home page. "q" are image keywords.
export const PLACES = [
  { name: 'Kampala', q: 'kampala,uganda' },
  { name: 'Nairobi', q: 'nairobi,skyline' },
  { name: 'Cairo and the Pyramids', q: 'pyramids,giza' },
  { name: 'Victoria Falls', q: 'victoriafalls,waterfall' },
  { name: 'Mount Kilimanjaro', q: 'kilimanjaro,mountain' },
  { name: 'London', q: 'london,skyline' },
  { name: 'Paris', q: 'paris,eiffeltower' },
  { name: 'New York', q: 'newyork,skyline' },
  { name: 'Dubai', q: 'dubai,skyline' },
  { name: 'Tokyo', q: 'tokyo,city' },
  { name: 'Taj Mahal', q: 'tajmahal' },
]

export const photo = (q, w, h, lock = 1) =>
  `https://loremflickr.com/${w}/${h}/${q}?lock=${lock}`