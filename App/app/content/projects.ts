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
    dek: "How do you spell Fireball?",
    sections: [
      {
        paragraphs: [
          "Michael, my Dungeon Master, once shared a little book with me called *The Spell Writing Guide* by The Gorilla of Destiny. He thought it would absolutely fascinate me. I built an entire application around it, so I’d say he knows me pretty well.",
          "In Dungeons & Dragons, every wizard develops their own shorthand for recording spells in their spellbook. What that shorthand actually looks like is largely left to the imagination. The author of this little book took things a step further, devising a system that translates a spell’s properties, like range and damage type, into a glyph using a series of interconnected nodes.",
          "I turned that system into an interactive editor and took a few creative liberties of my own, adding customizable node arrangements, shapes, line styles, and colours.",
          "After all, *Fireball* should look different from *Fire Bolt*. But my *Fireball* should look different from yours, too.",
        ],
      },
    ],
    notes: [
      "The spell notation system is by The Gorilla of Destiny. I built Glyph Editor independently, without the author’s involvement or endorsement.",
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
      {
        label: "The Spell Writing Guide",
        href: "https://www.gorillaofdestiny.com/books-and-compendiums",
        kind: "site",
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
    dek: "Some assembly required.",
    sections: [
      {
        paragraphs: [
          "Saturn was my attempt at building a game somewhere between *Factorio* and a colony management simulator.",
          "Designing a crafting recipe is easy enough. Designing a whole bunch of interconnected recipes and keeping track of what depends on what gets considerably more interesting.",
          "So I built a little desktop application that let me create and edit recipes, visualize their dependencies as an interactive supply chain, and automatically synchronize changes with the game’s data files.",
          "I never did finish Saturn. But I think building a tool to help me build a game about building things is very much in the spirit of *Factorio*.",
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
    dek: "This could have been a Slack message.",
    sections: [
      {
        paragraphs: [
          "I spent six months working on Officevibe at Workleap, at a time when it often felt like the answer was AI and we were still trying to figure out what the question was.",
          "When we migrated from Azure DevOps to GitHub, we lost a handy little automation that notified the team on Slack whenever someone opened a pull request.",
          "Nobody asked me to bring it back. I just thought it was worth having, so I built a replacement. It ended up being used across the entire company.",
          "It was my favourite thing I built there.",
          "The trip to Montréal was pretty great, too.",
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
    dek: "A slightly different kind of pipeline.",
    sections: [
      {
        paragraphs: [
          "After being laid off from LAIKA, I found myself working on pipelines again. These ones had oil and gas in them.",
          "OneBridge was a company of about twenty people when I joined. The team tasked with building the next generation of its flagship application was considerably smaller. An architect, a product owner, and me.",
          "The architect and I built the entire front end and middle tier from scratch. That’s where I picked up a good chunk of my Azure experience. Once we had a working prototype, we brought on an additional development team, and I found myself spending more and more time mentoring engineers, reviewing pull requests, and conducting one-on-ones.",
          "When Irth acquired OneBridge, our architect wanted to make the interface we’d designed the standard across the company. I helped turn it into a fully documented, themeable component library, complete with published packages, interactive examples, and a Storybook-style component catalogue.",
          "We’d built the whole thing from scratch. The idea was that nobody else should have to.",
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
    dek: "Three months, give or take.",
    sections: [
      {
        paragraphs: [
          "I started at AMA building travel supplier microsites. We apparently did a good enough job that we were handed the keys to ama.ab.ca, where I wrote a migration utility to extract content from the old WordPress site and transform it for our in-house CMS.",
          "I also got remarkably good at building marketing campaign websites in a day or two. Design approvals could take their sweet time. Radio ads, unfortunately, had already been booked.",
          "Then came one of my favourite sets of requirements.",
          "*“Make online booking work.”*",
          "A colleague and I headed down to the tow truck department, met with operators, and investigated the dispatch system. We discovered that the vendor’s REST API was missing functionality we needed to book roadside services. Their timeline for adding it was a fairly emphatic *maybe*.",
          "So I worked out how their own application communicated with its backend and devised an alternative integration. I documented the approach, and we took it to our CTO for approval.",
          "He gave us three months to run it while the vendor situation was sorted out.",
          "I left AMA in 2021. I sometimes wonder if those three months are up yet.",
        ],
      },
    ],
    stack: ["Angular", "C#", "Azure"],
  },
  {
    id: "pandell",
    group: "archive",
    context: "Pandell",
    category: "Employer",
    title: "Pandell",
    dek: "How to get promoted at the Alberta Motor Association.",
    sections: [
      {
        paragraphs: [
          "After several years of trying to advance my career at AMA, I finally figured out what I was doing wrong. I was still working there.",
          "I joined Pandell, where I worked on land management software for the oil and gas industry. My introduction to the company involved a three-week training course on its rather unconventional database architecture.",
          "The idea was to make everything configurable. Tables, columns, relationships, all defined through metadata. An impressive exercise in abstraction that occasionally required 150 lines of SQL and a small army of common table expressions to accomplish what might otherwise have been a simple *SELECT*.",
          "A few months later, AMA called and offered me the senior position and pay raise I’d been after.",
          "I accepted.",
          "A month later, LAIKA called.",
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
    dek: "How to reschedule the moon.",
    sections: [
      {
        paragraphs: [
          "I’ve had this site since 2013, which is about as long as I’ve been doing this for a living. It’s been through dozens of iterations. In the last one, the first project I featured on my portfolio was my portfolio.",
          "In my defence, what do you put in a portfolio when so much of your work is under NDA?",
          "My favourite answer so far is the little shooting schedule at the top of the home page. I can’t give you a tour of Big Boards, the scheduling tool I helped build at LAIKA. But I can give you a much simpler version to play with. Drag the rocket from Monday to Wednesday and you’ve just rescheduled the moon.",
          "I wrote the previous version myself. This time I had a working prototype up in about half an hour while I was getting my hair done. ChatGPT and Claude wrote most of that first pass.",
          "Once it was live, I spent the rest of the night making a few minor adjustments.",
          "One of those was a complete rewrite.",
          "For reasons that escape me, the site was deploying to GitHub Pages. There was an AWS Amplify app in there somewhere, too. I decided to scrap the whole setup. I designed and built the new one myself, with Amazon S3 behind CloudFront.",
          "You’ll notice I’ve moved the portfolio down a bit.",
        ],
      },
    ],
    links: [
      {
        label: "Try the shooting schedule",
        href: "/#schedule",
        kind: "demo",
      },
      {
        label: "View the portfolio repository",
        href: "https://github.com/JackSchaible/Profile",
        kind: "source",
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Amazon S3",
      "Amazon CloudFront",
    ],
  },
];

export const projectsByGroup = (group: ProjectGroup): Project[] =>
  projects.filter((project) => project.group === group);

export default projects;
