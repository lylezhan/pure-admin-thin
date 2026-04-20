export const combineUrl = (...parts: string[]) => {
  return parts
    .filter(Boolean) // 过滤空值
    .join("/")
    .replace(/\/+/g, "/") // 替换多个 / 为一个
    .replace(/^(https?:\/)/, "$1/"); // 修复 https:// 被破坏的问题
};
