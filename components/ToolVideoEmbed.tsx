'use client';

import React from 'react';

interface VideoItem {
  id: string;
  title: string;
}

export default function ToolVideoEmbed({ toolName, slug }: { toolName: string; slug: string }) {
  const currentSlug = (slug || '').toLowerCase();

  const VIDEO_LIBRARY: Record<string, VideoItem[]> = {
    'bito': [
      { id: 'RXMIkgozmwc', title: '1. How to Enable AI That Understands Your Code (Bito AI)' },
      { id: 'qxpho1Q1Rlw', title: '2. Auto-Generate Unit Test Cases Using Bito AI' },
      { id: 'tyGsPOva4Zg', title: '3. AI Code Completions in VS Code & JetBrains IDEs' },
      { id: 'Nu7osQRNNL4', title: "4. Bito's Automated AI Code Reviews in Git & IDEs" },
      { id: 'lfKKX3WzBlk', title: "5. Setting Up Bito's AI Code Review Agent on Git" },
    ],
    'bito-ai': [
      { id: 'RXMIkgozmwc', title: '1. How to Enable AI That Understands Your Code (Bito AI)' },
      { id: 'qxpho1Q1Rlw', title: '2. Auto-Generate Unit Test Cases Using Bito AI' },
      { id: 'tyGsPOva4Zg', title: '3. AI Code Completions in VS Code & JetBrains IDEs' },
      { id: 'Nu7osQRNNL4', title: "4. Bito's Automated AI Code Reviews in Git & IDEs" },
      { id: 'lfKKX3WzBlk', title: "5. Setting Up Bito's AI Code Review Agent on Git" },
    ],
    'sora': [
      { id: '7DwdKcAyvH0', title: '1. OpenAI Sora 2 Tutorial: How to Generate Videos Easily' },
      { id: 'tPx6bCDa5GE', title: '2. How to Use Sora by OpenAI: Step-by-Step Guide' },
      { id: 'i8_Pz7sBp_M', title: '3. Sora AI Tutorial: Create Stunning Photorealistic Videos' },
      { id: 'DXjfV3zBhXw', title: '4. Ultimate Sora Guide: How to Prompt Sora for Beginners' },
      { id: 'FiYQGguSwN4', title: '5. OpenAI Sora Real-World Benchmark & Quality Test' },
    ],
    'openai-sora': [
      { id: '7DwdKcAyvH0', title: '1. OpenAI Sora 2 Tutorial: How to Generate Videos Easily' },
      { id: 'tPx6bCDa5GE', title: '2. How to Use Sora by OpenAI: Step-by-Step Guide' },
      { id: 'i8_Pz7sBp_M', title: '3. Sora AI Tutorial: Create Stunning Photorealistic Videos' },
      { id: 'DXjfV3zBhXw', title: '4. Ultimate Sora Guide: How to Prompt Sora for Beginners' },
      { id: 'FiYQGguSwN4', title: '5. OpenAI Sora Real-World Benchmark & Quality Test' },
    ],
    'bolt-new': [
      { id: 'WLoDHfvdIWc', title: '1. What Is Bolt.new? Build Full-Stack Apps From a Simple Prompt' },
      { id: 'knLe8zzwNRA', title: '2. WebContainers & AI: Introducing Bolt.new by StackBlitz' },
      { id: '4DnAHDk9Iyc', title: '3. Develop a Full-Stack App with Auth & Database on Bolt.new' },
      { id: 'ZG0mIX6aAWQ', title: '4. How To Build a Production SaaS Using Bolt.new' },
      { id: 'JrHAIYwzo9o', title: '5. Full-Stack In-Browser AI Development Guide' },
    ],
    'bolt': [
      { id: 'WLoDHfvdIWc', title: '1. What Is Bolt.new? Build Full-Stack Apps From a Simple Prompt' },
      { id: 'knLe8zzwNRA', title: '2. WebContainers & AI: Introducing Bolt.new by StackBlitz' },
      { id: '4DnAHDk9Iyc', title: '3. Develop a Full-Stack App with Auth & Database on Bolt.new' },
      { id: 'ZG0mIX6aAWQ', title: '4. How To Build a Production SaaS Using Bolt.new' },
      { id: 'JrHAIYwzo9o', title: '5. Full-Stack In-Browser AI Development Guide' },
    ],
    'agentgpt': [
      { id: 'oTY8egmo7us', title: '1. How to Use AgentGPT: AutoGPT in Your Browser' },
      { id: 'Tu7nlinOsII', title: '2. AutoGPT in 4 Minutes: Zero Install Step-by-Step' },
      { id: 'slv5wLk4lbo', title: '3. Next-Level Auto AGI Agents in Browser' },
      { id: 'PxCtmmB64t8', title: '4. Run Autonomous AI Directly in Browser with AgentGPT' },
      { id: 'LzVce5FfJfk', title: '5. How to Use Auto-GPT in Browser for Beginners' },
    ],
    'agent-gpt': [
      { id: 'oTY8egmo7us', title: '1. How to Use AgentGPT: AutoGPT in Your Browser' },
      { id: 'Tu7nlinOsII', title: '2. AutoGPT in 4 Minutes: Zero Install Step-by-Step' },
      { id: 'slv5wLk4lbo', title: '3. Next-Level Auto AGI Agents in Browser' },
      { id: 'PxCtmmB64t8', title: '4. Run Autonomous AI Directly in Browser with AgentGPT' },
      { id: 'LzVce5FfJfk', title: '5. How to Use Auto-GPT in Browser for Beginners' },
    ],
    'whisper': [
      { id: 'HbY51mVKrcE', title: '1. OpenAI Whisper Python Demo: Convert Speech to Text' },
      { id: 'XX-ET_-onYU', title: '2. Free & Offline Audio to Text: Full Whisper Install Guide' },
      { id: 'biGenzir6Lk', title: '3. Best Free Offline Speech-to-Text Setup & Accuracy Tests' },
      { id: 'k6nIxWGdrS4', title: '4. Super Fast Real-Time Speech Recognition with Faster-Whisper' },
      { id: 'R8qEo3ahEqs', title: '5. Voice Recording to Text with Local Whisper in Python' },
    ],
    'bing-image-creator': [
      { id: 'QaMQgu5REOY', title: '1. Ultimate Guide to Bing AI Copilot & DALL-E 3 Image Generator' },
      { id: 'XN6-uRemSkY', title: "2. How to Use Bing's AI Image Creator from Words" },
      { id: 'dznRyGdBudU', title: '3. How to Use DALL-E 3: Best Prompting Results' },
      { id: '9m_p00bFpCA', title: '4. Crafting Prompts for Microsoft Designer & DALL-E' },
      { id: 'FN6TZgbVNN8', title: '5. How to Access and Use DALL-E 3 for Free' },
    ],
    'babyagi': [
      { id: 'WosPGHPObx8', title: '1. Run BabyAGI with LangChain Agents & Python Code' },
      { id: 'wnM1FBxzTlc', title: '2. BabyAGI Autonomous AI Setup with GPT-4' },
      { id: 'rKBxtSA6omY', title: '3. Conversation with BabyAGI Founder Yohei Nakajima' },
      { id: '1AB41kHUJZA', title: '4. Autonomous Agent Architecture: BabyAGI & AutoGPT' },
      { id: 'VbwztfygewM', title: '5. BabyAGI + LangChain: Running Autonomous Agent Loops' },
    ],
    'askcodi': [
      { id: 'GiWhYJhdyNo', title: '1. AskCodi 101: Complete Platform Walkthrough' },
      { id: 'SS6NVh2YheM', title: '2. AskCodi Codespaces: AI-Powered Coding Environment' },
      { id: 'U5youWySeNY', title: '3. AskCodi AI VS Code Extension Review & Demo' },
      { id: 'Rw8ZVlvQgD8', title: '4. AI Code Generator & Multi-Language Assistance' },
      { id: 'asm_DYtsLhw', title: '5. Writing & Testing Code with AskCodi AI' },
    ],
    'suno': [
      { id: '72R1NjNaUnE', title: '1. Suno AI Tutorial: Complete Beginner Guide' },
      { id: 'QyIuRvQyK4k', title: '2. How to Make a Hit Song in Suno AI' },
      { id: 'j7ue2Hri688', title: '3. Suno Studio 2.0: Create AI Music (Beginner to Pro)' },
      { id: 'BVR4rb5aDGE', title: '4. Free AI Music Generator Setup & Song Creation' },
      { id: 'u-ZuCHAufqs', title: '5. Advanced Suno Prompting: Memorable & Emotional Songs' },
    ],
    'firefly': [
      { id: '3VYpWxokxps', title: '1. What Is Adobe Firefly? Design Fundamentals with AI' },
      { id: 'VNs1lW8t4hw', title: '2. How to Use Adobe Firefly (Commercial Safety Deep Dive)' },
      { id: '35C8JuN1jKY', title: '3. AI Product Photography & Backdrop Staging' },
      { id: 'Gni6gzKrXzY', title: '4. Adobe Firefly 2026 Beginner Guide & Tools' },
      { id: 'AY0cw70HyLo', title: '5. Photoshop Generative Fill & Illustrator Integration' },
    ],
    'windsurf': [
      { id: '8TcWGk1DJVs', title: '1. Windsurf Tutorial for Beginners (Tech With Tim)' },
      { id: 'Bk6WL8E5Hr8', title: '2. 7 Game-Changing Windsurf Features to 10x Coding' },
      { id: '-cqNkk2cRGw', title: '3. Windsurf IDE: Autonomous Multi-File Projects' },
      { id: 'x1VCmB__TDo', title: '4. Windsurf AI Full Walkthrough & Setup' },
      { id: 'DREqX76oOLc', title: '5. Building Apps Fast with Codeium Windsurf' },
    ],
    'cursor': [
      { id: 'ilBsHSKUO3g', title: '1. Master Cursor in 10 Minutes (Step-by-Step)' },
      { id: 'Tv8mLrLtyxo', title: '2. Cursor Full Course for Beginners' },
      { id: 'eMyTGLq_NJQ', title: '3. Cursor Crash Course: Learn Cursor Fast' },
      { id: 'zhFYKkNr3j8', title: '4. Cursor Tutorial for Beginners & Setup' },
      { id: 'amk94YcrXxo', title: '5. How to Build an Entire App with Cursor' },
    ],
    'elevenlabs': [
      { id: 'AiRksVoiUAI', title: '1. How to Clone Your Voice with AI (Official ElevenLabs Tutorial)' },
      { id: 'z0sD2BvUfM0', title: '2. Complete Guide: Best Text to Speech AI Voices' },
      { id: 'aMKeRfhZkuU', title: '3. Clone Your Voice for AI Voiceovers Fast' },
      { id: '5i04KFo-UWE', title: '4. ElevenLabs Voice Cloning for Beginners' },
      { id: 'jrlC3TDKJx4', title: '5. Voice Cloning in Under 10 Minutes Walkthrough' },
    ],
    'aider': [
      { id: '_m6rpy0-Lrk', title: '1. Why You Should Use Aider for AI Coding' },
      { id: 'cTSvN0YLMgw', title: '2. I Let Aider AI Refactor My Entire App' },
      { id: '9A4Ybl-qibU', title: '3. Aider Git Integration, Context & Rollbacks' },
      { id: 'Eoi29QlOowU', title: '4. Full-Stack App Generation with Aider' },
      { id: 'KcqC5nKDrTk', title: '5. What is Aider? AI Pair Programming in Your Terminal' },
    ],
    'groq': [
      { id: 'gpe9kFhyu70', title: '1. LPU vs GPU vs TPU: Jonathan Ross from Groq Explains' },
      { id: 'ygvVJNqtI-k', title: '2. Groq LPU Architecture & Fast Inference Principles' },
      { id: 'ne-lrm0n0bg', title: '3. Superfast RAG Pipelines with Llama 3 and Groq' },
      { id: 'PFQNFTiwKk0', title: '4. Groq API Setup & LangChain Integration Guide' },
      { id: 'CUYgr4ao6ng', title: '5. Fastest LLM Inference with Groq Cloud API' },
    ],
    'deepseek-v3': [
      { id: '7TR-FLWNVHY', title: '1. The ONLY Way to Run DeepSeek (Full Setup Guide)' },
      { id: '0PxbXnIlRno', title: '2. How to Try DeepSeek R1 & V3 (Hosted vs Local)' },
      { id: 'iEQja9xS8pY', title: '3. DeepSeek R1 Local Install with Ollama' },
      { id: 'GU0PuCsxoYk', title: '4. Run DeepSeek Locally in Minutes' },
      { id: 'UV1WDNe4J5w', title: '5. DeepSeek Architecture & Honest Review' },
    ],
    'perplexity': [
      { id: 'YoWdogtZRw8', title: '1. Learn 80% of Perplexity in Under 10 Minutes' },
      { id: 'hHfbBEuE6Rs', title: '2. Master 95% of Perplexity (Complete Guide)' },
      { id: 'edbKMwddwBU', title: '3. Perplexity AI: Beginner to Pro Masterclass' },
      { id: 'tzsvWErdK50', title: '4. In-Depth Perplexity Research Tutorial' },
      { id: 'VUo3PfoCLU8', title: '5. Fast Setup & Pro Search Features' },
    ],
    'deepl': [
      { id: 'JVlSxtcMqPs', title: '1. Official DeepL Translator Walkthrough' },
      { id: 'N5lY9bPU_iA', title: '2. DeepL Beginner Tutorial (Step-By-Step)' },
      { id: 'bL_EjyBaUoc', title: '3. DeepL API Integration & Multilingual Workflows' },
      { id: '6g0N9G_F-sw', title: '4. Python & Automated Translation with DeepL' },
      { id: 'LPymoWlW4dc', title: '5. DeepL Translator Comprehensive Review' },
    ],
    'chatgpt': [
      { id: 'poM2n8fBcag', title: '1. ChatGPT 2026 Full Beginner Guide' },
      { id: 'Zv6ez_v0Gk8', title: '2. Advanced Voice Mode Demo & Setup' },
      { id: 'uB4mdwa7KXM', title: '3. Complete GPT-4o Deep Dive Tutorial' },
      { id: 'RiRGzV47cbM', title: '4. GPT-4o Multimodal Walkthrough' },
      { id: 'h159eK6Ho-c', title: '5. Advanced Productivity & Canvas Tricks' },
    ],
    'claude-3-5-sonnet': [
      { id: 'WSPChlfxJyA', title: '1. Full Claude Tutorial (Beginner to Advanced)' },
      { id: '9YGg4JaVN4w', title: '2. Claude Artifacts Masterclass' },
      { id: 'r2vYObllqJU', title: '3. Step-by-Step Claude AI Guide' },
      { id: '1PRcdCu8n6M', title: '4. How to Use Artifacts for Code & UI' },
      { id: 'kyB68hS-vco', title: '5. Complete Anthropic Claude Walkthrough' },
    ],
    'midjourney': [
      { id: 'xoZG5WQbgMw', title: '1. Midjourney 2026 Beginner Guide' },
      { id: 'hZv1KGDHW7c', title: '2. Master Midjourney Full Course' },
      { id: 'aodE4be2t-g', title: '3. Complete Web Editor Walkthrough' },
      { id: 'E2XJgyWARW8', title: '4. ChatGPT + Midjourney Prompting' },
      { id: '3IofQap_86k', title: '5. Book Illustration & Consistent Characters' },
    ],
    'v0': [{ id: 'cyFVtaLy-bA', title: 'Build Fullstack Apps with v0' }],
    'huggingface': [{ id: 'qP9mbY3wuWk', title: 'What is Hugging Face?' }],
    'superhuman-ai': [{ id: 'zUCweoMODiU', title: 'How to use Superhuman AI' }],
    'superhuman': [{ id: 'zUCweoMODiU', title: 'How to use Superhuman AI' }],
  };

  // Find exact key or alias
  let videos = VIDEO_LIBRARY[currentSlug];
  if (!videos) {
    if (currentSlug.includes('bito')) {
      videos = VIDEO_LIBRARY['bito'];
    } else if (currentSlug.includes('sora')) {
      videos = VIDEO_LIBRARY['sora'];
    } else if (currentSlug.includes('bolt')) {
      videos = VIDEO_LIBRARY['bolt-new'];
    } else if (currentSlug.includes('agentgpt') || currentSlug.includes('agent-gpt') || currentSlug.includes('reworkd')) {
      videos = VIDEO_LIBRARY['agentgpt'];
    } else if (currentSlug.includes('whisper') || currentSlug.includes('amazon-codewhisperer')) {
      videos = VIDEO_LIBRARY['whisper'];
    } else if (currentSlug.includes('bing') || currentSlug.includes('designer')) {
      videos = VIDEO_LIBRARY['bing-image-creator'];
    } else if (currentSlug.includes('baby')) {
      videos = VIDEO_LIBRARY['babyagi'];
    } else if (currentSlug.includes('codi')) {
      videos = VIDEO_LIBRARY['askcodi'];
    } else if (currentSlug.includes('suno')) {
      videos = VIDEO_LIBRARY['suno'];
    } else if (currentSlug.includes('firefly')) {
      videos = VIDEO_LIBRARY['firefly'];
    } else if (currentSlug.includes('cursor')) {
      videos = VIDEO_LIBRARY['cursor'];
    } else if (currentSlug.includes('windsurf') || currentSlug.includes('codeium')) {
      videos = VIDEO_LIBRARY['windsurf'];
    } else if (currentSlug.includes('eleven')) {
      videos = VIDEO_LIBRARY['elevenlabs'];
    } else if (currentSlug.includes('aider')) {
      videos = VIDEO_LIBRARY['aider'];
    } else if (currentSlug.includes('deepseek')) {
      videos = VIDEO_LIBRARY['deepseek-v3'];
    }
  }

  if (!videos || videos.length === 0) return null;

  return (
    <div className="mt-4 p-4 rounded-2xl bg-[#0b101b] border border-slate-800/80 space-y-4">
      <div className="flex items-center justify-between border-b border-slate-800/60 pb-2">
        <h3 className="text-xs font-bold text-white flex items-center gap-1.5">
          <span>🎬</span> Product Demos &amp; Video Guides
        </h3>
        {videos.length > 1 && (
          <span className="text-[10px] font-semibold text-cyan-400 bg-cyan-950/60 border border-cyan-800/60 px-2 py-0.5 rounded-full">
            {videos.length} Videos
          </span>
        )}
      </div>

      <p className="text-[11px] text-slate-400 leading-snug">
        Watch these curated walkthroughs to master {toolName} from beginner setup to advanced features:
      </p>

      {/* Videos stacked in a clean vertical column */}
      <div className="flex flex-col space-y-4">
        {videos.map((vid) => (
          <div key={vid.id} className="space-y-1.5 bg-[#07090e] p-2.5 rounded-xl border border-slate-800/60">
            <p className="text-[11px] font-semibold text-slate-200 truncate">
              {vid.title}
            </p>
            <div className="relative w-full aspect-video rounded-lg overflow-hidden border border-slate-800 bg-black">
              <iframe
                className="absolute inset-0 w-full h-full"
                src={`https://www.youtube.com/embed/${vid.id}`}
                title={vid.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}