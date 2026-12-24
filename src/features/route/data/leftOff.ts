import type { LaterItem, SkippedCourse } from "../types";
import { ACADEMY } from "./stages";

/** Courses left off the route because they cover ground he already has. Each can be added back. */
export const SKIPPED_COURSES: SkippedCourse[] = [
  {
    stageId: "api",
    reason: { en: "You use Claude Code every day.", ar: "أنت تستخدم Claude Code يوميًا." },
    step: {
      id: "cc-101",
      kind: "course",
      title: { en: "Claude Code 101", ar: "Claude Code 101" },
      minutes: 90,
      why: {
        en: "The full beginner course, if you want to check for gaps.",
        ar: "دورة المبتدئين كاملة، إن أردت التأكد من عدم وجود ثغرات.",
      },
      url: `${ACADEMY}claude-code-101`,
      totalLessons: 12,
      take: [],
      skip: [],
    },
  },
  {
    stageId: "agents",
    reason: { en: "You already write your own skills.", ar: "أنت تكتب مهاراتك الخاصة بالفعل." },
    step: {
      id: "agent-skills",
      kind: "course",
      title: { en: "Introduction to agent skills", ar: "Introduction to agent skills" },
      minutes: 60,
      why: {
        en: "Worth it if you want to share skills across a team.",
        ar: "مفيدة إن أردت مشاركة المهارات مع فريق كامل.",
      },
      url: `${ACADEMY}introduction-to-agent-skills`,
      totalLessons: 6,
      take: [],
      skip: [],
    },
  },
  {
    stageId: "mcp",
    reason: {
      en: "You've built a server, and “Build an MCP server” goes further.",
      ar: "سبق أن بنيت خادمًا، ودورة «Build an MCP server» تذهب أبعد من ذلك.",
    },
    step: {
      id: "mcp-intro",
      kind: "course",
      title: {
        en: "Introduction to Model Context Protocol",
        ar: "Introduction to Model Context Protocol",
      },
      minutes: 60,
      why: {
        en: "A refresher on servers, clients, resources and prompts.",
        ar: "مراجعة للخوادم والعملاء والموارد والموجّهات.",
      },
      url: `${ACADEMY}introduction-to-model-context-protocol`,
      totalLessons: 10,
      take: [],
      skip: [],
    },
  },
  {
    stageId: "api",
    reason: {
      en: "General habits for working with AI. You need the engineering side.",
      ar: "عادات عامة للعمل مع الذكاء الاصطناعي، وأنت تحتاج الجانب الهندسي.",
    },
    step: {
      id: "ai-fluency",
      kind: "course",
      title: {
        en: "AI Fluency: Framework and foundations",
        ar: "AI Fluency: Framework and foundations",
      },
      minutes: 240,
      why: {
        en: "Good for teaching others how to work with AI.",
        ar: "جيدة إن أردت تعليم الآخرين كيف يعملون مع الذكاء الاصطناعي.",
      },
      url: `${ACADEMY}ai-fluency-framework-foundations`,
      totalLessons: 14,
      take: [],
      skip: [],
    },
  },
];

export const LATER: LaterItem[] = [
  {
    title: { en: "AI capabilities and limitations", ar: "AI capabilities and limitations" },
    note: {
      en: "3.5 hours on why models get things wrong. Good when an eval result puzzles you.",
      ar: "ثلاث ساعات ونصف عن أسباب خطأ النماذج. مفيدة عندما تحيّرك نتيجة تقييم.",
    },
    url: `${ACADEMY}ai-capabilities-and-limitations`,
  },
  {
    title: { en: "AI Fluency for builders", ar: "AI Fluency for builders" },
    note: {
      en: "Writing acceptance tests first and judging AI-written code. Useful for mentoring.",
      ar: "كتابة اختبارات القبول أولًا وتقييم الكود الذي يكتبه الذكاء الاصطناعي. مفيدة عند توجيه الآخرين.",
    },
    url: `${ACADEMY}ai-fluency-for-builders`,
  },
  {
    title: {
      en: "Claude Certified Developer: Foundations",
      ar: "Claude Certified Developer: Foundations",
    },
    note: {
      en: "The exam is only open to people at Claude Partner Network companies, so check that first.",
      ar: "الاختبار متاح فقط للعاملين في شركات شبكة شركاء Claude، فتأكد من ذلك أولًا.",
    },
    url: "https://www.claude.com/blog/four-role-based-claude-certifications",
  },
  {
    title: { en: "Claude with Amazon Bedrock", ar: "Claude with Amazon Bedrock" },
    note: {
      en: "Eight hours. Only if a project runs on AWS.",
      ar: "ثماني ساعات، وفقط إذا كان المشروع يعمل على AWS.",
    },
    url: `${ACADEMY}claude-with-amazon-bedrock`,
  },
];
