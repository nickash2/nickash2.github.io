import { siteConfig } from "./config";
import { getPosts } from "./lib/blog";

const posts = await getPosts();

export const navItems = [
  { href: "/#about", label: "About", show: siteConfig.aboutMe },
  { href: "/#projects", label: "Work", show: siteConfig.projects?.length },
  { href: "/#publications", label: "Publications", show: siteConfig.publications?.length },
  { href: "/blog/", label: "Blog", show: posts.length },
  { href: "/#experience", label: "Experience", show: siteConfig.experience?.length },
  { href: "/#education", label: "Education", show: siteConfig.education?.length },
].filter((item) => item.show);
