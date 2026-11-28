/*
 * The AI Advantage Kit — workflow content
 * ---------------------------------------------------------------
 * This is the ONLY file you need to edit to change the content.
 *
 * - Workflow numbers (01–25) are assigned automatically from the order below.
 * - `prompt: null` shows a clearly labeled placeholder on the page.
 *   Replace `null` with the final master prompt as a template string:
 *     prompt: `You are a ...`
 * - `platforms` lists the AI assistants the workflow works with.
 * - `steps` are the short "How to use" instructions.
 */
window.AIK_CONTENT = {
  categories: [
    {
      id: "business",
      name: "Business & Money",
      intro: "Find opportunities, test ideas and protect your margins.",
      workflows: [
        {
          title: "Business Opportunity Finder",
          benefit: "Turn your skills, budget and market into a shortlist of business ideas worth testing.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Note your skills, budget, available time and target market.",
            "Paste the master prompt and answer its questions honestly.",
            "Pick the top two ideas and ask for a 30-day test plan for each."
          ],
          prompt: null
        },
        {
          title: "Market Validation Engine",
          benefit: "Pressure-test an idea against real demand before you spend money building it.",
          platforms: ["ChatGPT", "Claude", "Perplexity"],
          steps: [
            "Describe your idea, who it is for and the problem it solves.",
            "Paste the master prompt and let it challenge your assumptions.",
            "Run the suggested low-cost tests before you build anything."
          ],
          prompt: null
        },
        {
          title: "Competitor Intelligence",
          benefit: "Map who you are up against, where they are weak and how to stand apart.",
          platforms: ["ChatGPT", "Claude", "Perplexity", "Gemini"],
          steps: [
            "List three to five competitors, with links if you have them.",
            "Paste the master prompt and add your own offer for comparison.",
            "Use the gap analysis to sharpen your positioning."
          ],
          prompt: null
        },
        {
          title: "Subscription Killer",
          benefit: "Audit recurring charges and find what to cancel, downgrade or renegotiate.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Export or list your subscriptions with prices and billing dates.",
            "Remove account numbers and personal details before pasting.",
            "Follow the cancel, keep and negotiate list it gives you."
          ],
          prompt: null
        },
        {
          title: "Negotiation Simulator",
          benefit: "Rehearse a tough negotiation against a realistic counterpart before it counts.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Write down what you want, your walk-away point and the other side's role.",
            "Paste the master prompt and play the conversation out in real time.",
            "Ask for a debrief and run the scenario again with a harder opponent."
          ],
          prompt: null
        }
      ]
    },
    {
      id: "creativity",
      name: "Creativity & Design",
      intro: "Art direction, brand and product visuals on demand.",
      workflows: [
        {
          title: "Product Photography Studio",
          benefit: "Plan studio-quality product shots and image prompts without hiring a photographer.",
          platforms: ["ChatGPT", "Gemini", "Midjourney"],
          steps: [
            "Have a clear photo or description of your product ready.",
            "Paste the master prompt and choose a style and setting.",
            "Use the generated shot list and image prompts in your image tool."
          ],
          prompt: null
        },
        {
          title: "Brand Identity Studio",
          benefit: "Define a name, voice, palette and visual direction that work as one system.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Describe your business, audience and the feeling you want to create.",
            "Paste the master prompt and review each brand element in turn.",
            "Save the final brand sheet as your reference for every project."
          ],
          prompt: null
        },
        {
          title: "Website Architect",
          benefit: "Go from rough idea to sitemap, page structure and conversion-ready copy.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Note your site's goal, audience and the action you want visitors to take.",
            "Paste the master prompt and approve the sitemap first.",
            "Work through each page's structure and copy one at a time."
          ],
          prompt: null
        },
        {
          title: "Creative Director",
          benefit: "Get sharp creative concepts and a clear brief for any campaign or project.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Summarize the project, audience, budget and deadline.",
            "Paste the master prompt and review the three concept routes.",
            "Choose one route and ask for the full creative brief."
          ],
          prompt: null
        },
        {
          title: "Design Critic",
          benefit: "Receive honest, specific feedback on a design and a ranked list of fixes.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Upload a screenshot of your design, or describe it in detail.",
            "Paste the master prompt and state the design's goal.",
            "Fix the highest-impact issues first, then ask for a second review."
          ],
          prompt: null
        }
      ]
    },
    {
      id: "research",
      name: "Research & Intelligence",
      intro: "Faster answers, better evidence, clearer judgement.",
      workflows: [
        {
          title: "Deep Research Analyst",
          benefit: "Turn a broad question into a structured, sourced briefing you can act on.",
          platforms: ["ChatGPT", "Claude", "Perplexity", "Gemini"],
          steps: [
            "Write the question you need answered and why it matters.",
            "Paste the master prompt into an assistant with web access.",
            "Check the key sources it cites before you rely on the findings."
          ],
          prompt: null
        },
        {
          title: "Personal Advisory Board",
          benefit: "Consult a panel of expert perspectives on your hardest decisions.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Describe the situation, your options and what is at stake.",
            "Paste the master prompt and hear each advisor's view.",
            "Ask the board to debate, then summarize where they agree."
          ],
          prompt: null
        },
        {
          title: "Truth Detector",
          benefit: "Check claims, spot weak evidence and separate fact from spin.",
          platforms: ["ChatGPT", "Claude", "Perplexity"],
          steps: [
            "Copy the claim, article or post you want to check.",
            "Paste the master prompt into an assistant with web access.",
            "Review the evidence rating and follow up on anything unclear."
          ],
          prompt: null
        },
        {
          title: "Smart Shopper",
          benefit: "Compare options on what actually matters and buy with confidence.",
          platforms: ["ChatGPT", "Perplexity", "Gemini"],
          steps: [
            "Note what you are buying, your budget and must-have features.",
            "Paste the master prompt and list the options you are considering.",
            "Confirm current prices and reviews before you buy."
          ],
          prompt: null
        },
        {
          title: "Document Intelligence",
          benefit: "Pull key points, risks and actions out of long documents in minutes.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Upload the document, or paste its text, removing private data first.",
            "Paste the master prompt and say what you need from the document.",
            "Ask follow-up questions on any section that needs more detail."
          ],
          prompt: null
        }
      ]
    },
    {
      id: "productivity",
      name: "Productivity & Career",
      intro: "Run your week, automate the busywork, move up.",
      workflows: [
        {
          title: "Personal Chief of Staff",
          benefit: "Turn a messy to-do list into a clear, prioritized plan for your week.",
          platforms: ["ChatGPT", "Claude", "Gemini", "Copilot"],
          steps: [
            "Dump every task, meeting and deadline on your mind into one list.",
            "Paste the master prompt and add your available hours.",
            "Block the plan into your calendar and check in again midweek."
          ],
          prompt: null
        },
        {
          title: "Automation Architect",
          benefit: "Find repetitive tasks and design no-code automations to handle them.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "List the tasks you repeat each week and the tools you use.",
            "Paste the master prompt and rank tasks by time spent.",
            "Build the first automation step by step with its guidance."
          ],
          prompt: null
        },
        {
          title: "Interview Simulator",
          benefit: "Practice realistic interviews and get scored feedback on every answer.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Have the job description and your CV or résumé ready.",
            "Paste the master prompt and answer one question at a time.",
            "Review the feedback and retry your weakest answers."
          ],
          prompt: null
        },
        {
          title: "Career Strategist",
          benefit: "Map your next career move and the concrete steps to get there.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Summarize your experience, strengths and where you want to be.",
            "Paste the master prompt and explore the suggested paths.",
            "Commit to the 90-day plan for the path you choose."
          ],
          prompt: null
        },
        {
          title: "Communication Expert",
          benefit: "Write emails, messages and updates that land the first time.",
          platforms: ["ChatGPT", "Claude", "Gemini", "Copilot"],
          steps: [
            "Note who you are writing to, the goal and any draft you have.",
            "Paste the master prompt and choose the tone you need.",
            "Pick the best version and adjust it in your own words."
          ],
          prompt: null
        }
      ]
    },
    {
      id: "learning",
      name: "Learning & Personal Growth",
      intro: "Learn anything, think better, decide well.",
      workflows: [
        {
          title: "Personal University",
          benefit: "Build a structured curriculum for any subject, paced to your schedule.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Choose a subject, your current level and weekly study time.",
            "Paste the master prompt and approve the course outline.",
            "Start lesson one and return each session for the next."
          ],
          prompt: null
        },
        {
          title: "Socratic Tutor",
          benefit: "Learn by being questioned, so you understand ideas instead of memorizing them.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Pick one concept you want to understand deeply.",
            "Paste the master prompt and answer each question in your own words.",
            "Ask for a summary of what you worked out at the end."
          ],
          prompt: null
        },
        {
          title: "Book Intelligence",
          benefit: "Extract the core ideas of a book and turn them into actions.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Name the book and author, and what you want from it.",
            "Paste the master prompt and review the key ideas.",
            "Choose three actions to apply this week."
          ],
          prompt: null
        },
        {
          title: "Skill Accelerator",
          benefit: "Break a new skill into focused drills and reach competence faster.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Name the skill, your current level and your goal.",
            "Paste the master prompt and get your practice plan.",
            "Report back after each session to adjust the next drill."
          ],
          prompt: null
        },
        {
          title: "Decision Engine",
          benefit: "Weigh options against your priorities and make clear, defensible choices.",
          platforms: ["ChatGPT", "Claude", "Gemini"],
          steps: [
            "Write down the decision, your options and what matters most.",
            "Paste the master prompt and score each option with it.",
            "Sleep on the result, then confirm or revisit your choice."
          ],
          prompt: null
        }
      ]
    }
  ]
};
