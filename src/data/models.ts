export type ScoreKey = "reasoning" | "coding" | "math" | "multimodal" | "speed" | "cost" | "context" | "safety";

export const SCORE_WEIGHTS: Record<ScoreKey, number> = {
  reasoning: 0.20,
  coding: 0.20,
  math: 0.15,
  multimodal: 0.15,
  speed: 0.10,
  cost: 0.10,
  context: 0.05,
  safety: 0.05,
};

export const SCORE_LABELS_EN: Record<ScoreKey, string> = {
  reasoning: "Reasoning",
  coding: "Coding",
  math: "Math",
  multimodal: "Multimodal",
  speed: "Speed",
  cost: "Cost Efficiency",
  context: "Context",
  safety: "Safety",
};

export const SCORE_LABELS_ZH: Record<ScoreKey, string> = {
  reasoning: "推理能力",
  coding: "编程能力",
  math: "数学能力",
  multimodal: "多模态",
  speed: "响应速度",
  cost: "成本效率",
  context: "上下文",
  safety: "安全对齐",
};

export interface AIModel {
  id: string;
  name: string;
  company: string;
  company_zh: string;
  releaseDate: string;
  scores: Record<ScoreKey, number>;
  description: string;
  description_zh: string;
  tags: string[];
  contextWindow: string;
  pricing: string;
  flag: string;
  homepage?: string;
  history?: { date: string; total: number }[];
}

export function totalScore(scores: Record<ScoreKey, number>): number {
  let s = 0;
  for (const k of Object.keys(SCORE_WEIGHTS) as ScoreKey[]) {
    s += scores[k] * SCORE_WEIGHTS[k];
  }
  return Math.round(s * 10) / 10;
}

const _models: AIModel[] = [
  {
    id: "claude-opus-4-7",
    name: "Claude Opus 4.7",
    company: "Anthropic",
    company_zh: "Anthropic",
    releaseDate: "2026-03",
    scores: { reasoning: 96, coding: 97, math: 93, multimodal: 89, speed: 78, cost: 70, context: 95, safety: 96 },
    description: "Anthropic's flagship — top-tier reasoning, the strongest agentic coding model in the field, and the longest sustained context (1M tokens).",
    description_zh: "Anthropic 旗舰模型——顶级推理能力、业界最强代理式编程能力、最长持续上下文（100万tokens）。",
    tags: ["frontier", "agentic", "long-context", "coding-king"],
    contextWindow: "1M",
    pricing: "$15/$75 per M",
    flag: "🇺🇸",
    homepage: "https://www.anthropic.com/claude",
  },
  {
    id: "gpt-5",
    name: "GPT-5",
    company: "OpenAI",
    company_zh: "OpenAI",
    releaseDate: "2025-12",
    scores: { reasoning: 97, coding: 94, math: 96, multimodal: 95, speed: 75, cost: 68, context: 88, safety: 92 },
    description: "OpenAI's reasoning frontier. Native multimodal (text, image, audio, video). Dominates math and scientific reasoning benchmarks.",
    description_zh: "OpenAI推理前沿模型。原生多模态（文本、图像、音频、视频）。在数学和科学推理基准上占据领先地位。",
    tags: ["frontier", "multimodal", "reasoning"],
    contextWindow: "400K",
    pricing: "$10/$30 per M",
    flag: "🇺🇸",
    homepage: "https://openai.com",
  },
  {
    id: "gemini-2-5-pro",
    name: "Gemini 2.5 Pro",
    company: "Google DeepMind",
    company_zh: "谷歌 DeepMind",
    releaseDate: "2026-01",
    scores: { reasoning: 94, coding: 91, math: 95, multimodal: 97, speed: 82, cost: 78, context: 100, safety: 90 },
    description: "Best-in-class multimodal — native video understanding, full-document grounding. 2M-token context is the longest of any frontier model.",
    description_zh: "业界最佳多模态——原生视频理解、全文档落地。200万token上下文为前沿模型中最长。",
    tags: ["frontier", "multimodal-king", "long-context-king", "video"],
    contextWindow: "2M",
    pricing: "$7/$21 per M",
    flag: "🇺🇸",
    homepage: "https://deepmind.google/gemini",
  },
  {
    id: "grok-4",
    name: "Grok 4",
    company: "xAI",
    company_zh: "xAI",
    releaseDate: "2025-11",
    scores: { reasoning: 93, coding: 88, math: 92, multimodal: 87, speed: 85, cost: 72, context: 80, safety: 78 },
    description: "xAI's frontier model with real-time X/Twitter knowledge. Strong in math/physics, less filtered than competitors.",
    description_zh: "xAI前沿模型，实时获取X/Twitter知识。数学物理表现强劲，过滤限制较少。",
    tags: ["frontier", "real-time", "uncensored"],
    contextWindow: "256K",
    pricing: "$5/$15 per M",
    flag: "🇺🇸",
    homepage: "https://x.ai",
  },
  {
    id: "deepseek-v3-5",
    name: "DeepSeek V3.5",
    company: "DeepSeek",
    company_zh: "深度求索",
    releaseDate: "2026-02",
    scores: { reasoning: 91, coding: 93, math: 94, multimodal: 70, speed: 88, cost: 98, context: 85, safety: 82 },
    description: "Open-weight Chinese frontier model. Frontier-tier coding and math at fractional cost; the best price/performance on the market.",
    description_zh: "开源中国前沿模型。前沿级编程和数学能力，成本仅为同类模型的零头；市场上性价比最高的模型。",
    tags: ["open-weight", "best-value", "chinese-frontier"],
    contextWindow: "128K",
    pricing: "$0.28/$1.10 per M",
    flag: "🇨🇳",
    homepage: "https://www.deepseek.com",
  },
  {
    id: "claude-sonnet-4-6",
    name: "Claude Sonnet 4.6",
    company: "Anthropic",
    company_zh: "Anthropic",
    releaseDate: "2026-01",
    scores: { reasoning: 92, coding: 95, math: 89, multimodal: 86, speed: 92, cost: 88, context: 95, safety: 94 },
    description: "Claude's daily-driver tier. Near-Opus quality at a fifth of the price — the workhorse for production agentic coding.",
    description_zh: "Claude日常使用层级。接近Opus质量，价格仅为其五分之一——生产环境代理式编程的主力军。",
    tags: ["workhorse", "agentic", "best-value", "coding"],
    contextWindow: "1M",
    pricing: "$3/$15 per M",
    flag: "🇺🇸",
    homepage: "https://www.anthropic.com/claude",
  },
  {
    id: "o3",
    name: "o3",
    company: "OpenAI",
    company_zh: "OpenAI",
    releaseDate: "2025-04",
    scores: { reasoning: 96, coding: 92, math: 98, multimodal: 88, speed: 55, cost: 60, context: 80, safety: 93 },
    description: "Pure reasoning model — extended chain-of-thought beats all competitors on hard math and competitive programming.",
    description_zh: "纯推理模型——扩展思维链在高难度数学和竞赛编程中击败所有竞争对手。",
    tags: ["reasoning-king", "math-king", "slow-thinker"],
    contextWindow: "200K",
    pricing: "$20/$80 per M",
    flag: "🇺🇸",
    homepage: "https://openai.com",
  },
  {
    id: "gpt-4-1",
    name: "GPT-4.1",
    company: "OpenAI",
    company_zh: "OpenAI",
    releaseDate: "2025-04",
    scores: { reasoning: 90, coding: 92, math: 88, multimodal: 92, speed: 86, cost: 80, context: 92, safety: 91 },
    description: "OpenAI's general-purpose flagship before GPT-5. Excellent instruction following, strong vision, broad availability.",
    description_zh: "GPT-5之前的OpenAI通用旗舰。出色的指令遵循、强大的视觉能力、广泛的可用性。",
    tags: ["flagship", "vision", "general-purpose"],
    contextWindow: "1M",
    pricing: "$2/$8 per M",
    flag: "🇺🇸",
    homepage: "https://openai.com",
  },
  {
    id: "gemini-2-0-flash",
    name: "Gemini 2.0 Flash",
    company: "Google DeepMind",
    company_zh: "谷歌 DeepMind",
    releaseDate: "2025-02",
    scores: { reasoning: 84, coding: 82, math: 85, multimodal: 90, speed: 96, cost: 95, context: 90, safety: 88 },
    description: "Google's speed-optimized tier. Sub-second time-to-first-token, dirt cheap, native multimodal — the volume king.",
    description_zh: "谷歌速度优化层级。亚秒级首字延迟、价格低廉、原生多模态——大批量场景之王。",
    tags: ["speed-king", "cheap", "multimodal", "volume"],
    contextWindow: "1M",
    pricing: "$0.10/$0.40 per M",
    flag: "🇺🇸",
    homepage: "https://deepmind.google/gemini",
  },
  {
    id: "deepseek-r1",
    name: "DeepSeek R1",
    company: "DeepSeek",
    company_zh: "深度求索",
    releaseDate: "2025-01",
    scores: { reasoning: 94, coding: 90, math: 96, multimodal: 65, speed: 70, cost: 96, context: 80, safety: 78 },
    description: "First open-weight reasoning model to rival o1. The model that broke the OpenAI moat narrative in early 2025.",
    description_zh: "首个对标o1的开源推理模型。2025年初打破OpenAI护城河叙事的模型。",
    tags: ["open-weight", "reasoning", "chinese-frontier", "moat-breaker"],
    contextWindow: "128K",
    pricing: "$0.55/$2.19 per M",
    flag: "🇨🇳",
    homepage: "https://www.deepseek.com",
  },
  {
    id: "qwen-3-max",
    name: "Qwen3 Max",
    company: "Alibaba",
    company_zh: "阿里巴巴",
    releaseDate: "2025-09",
    scores: { reasoning: 89, coding: 88, math: 90, multimodal: 86, speed: 84, cost: 90, context: 92, safety: 80 },
    description: "Alibaba's flagship — strongest Chinese-language model, best-in-class for CJK reasoning. Open-weight smaller variants.",
    description_zh: "阿里巴巴旗舰模型——最强中文模型，CJK（中日韩）推理同类最佳。小型变体开源。",
    tags: ["chinese-frontier", "cjk", "open-weight-variants"],
    contextWindow: "1M",
    pricing: "$1.20/$6 per M",
    flag: "🇨🇳",
    homepage: "https://qwenlm.com",
  },
  {
    id: "claude-haiku-4-5",
    name: "Claude Haiku 4.5",
    company: "Anthropic",
    company_zh: "Anthropic",
    releaseDate: "2025-10",
    scores: { reasoning: 86, coding: 88, math: 82, multimodal: 80, speed: 95, cost: 92, context: 90, safety: 93 },
    description: "Smallest Claude — punches above its weight class. Excellent for sub-agent loops, classification, and high-volume API calls.",
    description_zh: "最小的Claude模型——以小博大。适用于子代理循环、分类任务和高频API调用。",
    tags: ["fast", "cheap", "sub-agent", "classification"],
    contextWindow: "200K",
    pricing: "$0.80/$4 per M",
    flag: "🇺🇸",
    homepage: "https://www.anthropic.com/claude",
  },
  {
    id: "llama-4",
    name: "Llama 4",
    company: "Meta",
    company_zh: "Meta",
    releaseDate: "2025-04",
    scores: { reasoning: 88, coding: 86, math: 84, multimodal: 88, speed: 84, cost: 92, context: 88, safety: 82 },
    description: "Meta's open-weight frontier — natively multimodal, MoE architecture. The most-downloaded open-weight model on Hugging Face.",
    description_zh: "Meta开源前沿模型——原生多模态，MoE架构。Hugging Face上下载量最大的开源模型。",
    tags: ["open-weight", "multimodal", "moe", "popular"],
    contextWindow: "10M",
    pricing: "Self-hosted",
    flag: "🇺🇸",
    homepage: "https://llama.meta.com",
  },
  {
    id: "o3-mini",
    name: "o3-mini",
    company: "OpenAI",
    company_zh: "OpenAI",
    releaseDate: "2025-01",
    scores: { reasoning: 91, coding: 89, math: 93, multimodal: 70, speed: 78, cost: 88, context: 80, safety: 90 },
    description: "Smaller o-series reasoner. Faster and cheaper than o3, still beats GPT-4.1 on hard math problems.",
    description_zh: "较小的o系列推理模型。比o3更快更便宜，在高难度数学题上仍优于GPT-4.1。",
    tags: ["reasoning", "fast-thinker", "math"],
    contextWindow: "200K",
    pricing: "$1.10/$4.40 per M",
    flag: "🇺🇸",
    homepage: "https://openai.com",
  },
  {
    id: "gemini-1-5-pro",
    name: "Gemini 1.5 Pro",
    company: "Google DeepMind",
    company_zh: "谷歌 DeepMind",
    releaseDate: "2024-05",
    scores: { reasoning: 86, coding: 84, math: 86, multimodal: 92, speed: 78, cost: 82, context: 95, safety: 88 },
    description: "The model that mainstreamed million-token context. Still strong on long-document tasks; superseded by 2.x for new work.",
    description_zh: "将百万token上下文带入主流的模型。在长文档任务上仍表现强劲；新项目已被2.x系列取代。",
    tags: ["legacy-flagship", "long-context", "multimodal"],
    contextWindow: "2M",
    pricing: "$1.25/$5 per M",
    flag: "🇺🇸",
    homepage: "https://deepmind.google/gemini",
  },
  {
    id: "mistral-large-2",
    name: "Mistral Large 2",
    company: "Mistral AI",
    company_zh: "Mistral AI",
    releaseDate: "2024-07",
    scores: { reasoning: 84, coding: 86, math: 82, multimodal: 75, speed: 86, cost: 84, context: 80, safety: 85 },
    description: "European frontier — strong code generation in 80+ languages. EU-sovereignty appeal, on-prem licensable.",
    description_zh: "欧洲前沿模型——80+种编程语言的强大代码生成能力。具备欧盟主权合规性，可本地部署许可。",
    tags: ["european", "multilingual-code", "on-prem"],
    contextWindow: "128K",
    pricing: "$2/$6 per M",
    flag: "🇫🇷",
    homepage: "https://mistral.ai",
  },
  {
    id: "claude-3-7-sonnet",
    name: "Claude 3.7 Sonnet",
    company: "Anthropic",
    company_zh: "Anthropic",
    releaseDate: "2025-02",
    scores: { reasoning: 88, coding: 92, math: 86, multimodal: 84, speed: 88, cost: 86, context: 92, safety: 94 },
    description: "First Claude with hybrid extended-thinking mode. The model that defined production agentic coding for most of 2025.",
    description_zh: "首个具备混合扩展思维模式的Claude。2025年大部分时间定义了生产环境代理式编程的标准。",
    tags: ["legacy", "agentic", "extended-thinking"],
    contextWindow: "200K",
    pricing: "$3/$15 per M",
    flag: "🇺🇸",
    homepage: "https://www.anthropic.com/claude",
  },
  {
    id: "glm-4-5",
    name: "GLM-4.5",
    company: "Zhipu AI",
    company_zh: "智谱AI",
    releaseDate: "2025-07",
    scores: { reasoning: 86, coding: 84, math: 87, multimodal: 80, speed: 86, cost: 92, context: 84, safety: 80 },
    description: "Zhipu's bilingual frontier — strong on Chinese government/enterprise use cases. Open-weight variants available.",
    description_zh: "智谱双语前沿模型——在中国政企应用场景表现强劲。提供开源变体。",
    tags: ["chinese-enterprise", "bilingual", "open-weight-variants"],
    contextWindow: "128K",
    pricing: "$0.50/$2 per M",
    flag: "🇨🇳",
    homepage: "https://zhipuai.cn",
  },
  {
    id: "yi-lightning",
    name: "Yi-Lightning",
    company: "01.AI",
    company_zh: "零一万物",
    releaseDate: "2024-10",
    scores: { reasoning: 84, coding: 80, math: 82, multimodal: 76, speed: 94, cost: 95, context: 78, safety: 80 },
    description: "Kai-Fu Lee's startup. Speed-optimized tier — competitive with GPT-4o-mini at a fraction of the cost.",
    description_zh: "李开复创立的初创公司。速度优化层级——以远低于GPT-4o-mini的成本提供相当的性能。",
    tags: ["chinese", "speed-optimized", "low-cost"],
    contextWindow: "128K",
    pricing: "$0.14/$0.14 per M",
    flag: "🇨🇳",
    homepage: "https://01.ai",
  },
  {
    id: "ernie-5",
    name: "ERNIE 5",
    company: "Baidu",
    company_zh: "百度",
    releaseDate: "2025-11",
    scores: { reasoning: 84, coding: 82, math: 84, multimodal: 86, speed: 84, cost: 88, context: 82, safety: 82 },
    description: "Baidu's flagship multimodal model — deep integration with Baidu Search and the Wenxin enterprise platform.",
    description_zh: "百度旗舰多模态模型——与百度搜索和文心企业平台深度集成。",
    tags: ["chinese-enterprise", "multimodal", "search-integrated"],
    contextWindow: "128K",
    pricing: "$0.40/$1.20 per M",
    flag: "🇨🇳",
    homepage: "https://yiyan.baidu.com",
  },
  {
    id: "doubao-pro",
    name: "Doubao Pro",
    company: "ByteDance",
    company_zh: "字节跳动",
    releaseDate: "2024-12",
    scores: { reasoning: 82, coding: 80, math: 82, multimodal: 86, speed: 90, cost: 96, context: 82, safety: 80 },
    description: "ByteDance's flagship — Powers Doubao app (China's #1 consumer AI). Aggressive pricing pushed cost wars in CN market.",
    description_zh: "字节跳动旗舰模型——驱动豆包App（中国第一消费级AI应用）。激进定价引发中国市场价格战。",
    tags: ["chinese-consumer", "aggressive-pricing", "multimodal"],
    contextWindow: "256K",
    pricing: "$0.11/$0.28 per M",
    flag: "🇨🇳",
    homepage: "https://www.doubao.com",
  },
  {
    id: "command-r-plus",
    name: "Command R+",
    company: "Cohere",
    company_zh: "Cohere",
    releaseDate: "2024-08",
    scores: { reasoning: 82, coding: 78, math: 78, multimodal: 70, speed: 86, cost: 84, context: 84, safety: 88 },
    description: "Cohere's RAG-optimized model. Built for retrieval-augmented enterprise search; structured citations and tool use.",
    description_zh: "Cohere检索增强优化模型。专为企业RAG搜索而生；提供结构化引用和工具调用。",
    tags: ["rag", "enterprise", "tool-use"],
    contextWindow: "128K",
    pricing: "$2.50/$10 per M",
    flag: "🇨🇦",
    homepage: "https://cohere.com",
  },
  {
    id: "perplexity-sonar",
    name: "Sonar Large",
    company: "Perplexity",
    company_zh: "Perplexity",
    releaseDate: "2025-01",
    scores: { reasoning: 82, coding: 76, math: 78, multimodal: 72, speed: 90, cost: 88, context: 80, safety: 84 },
    description: "Perplexity's search-grounded model — Llama-fine-tuned with live web retrieval. Best-in-class for cited answers.",
    description_zh: "Perplexity搜索锚定模型——基于Llama微调并支持实时网页检索。在带引用的回答场景中同类最佳。",
    tags: ["search-grounded", "cited", "web-retrieval"],
    contextWindow: "127K",
    pricing: "$1/$1 per M",
    flag: "🇺🇸",
    homepage: "https://perplexity.ai",
  },
  {
    id: "llama-3-3-70b",
    name: "Llama 3.3 70B",
    company: "Meta",
    company_zh: "Meta",
    releaseDate: "2024-12",
    scores: { reasoning: 82, coding: 82, math: 80, multimodal: 65, speed: 80, cost: 90, context: 78, safety: 80 },
    description: "Meta's mid-tier open-weight workhorse — text-only, but matches Llama 3.1 405B on most benchmarks at a tenth the size.",
    description_zh: "Meta中型开源主力——纯文本，但在多数基准上以十分之一规模匹敌Llama 3.1 405B。",
    tags: ["open-weight", "workhorse", "text-only"],
    contextWindow: "128K",
    pricing: "Self-hosted",
    flag: "🇺🇸",
    homepage: "https://llama.meta.com",
  },
  {
    id: "qwen-2-5-coder",
    name: "Qwen2.5-Coder 32B",
    company: "Alibaba",
    company_zh: "阿里巴巴",
    releaseDate: "2024-11",
    scores: { reasoning: 80, coding: 90, math: 82, multimodal: 50, speed: 86, cost: 95, context: 80, safety: 78 },
    description: "Open-weight code specialist — best in class for self-hosted code completion. Drops in as a Copilot replacement.",
    description_zh: "开源代码专用模型——自托管代码补全同类最佳。可作为Copilot替代方案直接接入。",
    tags: ["open-weight", "coding-specialist", "self-hosted"],
    contextWindow: "128K",
    pricing: "Self-hosted",
    flag: "🇨🇳",
    homepage: "https://qwenlm.com",
  },
  {
    id: "kimi-k2",
    name: "Kimi K2",
    company: "Moonshot AI",
    company_zh: "月之暗面",
    releaseDate: "2025-08",
    scores: { reasoning: 86, coding: 85, math: 84, multimodal: 78, speed: 82, cost: 88, context: 96, safety: 80 },
    description: "Moonshot's flagship — long-context specialist with native 2M-token window. Popular in CN consumer market.",
    description_zh: "月之暗面旗舰模型——长上下文专家，原生支持200万token窗口。中国消费市场广受欢迎。",
    tags: ["chinese", "long-context", "consumer"],
    contextWindow: "2M",
    pricing: "$0.30/$1.20 per M",
    flag: "🇨🇳",
    homepage: "https://kimi.moonshot.cn",
  },
  {
    id: "gpt-4o",
    name: "GPT-4o",
    company: "OpenAI",
    company_zh: "OpenAI",
    releaseDate: "2024-05",
    scores: { reasoning: 86, coding: 86, math: 84, multimodal: 90, speed: 92, cost: 86, context: 80, safety: 90 },
    description: "First truly natively-multimodal frontier model — voice, vision, text in one network. Still widely deployed in production.",
    description_zh: "首个真正原生多模态的前沿模型——语音、视觉、文本统一网络。仍在生产环境广泛部署。",
    tags: ["multimodal-pioneer", "voice", "production"],
    contextWindow: "128K",
    pricing: "$2.50/$10 per M",
    flag: "🇺🇸",
    homepage: "https://openai.com",
  },
  {
    id: "phi-4",
    name: "Phi-4",
    company: "Microsoft",
    company_zh: "微软",
    releaseDate: "2024-12",
    scores: { reasoning: 80, coding: 78, math: 88, multimodal: 60, speed: 92, cost: 96, context: 70, safety: 86 },
    description: "Microsoft's small-model bet — 14B params trained on synthetic data, beats much larger models on STEM reasoning.",
    description_zh: "微软小模型路线代表——140亿参数，基于合成数据训练，在STEM推理上优于多数大模型。",
    tags: ["small-model", "synthetic-data", "stem"],
    contextWindow: "16K",
    pricing: "Self-hosted",
    flag: "🇺🇸",
    homepage: "https://azure.microsoft.com",
  },
  {
    id: "nova-pro",
    name: "Amazon Nova Pro",
    company: "Amazon",
    company_zh: "亚马逊",
    releaseDate: "2024-12",
    scores: { reasoning: 80, coding: 78, math: 80, multimodal: 84, speed: 88, cost: 90, context: 84, safety: 86 },
    description: "Amazon's first frontier-class in-house model. Tight Bedrock integration, AWS-native deployment.",
    description_zh: "亚马逊首款前沿级自研模型。深度集成Bedrock，AWS原生部署。",
    tags: ["aws-native", "bedrock", "enterprise"],
    contextWindow: "300K",
    pricing: "$0.80/$3.20 per M",
    flag: "🇺🇸",
    homepage: "https://aws.amazon.com/nova",
  },
  {
    id: "mistral-codestral-2",
    name: "Codestral 2",
    company: "Mistral AI",
    company_zh: "Mistral AI",
    releaseDate: "2025-01",
    scores: { reasoning: 78, coding: 88, math: 80, multimodal: 50, speed: 90, cost: 92, context: 82, safety: 80 },
    description: "Mistral's coding specialist — 80+ language fill-in-the-middle support, optimized for IDE-style autocomplete.",
    description_zh: "Mistral编程专用模型——支持80+种语言的中间填充，针对IDE风格自动补全优化。",
    tags: ["coding-specialist", "fim", "ide"],
    contextWindow: "256K",
    pricing: "$0.30/$0.90 per M",
    flag: "🇫🇷",
    homepage: "https://mistral.ai",
  },
  {
    id: "minimax-text-01",
    name: "MiniMax Text-01",
    company: "MiniMax",
    company_zh: "MiniMax",
    releaseDate: "2025-01",
    scores: { reasoning: 82, coding: 80, math: 82, multimodal: 78, speed: 80, cost: 90, context: 96, safety: 78 },
    description: "MiniMax flagship with linear-attention MoE. 4M-token context, popular for narrative AI / Talkie character app.",
    description_zh: "MiniMax旗舰模型，采用线性注意力MoE架构。400万token上下文，广泛用于叙事AI/Talkie角色App。",
    tags: ["chinese", "linear-attention", "narrative", "long-context"],
    contextWindow: "4M",
    pricing: "$0.20/$1.10 per M",
    flag: "🇨🇳",
    homepage: "https://minimax.io",
  },
];

// Generate synthetic 6-month trend history for sparkline (replace with real data when available).
const _hist = (current: number) => {
  const months = ["2025-10", "2025-11", "2025-12", "2026-01", "2026-02", "2026-03"];
  return months.map((date, i) => {
    const drift = (Math.sin(i * 1.3) * 2 + (5 - i) * 0.6);
    return { date, total: Math.max(60, Math.min(100, Math.round((current - drift) * 10) / 10)) };
  });
};

export const models: AIModel[] = _models.map((m) => ({
  ...m,
  history: _hist(totalScore(m.scores)),
}));

export type SortKey = "total" | ScoreKey | "release";

export function sortModels(arr: AIModel[], key: SortKey): AIModel[] {
  const copy = [...arr];
  if (key === "total") {
    copy.sort((a, b) => totalScore(b.scores) - totalScore(a.scores));
  } else if (key === "release") {
    copy.sort((a, b) => b.releaseDate.localeCompare(a.releaseDate));
  } else {
    copy.sort((a, b) => b.scores[key] - a.scores[key]);
  }
  return copy;
}

export function getCompanyStats(arr: AIModel[]) {
  const map = new Map<string, { models: AIModel[]; avg: number; total: number }>();
  arr.forEach((m) => {
    const e = map.get(m.company) || { models: [], avg: 0, total: 0 };
    e.models.push(m);
    map.set(m.company, e);
  });
  const stats = Array.from(map.entries()).map(([company, { models }]) => {
    const avg = models.reduce((s, m) => s + totalScore(m.scores), 0) / models.length;
    return {
      company,
      company_zh: models[0].company_zh,
      flag: models[0].flag,
      count: models.length,
      avg: Math.round(avg * 10) / 10,
      best: models.reduce((b, m) => (totalScore(m.scores) > totalScore(b.scores) ? m : b), models[0]),
      models: models.sort((a, b) => totalScore(b.scores) - totalScore(a.scores)),
    };
  });
  return stats.sort((a, b) => b.avg - a.avg);
}

// Auto-generated badges per category — pick the leader.
export function getBadges(arr: AIModel[]): Map<string, string[]> {
  const badges = new Map<string, string[]>();
  const dims: { key: ScoreKey | "total"; en: string; zh: string }[] = [
    { key: "total", en: "Best Overall", zh: "综合最佳" },
    { key: "reasoning", en: "Best Reasoning", zh: "推理最佳" },
    { key: "coding", en: "Best Coding", zh: "编程最佳" },
    { key: "math", en: "Best Math", zh: "数学最佳" },
    { key: "multimodal", en: "Best Multimodal", zh: "多模态最佳" },
    { key: "speed", en: "Fastest", zh: "速度最快" },
    { key: "cost", en: "Best Value", zh: "性价比最佳" },
    { key: "context", en: "Longest Context", zh: "最长上下文" },
    { key: "safety", en: "Safest", zh: "最安全" },
  ];
  for (const d of dims) {
    const winner = d.key === "total"
      ? [...arr].sort((a, b) => totalScore(b.scores) - totalScore(a.scores))[0]
      : [...arr].sort((a, b) => b.scores[d.key as ScoreKey] - a.scores[d.key as ScoreKey])[0];
    if (winner) {
      const list = badges.get(winner.id) || [];
      list.push(d.en);
      badges.set(winner.id, list);
    }
  }
  return badges;
}
