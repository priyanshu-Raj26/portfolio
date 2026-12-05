import type { LinkEntry } from "./types";

const sourceLink = (value: string) => ({
  value,
  isTodo: false as const,
});

export const links: LinkEntry[] = [
  {
    label: "Email",
    href: sourceLink("praj.work26@gmail.com"),
  },
  {
    label: "GitHub",
    href: sourceLink("https://github.com/priyanshu-Raj26"),
  },
  {
    label: "LinkedIn",
    href: sourceLink("https://www.linkedin.com/in/priyanshu~raj/"),
  },
  {
    label: "LeetCode",
    href: sourceLink("https://leetcode.com/u/Priyanshu_Raj26/"),
  },
  {
    label: "DSA repository",
    href: sourceLink("https://github.com/priyanshu-Raj26/DSA-using-java"),
  },
];

export const resumeLink = {
  href: sourceLink("/Priyanshu_Raj_Resume.pdf"),
  publicDownload: false,
} as const;
