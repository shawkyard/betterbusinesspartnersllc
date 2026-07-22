/**
 * Multi-AI Studio
 * URL: /multi-ai-studio
 * Every major LLM provider — paid, free, open-source — all in one place.
 * Better Business Partners LLC
 */

import { useState } from 'react';
import { Link } from 'wouter';
import {
  ArrowRight, ExternalLink, ChevronDown, ChevronUp, Search,
  Zap, Globe, Shield, Database, Star, CheckCircle, Filter,
} from 'lucide-react';
// ─── Brand Tokens ─────────────────────────────────────────────────────────────
const B = {
  font: "'Plus Jakarta Sans', sans-serif",
  orange: '#F97316',
  orangeDark: '#ea580c',
  navy: '#111827',
  dark: '#1f2937',
  darkest: '#0f172a',
  light: '#f9fafb',
  white: '#ffffff',
  textDark: '#111827',
  textMuted: '#6b7280',
  green: '#22C55E',
  blue: '#3B82F6',
  purple: '#8B5CF6',
  yellow: '#EAB308',
};

// ─── All LLM Providers ────────────────────────────────────────────────────────
interface LLMProvider {
  id: number;
  name: string;
  company: string;
  tier: 'free' | 'paid' | 'both' | 'open-source';
  category: string;
  models: string[];
  bestFor: string;
  contextWindow: string;
  apiUrl: string;
  freeDetails: string;
  paidDetails: string;
  badge?: string;
  featured?: boolean;
}

const ALL_PROVIDERS: LLMProvider[] = [
  // ── TIER 1: Free API Access ──────────────────────────────────────────────
  {
    id: 1, name: 'Google AI Studio', company: 'Google DeepMind', tier: 'free',
    category: 'General Purpose',
    models: ['Gemini 2.5 Pro', 'Gemini 2.5 Flash', 'Gemini 2.0 Flash', 'Gemini 2.0 Flash-Lite'],
    bestFor: 'Long documents, multimodal tasks, research, coding',
    contextWindow: '1M tokens',
    apiUrl: 'https://aistudio.google.com',
    freeDetails: 'Generous free tier — no credit card required. Best free option available.',
    paidDetails: 'Pay-as-you-go via Google Cloud Vertex AI',
    badge: 'Best Free Tier', featured: true,
  },
  {
    id: 2, name: 'Groq', company: 'Groq Inc.', tier: 'free',
    category: 'Speed-Optimized',
    models: ['Llama 4 Scout', 'Llama 3.3 70B', 'Mixtral 8x7B', 'Gemma 2 9B', 'DeepSeek R1 Distill'],
    bestFor: 'Real-time apps, voice assistants, chatbots requiring instant response',
    contextWindow: '128K tokens',
    apiUrl: 'https://console.groq.com',
    freeDetails: 'Free tier with rate limits. Fastest inference available anywhere.',
    paidDetails: 'Low-cost paid tiers available',
    badge: 'Fastest Inference', featured: true,
  },
  {
    id: 3, name: 'OpenRouter', company: 'OpenRouter', tier: 'free',
    category: 'LLM Gateway / Aggregator',
    models: ['100+ models including GPT-4o, Claude, Gemini, Llama, Mistral, DeepSeek, Qwen'],
    bestFor: 'Accessing all major models through one API key, model comparison, fallback routing',
    contextWindow: 'Varies by model',
    apiUrl: 'https://openrouter.ai',
    freeDetails: 'Many models available free with rate limits. Single API key for everything.',
    paidDetails: 'Pay per token for premium models',
    badge: '100+ Models', featured: true,
  },
  {
    id: 4, name: 'Mistral AI (La Plateforme)', company: 'Mistral AI', tier: 'both',
    category: 'General Purpose',
    models: ['Mistral Large 3', 'Mistral Small 3', 'Mixtral 8x7B', 'Mixtral 8x22B', 'Codestral', 'Mistral 7B'],
    bestFor: 'European data compliance, coding, multilingual tasks, cost-effective inference',
    contextWindow: '128K tokens',
    apiUrl: 'https://console.mistral.ai',
    freeDetails: 'Free tier available for Mistral 7B and smaller models',
    paidDetails: 'Competitive pay-per-token pricing, GDPR-compliant EU servers',
    featured: true,
  },
  {
    id: 5, name: 'Cohere', company: 'Cohere', tier: 'both',
    category: 'Enterprise / RAG',
    models: ['Command A', 'Command R+', 'Command R', 'Embed v3', 'Rerank v3'],
    bestFor: 'Enterprise search, RAG pipelines, document retrieval, embeddings',
    contextWindow: '128K tokens',
    apiUrl: 'https://cohere.com',
    freeDetails: 'Free trial API key with generous limits',
    paidDetails: 'Enterprise pricing, dedicated deployments available',
  },
  {
    id: 6, name: 'Cerebras', company: 'Cerebras Systems', tier: 'free',
    category: 'Speed-Optimized',
    models: ['Llama 3.1 70B', 'Llama 3.1 8B', 'Llama 3.3 70B'],
    bestFor: 'Ultra-fast inference, real-time applications, low-latency chatbots',
    contextWindow: '128K tokens',
    apiUrl: 'https://cloud.cerebras.ai',
    freeDetails: 'Free tier available — extremely fast wafer-scale chip inference',
    paidDetails: 'Low-cost paid tiers',
    badge: 'Ultra-Fast',
  },
  {
    id: 7, name: 'SambaNova Cloud', company: 'SambaNova Systems', tier: 'free',
    category: 'Speed-Optimized',
    models: ['Llama 4 Scout', 'Llama 4 Maverick', 'DeepSeek R1', 'Qwen 3 235B', 'Llama 3.3 70B'],
    bestFor: 'High-throughput inference, large model access, research',
    contextWindow: '128K tokens',
    apiUrl: 'https://cloud.sambanova.ai',
    freeDetails: 'Free tier with generous limits including large models like Qwen 3 235B',
    paidDetails: 'Enterprise plans available',
  },
  {
    id: 8, name: 'Together AI', company: 'Together AI', tier: 'both',
    category: 'Open-Source Inference',
    models: ['Llama 4', 'Llama 3.3 70B', 'Mixtral 8x7B', 'DeepSeek R1', 'Qwen 3', 'DBRX', 'Falcon 40B'],
    bestFor: 'Running open-source models at scale, fine-tuning, research',
    contextWindow: 'Up to 128K tokens',
    apiUrl: 'https://api.together.ai',
    freeDetails: '$5 free credit on signup',
    paidDetails: 'Pay-per-token, fine-tuning available',
  },
  {
    id: 9, name: 'Fireworks AI', company: 'Fireworks AI', tier: 'both',
    category: 'Open-Source Inference',
    models: ['Llama 4 Scout', 'Llama 4 Maverick', 'Mixtral 8x7B', 'Qwen 3', 'DeepSeek R1', 'Phi-3'],
    bestFor: 'Fast open-source model inference, production-grade reliability',
    contextWindow: 'Up to 128K tokens',
    apiUrl: 'https://fireworks.ai',
    freeDetails: 'Free credits on signup',
    paidDetails: 'Competitive pay-per-token pricing',
  },
  {
    id: 10, name: 'Hugging Face Inference API', company: 'Hugging Face', tier: 'both',
    category: 'Open-Source Hub',
    models: ['Thousands of open-source models: Llama, Mistral, Falcon, BLOOM, StarCoder, and more'],
    bestFor: 'Accessing any open-source model, research, experimentation, fine-tuning',
    contextWindow: 'Varies by model',
    apiUrl: 'https://huggingface.co/inference-api',
    freeDetails: 'Free tier for many models with rate limits',
    paidDetails: 'Inference Endpoints for dedicated deployment',
    badge: 'Most Models',
  },
  {
    id: 11, name: 'Replicate', company: 'Replicate', tier: 'both',
    category: 'Open-Source Inference',
    models: ['Llama 3', 'Mistral', 'SDXL', 'Whisper', 'thousands of community models'],
    bestFor: 'Running any open-source model via API, image generation, audio',
    contextWindow: 'Varies by model',
    apiUrl: 'https://replicate.com',
    freeDetails: 'Free credits on signup',
    paidDetails: 'Pay-per-second compute pricing',
  },
  {
    id: 12, name: 'Perplexity AI', company: 'Perplexity AI', tier: 'paid',
    category: 'Research / Web Search',
    models: ['Sonar Pro', 'Sonar', 'Sonar Reasoning', 'Sonar Deep Research'],
    bestFor: 'Real-time web search + AI, research tools, fact-checking, news-aware responses',
    contextWindow: '127K tokens',
    apiUrl: 'https://docs.perplexity.ai',
    freeDetails: 'No free API tier — consumer app is free',
    paidDetails: 'Pay-per-token with web search included in every call',
    badge: 'Web Search Built-In',
  },
  // ── TIER 2: Major Paid Providers ─────────────────────────────────────────
  {
    id: 13, name: 'OpenAI', company: 'OpenAI', tier: 'paid',
    category: 'General Purpose',
    models: ['GPT-5', 'GPT-5.2', 'GPT-4.1', 'GPT-4o', 'GPT-4o mini', 'o3', 'o4-mini', 'o1'],
    bestFor: 'Everything — most widely adopted, best ecosystem, most integrations',
    contextWindow: '400K tokens (GPT-5)',
    apiUrl: 'https://platform.openai.com',
    freeDetails: 'No free API tier — $5 trial credit for new accounts',
    paidDetails: 'Pay-per-token, tiered pricing by model',
    badge: 'Industry Standard', featured: true,
  },
  {
    id: 14, name: 'Anthropic (Claude)', company: 'Anthropic', tier: 'paid',
    category: 'General Purpose',
    models: ['Claude Opus 4.6', 'Claude Sonnet 4.6', 'Claude Opus 4', 'Claude Sonnet 4', 'Claude Haiku 3.5', 'Claude 3.7 Sonnet'],
    bestFor: 'Long documents, legal/medical analysis, coding, nuanced reasoning, safety-focused tasks',
    contextWindow: '200K tokens',
    apiUrl: 'https://console.anthropic.com',
    freeDetails: 'No free API tier',
    paidDetails: 'Pay-per-token, tiered by model capability',
    badge: 'Best for Long Docs', featured: true,
  },
  {
    id: 15, name: 'Google Gemini (Vertex AI)', company: 'Google DeepMind', tier: 'paid',
    category: 'General Purpose',
    models: ['Gemini 3.1 Pro', 'Gemini 3 Pro', 'Gemini 3 Flash', 'Gemini 2.5 Pro', 'Gemini 2.5 Flash'],
    bestFor: 'Multimodal tasks, Google Workspace integration, enterprise, long context',
    contextWindow: '1M tokens',
    apiUrl: 'https://cloud.google.com/vertex-ai',
    freeDetails: 'Free via Google AI Studio (see above)',
    paidDetails: 'Enterprise pricing via Google Cloud Vertex AI',
    featured: true,
  },
  {
    id: 16, name: 'xAI (Grok)', company: 'xAI', tier: 'paid',
    category: 'General Purpose',
    models: ['Grok 4', 'Grok 4.1', 'Grok 3', 'Grok 3 Mini'],
    bestFor: 'Real-time X/Twitter data, current events, unfiltered responses, reasoning',
    contextWindow: '256K tokens',
    apiUrl: 'https://console.x.ai',
    freeDetails: 'No free API tier — Grok available free in X Premium',
    paidDetails: 'Pay-per-token via xAI API',
    badge: 'Real-Time X Data',
  },
  {
    id: 17, name: 'DeepSeek', company: 'DeepSeek', tier: 'both',
    category: 'General Purpose',
    models: ['DeepSeek-V3.2', 'DeepSeek-V3.1', 'DeepSeek R1', 'DeepSeek R1 Distill', 'DeepSeek-V2.5'],
    bestFor: 'Cost-effective inference, coding, math, reasoning — often 10x cheaper than GPT-4',
    contextWindow: '128K tokens',
    apiUrl: 'https://platform.deepseek.com',
    freeDetails: 'Free tier available with rate limits',
    paidDetails: 'Extremely low cost — ~$0.27/M input tokens for V3',
    badge: 'Most Cost-Effective',
  },
  {
    id: 18, name: 'Qwen (Alibaba Cloud)', company: 'Alibaba', tier: 'both',
    category: 'General Purpose',
    models: ['Qwen 3 235B', 'Qwen 3 72B', 'Qwen 3 32B', 'Qwen 2.5-Max', 'Qwen 2.5 Coder', 'Qwen 2.5 Math'],
    bestFor: 'Multilingual tasks (especially Chinese/English), coding, math, large-scale reasoning',
    contextWindow: '128K tokens',
    apiUrl: 'https://dashscope.aliyuncs.com',
    freeDetails: 'Free tier available via Alibaba Cloud',
    paidDetails: 'Pay-per-token, competitive pricing',
  },
  {
    id: 19, name: 'Amazon Bedrock', company: 'Amazon Web Services', tier: 'paid',
    category: 'Enterprise / Cloud',
    models: ['Amazon Nova Pro/Lite/Micro', 'Claude via Bedrock', 'Llama via Bedrock', 'Mistral via Bedrock', 'Titan Text'],
    bestFor: 'AWS-native apps, enterprise compliance, HIPAA, SOC2, multi-model access via one platform',
    contextWindow: 'Varies by model',
    apiUrl: 'https://aws.amazon.com/bedrock',
    freeDetails: 'No free tier — AWS free tier may apply for new accounts',
    paidDetails: 'Pay-per-token, enterprise contracts available',
    badge: 'AWS Native',
  },
  {
    id: 20, name: 'Microsoft Azure OpenAI', company: 'Microsoft', tier: 'paid',
    category: 'Enterprise / Cloud',
    models: ['GPT-5 via Azure', 'GPT-4o via Azure', 'o3 via Azure', 'GPT-4.1 via Azure'],
    bestFor: 'Enterprise compliance, Microsoft 365 integration, HIPAA, FedRAMP, private deployment',
    contextWindow: '400K tokens',
    apiUrl: 'https://azure.microsoft.com/en-us/products/ai-services/openai-service',
    freeDetails: 'No free tier — Azure free account may apply',
    paidDetails: 'Enterprise pricing, private VNet deployment available',
    badge: 'Enterprise Compliance',
  },
  {
    id: 21, name: 'IBM watsonx.ai', company: 'IBM', tier: 'both',
    category: 'Enterprise / Regulated Industries',
    models: ['IBM Granite 3.3 8B', 'IBM Granite 3.3 2B', 'Llama 3.3 70B via watsonx', 'Mistral Large via watsonx', 'Mixtral 8x7B via watsonx'],
    bestFor: 'Regulated industries (finance, healthcare, government), enterprise AI governance, explainability',
    contextWindow: '128K tokens',
    apiUrl: 'https://www.ibm.com/watsonx/developer',
    freeDetails: 'Free trial with 300K token limit — no credit card required',
    paidDetails: 'Pay-as-you-go and enterprise contracts, on-premises deployment available',
    badge: 'Enterprise Governance',
  },
  {
    id: 22, name: 'Google NotebookLM', company: 'Google', tier: 'free',
    category: 'Research / Document Analysis',
    models: ['Gemini-powered document intelligence'],
    bestFor: 'Uploading documents, PDFs, research papers — ask questions about your own files',
    contextWindow: 'Up to 500K words per notebook',
    apiUrl: 'https://notebooklm.google.com',
    freeDetails: 'Completely free — no API key needed for consumer use. API access via Google AI Studio.',
    paidDetails: 'NotebookLM Plus available for enterprise',
    badge: 'Document Intelligence',
  },
  {
    id: 23, name: 'Meta AI (Llama)', company: 'Meta AI', tier: 'open-source',
    category: 'Open-Source Foundation',
    models: ['Llama 4 Scout 17B', 'Llama 4 Maverick 400B', 'Llama 3.3 70B', 'Llama 3.1 405B', 'Llama 3.2 Vision'],
    bestFor: 'Self-hosted deployments, fine-tuning, privacy-first applications, research',
    contextWindow: '10M tokens (Llama 4 Scout)',
    apiUrl: 'https://llama.meta.com',
    freeDetails: 'Open weights — free to download and self-host. Available via many inference APIs.',
    paidDetails: 'Available via Together AI, Fireworks, Groq, SambaNova, and others',
    badge: 'Open Source Leader',
  },
  {
    id: 24, name: 'Mistral Open Models', company: 'Mistral AI', tier: 'open-source',
    category: 'Open-Source Foundation',
    models: ['Mistral 7B', 'Mixtral 8x7B', 'Mixtral 8x22B', 'Mistral Large 3 (partial open)'],
    bestFor: 'Self-hosted, European compliance, efficient inference, fine-tuning',
    contextWindow: '32K–128K tokens',
    apiUrl: 'https://mistral.ai/models',
    freeDetails: 'Open weights — free to download and run locally',
    paidDetails: 'Hosted via Mistral La Plateforme or third-party providers',
  },
  {
    id: 25, name: 'NVIDIA NIM', company: 'NVIDIA', tier: 'both',
    category: 'Enterprise / GPU-Optimized',
    models: ['Nemotron 3 (Nano 30B, Super 100B, Ultra 500B)', 'Llama via NIM', 'Mistral via NIM', 'Phi via NIM'],
    bestFor: 'GPU-optimized inference, enterprise on-premises, NVIDIA hardware users',
    contextWindow: 'Varies by model',
    apiUrl: 'https://build.nvidia.com/nim',
    freeDetails: 'Free API credits via NVIDIA developer program',
    paidDetails: 'Enterprise NIM microservices for on-premises deployment',
  },
  {
    id: 26, name: 'AI21 Labs (Jamba)', company: 'AI21 Labs', tier: 'both',
    category: 'Long Context',
    models: ['Jamba 1.5 Large', 'Jamba 1.5 Mini', 'Jamba (original)'],
    bestFor: 'Very long documents, legal contracts, financial reports, hybrid Mamba-Transformer architecture',
    contextWindow: '256K tokens',
    apiUrl: 'https://studio.ai21.com',
    freeDetails: 'Free trial credits available',
    paidDetails: 'Pay-per-token pricing',
  },
  {
    id: 27, name: 'Inflection AI (Pi)', company: 'Inflection AI', tier: 'paid',
    category: 'Conversational',
    models: ['Inflection-3.0', 'Inflection-2.5'],
    bestFor: 'Empathetic conversations, coaching, mental wellness apps, customer support with human-like tone',
    contextWindow: 'Large context',
    apiUrl: 'https://inflection.ai/api',
    freeDetails: 'Pi consumer app is free — API is paid',
    paidDetails: 'Enterprise API pricing',
  },
  {
    id: 28, name: 'Moonshot AI (Kimi)', company: 'Moonshot AI', tier: 'paid',
    category: 'Ultra-Long Context',
    models: ['Kimi K2', 'Kimi 1.5'],
    bestFor: 'Extremely long documents — 1 trillion token context window on Kimi K2',
    contextWindow: '1T tokens (Kimi K2)',
    apiUrl: 'https://platform.moonshot.cn',
    freeDetails: 'Limited free credits',
    paidDetails: 'Pay-per-token',
    badge: '1T Token Context',
  },
  {
    id: 29, name: 'Cohere Embed & Rerank', company: 'Cohere', tier: 'both',
    category: 'Embeddings / Search',
    models: ['Embed v3 English', 'Embed v3 Multilingual', 'Rerank v3', 'Rerank v3 Nimble'],
    bestFor: 'Semantic search, RAG pipelines, document ranking, vector databases',
    contextWindow: '512 tokens (embeddings)',
    apiUrl: 'https://cohere.com/embeddings',
    freeDetails: 'Free trial available',
    paidDetails: 'Pay-per-token for embeddings and reranking',
  },
  {
    id: 30, name: 'Writer (Palmyra)', company: 'Writer', tier: 'paid',
    category: 'Business Writing',
    models: ['Palmyra X5', 'Palmyra X4', 'Palmyra Creative', 'Palmyra Med', 'Palmyra Fin'],
    bestFor: 'Enterprise content creation, brand voice consistency, marketing copy, business documents',
    contextWindow: '128K tokens',
    apiUrl: 'https://writer.com/api',
    freeDetails: 'No free API tier — free consumer plan available',
    paidDetails: 'Enterprise pricing with brand voice training',
  },
  {
    id: 31, name: 'Reka AI', company: 'Reka', tier: 'paid',
    category: 'Multimodal',
    models: ['Reka Core', 'Reka Flash', 'Reka Edge'],
    bestFor: 'Multimodal tasks (text + image + video + audio), enterprise deployments',
    contextWindow: '128K tokens',
    apiUrl: 'https://reka.ai/api',
    freeDetails: 'Limited free credits',
    paidDetails: 'Pay-per-token',
  },
  {
    id: 32, name: '01.AI (Yi)', company: '01.AI', tier: 'both',
    category: 'Multilingual',
    models: ['Yi-34B', 'Yi-9B', 'Yi-6B', 'Yi-Large'],
    bestFor: 'Chinese/English bilingual tasks, multilingual applications, cost-effective large model',
    contextWindow: '200K tokens',
    apiUrl: 'https://platform.01.ai',
    freeDetails: 'Free tier available',
    paidDetails: 'Pay-per-token',
  },
  {
    id: 33, name: 'Baidu ERNIE', company: 'Baidu', tier: 'paid',
    category: 'Chinese Market',
    models: ['ERNIE 4.0', 'ERNIE 4.0 Turbo', 'ERNIE Speed', 'ERNIE Lite'],
    bestFor: 'Chinese language tasks, China market applications, Baidu ecosystem integration',
    contextWindow: '128K tokens',
    apiUrl: 'https://cloud.baidu.com/product/wenxinworkshop',
    freeDetails: 'Limited free credits for new accounts',
    paidDetails: 'Pay-per-token, RMB pricing',
  },
  {
    id: 34, name: 'Zhipu AI (GLM)', company: 'Zhipu AI', tier: 'both',
    category: 'Chinese Market',
    models: ['GLM-4', 'GLM-4 Air', 'GLM-4 Flash', 'GLM-4V (vision)', 'CogVideo'],
    bestFor: 'Chinese enterprise AI, bilingual tasks, video generation alongside text',
    contextWindow: '128K tokens',
    apiUrl: 'https://open.bigmodel.cn',
    freeDetails: 'Free tier with generous limits',
    paidDetails: 'Pay-per-token',
  },
  {
    id: 35, name: 'Stability AI', company: 'Stability AI', tier: 'both',
    category: 'Open-Source / Image + Text',
    models: ['Stable LM 2 12B', 'Stable LM 2 1.6B', 'StableBeluga', 'Stable Diffusion (image)'],
    bestFor: 'Lightweight text models, image generation, self-hosted deployments',
    contextWindow: '4K tokens',
    apiUrl: 'https://platform.stability.ai',
    freeDetails: 'Free credits on signup for image generation',
    paidDetails: 'Pay-per-image or pay-per-token',
  },
  {
    id: 36, name: 'Databricks DBRX', company: 'Databricks', tier: 'open-source',
    category: 'Open-Source / Enterprise',
    models: ['DBRX Instruct', 'DBRX Base'],
    bestFor: 'Enterprise data teams, Databricks platform users, MoE architecture research',
    contextWindow: '32K tokens',
    apiUrl: 'https://www.databricks.com/blog/introducing-dbrx-new-state-art-open-llm',
    freeDetails: 'Open weights — free to download',
    paidDetails: 'Available via Together AI, Fireworks, and Databricks platform',
  },
  {
    id: 37, name: 'Falcon (TII)', company: 'Technology Innovation Institute', tier: 'open-source',
    category: 'Open-Source Foundation',
    models: ['Falcon 180B', 'Falcon 40B', 'Falcon 7B', 'Falcon 3 (10B, 7B, 3B, 1B)'],
    bestFor: 'Open-source research, self-hosted enterprise, Arabic language tasks',
    contextWindow: '8K–32K tokens',
    apiUrl: 'https://falconllm.tii.ae',
    freeDetails: 'Open weights — free to download and use',
    paidDetails: 'Available via Hugging Face and other inference providers',
  },
  {
    id: 38, name: 'Microsoft Phi', company: 'Microsoft Research', tier: 'open-source',
    category: 'Small / Efficient Models',
    models: ['Phi-4', 'Phi-3 Medium 14B', 'Phi-3 Small 7B', 'Phi-3 Mini 3B'],
    bestFor: 'On-device AI, edge computing, mobile apps, resource-constrained environments',
    contextWindow: '128K tokens',
    apiUrl: 'https://azure.microsoft.com/en-us/products/phi',
    freeDetails: 'Open weights — free to download via Hugging Face',
    paidDetails: 'Available via Azure AI and GitHub Models',
  },
  {
    id: 39, name: 'GitHub Models', company: 'Microsoft / GitHub', tier: 'free',
    category: 'Developer Tools',
    models: ['GPT-4o via GitHub', 'Claude via GitHub', 'Llama via GitHub', 'Phi-3 via GitHub', 'Mistral via GitHub'],
    bestFor: 'Developers testing models in GitHub Codespaces, prototyping, learning',
    contextWindow: 'Varies by model',
    apiUrl: 'https://github.com/marketplace/models',
    freeDetails: 'Free access for GitHub users — rate limited',
    paidDetails: 'Upgrade to Azure for production use',
  },
  {
    id: 40, name: 'Cloudflare Workers AI', company: 'Cloudflare', tier: 'free',
    category: 'Edge AI',
    models: ['Llama 3.1 8B', 'Mistral 7B', 'Gemma 7B', 'Phi-2', 'CodeLlama'],
    bestFor: 'Edge inference, serverless AI, global low-latency, Cloudflare Workers integration',
    contextWindow: '8K tokens',
    apiUrl: 'https://developers.cloudflare.com/workers-ai',
    freeDetails: '10,000 neurons/day free — no credit card required',
    paidDetails: 'Pay-as-you-go for higher usage',
  },
  {
    id: 41, name: 'Vercel AI SDK', company: 'Vercel', tier: 'free',
    category: 'Developer Tools / SDK',
    models: ['Unified SDK for OpenAI, Anthropic, Google, Mistral, Cohere, and more'],
    bestFor: 'Next.js developers, streaming AI responses, unified API across all providers',
    contextWindow: 'Varies by underlying model',
    apiUrl: 'https://sdk.vercel.ai',
    freeDetails: 'SDK is free and open-source — pay only for underlying model APIs',
    paidDetails: 'No direct cost — uses your own API keys',
  },
  {
    id: 42, name: 'Ollama', company: 'Ollama', tier: 'free',
    category: 'Local / Self-Hosted',
    models: ['Llama 4', 'Mistral', 'Gemma 3', 'Phi-4', 'DeepSeek R1', 'Qwen 3', 'CodeLlama', '100+ models'],
    bestFor: 'Running AI completely locally, privacy-first, no internet required, offline use',
    contextWindow: 'Varies by model',
    apiUrl: 'https://ollama.com',
    freeDetails: 'Completely free — runs on your own hardware',
    paidDetails: 'No cost — only your hardware',
    badge: '100% Private',
  },
  {
    id: 43, name: 'LM Studio', company: 'LM Studio', tier: 'free',
    category: 'Local / Self-Hosted',
    models: ['Any GGUF model: Llama, Mistral, Phi, Gemma, DeepSeek, and more'],
    bestFor: 'Local desktop AI, privacy, offline use, testing models without cloud costs',
    contextWindow: 'Varies by model',
    apiUrl: 'https://lmstudio.ai',
    freeDetails: 'Free desktop app — runs models locally',
    paidDetails: 'No cost — only your hardware',
  },
  {
    id: 44, name: 'Anyscale (Aviary)', company: 'Anyscale', tier: 'paid',
    category: 'Scalable Inference',
    models: ['Llama 3.1 70B', 'Mistral 7B', 'CodeLlama', 'Mixtral 8x7B'],
    bestFor: 'Production-scale open-source model serving, Ray-based distributed inference',
    contextWindow: '128K tokens',
    apiUrl: 'https://www.anyscale.com/endpoints',
    freeDetails: 'Free trial credits',
    paidDetails: 'Pay-per-token, enterprise plans',
  },
  {
    id: 45, name: 'Lepton AI', company: 'Lepton AI', tier: 'both',
    category: 'Open-Source Inference',
    models: ['Llama 3.1 70B', 'Mixtral 8x7B', 'Mistral 7B', 'Qwen 2.5'],
    bestFor: 'Fast open-source inference, developer-friendly API, competitive pricing',
    contextWindow: '128K tokens',
    apiUrl: 'https://lepton.ai',
    freeDetails: 'Free tier available',
    paidDetails: 'Pay-per-token',
  },
  {
    id: 46, name: 'Deepinfra', company: 'Deepinfra', tier: 'both',
    category: 'Open-Source Inference',
    models: ['Llama 4', 'Mistral Large', 'Qwen 3', 'DeepSeek R1', 'Phi-4', 'Gemma 3'],
    bestFor: 'Cost-effective open-source model hosting, wide model selection',
    contextWindow: 'Up to 128K tokens',
    apiUrl: 'https://deepinfra.com',
    freeDetails: 'Free credits on signup',
    paidDetails: 'Very competitive pay-per-token pricing',
  },
  {
    id: 47, name: 'Novita AI', company: 'Novita AI', tier: 'both',
    category: 'Open-Source Inference',
    models: ['Llama 3.3 70B', 'DeepSeek R1', 'Qwen 3', 'Mistral', 'Phi-4'],
    bestFor: 'Budget-friendly inference, image generation alongside text, wide model catalog',
    contextWindow: '128K tokens',
    apiUrl: 'https://novita.ai',
    freeDetails: 'Free credits on signup',
    paidDetails: 'Among the lowest per-token pricing available',
  },
  {
    id: 48, name: 'Hyperbolic', company: 'Hyperbolic', tier: 'both',
    category: 'Open-Source Inference',
    models: ['Llama 3.1 405B', 'Llama 3.3 70B', 'DeepSeek R1', 'Qwen 3 235B'],
    bestFor: 'Access to very large open-source models affordably',
    contextWindow: '128K tokens',
    apiUrl: 'https://app.hyperbolic.xyz',
    freeDetails: 'Free credits on signup',
    paidDetails: 'Pay-per-token, very competitive for large models',
  },
  {
    id: 49, name: 'Perplexity Sonar (Deep Research)', company: 'Perplexity AI', tier: 'paid',
    category: 'Research / Deep Research',
    models: ['Sonar Deep Research', 'Sonar Reasoning Pro'],
    bestFor: 'Multi-step research tasks, comprehensive web research, report generation',
    contextWindow: '127K tokens',
    apiUrl: 'https://docs.perplexity.ai',
    freeDetails: 'No free API tier',
    paidDetails: 'Higher cost per call due to multi-step research',
    badge: 'Deep Research',
  },
  {
    id: 50, name: 'Salesforce XGen', company: 'Salesforce', tier: 'open-source',
    category: 'Open-Source / Enterprise',
    models: ['XGen-7B', 'XGen-MM (multimodal)'],
    bestFor: 'Salesforce ecosystem, long-context tasks, enterprise CRM integration',
    contextWindow: '8K tokens',
    apiUrl: 'https://github.com/salesforce/xgen',
    freeDetails: 'Open weights — free to download',
    paidDetails: 'Available via Salesforce Einstein AI platform',
  },
  {
    id: 51, name: 'EleutherAI (Pythia / GPT-NeoX)', company: 'EleutherAI', tier: 'open-source',
    category: 'Open-Source Research',
    models: ['Pythia 12B', 'Pythia 6.9B', 'GPT-NeoX 20B', 'GPT-J 6B'],
    bestFor: 'AI research, interpretability studies, academic use, open-science',
    contextWindow: '2K tokens',
    apiUrl: 'https://huggingface.co/EleutherAI',
    freeDetails: 'Open weights — completely free',
    paidDetails: 'Available via Hugging Face Inference API',
  },
  {
    id: 52, name: 'Aleph Alpha (Luminous)', company: 'Aleph Alpha', tier: 'paid',
    category: 'European / Sovereign AI',
    models: ['Luminous Supreme', 'Luminous Extended', 'Luminous Base'],
    bestFor: 'European data sovereignty, GDPR compliance, German language tasks, government use',
    contextWindow: '2K–8K tokens',
    apiUrl: 'https://app.aleph-alpha.com',
    freeDetails: 'Free trial credits',
    paidDetails: 'Pay-per-token, EU-hosted',
  },
  {
    id: 53, name: 'Mistral Codestral', company: 'Mistral AI', tier: 'both',
    category: 'Code-Specialized',
    models: ['Codestral 25.01', 'Codestral Mamba'],
    bestFor: 'Code generation, completion, debugging, 80+ programming languages',
    contextWindow: '256K tokens',
    apiUrl: 'https://console.mistral.ai',
    freeDetails: 'Free for non-commercial use',
    paidDetails: 'Pay-per-token for commercial use',
    badge: 'Best for Code',
  },
  {
    id: 54, name: 'Google Gemma', company: 'Google DeepMind', tier: 'open-source',
    category: 'Small / Efficient Models',
    models: ['Gemma 3 27B', 'Gemma 3 12B', 'Gemma 3 4B', 'Gemma 3 1B', 'Gemma 2 9B', 'Gemma 2 2B'],
    bestFor: 'On-device inference, fine-tuning, resource-constrained environments, research',
    contextWindow: '128K tokens',
    apiUrl: 'https://ai.google.dev/gemma',
    freeDetails: 'Open weights — free to download and use',
    paidDetails: 'Available via Google AI Studio and Vertex AI',
  },
  {
    id: 55, name: 'Microsoft Phi-4', company: 'Microsoft Research', tier: 'open-source',
    category: 'Small / Efficient Models',
    models: ['Phi-4 14B', 'Phi-4 Mini 3.8B'],
    bestFor: 'Small but powerful — outperforms larger models on reasoning benchmarks',
    contextWindow: '16K tokens',
    apiUrl: 'https://huggingface.co/microsoft/phi-4',
    freeDetails: 'Open weights — free to download',
    paidDetails: 'Available via Azure AI and GitHub Models',
  },
  {
    id: 56, name: 'Apple Foundation Models', company: 'Apple', tier: 'free',
    category: 'On-Device / Mobile',
    models: ['Apple Intelligence (on-device)', 'Private Cloud Compute models'],
    bestFor: 'iOS/macOS app integration, on-device privacy, Apple ecosystem',
    contextWindow: 'Device-dependent',
    apiUrl: 'https://developer.apple.com/apple-intelligence',
    freeDetails: 'Free via Apple Intelligence on supported devices',
    paidDetails: 'No direct API cost — requires Apple developer account',
  },
  {
    id: 57, name: 'Voyage AI', company: 'Voyage AI', tier: 'both',
    category: 'Embeddings',
    models: ['Voyage 3 Large', 'Voyage 3', 'Voyage Code 3', 'Voyage Finance 2', 'Voyage Law 2'],
    bestFor: 'Best-in-class embeddings for RAG, semantic search, legal/finance/code domains',
    contextWindow: '32K tokens',
    apiUrl: 'https://www.voyageai.com',
    freeDetails: '200M free tokens on signup',
    paidDetails: 'Pay-per-token after free tier',
  },
  {
    id: 58, name: 'Jina AI', company: 'Jina AI', tier: 'both',
    category: 'Embeddings / Search',
    models: ['Jina Embeddings v3', 'Jina Reranker v2', 'Jina Reader', 'Jina Segmenter'],
    bestFor: 'Multimodal embeddings, document processing, web content extraction for RAG',
    contextWindow: '8K tokens',
    apiUrl: 'https://jina.ai/api',
    freeDetails: '1M free tokens on signup',
    paidDetails: 'Pay-per-token',
  },
  {
    id: 59, name: 'Upstage Solar', company: 'Upstage', tier: 'both',
    category: 'General Purpose',
    models: ['Solar Pro', 'Solar Mini', 'Solar Embedding'],
    bestFor: 'Korean/English bilingual tasks, document parsing, enterprise Asia-Pacific',
    contextWindow: '32K tokens',
    apiUrl: 'https://console.upstage.ai',
    freeDetails: 'Free credits on signup',
    paidDetails: 'Pay-per-token',
  },
  {
    id: 60, name: 'Naver HyperCLOVA X', company: 'Naver', tier: 'paid',
    category: 'Korean Market',
    models: ['HyperCLOVA X', 'HCX-003', 'HCX-DASH-001'],
    bestFor: 'Korean language tasks, South Korea market, Naver ecosystem integration',
    contextWindow: '4K tokens',
    apiUrl: 'https://clova.ai/hyperclova',
    freeDetails: 'Limited free credits',
    paidDetails: 'Pay-per-token, KRW pricing',
  },
  {
    id: 61, name: 'Kakao KoGPT', company: 'Kakao', tier: 'paid',
    category: 'Korean Market',
    models: ['KoGPT 6B'],
    bestFor: 'Korean language generation, KakaoTalk integration, Korean market apps',
    contextWindow: '2K tokens',
    apiUrl: 'https://kakaocloud.com/service/ai',
    freeDetails: 'Limited free tier',
    paidDetails: 'Pay-per-token',
  },
  {
    id: 62, name: 'Yandex YandexGPT', company: 'Yandex', tier: 'paid',
    category: 'Russian Market',
    models: ['YandexGPT 5 Pro', 'YandexGPT 5 Lite', 'YandexGPT 4'],
    bestFor: 'Russian language tasks, Russia/CIS market, Yandex ecosystem',
    contextWindow: '32K tokens',
    apiUrl: 'https://cloud.yandex.com/services/yandexgpt',
    freeDetails: 'Limited free tier via Yandex Cloud',
    paidDetails: 'Pay-per-token, RUB pricing',
  },
];

// ─── Category Colors ──────────────────────────────────────────────────────────
const CATEGORY_COLORS: Record<string, string> = {
  'General Purpose': '#3B82F6',
  'Speed-Optimized': '#22C55E',
  'LLM Gateway / Aggregator': '#8B5CF6',
  'Enterprise / Cloud': '#F97316',
  'Enterprise / Regulated Industries': '#F97316',
  'Enterprise / GPU-Optimized': '#F97316',
  'Open-Source Foundation': '#6B7280',
  'Open-Source / Enterprise': '#6B7280',
  'Open-Source / Image + Text': '#6B7280',
  'Open-Source Research': '#6B7280',
  'Open-Source Inference': '#6B7280',
  'Research / Web Search': '#EAB308',
  'Research / Deep Research': '#EAB308',
  'Document Analysis': '#EAB308',
  'Long Context': '#EC4899',
  'Ultra-Long Context': '#EC4899',
  'Multilingual': '#14B8A6',
  'Chinese Market': '#EF4444',
  'Korean Market': '#EF4444',
  'Russian Market': '#EF4444',
  'European / Sovereign AI': '#1D4ED8',
  'Code-Specialized': '#0EA5E9',
  'Small / Efficient Models': '#84CC16',
  'On-Device / Mobile': '#84CC16',
  'Embeddings / Search': '#A855F7',
  'Embeddings': '#A855F7',
  'Business Writing': '#F59E0B',
  'Multimodal': '#06B6D4',
  'Conversational': '#10B981',
  'Developer Tools': '#64748B',
  'Developer Tools / SDK': '#64748B',
  'Edge AI': '#0F172A',
  'Local / Self-Hosted': '#1F2937',
  'Scalable Inference': '#7C3AED',
};

const TIER_CONFIG = {
  free: { label: 'Free Tier', color: '#22C55E', bg: 'rgba(34,197,94,0.1)', border: 'rgba(34,197,94,0.3)' },
  paid: { label: 'Paid Only', color: '#F97316', bg: 'rgba(249,115,22,0.1)', border: 'rgba(249,115,22,0.3)' },
  both: { label: 'Free + Paid', color: '#3B82F6', bg: 'rgba(59,130,246,0.1)', border: 'rgba(59,130,246,0.3)' },
  'open-source': { label: 'Open Source', color: '#8B5CF6', bg: 'rgba(139,92,246,0.1)', border: 'rgba(139,92,246,0.3)' },
};

const ALL_CATEGORIES = Array.from(new Set(ALL_PROVIDERS.map(p => p.category))).sort();

// ─── Provider Card ────────────────────────────────────────────────────────────
function ProviderCard({ p }: { p: LLMProvider }) {
  const [expanded, setExpanded] = useState(false);
  const tier = TIER_CONFIG[p.tier];
  const catColor = CATEGORY_COLORS[p.category] || B.orange;

  return (
    <div style={{
      background: p.featured ? B.navy : B.white,
      border: p.featured ? `1px solid rgba(249,115,22,0.3)` : '1px solid #e5e7eb',
      borderRadius: '16px',
      padding: '20px',
      boxShadow: p.featured ? '0 4px 20px rgba(249,115,22,0.1)' : '0 1px 4px rgba(0,0,0,0.04)',
      position: 'relative',
      transition: 'box-shadow 0.2s ease',
    }}>
      {/* Badge */}
      {p.badge && (
        <div style={{ position: 'absolute', top: '-10px', right: '16px', background: B.orange, borderRadius: '100px', padding: '3px 10px', fontFamily: B.font, fontSize: '10px', fontWeight: 700, color: 'white', whiteSpace: 'nowrap' }}>{p.badge}</div>
      )}

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '10px', gap: '8px' }}>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap', marginBottom: '4px' }}>
            <span style={{ fontFamily: B.font, fontWeight: 800, fontSize: '15px', color: p.featured ? 'white' : B.textDark }}>{p.name}</span>
            <span style={{ fontFamily: B.font, fontSize: '11px', color: p.featured ? 'rgba(255,255,255,0.5)' : B.textMuted }}>by {p.company}</span>
          </div>
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
            <span style={{ background: tier.bg, border: `1px solid ${tier.border}`, borderRadius: '100px', padding: '2px 8px', fontFamily: B.font, fontSize: '11px', fontWeight: 700, color: tier.color }}>{tier.label}</span>
            <span style={{ background: `${catColor}15`, border: `1px solid ${catColor}40`, borderRadius: '100px', padding: '2px 8px', fontFamily: B.font, fontSize: '11px', fontWeight: 600, color: catColor }}>{p.category}</span>
          </div>
        </div>
        <span style={{ fontFamily: B.font, fontSize: '11px', color: p.featured ? 'rgba(255,255,255,0.5)' : B.textMuted, whiteSpace: 'nowrap' }}>#{p.id}</span>
      </div>

      {/* Best For */}
      <p style={{ fontFamily: B.font, fontSize: '13px', color: p.featured ? 'rgba(255,255,255,0.7)' : B.textMuted, lineHeight: 1.5, margin: '0 0 10px' }}>{p.bestFor}</p>

      {/* Context Window */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '12px' }}>
        <Database size={11} color={p.featured ? 'rgba(255,255,255,0.4)' : B.textMuted} />
        <span style={{ fontFamily: B.font, fontSize: '12px', color: p.featured ? 'rgba(255,255,255,0.5)' : B.textMuted }}>Context: {p.contextWindow}</span>
      </div>

      {/* Expand / Collapse */}
      <button onClick={() => setExpanded(!expanded)} style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', cursor: 'pointer', padding: '0', fontFamily: B.font, fontSize: '12px', fontWeight: 600, color: B.orange, marginBottom: expanded ? '12px' : '0' }}>
        {expanded ? 'Less info' : 'More info'} {expanded ? <ChevronUp size={12} /> : <ChevronDown size={12} />}
      </button>

      {expanded && (
        <div style={{ borderTop: `1px solid ${p.featured ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`, paddingTop: '12px' }}>
          {/* Models */}
          <div style={{ marginBottom: '10px' }}>
            <div style={{ fontFamily: B.font, fontSize: '11px', fontWeight: 700, color: B.orange, textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: '6px' }}>Models</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px' }}>
              {p.models.map(m => (
                <span key={m} style={{ background: p.featured ? 'rgba(255,255,255,0.06)' : B.light, border: `1px solid ${p.featured ? 'rgba(255,255,255,0.1)' : '#e5e7eb'}`, borderRadius: '6px', padding: '2px 8px', fontFamily: B.font, fontSize: '11px', color: p.featured ? 'rgba(255,255,255,0.7)' : B.textMuted }}>{m}</span>
              ))}
            </div>
          </div>
          {/* Free / Paid details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', marginBottom: '12px' }}>
            <div style={{ background: p.featured ? 'rgba(34,197,94,0.08)' : 'rgba(34,197,94,0.05)', border: '1px solid rgba(34,197,94,0.2)', borderRadius: '8px', padding: '8px' }}>
              <div style={{ fontFamily: B.font, fontSize: '10px', fontWeight: 700, color: '#22C55E', marginBottom: '4px' }}>FREE</div>
              <div style={{ fontFamily: B.font, fontSize: '12px', color: p.featured ? 'rgba(255,255,255,0.65)' : B.textMuted, lineHeight: 1.4 }}>{p.freeDetails}</div>
            </div>
            <div style={{ background: p.featured ? 'rgba(249,115,22,0.08)' : 'rgba(249,115,22,0.05)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '8px', padding: '8px' }}>
              <div style={{ fontFamily: B.font, fontSize: '10px', fontWeight: 700, color: B.orange, marginBottom: '4px' }}>PAID</div>
              <div style={{ fontFamily: B.font, fontSize: '12px', color: p.featured ? 'rgba(255,255,255,0.65)' : B.textMuted, lineHeight: 1.4 }}>{p.paidDetails}</div>
            </div>
          </div>
          {/* API Link */}
          <a href={p.apiUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontFamily: B.font, fontSize: '12px', fontWeight: 700, color: B.orange, textDecoration: 'none' }}>
            Get API Access <ExternalLink size={11} />
          </a>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MultiAIStudio() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterTier, setFilterTier] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [faqOpen, setFaqOpen] = useState<number | null>(null);

  const filtered = ALL_PROVIDERS.filter(p => {
    const matchSearch = searchQuery === '' ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.models.some(m => m.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.bestFor.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchTier = filterTier === 'all' || p.tier === filterTier;
    const matchCat = filterCategory === 'all' || p.category === filterCategory;
    return matchSearch && matchTier && matchCat;
  });

  const freeTierCount = ALL_PROVIDERS.filter(p => p.tier === 'free' || p.tier === 'both').length;
  const openSourceCount = ALL_PROVIDERS.filter(p => p.tier === 'open-source').length;

  const FAQS = [
    { q: 'What is the difference between all these LLMs?', a: 'Each LLM has different strengths. OpenAI GPT-5 and Claude are best for general tasks and long documents. Gemini excels at multimodal and long-context tasks. Groq and Cerebras are fastest for real-time apps. DeepSeek is most cost-effective. Mistral is best for European compliance. IBM watsonx is built for regulated industries. The right choice depends on your use case, budget, and compliance requirements.' },
    { q: 'Which ones are actually free?', a: 'Google AI Studio (Gemini), Groq, OpenRouter, Mistral, Cerebras, SambaNova, GitHub Models, Cloudflare Workers AI, and Hugging Face all offer genuine free tiers. Google AI Studio is the most generous — no credit card required and very high rate limits.' },
    { q: 'What is OpenRouter?', a: 'OpenRouter is an LLM aggregator — one API key that routes to 100+ models from every major provider. It is the easiest way to access multiple models without managing separate API keys. Many models are available free through OpenRouter.' },
    { q: 'Can I use IBM watsonx for my business?', a: 'Yes. IBM watsonx.ai is designed specifically for enterprise and regulated industries. It offers free trial access with 300K tokens, supports IBM Granite models and third-party models, and provides enterprise governance, explainability, and on-premises deployment options.' },
    { q: 'What is Google NotebookLM?', a: 'Google NotebookLM is a research tool powered by Gemini that lets you upload your own documents (PDFs, Google Docs, websites) and ask questions about them. It is free to use at notebooklm.google.com. For API integration, you use Google AI Studio.' },
    { q: 'Which LLM is best for coding?', a: 'Mistral Codestral (free for non-commercial), GPT-4.1 (OpenAI), Claude Sonnet 4 (Anthropic), and DeepSeek-V3 are all excellent for code. GitHub Copilot uses OpenAI models. For local coding, CodeLlama via Ollama is completely free.' },
    { q: 'Which LLM is cheapest for production use?', a: 'DeepSeek-V3 is often 10x cheaper than GPT-4 equivalents. Groq and Cerebras offer very low-cost inference for open-source models. Mistral 7B via Fireworks or Together AI is also extremely cost-effective.' },
    { q: 'Can I run any of these locally without internet?', a: 'Yes. Ollama and LM Studio let you run Llama 4, Mistral, Phi-4, Gemma 3, DeepSeek R1, and hundreds of other models completely locally on your own hardware — no internet, no API key, no cost.' },
    { q: 'What is the difference between free tier and open source?', a: 'Free tier means the company hosts the model and gives you API access at no cost (with rate limits). Open source means the model weights are publicly released — you download and run them yourself. Open-source models can also be accessed via hosted inference providers like Groq, Together AI, or Fireworks.' },
  ];

  return (
    <div className="bbp-page-frame" style={{ background: B.white, minHeight: '100vh', paddingTop: '68px' }}>
      {/* ── HERO ─────────────────────────────────────────────────────────────── */}
      <section style={{ position: 'relative', overflow: 'hidden', padding: '80px 24px 60px', background: 'linear-gradient(180deg, #0d0d1f 0%, #080810 100%)' }}>
        <div style={{ position: 'absolute', top: '-100px', left: '50%', transform: 'translateX(-50%)', width: '900px', height: '500px', background: 'radial-gradient(ellipse, rgba(249,115,22,0.1) 0%, transparent 70%)', pointerEvents: 'none' }} />
        <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 16px', marginBottom: '24px' }}>
            <span style={{ width: '6px', height: '6px', background: B.green, borderRadius: '50%', animation: 'pulse 2s infinite' }} />
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Multi-AI Studio — {ALL_PROVIDERS.length} Providers</span>
          </div>
          <h1 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(36px,5vw,64px)', lineHeight: 1.05, letterSpacing: '-0.03em', color: 'white', margin: '0 0 20px' }}>
            Every AI Model.<br />
            <span style={{ background: 'linear-gradient(135deg, #F97316, #fb923c)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>One Place.</span>
          </h1>
          <p style={{ fontFamily: B.font, fontSize: '18px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.7, margin: '0 auto 32px', maxWidth: '680px' }}>
            Every major LLM — paid, free, and open-source — organized so you can find the right AI for your business, compare capabilities, and get API access. From OpenAI and Claude to IBM watsonx, Google NotebookLM, DeepSeek, Groq, and {ALL_PROVIDERS.length - 10}+ more.
          </p>
          {/* Stats */}
          <div style={{ display: 'flex', gap: '24px', justifyContent: 'center', flexWrap: 'wrap', marginBottom: '36px' }}>
            {[
              { value: `${ALL_PROVIDERS.length}+`, label: 'LLM Providers' },
              { value: `${freeTierCount}`, label: 'With Free Tiers' },
              { value: `${openSourceCount}`, label: 'Open Source' },
              { value: '10+', label: 'Categories' },
            ].map(s => (
              <div key={s.label} style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '32px', color: B.orange, lineHeight: 1 }}>{s.value}</div>
                <div style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.5)', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>
          <Link href="/request">
            <button style={{ padding: '14px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.45)', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
              Integrate AI Into My Business <ArrowRight size={16} />
            </button>
          </Link>
        </div>
      </section>

      {/* ── QUICK REFERENCE TABLE ─────────────────────────────────────────────── */}
      <section style={{ background: B.light, padding: '60px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '100px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ width: '6px', height: '6px', background: B.orange, borderRadius: '50%' }} />
              <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Quick Reference</span>
            </div>
            <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(24px,3.5vw,38px)', color: B.textDark, lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 12px' }}>Best AI for Every Use Case</h2>
          </div>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontFamily: B.font }}>
              <thead>
                <tr style={{ background: B.navy }}>
                  {['Use Case', 'Best Free Option', 'Best Paid Option', 'Best Open Source'].map(h => (
                    <th key={h} style={{ padding: '12px 16px', textAlign: 'left', fontWeight: 700, fontSize: '12px', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[
                  ['General Chat / Assistant', 'Google AI Studio (Gemini)', 'OpenAI GPT-5 or Claude Opus 4.6', 'Llama 4 via Ollama'],
                  ['Coding & Development', 'Groq (Llama 4 Scout)', 'Claude Sonnet 4.6 or GPT-4.1', 'Mistral Codestral (free non-commercial)'],
                  ['Long Documents / Legal', 'Google AI Studio (1M context)', 'Claude Opus 4.6 (200K context)', 'Llama 4 Scout (10M context)'],
                  ['Real-Time / Fastest Response', 'Groq or Cerebras', 'Groq paid tier', 'Llama 3.3 70B via Groq'],
                  ['Web Search + AI', 'Perplexity consumer app', 'Perplexity Sonar API', 'Grok 4 (X data)'],
                  ['Cost-Effective Production', 'DeepSeek free tier', 'DeepSeek-V3 (~$0.27/M tokens)', 'Mistral 7B self-hosted'],
                  ['Enterprise / Compliance', 'IBM watsonx free trial', 'IBM watsonx or Azure OpenAI', 'Llama 4 on-premises'],
                  ['Document Q&A / Research', 'Google NotebookLM (free)', 'Cohere Command R+ (RAG)', 'Llama 4 + LlamaIndex'],
                  ['Multilingual / Chinese', 'Qwen free tier', 'Qwen 3 235B or Baidu ERNIE 4', 'Qwen 3 open weights'],
                  ['Image + Text (Multimodal)', 'Google AI Studio (Gemini Vision)', 'GPT-4o or Gemini 3 Pro', 'Llama 3.2 Vision'],
                  ['On-Device / Private', 'Ollama (free, local)', 'Apple Intelligence', 'Phi-4 or Gemma 3 1B'],
                  ['Embeddings / Search', 'Cohere free tier', 'Voyage AI or OpenAI Embeddings', 'Nomic Embed via Ollama'],
                  ['European Data Compliance', 'Mistral free tier (EU servers)', 'Aleph Alpha Luminous', 'Mistral 7B self-hosted EU'],
                  ['Regulated Industries', 'IBM watsonx free trial', 'IBM watsonx or Amazon Bedrock', 'Llama 4 on-premises'],
                  ['100+ Models, One Key', 'OpenRouter (many free models)', 'OpenRouter paid models', 'N/A — use direct providers'],
                ].map((row, i) => (
                  <tr key={i} style={{ background: i % 2 === 0 ? B.white : B.light, borderBottom: '1px solid #e5e7eb' }}>
                    <td style={{ padding: '12px 16px', fontWeight: 700, fontSize: '13px', color: B.textDark }}>{row[0]}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: '#22C55E', fontWeight: 600 }}>{row[1]}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: B.orange, fontWeight: 600 }}>{row[2]}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: B.blue, fontWeight: 600 }}>{row[3]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── ALL PROVIDERS DIRECTORY ───────────────────────────────────────────── */}
      <section style={{ background: B.white, padding: '60px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '100px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ width: '6px', height: '6px', background: B.orange, borderRadius: '50%' }} />
              <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Complete Directory</span>
            </div>
            <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(24px,3.5vw,38px)', color: B.textDark, lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 12px' }}>All {ALL_PROVIDERS.length} LLM Providers</h2>
            <p style={{ fontFamily: B.font, fontSize: '16px', color: B.textMuted, maxWidth: '560px', margin: '0 auto' }}>Search, filter by tier or category, and expand any card for full details and API access links.</p>
          </div>

          {/* Search + Filters */}
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', marginBottom: '32px', alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: 1, minWidth: '240px' }}>
              <Search size={14} color={B.textMuted} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Search by name, company, model, or use case..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                style={{ width: '100%', padding: '10px 12px 10px 34px', borderRadius: '10px', border: '1px solid #e5e7eb', fontFamily: B.font, fontSize: '14px', color: B.textDark, background: B.light, outline: 'none', boxSizing: 'border-box' }}
              />
            </div>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', alignItems: 'center' }}>
              <Filter size={14} color={B.textMuted} />
              {['all', 'free', 'both', 'paid', 'open-source'].map(t => (
                <button key={t} onClick={() => setFilterTier(t)} style={{ padding: '8px 14px', borderRadius: '8px', border: `1px solid ${filterTier === t ? B.orange : '#e5e7eb'}`, background: filterTier === t ? B.orange : 'transparent', cursor: 'pointer', fontFamily: B.font, fontSize: '12px', fontWeight: 600, color: filterTier === t ? 'white' : B.textMuted }}>
                  {t === 'all' ? 'All Tiers' : t === 'both' ? 'Free + Paid' : t === 'open-source' ? 'Open Source' : t.charAt(0).toUpperCase() + t.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Category filter pills */}
          <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '28px' }}>
            <button onClick={() => setFilterCategory('all')} style={{ padding: '5px 12px', borderRadius: '100px', border: `1px solid ${filterCategory === 'all' ? B.orange : '#e5e7eb'}`, background: filterCategory === 'all' ? B.orange : 'transparent', cursor: 'pointer', fontFamily: B.font, fontSize: '12px', fontWeight: 600, color: filterCategory === 'all' ? 'white' : B.textMuted }}>All Categories</button>
            {ALL_CATEGORIES.map(cat => (
              <button key={cat} onClick={() => setFilterCategory(cat)} style={{ padding: '5px 12px', borderRadius: '100px', border: `1px solid ${filterCategory === cat ? B.orange : '#e5e7eb'}`, background: filterCategory === cat ? 'rgba(249,115,22,0.1)' : 'transparent', cursor: 'pointer', fontFamily: B.font, fontSize: '12px', fontWeight: 600, color: filterCategory === cat ? B.orange : B.textMuted }}>
                {cat}
              </button>
            ))}
          </div>

          {/* Results count */}
          <div style={{ fontFamily: B.font, fontSize: '13px', color: B.textMuted, marginBottom: '20px' }}>
            Showing <strong style={{ color: B.textDark }}>{filtered.length}</strong> of {ALL_PROVIDERS.length} providers
          </div>

          {/* Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))', gap: '20px' }}>
            {filtered.map(p => <ProviderCard key={p.id} p={p} />)}
          </div>

          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: '60px 24px', color: B.textMuted, fontFamily: B.font }}>
              <Search size={32} color="#d1d5db" style={{ marginBottom: '12px' }} />
              <p style={{ fontSize: '16px' }}>No providers match your search. Try a different term or clear the filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── TIER LEGEND ───────────────────────────────────────────────────────── */}
      <section style={{ background: B.light, padding: '60px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '40px' }}>
            <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(24px,3.5vw,38px)', color: B.textDark, lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 12px' }}>Understanding the Tiers</h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {[
              { tier: 'Free Tier', color: '#22C55E', icon: <Zap size={20} color="#22C55E" />, desc: 'The provider hosts the model and gives you API access at no cost. Rate limits apply. Great for testing, prototyping, and low-volume production use.' },
              { tier: 'Free + Paid', color: B.blue, icon: <Star size={20} color={B.blue} />, desc: 'Offers both a free tier (with limits) and paid plans for higher volume or more capable models. Best of both worlds — start free, scale as needed.' },
              { tier: 'Paid Only', color: B.orange, icon: <Shield size={20} color={B.orange} />, desc: 'No free API tier. Usually the most capable or enterprise-grade models. Requires a credit card or enterprise contract to get started.' },
              { tier: 'Open Source', color: B.purple, icon: <Globe size={20} color={B.purple} />, desc: 'Model weights are publicly released. Download and run on your own hardware for free. Also available via hosted inference providers like Groq, Together AI, and Fireworks.' },
            ].map(t => (
              <div key={t.tier} style={{ background: B.white, border: '1px solid #e5e7eb', borderRadius: '16px', padding: '24px' }}>
                <div style={{ marginBottom: '12px' }}>{t.icon}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: t.color, marginBottom: '8px' }}>{t.tier}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: B.textMuted, lineHeight: 1.6, margin: 0 }}>{t.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW WE INTEGRATE THEM ─────────────────────────────────────────────── */}
      <section style={{ background: B.navy, padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 16px', marginBottom: '20px' }}>
              <span style={{ width: '6px', height: '6px', background: B.orange, borderRadius: '50%' }} />
              <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Our Integration Approach</span>
            </div>
            <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(24px,3.5vw,42px)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>How We Plug All of These Into Your Business</h2>
            <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '680px', margin: '0 auto', lineHeight: 1.7 }}>
              We do not just pick one AI and call it done. We select the right model for each task in your business — then build the system that runs it automatically.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
            {[
              { step: '01', title: 'Audit Your Business Needs', desc: 'We identify every place in your business where AI can save time, generate leads, or improve customer experience.' },
              { step: '02', title: 'Match the Right Model to Each Task', desc: 'Different tasks need different models. We match the best LLM to each use case — not just the most popular one.' },
              { step: '03', title: 'Build the Integration', desc: 'We connect the AI to your website, CRM, email, phone system, or internal tools using APIs and automation.' },
              { step: '04', title: 'Mix Models for Best Results', desc: 'Some tasks use GPT-5. Others use Claude for long documents, Groq for speed, or DeepSeek for cost savings. We mix them intelligently.' },
              { step: '05', title: 'Test and Optimize', desc: 'We test outputs, refine prompts, and optimize for accuracy, speed, and cost before going live.' },
              { step: '06', title: 'Monitor and Update', desc: 'AI models improve constantly. We keep your integrations updated as better models become available.' },
            ].map(s => (
              <div key={s.step} style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: '16px', padding: '24px' }}>
                <div style={{ fontFamily: B.font, fontWeight: 900, fontSize: '28px', color: B.orange, lineHeight: 1, marginBottom: '12px' }}>{s.step}</div>
                <h3 style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', marginBottom: '8px' }}>{s.title}</h3>
                <p style={{ fontFamily: B.font, fontSize: '14px', color: 'rgba(255,255,255,0.55)', lineHeight: 1.6, margin: 0 }}>{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────────────────────── */}
      <section style={{ background: B.white, padding: '80px 24px' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '48px' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.08)', border: '1px solid rgba(249,115,22,0.2)', borderRadius: '100px', padding: '6px 16px', marginBottom: '16px' }}>
              <span style={{ width: '6px', height: '6px', background: B.orange, borderRadius: '50%' }} />
              <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>FAQ</span>
            </div>
            <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(24px,3.5vw,38px)', color: B.textDark, lineHeight: 1.1, letterSpacing: '-0.025em', margin: 0 }}>Common Questions</h2>
          </div>
          <div style={{ maxWidth: '760px', margin: '0 auto' }}>
            {FAQS.map((faq, i) => (
              <div key={i} style={{ borderBottom: '1px solid #e5e7eb' }}>
                <button onClick={() => setFaqOpen(faqOpen === i ? null : i)} style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 0', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', gap: '16px' }}>
                  <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: B.textDark }}>{faq.q}</span>
                  {faqOpen === i ? <ChevronUp size={18} color={B.orange} style={{ flexShrink: 0 }} /> : <ChevronDown size={18} color={B.textMuted} style={{ flexShrink: 0 }} />}
                </button>
                {faqOpen === i && <div style={{ paddingBottom: '20px', fontFamily: B.font, fontSize: '15px', color: B.textMuted, lineHeight: 1.7 }}>{faq.a}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────────────────────────────── */}
      <section className="bbp-bottom-frame" style={{ background: B.darkest, padding: '80px 24px' }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', background: 'rgba(249,115,22,0.1)', border: '1px solid rgba(249,115,22,0.25)', borderRadius: '100px', padding: '6px 16px', marginBottom: '24px' }}>
            <span style={{ fontFamily: B.font, fontWeight: 700, fontSize: '12px', color: B.orange, letterSpacing: '0.08em', textTransform: 'uppercase' }}>Ready to Integrate AI?</span>
          </div>
          <h2 style={{ fontFamily: B.font, fontWeight: 800, fontSize: 'clamp(28px,4vw,48px)', color: 'white', lineHeight: 1.1, letterSpacing: '-0.025em', margin: '0 0 16px' }}>
            Let Us Pick the Right AI for Your Business
          </h2>
          <p style={{ fontFamily: B.font, fontSize: '17px', color: 'rgba(255,255,255,0.6)', maxWidth: '600px', margin: '0 auto 36px', lineHeight: 1.7 }}>
            You do not need to figure out which model to use. Tell us what you want your business to do — we will select the right combination of AI tools, build the integration, and make it run automatically.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/request">
              <button style={{ padding: '16px 32px', borderRadius: '12px', background: `linear-gradient(135deg, ${B.orange}, ${B.orangeDark})`, border: 'none', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', boxShadow: '0 6px 25px rgba(249,115,22,0.5)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Book AI Consulting <ArrowRight size={16} />
              </button>
            </Link>
            <Link href="/ai-growth-lab">
              <button style={{ padding: '16px 32px', borderRadius: '12px', background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.2)', cursor: 'pointer', fontFamily: B.font, fontWeight: 700, fontSize: '16px', color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                Explore AI Growth Lab <ArrowRight size={16} />
              </button>
            </Link>
          </div>
          <p style={{ fontFamily: B.font, fontSize: '13px', color: 'rgba(255,255,255,0.35)', marginTop: '20px' }}>Text us: 801-624-8688</p>
        </div>
      </section>
    </div>
  );
}
