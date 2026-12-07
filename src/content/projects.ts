import type { Project } from "../types";

/**
 * Project content. Everything here is based on the projects' source code and READMEs;
 * nothing describes functionality that doesn't exist.
 */
export const projects: Project[] = [
  {
    slug: "jobos",
    name: "JobOS",
    year: "2026",
    status: "In progress",
    featured: true,
    summary:
      "A job application tracker. You paste the link to a job posting, and a Flask endpoint uses the Gemini API " +
      "to extract the company, a short summary, the workload and the location as JSON.",
    contribution:
      "Built alone. Most of the work went into making the AI step predictable: a fixed response format, no " +
      "invented values, and clear errors when the API is unavailable or rate-limited.",
    stack: ["Python", "Flask", "Gemini API", "JavaScript"],
    github: "https://github.com/fatlumrexhepi/JobOS",
    detail: {
      lead: "A job application tracker that fills in the details of an application from the link to a job posting.",
      role: "Solo project: backend, AI integration and frontend",
      sections: [
        {
          heading: "Why I built it",
          blocks: [
            {
              kind: "paragraph",
              text:
                "When applying for jobs I kept copying the same details out of each posting: company, workload, " +
                "location and a rough idea of the role. I wanted to paste a link and have that filled in, so I " +
                "could spend the time on the application itself.",
            },
          ],
        },
        {
          heading: "How it works",
          blocks: [
            {
              kind: "list",
              ordered: true,
              items: [
                "The user pastes a job posting URL into the frontend.",
                "JavaScript sends the URL to a Flask endpoint.",
                "The backend asks Gemini to read the posting, using its URL context and search tools, and to return the company, a summary, the workload and the location.",
                "The backend parses the answer, fills in defaults and returns one JSON object.",
                "The frontend stores the application in localStorage. From there it can be edited, given a status and deleted, and a dashboard counts applications, interviews and pending ones.",
              ],
            },
          ],
        },
        {
          heading: "Implementation decisions",
          blocks: [
            {
              kind: "paragraph",
              text:
                "A language model doesn’t reliably return what you ask for. Most of the backend exists to turn " +
                "its answer into something the frontend can trust.",
            },
            {
              kind: "list",
              items: [
                "The prompt asks for JSON only, with empty strings for missing information, and tells the model not to invent anything. If the page can’t be accessed, it should return an error object instead.",
                "The model sometimes wraps its JSON in Markdown code fences, so these are stripped before parsing.",
                "The endpoint always returns the same fields. Status defaults to “Pending” and notes start empty, so the frontend doesn’t have to handle missing keys.",
                "Rate limits from the API come back as HTTP 429 with a readable message. Other API errors return 502, and anything unexpected returns 500 and is logged on the server.",
                "The API key and model name are read from environment variables, and CORS only allows the local frontend’s origin.",
              ],
            },
            {
              kind: "code",
              language: "python",
              caption: "Error handling in backend.py",
              code: `except errors.ClientError as e:
    if e.code == 429:
        return jsonify({
            "error": "Gemini API limit reached. Please try again later."
        }), 429

    app.logger.exception("Gemini API error")
    return jsonify({"error": "Gemini API error"}), 502

except Exception:
    app.logger.exception("Analysis failed")
    return jsonify({"error": "Analysis failed"}), 500`,
            },
          ],
        },
        {
          heading: "Limitations and next steps",
          blocks: [
            {
              kind: "list",
              items: [
                "Applications are stored in the browser, so they don’t sync between devices. Moving them into a database with user accounts is the next step.",
                "Extraction depends on the job site being reachable and on the Gemini API being available.",
                "Search and filtering are planned but not built yet.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "numra",
    name: "Numra",
    year: "2025",
    featured: true,
    summary:
      "A finance tracker for recording income and expenses. Besides creating, editing and deleting transactions, " +
      "it shows month-end balances for each year, carried forward from one month to the next.",
    contribution:
      "Started as a school project at Kantonsschule Baden. I kept working on it afterwards, mainly on the data " +
      "model and the balance calculation.",
    stack: ["Python", "Flask", "SQLAlchemy", "SQLite"],
    github: "https://github.com/fatlumrexhepi/Numra",
    detail: {
      lead: "A finance tracker for recording income and expenses and seeing the balance month by month.",
      role: "Started as a school project at Kantonsschule Baden; extended on my own afterwards",
      sections: [
        {
          heading: "What it does",
          blocks: [
            {
              kind: "paragraph",
              text:
                "You can add, edit and delete transactions, each with a type (income or expense), an amount, a " +
                "category and a date. The overview lists all transactions, shows the current balance and has a " +
                "table of month-end balances for every year that contains data.",
            },
          ],
        },
        {
          heading: "How it’s built",
          blocks: [
            {
              kind: "paragraph",
              text:
                "Numra is a server-rendered Flask application. Every page is a Jinja2 template, and each action " +
                "(add, edit, delete) has its own route that redirects back to the overview when it’s done. Data " +
                "is stored in SQLite through a single SQLAlchemy model.",
            },
            {
              kind: "code",
              language: "python",
              caption: "The data model in app.py",
              code: `class Transaction(db.Model):
    __tablename__ = 'transactions'
    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(10), nullable=False)
    amount = db.Column(db.Float, nullable=False)
    category = db.Column(db.String(50), nullable=False)
    date = db.Column(db.DateTime, nullable=False, default=datetime.utcnow)`,
            },
          ],
        },
        {
          heading: "The monthly balance",
          blocks: [
            {
              kind: "paragraph",
              text:
                "This is the main piece of logic in the app. Transactions are loaded in date order and summed per " +
                "month. Months without transactions stay empty instead of showing zero. Each month’s total is then " +
                "added to the previous month’s balance, so the table shows how the balance develops over the year " +
                "rather than isolated monthly totals.",
            },
            {
              kind: "paragraph",
              text:
                "Amounts are checked on the server before anything is saved. If the input isn’t a valid number, the " +
                "form is shown again and nothing is written to the database.",
            },
          ],
        },
        {
          heading: "What I would change now",
          blocks: [
            {
              kind: "list",
              items: [
                "Store amounts as integer cents or Decimal instead of floats, to avoid rounding errors with money.",
                "Delete transactions through a POST request with CSRF protection rather than a plain GET link.",
                "Load the secret key from an environment variable instead of the source code.",
                "Add tests for the balance calculation, since that is where mistakes are hardest to notice.",
              ],
            },
          ],
        },
      ],
    },
  },
  {
    slug: "linear-solver",
    name: "Linear system solver",
    year: "University exercise",
    featured: false,
    summary:
      "A numerical solver for systems of linear equations, implementing Gaussian elimination with scaled " +
      "partial pivoting, back substitution and singular matrix detection.",
    stack: ["Python", "NumPy"],
    github: "https://github.com/fatlumrexhepi/matrix_gauss-algorithm",
  },
  {
    slug: "krypta",
    name: "Krypta",
    year: "2026",
    featured: false,
    summary:
      "A lightweight, browser-based password generator that creates random 15-character passwords using " +
      "letters, numbers and special characters, with one-click clipboard functionality.",
    stack: ["JavaScript", "HTML", "CSS"],
    github: "https://github.com/fatlumrexhepi/Krypta",
  },
];

export const featuredProjects = projects.filter((p) => p.featured);
export const otherProjects = projects.filter((p) => !p.featured);

export function findProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
