/** @format */
// AI influencer content, shown in tabs on the home page.
//
// How to add something:
// 1. Put the file in the matching folder inside /public/ai:
//      videos    → public/ai/videos/my-video.mp4
//      images    → public/ai/images/my-post.jpg   (post images and video covers)
//      documents → public/ai/documents/my-guide.pdf
// 2. Add an entry to the right list below, using a path that starts with
//    "/ai/...". You can also use a full link (YouTube, TikTok, LinkedIn...).

export type AiVideo = {
  title: string;
  description?: string;
  src: string; // "/ai/videos/file.mp4" or a link to YouTube, TikTok...
  cover?: string; // "/ai/images/cover.jpg"
};

export type AiPost = {
  title: string;
  description?: string;
  image: string; // "/ai/images/file.jpg"
  link?: string; // where the post lives, e.g. LinkedIn or X
};

export type AiDocument = {
  title: string;
  description?: string;
  src: string; // "/ai/documents/file.pdf"
};

export const AI_VIDEOS: AiVideo[] = [
  // {
  //   title: "My favourite AI coding tools",
  //   description: "A quick tour of the tools I use every day.",
  //   src: "/ai/videos/ai-coding-tools.mp4",
  //   cover: "/ai/images/ai-coding-tools.jpg",
  // },
];

export const AI_POSTS: AiPost[] = [
  // {
  //   title: "5 prompts that save me time",
  //   image: "/ai/images/prompts.jpg",
  //   link: "https://www.linkedin.com/...",
  // },
];

export const AI_DOCUMENTS: AiDocument[] = [
  // {
  //   title: "Beginner's guide to AI tools",
  //   description: "PDF · 12 pages",
  //   src: "/ai/documents/ai-tools-guide.pdf",
  // },
];
