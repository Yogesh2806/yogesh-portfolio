// Bump RESUME_V whenever the PDF changes, so browsers never show a cached older copy.
const RESUME_V = "2026-12-30";

export const SITE = {
  name: "Yogesh Jeevan",
  role: "Product designer",
  email: "yogeshjeevanv@gmail.com",
  linkedin: "https://www.linkedin.com/in/yogesh-jeevan-1a0002185/",
  // The PDF lives at a clean address you can share: /resume.pdf (Vercel revalidates it on every request).
  resume: "/resume.pdf",
  resumeImg: `/img/v2/resume.webp?v=${RESUME_V}`,
  url: "https://yogeshjeevan.vercel.app",
};

/** content strings may contain entities like &amp; */
export const html = (s: string) => ({ __html: s });
