import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "意式萃取";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "espresso",
    description: "意式萃取：按参数返回咖啡冲煮方案。",
    parameters: {"dose":{"type":"number","description":"粉量（克），默认18"},"ratio":{"type":"string","description":"粉液比（1:1.5/1:2/1:2.5/1:3），默认1:2"}},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => {
  const dose = Number(a.dose) || 18;
  const ratio = a.ratio || "1:2";
  const r = { "1:1.5": 1.5, "1:2": 2, "1:2.5": 2.5, "1:3": 3 }[ratio] || 2;
  const yieldG = Math.round(dose * r * 10) / 10;
  return { output: { dose, ratio, yieldG, time: "25-30秒", pressure: "9 bar", temp: "92-96℃", grind: "细研磨（面粉级）", note: "意式标准：18g粉 → 36g液（1:2）→ 25-30秒；流速过快调细研磨，过慢调粗。" } };
})(args),
  }));
}

export { apply, inject, name };
