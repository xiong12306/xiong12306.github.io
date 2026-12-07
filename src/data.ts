// What the home, projects and about pages show.
export const github = "https://github.com/xiong12306";
export const projects = [
  {
    name: "Collab Docs",
    url: `${github}/collab-docs`,
    detail: "多人同时编辑同一篇文档，能看到彼此的光标和选区。同步用 Yjs 的 CRDT，编辑器是 Tiptap，带文档权限管理，数据存在 Supabase。",
    stack: ["Next.js 15", "React 19", "Yjs", "Tiptap", "Supabase"],
  },
  {
    name: "BossAIGC",
    url: `${github}/forbossaigc`,
    detail: "把“打开工具、写提示词、等结果、下载、转发”这一串操作收成一句话。助手负责听懂、复述确认、调用生成平台、把结果交回来。",
    stack: ["Python", "TypeScript", "任务编排", "人工确认"],
  },
];
export const work = [
  "大型画布类的网页应用：一屏上有成百上千个能点能拖的东西时，怎么画得动，怎么管住状态。",
  "浏览器里的音视频处理：把原本要装软件才能做的事搬进网页。",
  "同一个产品的桌面端。",
  "服务端：把各家生成模型接成统一接口的网关层，用 Go；其它后端服务，用 Python。",
  "交付：容器化部署，端到端的自动化测试。",
];
export const lately = [
  "让一套只在 macOS 上跑过的测试在 Windows 上也能通过，顺手修掉两处真实的跨平台 bug。",
  "系统语言是中文时，git 的报错也是中文，程序认不出来。改成不管什么语言都按英文读。",
  "AI 画板上，已经批准过的请求还留着“等你批准”的卡片。改了提示方式，让它们不再出现。",
];
export const stack = ["TypeScript", "React", "Next.js", "Vue", "Node.js", "Python", "Go", "Docker"];
export const sports = [
  { icon: "🏀", name: "篮球", line: "五个人的事。" },
  { icon: "🏋️", name: "健身", line: "一个人的事。" },
  { icon: "⛰️", name: "爬山", line: "往高处走。" },
  { icon: "🥾", name: "徒步", line: "往远处走。" },
];
