export const SITE_TITLE = "李佳诚 | Product UI Designer";
export const SITE_DESCRIPTION = "专注 AI 与企业级产品的 UI/UX 设计师，做过 AI 对话产品、B 端数据平台、企业协作 APP 与 OA 系统";

export const PROJECTS = [
  {
    id: "ai-xiaodun",
    title: "AI 小敦",
    desc: "企业 AI 转型期的核心产品，从体验粗糙的开发原型到面向外部用户的效率平台，完成 0→1 视觉与交互设计及系统性重构。",
    badge: "满意度 +64%",
    tags: ["AI Tool", "0-1 Product", "Chat UX"],
    url: "/projects/ai-xiaodun",
    image: "/assets/project-ai-xiaodun-cover.webp",
    imageAlt: "AI 小敦对话产品界面",
  },
  {
    id: "xiaodun-data",
    title: "小敦数据平台",
    desc: "集团数字化转型的数据分析平台，打通多平台广告消耗数据，从 0 到 1 搭建视觉风格体系与可视化设计规范。",
    badge: "组件复用率 80%+",
    tags: ["Dashboard", "Data Visualization", "B2B System"],
    url: "/projects/xiaodun-data",
    image: "/assets/project-xiaodun-data-cover.webp",
    imageAlt: "小敦数据平台仪表盘界面",
  },
  {
    id: "xiaodun-app",
    title: "小敦 APP",
    desc: "面向企业内部员工的社群与协作 APP，集成工作分享、任务管理、考勤打卡与审批流程，主导视觉与体验的升级改版。",
    badge: "活跃用户 +63%",
    tags: ["Mobile App", "Community", "Redesign"],
    url: "/projects/xiaodun-app",
    image: "/assets/project-xiaodun-app-cover.webp",
    imageAlt: "小敦 APP 移动端界面",
  },
] as const;
