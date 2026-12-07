/** The boards of the writing area. A post names one by id in its `section` field; the id is also the board's address. */
export const SECTIONS = [
  { id: "opinions", name: "观点", about: "我对一件事怎么看。" },
  { id: "shares", name: "分享", about: "我用过觉得好的工具、文章和做法。" },
  { id: "notes", name: "笔记", about: "做东西时记下来的过程和踩过的坑。" },
] as const;

export type SectionId = (typeof SECTIONS)[number]["id"];
export const sectionName = (id: SectionId) => SECTIONS.find((s) => s.id === id)!.name;
