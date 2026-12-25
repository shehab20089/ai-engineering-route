import type { LaterItem, SkippedCourse } from "../types";
import { ACADEMY } from "./stages";

/** Courses left off the route because they cover ground he already has. Each can be added back. */
export const SKIPPED_COURSES: SkippedCourse[] = [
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
];

export const LATER: LaterItem[] = [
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
