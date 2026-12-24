import type { Stage } from "../types";

// Checked against the course pages on academy.claude.com in December 2026.
// Course minutes come from Claude Academy, pro-rated when only some lessons are taken.
// Reading and build minutes are time boxes, not measured lengths.

export const ACADEMY = "https://academy.claude.com/courses/";

export const STAGES: Stage[] = [
  {
    id: "api",
    label: { en: "API", ar: "الواجهة" },
    title: { en: "Claude's API, in TypeScript", ar: "واجهة Claude البرمجية بلغة TypeScript" },
    goal: {
      en: "Call Claude from NestJS with streaming, typed tools and a model you picked on purpose.",
      ar: "استدعِ Claude من NestJS مع بثّ الرد وأدوات محدّدة الأنواع ونموذج اخترته عن قصد.",
    },
    steps: [
      {
        id: "platform-101",
        kind: "course",
        title: { en: "Claude Platform 101", ar: "Claude Platform 101" },
        minutes: 55,
        why: {
          en: "You've called LLM APIs before, so skip the intro and go to what's specific to Claude.",
          ar: "سبق أن استخدمت واجهات نماذج لغوية، فتجاوز المقدمة واذهب إلى ما يخص Claude تحديدًا.",
        },
        url: `${ACADEMY}claude-platform-101`,
        totalLessons: 13,
        take: [
          "Choosing the right model",
          "The agent loop explained",
          "What is tool use?",
          "What is thinking?",
          "Built-in tools",
          "Context management",
          "What are managed agents?",
          "Building your first managed agent",
        ],
        skip: [
          "What is the Claude Platform?",
          "Your first API call",
          "Skills",
          "MCP",
          "Building with Claude Code",
        ],
      },
      {
        id: "ts-sdk",
        kind: "reading",
        title: { en: "Claude TypeScript SDK", ar: "حزمة Claude للغة TypeScript" },
        minutes: 45,
        why: {
          en: "The courses teach in Python. This is the page you'll keep open while you build in TypeScript.",
          ar: "الدورات تشرح بلغة Python، وهذه هي الصفحة التي ستبقيها مفتوحة وأنت تبني بلغة TypeScript.",
        },
        url: "https://platform.claude.com/docs/en/cli-sdks-libraries/sdks/typescript",
      },
      {
        id: "tool-use",
        kind: "course",
        title: { en: "Tool use with the Messages API", ar: "Tool use with the Messages API" },
        minutes: 80,
        why: {
          en: "Fixes what breaks after the first demo: wrong tool picked, rejected calls, frozen spinners, rising cost.",
          ar: "تعالج ما يتعطّل بعد أول تجربة: اختيار أداة خاطئة، وطلبات مرفوضة، وانتظار بلا استجابة، وتكلفة متزايدة.",
        },
        url: `${ACADEMY}tool-use-with-the-messages-api`,
        totalLessons: 8,
        take: [
          "Creating tools that Claude picks",
          "Strict tool use: Stop rejecting your own calls",
          "Parallel tool calling: Cut the latency",
          "Streaming tool calls: No more frozen spinners",
          "Code execution: Claude runs the code it writes",
          "Web search: Answers from the sites you trust",
          "Cut the cost of tool-heavy workflows",
        ],
        skip: ["Computer use: Automate desktop software with no API"],
      },
      {
        id: "build-assistant",
        kind: "build",
        title: { en: "A streaming assistant in NestJS", ar: "مساعد يبثّ ردوده في NestJS" },
        minutes: 360,
        why: {
          en: "A NestJS endpoint that streams Claude's answer and can call two tools over a small tickets table in PostgreSQL. A React page shows the answer and each tool call as it happens.",
          ar: "نقطة وصول في NestJS تبثّ رد Claude وتستطيع استدعاء أداتين على جدول تذاكر صغير في PostgreSQL، وصفحة React تعرض الرد وكل استدعاء أداة لحظة حدوثه.",
        },
        doneWhen: [
          {
            en: "Answers stream as they're written, and the stop button works",
            ar: "يظهر الرد أثناء كتابته، وزر الإيقاف يعمل",
          },
          {
            en: "Both tools use strict schemas and run in parallel when they can",
            ar: "الأداتان تستخدمان مخططات صارمة وتعملان بالتوازي متى أمكن",
          },
          {
            en: "Every request logs its tokens, cost and latency",
            ar: "كل طلب يسجّل عدد الرموز والتكلفة وزمن الاستجابة",
          },
        ],
      },
    ],
  },
  {
    id: "context",
    label: { en: "Context", ar: "السياق" },
    title: { en: "Context and retrieval", ar: "السياق والاسترجاع" },
    goal: {
      en: "Give the model the right documents, in Arabic and English, and show where each answer came from.",
      ar: "أعطِ النموذج المستندات المناسبة بالعربية والإنجليزية، وبيّن مصدر كل إجابة.",
    },
    steps: [
      {
        id: "right-context",
        kind: "course",
        title: { en: "Give Claude the right context", ar: "Give Claude the right context" },
        minutes: 120,
        why: {
          en: "Take all of it. Citations, caching, batching and memory are what separate a demo from a product.",
          ar: "خذها كاملة، فالاستشهاد بالمصادر والتخزين المؤقت والمعالجة بالدفعات والذاكرة هي ما يفصل التجربة عن المنتج.",
        },
        url: `${ACADEMY}give-claude-the-right-context`,
        totalLessons: 11,
        take: [
          "Send Claude an image or a PDF",
          "Reuse a file with the Files API",
          "Show where Claude's answers about your documents come from",
          "Send Claude only the documents that match a user's question",
          "Check a request's size and cost before you send it",
          "Use prompt caching for system prompts and documents",
          "Cache a conversation that has many turns",
          "Send Claude hundreds of requests in one batch",
          "Use tokens efficiently so your AI agent can finish long tasks",
          "Use server-side compaction to keep your AI agent working on long tasks",
          "Use the memory tool to save details your AI agent needs later",
        ],
        skip: [],
      },
      {
        id: "api-rag",
        kind: "course",
        title: {
          en: "Building with the Claude API: RAG section only",
          ar: "قسم RAG من دورة Building with the Claude API",
        },
        minutes: 55,
        why: {
          en: "One section of a nine-hour course. It walks through chunking, embeddings and mixing two indexes.",
          ar: "قسم واحد من دورة مدتها تسع ساعات، يشرح تقسيم النصوص والتضمينات والجمع بين فهرسين.",
        },
        url: `${ACADEMY}building-with-the-claude-api`,
        totalLessons: 67,
        take: [
          "Introducing Retrieval Augmented Generation",
          "Text chunking strategies",
          "Text embeddings",
          "The full RAG flow",
          "Implementing the RAG flow",
          "BM25 lexical search",
          "A Multi-Index RAG pipeline",
        ],
        skip: [],
      },
      {
        id: "embeddings",
        kind: "reading",
        title: { en: "Embeddings", ar: "التضمينات" },
        minutes: 30,
        why: {
          en: "Anthropic doesn't make an embedding model, so you choose one. Test it on Arabic before you commit.",
          ar: "لا تقدّم Anthropic نموذج تضمين خاصًا بها، فالاختيار لك. جرّبه على نصوص عربية قبل أن تعتمده.",
        },
        url: "https://platform.claude.com/docs/en/build-with-claude/embeddings",
      },
      {
        id: "build-library",
        kind: "build",
        title: { en: "The Abbasid history library", ar: "مكتبة التاريخ العباسي" },
        minutes: 600,
        why: {
          en: "Ask questions in Arabic or English over public-domain history sources, stored in PostgreSQL with pgvector. It doubles as a research desk for The Last Abbasid.",
          ar: "اسأل بالعربية أو الإنجليزية عن مصادر تاريخية متاحة للعموم، محفوظة في PostgreSQL مع pgvector. وستكون أيضًا مكتب بحث للعبة «آخر العباسيين».",
        },
        doneWhen: [
          {
            en: "Search combines keywords and vectors",
            ar: "البحث يجمع بين الكلمات المفتاحية والمتجهات",
          },
          {
            en: "Every answer cites the passage it used",
            ar: "كل إجابة تستشهد بالمقطع الذي اعتمدت عليه",
          },
          {
            en: "An Arabic question finds English sources, and the other way round",
            ar: "السؤال العربي يجد مصادر إنجليزية، والعكس صحيح",
          },
        ],
      },
    ],
  },
  {
    id: "evals",
    label: { en: "Evals", ar: "التقييم" },
    title: { en: "Evals", ar: "التقييم" },
    goal: {
      en: "Know whether a new prompt, model or index made things better before you ship it.",
      ar: "اعرف هل حسّن التغيير في الموجّه أو النموذج أو الفهرس النتائج قبل أن تنشره.",
    },
    steps: [
      {
        id: "intro-evals",
        kind: "course",
        title: { en: "Introduction to evals", ar: "Introduction to evals" },
        minutes: 60,
        why: {
          en: "Short, and it covers the part most tutorials leave out: running evals in CI and watching for drift.",
          ar: "قصيرة، وتغطي ما تهمله معظم الشروحات: تشغيل التقييم ضمن CI ومراقبة تراجع الجودة مع الوقت.",
        },
        url: `${ACADEMY}introduction-to-evals`,
        totalLessons: 4,
        take: [
          "When to use what model",
          "Build a minimum viable eval",
          "Iterate the prompt before you upgrade the model",
          "Evals in production: CI, batch, and drift",
        ],
        skip: [],
      },
      {
        id: "api-evals",
        kind: "course",
        title: {
          en: "Building with the Claude API: prompt evaluation section only",
          ar: "قسم تقييم الموجّهات من دورة Building with the Claude API",
        },
        minutes: 50,
        why: {
          en: "Shows how to write the graders themselves, both in code and with a model as the judge.",
          ar: "يوضّح كيف تكتب المقيّمات نفسها، سواء بالكود أو باستخدام نموذج يقوم بدور الحكم.",
        },
        url: `${ACADEMY}building-with-the-claude-api`,
        totalLessons: 67,
        take: [
          "Prompt evaluation",
          "A typical eval workflow",
          "Generating test datasets",
          "Running the eval",
          "Model based grading",
          "Code based grading",
        ],
        skip: [],
      },
      {
        id: "build-evals",
        kind: "build",
        title: { en: "An eval gate for the library", ar: "بوابة تقييم للمكتبة" },
        minutes: 360,
        why: {
          en: "Thirty real questions with expected answers, half of them in Arabic. Grade with code where you can, and with a model where you can't.",
          ar: "ثلاثون سؤالًا حقيقيًا بإجابات متوقعة، نصفها بالعربية. قيّم بالكود حيث يمكن، وبنموذج حيث لا يمكن.",
        },
        doneWhen: [
          {
            en: "A GitHub Action blocks the merge when the score drops",
            ar: "GitHub Action يمنع الدمج عندما تنخفض النتيجة",
          },
          {
            en: "You've compared at least two models on cost and accuracy",
            ar: "قارنت بين نموذجين على الأقل من حيث التكلفة والدقة",
          },
          {
            en: "Arabic and English have separate scores",
            ar: "للعربية والإنجليزية نتيجتان منفصلتان",
          },
        ],
      },
    ],
  },
  {
    id: "mcp",
    label: { en: "MCP", ar: "MCP" },
    title: { en: "MCP beyond localhost", ar: "‏MCP خارج جهازك" },
    goal: {
      en: "You've already built an MCP server. Now give one a URL, a sign-in and a screen.",
      ar: "سبق أن بنيت خادم MCP. الآن أعطِه رابطًا وتسجيل دخول وواجهة.",
    },
    steps: [
      {
        id: "build-mcp",
        kind: "course",
        title: { en: "Build an MCP server", ar: "Build an MCP server" },
        minutes: 80,
        why: {
          en: "You know the basics, so take the lessons about hosting, sign-in and tools that Claude uses well.",
          ar: "أنت تعرف الأساسيات، فخذ الدروس الخاصة بالاستضافة وتسجيل الدخول والأدوات التي يحسن Claude استخدامها.",
        },
        url: `${ACADEMY}build-an-mcp-server`,
        totalLessons: 13,
        take: [
          "Build MCP tools around the tasks people ask Claude to do",
          "Write descriptions for your MCP tools",
          "Write error messages for your MCP tools",
          "Give your MCP server a URL",
          "Choose a sign-in option for your MCP server",
          "Pass data from one MCP tool to another",
          "Keep long-running MCP tools from timing out",
        ],
        skip: [
          "Choose between direct API calls, a CLI, and an MCP server",
          "Test MCP tools with the MCP Inspector",
          "Add an MCP server to Claude Code",
          "Choose between MCP tools, resources, and prompts",
          "Add a resource to your MCP server",
          "Add a prompt to your MCP server",
        ],
      },
      {
        id: "mcp-advanced",
        kind: "course",
        title: {
          en: "Model Context Protocol: Advanced topics",
          ar: "Model Context Protocol: Advanced topics",
        },
        minutes: 35,
        why: {
          en: "Only the lessons you need to run a remote server and scale it past one instance.",
          ar: "الدروس التي تحتاجها فقط لتشغيل خادم بعيد وتوسيعه إلى أكثر من نسخة.",
        },
        url: `${ACADEMY}model-context-protocol-advanced-topics`,
        totalLessons: 11,
        take: [
          "Log and progress notifications",
          "The StreamableHTTP transport",
          "StreamableHTTP in depth",
          "State and the StreamableHTTP transport",
        ],
        skip: [
          "Sampling",
          "Sampling walkthrough",
          "Notifications walkthrough",
          "Roots",
          "Roots walkthrough",
          "JSON message types",
          "The STDIO transport",
        ],
      },
      {
        id: "mcp-ts-sdk",
        kind: "reading",
        title: { en: "MCP TypeScript SDK", ar: "حزمة MCP للغة TypeScript" },
        minutes: 45,
        why: {
          en: "Read the server and authorization guides for v2, the current release. Where a course disagrees with these docs, follow the docs.",
          ar: "اقرأ دليلي الخادم والتفويض للإصدار الثاني v2، وهو الإصدار الحالي. وإن اختلفت دورة مع هذا التوثيق فاتبع التوثيق.",
        },
        url: "https://ts.sdk.modelcontextprotocol.io/v2/",
      },
      {
        id: "mcp-apps",
        kind: "reading",
        title: { en: "MCP Apps", ar: "تطبيقات MCP" },
        minutes: 30,
        why: {
          en: "Lets a tool show an interactive screen inside Claude. Your frontend experience pays off here.",
          ar: "تتيح للأداة عرض واجهة تفاعلية داخل Claude، وهنا تظهر فائدة خبرتك في الواجهات.",
        },
        url: "https://modelcontextprotocol.io/extensions/apps",
      },
      {
        id: "build-remote-mcp",
        kind: "build",
        title: { en: "The library, inside Claude", ar: "المكتبة داخل Claude" },
        minutes: 480,
        why: {
          en: "Put the history library behind an MCP server on a public URL, so you can question it from Claude on any device.",
          ar: "ضع مكتبة التاريخ خلف خادم MCP على رابط عام، لتسألها من Claude على أي جهاز.",
        },
        doneWhen: [
          {
            en: "It runs over Streamable HTTP with a real sign-in, not a shared key",
            ar: "يعمل عبر Streamable HTTP بتسجيل دخول حقيقي لا بمفتاح مشترك",
          },
          {
            en: "Error messages tell Claude how to recover",
            ar: "رسائل الخطأ تخبر Claude كيف يصحّح المسار",
          },
          {
            en: "One tool answers with a screen, such as a timeline of events",
            ar: "إحدى الأدوات ترد بواجهة، مثل خط زمني للأحداث",
          },
        ],
      },
    ],
  },
  {
    id: "agents",
    label: { en: "Agents", ar: "الوكلاء" },
    title: { en: "Agents", ar: "الوكلاء" },
    goal: {
      en: "Build an agent that finishes real work on its own and stops for approval at the right moment.",
      ar: "ابنِ وكيلًا ينجز عملًا حقيقيًا وحده، ويتوقف لطلب الموافقة في اللحظة المناسبة.",
    },
    steps: [
      {
        id: "effective-agents",
        kind: "reading",
        title: { en: "Building effective agents", ar: "بناء وكلاء فعّالين" },
        minutes: 30,
        why: {
          en: "Read this first. It helps you decide when a plain workflow beats an agent.",
          ar: "ابدأ بهذا المقال، فهو يساعدك على معرفة متى يكون مسار العمل البسيط أفضل من الوكيل.",
        },
        url: "https://www.anthropic.com/engineering/building-effective-agents",
      },
      {
        id: "api-agents",
        kind: "course",
        title: {
          en: "Building with the Claude API: agents section only",
          ar: "قسم الوكلاء من دورة Building with the Claude API",
        },
        minutes: 55,
        why: {
          en: "The same patterns as the article, in working code: chaining, routing, parallel runs and full agents.",
          ar: "الأنماط نفسها الواردة في المقال، لكن بكود يعمل: التسلسل والتوجيه والتشغيل المتوازي والوكلاء.",
        },
        url: `${ACADEMY}building-with-the-claude-api`,
        totalLessons: 67,
        take: [
          "Agents and workflows",
          "Parallelization workflows",
          "Chaining workflows",
          "Routing workflows",
          "Agents and tools",
          "Environment inspection",
          "Workflows vs agents",
        ],
        skip: [],
      },
      {
        id: "agent-sdk",
        kind: "reading",
        title: { en: "Claude Agent SDK", ar: "حزمة Claude Agent SDK" },
        minutes: 60,
        why: {
          en: "The tools, permissions and hooks behind Claude Code, as a TypeScript library. Do the quickstart too.",
          ar: "الأدوات والصلاحيات والخطافات التي يعمل بها Claude Code، في مكتبة TypeScript. نفّذ البداية السريعة أيضًا.",
        },
        url: "https://code.claude.com/docs/en/agent-sdk/overview",
      },
      {
        id: "subagents",
        kind: "course",
        title: { en: "Introduction to subagents", ar: "Introduction to subagents" },
        minutes: 30,
        why: {
          en: "Half an hour on splitting work between agents without losing the thread.",
          ar: "نصف ساعة عن توزيع العمل بين الوكلاء دون أن يضيع السياق.",
        },
        url: `${ACADEMY}introduction-to-subagents`,
        totalLessons: 4,
        take: [],
        skip: [],
      },
      {
        id: "context-engineering",
        kind: "reading",
        title: {
          en: "Effective context engineering for AI agents",
          ar: "هندسة السياق للوكلاء",
        },
        minutes: 30,
        why: {
          en: "Why long runs go wrong, and what to keep in the window when they do.",
          ar: "لماذا تتعثر المهام الطويلة، وما الذي يجب إبقاؤه في نافذة السياق.",
        },
        url: "https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents",
      },
      {
        id: "build-agent",
        kind: "build",
        title: { en: "From ticket to pull request", ar: "من التذكرة إلى طلب الدمج" },
        minutes: 600,
        why: {
          en: "An agent built with the Agent SDK. Give it a ticket from one of your own repos and it plans, writes the code, runs the tests and opens a pull request.",
          ar: "وكيل مبني بحزمة Agent SDK. أعطه تذكرة من أحد مستودعاتك فيخطط ويكتب الكود ويشغّل الاختبارات ويفتح طلب دمج.",
        },
        doneWhen: [
          {
            en: "A hook blocks anything outside the repo",
            ar: "خطاف يمنع أي عمل خارج المستودع",
          },
          { en: "It asks you before it pushes", ar: "يستأذنك قبل أن يرفع الكود" },
          {
            en: "You've scored it on ten old tickets",
            ar: "قيّمته على عشر تذاكر قديمة",
          },
        ],
      },
    ],
  },
  {
    id: "ship",
    label: { en: "Ship", ar: "الإطلاق" },
    title: { en: "Ship it safely", ar: "أطلقه بأمان" },
    goal: {
      en: "Put it in front of people, keep it safe and affordable, and show your work.",
      ar: "ضعه بين أيدي الناس، وحافظ على أمانه وتكلفته، واعرض ما أنجزته.",
    },
    steps: [
      {
        id: "cc-in-action",
        kind: "course",
        title: { en: "Claude Code in action", ar: "Claude Code in action" },
        minutes: 35,
        why: {
          en: "You use it daily already. These are the lessons on running it unattended and checking what it did.",
          ar: "أنت تستخدمه يوميًا. هذه دروس تشغيله دون إشراف والتحقق مما أنجزه.",
        },
        url: `${ACADEMY}claude-code-in-action`,
        totalLessons: 9,
        take: [
          "Hooks",
          "Scheduled tasks and headless",
          "GitHub Actions and Code Review",
          "Trust it: Verifying unsupervised runs",
          "Plugins",
        ],
        skip: [
          "Steering long sessions",
          "Writing a CLAUDE.md that Claude actually follows",
          "Verification skills",
          "Permission modes",
        ],
      },
      {
        id: "sdlc",
        kind: "course",
        title: { en: "The AI-native SDLC playbook", ar: "The AI-native SDLC playbook" },
        minutes: 50,
        why: {
          en: "For the lead side of your job: changing how a whole team plans, reviews and ships.",
          ar: "للجانب القيادي من عملك: تغيير طريقة الفريق كله في التخطيط والمراجعة والإطلاق.",
        },
        url: `${ACADEMY}ai-native-sdlc-playbook`,
        totalLessons: 14,
        take: [
          "Capture as intent.md",
          "Requirements and design",
          "Give Claude a feedback loop",
          "Continuous evals in CI",
          "AI in the PR review loop",
          "Hooks as approval gates",
          "CI/CD integration and deployment",
          "Closing the loop on metrics",
        ],
        skip: [
          "Introduction",
          "Claude Code plan mode as the default starting point",
          "The CLAUDE.md",
          "Skills as institutional knowledge",
          "Parallel sessions and subagents",
          "Closing thoughts and resources",
        ],
      },
      {
        id: "injection",
        kind: "reading",
        title: {
          en: "Mitigate jailbreaks and prompt injections",
          ar: "الحد من كسر القيود وحقن الأوامر",
        },
        minutes: 30,
        why: {
          en: "Your library reads documents other people wrote. Any of them could carry instructions.",
          ar: "مكتبتك تقرأ مستندات كتبها آخرون، وقد يحمل أي منها تعليمات مدسوسة.",
        },
        url: "https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks",
      },
      {
        id: "build-launch",
        kind: "build",
        title: { en: "Launch the library", ar: "إطلاق المكتبة" },
        minutes: 480,
        why: {
          en: "Deploy it with rate limits and a spending cap, then write it up as a case study on your portfolio.",
          ar: "انشرها مع حدود للاستخدام وسقف للإنفاق، ثم اكتب عنها دراسة حالة في معرض أعمالك.",
        },
        doneWhen: [
          {
            en: "You've tried to hijack it through a document, and it held",
            ar: "حاولت اختراقها عبر مستند ولم تنجح المحاولة",
          },
          {
            en: "A dashboard shows cost per answer, latency and failures",
            ar: "لوحة متابعة تعرض تكلفة الإجابة وزمن الاستجابة والأخطاء",
          },
          {
            en: "The case study shows eval numbers, not just screenshots",
            ar: "دراسة الحالة تعرض أرقام التقييم لا مجرد صور",
          },
        ],
      },
    ],
  },
];
