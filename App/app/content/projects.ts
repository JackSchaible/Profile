/**
 * Single source of truth for every project on the site.
 * The home page and /projects both render from this file, so a project is
 * edited exactly once. `id` is also the stable URL anchor (e.g. /projects#laika).
 *
 * Inline markup: wrap text in *asterisks* to italicize it.
 */

export type ProjectGroup = "selected" | "recent" | "archive";
export type LinkKind = "launch" | "site" | "source" | "demo";
export type ProjectStatus = "live" | "in-development";

export interface ProjectLink {
  label: string;
  href: string;
  kind: LinkKind;
}

export interface ProjectSection {
  /** Optional anchor for the heading, e.g. /projects#spec-driven. */
  id?: string;
  heading?: string;
  paragraphs: string[];
}

export interface Project {
  /** Stable anchor. Don't rename without leaving a redirect for old links. */
  id: string;
  group: ProjectGroup;
  /** Company or "Independent" label shown beside the title. */
  context: string;
  /** Short mono label: the kind of work. */
  category: string;
  title: string;
  /** One-sentence summary shown in collapsed rows. */
  dek: string;
  sections: ProjectSection[];
  /** Small print under the body (credits, privacy notes). */
  notes?: string[];
  links?: ProjectLink[];
  /** Plain-text tech list, shown after the story, never as logos. */
  stack?: string[];
  /** Which illustration a recent project uses. */
  art?: "mouen" | "fringequest";
  /** Shown as a badge on recent projects, so live and in-progress are never confused. */
  status?: ProjectStatus;
}

const projects: Project[] = [
  {
    id: "laika",
    group: "selected",
    context: "LAIKA",
    category: "Film production",
    title: "How do you schedule a stop-motion film?",
    dek: "Big Boards for production planners and end-of-day reporting for assistant directors.",
    sections: [
      {
        heading: "What goes on which stage?",
        paragraphs: [
          "A sticky note is a pretty good user interface. You can move one in a second and see what else is happening around it. At LAIKA, I helped co-develop Big Boards, a tool that brings that way of scheduling into software for planning shots across stages, animators, and support teams.",
          "The trade-off was speed. Paper moves instantly, but our production data lived in ShotGrid, and waiting on a round trip for every interaction would have made for a very slow wall of sticky notes. We added caching, used Rust in the middleware, and changed the ShotGrid schema to fit how the studio actually works. I also helped move Big Boards from Scala to Rust and React.",
        ],
      },
      {
        heading: "At the end of the day",
        paragraphs: [
          "I also built a tool for assistant directors to record what happened on active stages and shots. I worked directly with animators and fabricators, helped prioritize engineering work, and mentored developers on our distributed team.",
        ],
      },
    ],
    notes: [
      "Film credit · *Wildwood* (2026) · Senior Software Engineers. The credit is a credit; it isn’t a claim about which tools were used on that film.",
      "The example on the home page uses fictional shots. The studio’s tools and production data are private.",
    ],
    stack: ["Rust", "React", "Scala", "Python", "ShotGrid"],
  },
  {
    id: "cgi",
    group: "selected",
    context: "CGI",
    category: "Developer experience",
    title: "Developer experience, AI tooling and a shared platform",
    dek: "Sharing technical leadership on a platform other teams build on, helping build our internal spec-driven development system, and putting Claude Code to work on the chores.",
    sections: [
      {
        heading: "Software other teams build on",
        paragraphs: [
          "I share technical leadership on a shared C#/.NET and AWS platform that several product teams build on. When we change part of it, I work with those teams to figure out which applications need to change first. I help plan the work, assign tasks to developers, guide implementation, and talk through design decisions.",
        ],
      },
      {
        id: "spec-driven",
        heading: "Building the tools I use to build software",
        paragraphs: [
          "At CGI we have an internal spec-driven development system: engineers write a specification first, and tooling and AI agents work from it. Another engineer leads the initiative. I’m one of its active technical contributors, and also one of its earliest adopters and beta testers.",
          "I help shape it across the whole lifecycle: how specifications are written and structured, the tooling that reads and processes them, how AI agents are orchestrated to implement them, and how the results are validated against the spec and its acceptance criteria. I also help refine the methodology around all of that.",
          "The useful part is the feedback loop. I use the system on real work every week, so I feel the friction before anyone else does, and I can usually tell a rough edge from a design problem. Then I send the fix as a pull request to the shared repository, so the next engineer doesn’t hit the same wall. A lot of that effort goes into the developer experience for the engineers adopting it: what they see on day one, where they get stuck, and what we can take away.",
        ],
      },
      {
        heading: "Where else I use AI",
        paragraphs: [
          "I set up recurring Claude Code tasks for two chores nobody enjoys. One scans our dependencies for known vulnerabilities. The other watches pull requests. Both only get my attention when something is worth it: a vulnerable package that needs a decision, or a pull request that has changed in a way I should look at.",
          "When I run several development tasks in parallel, I give each one acceptance criteria, then use automated tests to check the results.",
        ],
      },
    ],
    notes: [
      "The spec-driven system is internal. I’m describing my role in it, not its implementation, and client details stay private.",
    ],
    stack: ["C#", ".NET", "AWS", "Claude Code", "Spec-driven development"],
  },
  {
    id: "mouen",
    group: "recent",
    context: "Independent",
    category: "In development",
    title: "Mouen",
    dek: "A personal finance app for Canadians, in development.",
    status: "in-development",
    sections: [
      {
        paragraphs: [
          "I’m building a personal finance app for Canadians. One question I want it to answer is “What’s coming out of my accounts before I get paid again?”",
          "The app is still in development; what’s live today is the project site. Data comes in through event-driven ingestion, and the app is built with Next.js, AWS CDK, and Aurora PostgreSQL. Next on the list is an AI assistant that watches for changes worth a closer look and sends personalized alerts. That part is planned, not built.",
        ],
      },
    ],
    links: [
      {
        label: "Visit the project site",
        href: "https://mouen.ca/",
        kind: "site",
      },
    ],
    stack: ["Next.js", "AWS CDK", "Aurora PostgreSQL"],
    art: "mouen",
  },
  {
    id: "fringequest",
    group: "recent",
    context: "Independent",
    category: "Live app",
    title: "FringeQuest",
    dek: "A live festival planner for groups.",
    status: "live",
    sections: [
      {
        paragraphs: [
          "Two shows, ten minutes apart. Great, unless it takes fifteen minutes to walk between venues.",
          "I built FringeQuest, a festival planner that combines a group’s votes, availability, showtimes, and travel times into an itinerary people can actually follow. It’s live and open to anyone who signs up, and it runs on Angular, .NET, AWS Lambda, and DynamoDB.",
        ],
      },
    ],
    links: [
      {
        label: "Launch FringeQuest",
        href: "https://fringequest.app",
        kind: "launch",
      },
      {
        label: "View source on GitHub",
        href: "https://github.com/JackSchaible/fringe",
        kind: "source",
      },
    ],
    stack: ["Angular", ".NET", "AWS Lambda", "DynamoDB"],
    art: "fringequest",
  },
  {
    id: "glyph-editor",
    group: "archive",
    context: "Independent",
    category: "Side project",
    title: "Glyph Editor",
    dek: "A visual language for D&D spells",
    sections: [
      {
        paragraphs: [
          "Pick a spell’s properties, adjust the lines and colours, and export a custom glyph. I built the editor with React, TypeScript, SVG, and Canvas.",
        ],
      },
    ],
    links: [
      {
        label: "Try the editor",
        href: "https://glyphs.jackschaible.ca/",
        kind: "demo",
      },
      {
        label: "View source",
        href: "https://github.com/JackSchaible/glyph-editor",
        kind: "source",
      },
    ],
    stack: ["React", "TypeScript", "SVG", "Canvas"],
  },
  {
    id: "saturn-recipe-editor",
    group: "archive",
    context: "Independent",
    category: "Side project",
    title: "Saturn Recipe Editor",
    dek: "Visualizing supply chains in a game",
    sections: [
      {
        paragraphs: [
          "I built a React and Electron editor for game recipes. Changes sync with files on disk, and an SVG diagram shows how ingredients and outputs depend on one another.",
        ],
      },
    ],
    links: [
      {
        label: "View source",
        href: "https://github.com/JackSchaible/recipe-editor",
        kind: "source",
      },
    ],
    stack: ["React", "Electron", "SVG"],
  },
  {
    id: "workleap",
    group: "archive",
    context: "Workleap",
    category: "Employer",
    title: "Workleap",
    dek: "Shared React components and a .NET migration",
    sections: [
      {
        paragraphs: [
          "I helped maintain a .NET Framework product while adding features to the services that were gradually taking over its responsibilities. I also worked on the shared React components used across applications.",
        ],
      },
    ],
  },
  {
    id: "onebridge-irth",
    group: "archive",
    context: "OneBridge / Irth",
    category: "Employer",
    title: "OneBridge / Irth",
    dek: "From an operations dashboard to a developer toolkit",
    sections: [
      {
        paragraphs: [
          "I helped build a control panel for industrial pipeline operators using Angular, .NET, and GraphQL. As the product grew, I worked on a shared component library, documented how to use it, improved CI/CD, and mentored the engineers taking over the work.",
        ],
      },
    ],
  },
  {
    id: "ama",
    group: "archive",
    context: "Alberta Motor Association",
    category: "Employer",
    title: "Alberta Motor Association",
    dek: "Booking roadside service online",
    sections: [
      {
        paragraphs: [
          "I helped connect online booking with the software used in service trucks, so members could schedule services like tire changes and battery tests. I also led Angular modernization work and helped move the main site off WordPress.",
        ],
      },
    ],
  },
  {
    id: "pandell",
    group: "archive",
    context: "Pandell",
    category: "Employer",
    title: "Pandell",
    dek: "Land management software",
    sections: [
      {
        paragraphs: [
          "I built features for a land management system that stored spatial data in SQL Server. We used a test-driven approach to work with tables and relationships defined in metadata.",
        ],
      },
    ],
  },
  {
    id: "portfolio",
    group: "archive",
    context: "Independent",
    category: "This site",
    title: "Personal portfolio",
    dek: "How I put my site together",
    sections: [
      {
        paragraphs: [
          "My portfolio lives in a Next.js repository and exports as a static site. Every project on this page comes from a single typed content file.",
        ],
      },
    ],
    links: [
      {
        label: "View the portfolio repository",
        href: "https://github.com/JackSchaible/Profile",
        kind: "source",
      },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

export const projectsByGroup = (group: ProjectGroup): Project[] =>
  projects.filter((project) => project.group === group);

export default projects;
