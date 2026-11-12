'use client';

import React from 'react';
import NEW_TOOL_VIDEOS from '@/content/tool-videos.json';
import VIDEO_DATES from '@/content/tool-video-dates.json';

interface VideoItem {
  id: string;
  title: string;
}

interface ToolVideoEmbedProps {
  toolName?: string;
  slug?: string;
}

export default function ToolVideoEmbed({ toolName = 'AI Tool', slug = '' }: ToolVideoEmbedProps) {
  const currentSlug = (slug || '').toLowerCase();

  const VIDEO_LIBRARY: Record<string, VideoItem[]> = {
    'beautiful-ai': [
      { id: 'YiWrqmembVo', title: '1. Document to AI Presentation: Beautiful.ai 3.0 Tutorial' },
      { id: 'Q1DXOpBhepE', title: '2. How to Create an AI Presentation in Beautiful.ai (Official)' },
      { id: 'DNdB_pUqrKQ', title: '3. Beautiful.ai Review: Fastest Way to Build Presentations?' },
      { id: 'UddBelm1zO0', title: '4. Why Beautiful.ai Smart Slides Beat PowerPoint for Business' },
      { id: 'J0-f1nN9TMY', title: '5. Beautiful.ai Tutorial: How to Create Presentations with AI' },
    ],
    'beautiful': [
      { id: 'YiWrqmembVo', title: '1. Document to AI Presentation: Beautiful.ai 3.0 Tutorial' },
      { id: 'Q1DXOpBhepE', title: '2. How to Create an AI Presentation in Beautiful.ai (Official)' },
      { id: 'DNdB_pUqrKQ', title: '3. Beautiful.ai Review: Fastest Way to Build Presentations?' },
      { id: 'UddBelm1zO0', title: '4. Why Beautiful.ai Smart Slides Beat PowerPoint for Business' },
      { id: 'J0-f1nN9TMY', title: '5. Beautiful.ai Tutorial: How to Create Presentations with AI' },
    ],
    'bardeen-ai': [
      { id: '26Gt_9kFVok', title: '1. The Ultimate Scraper Tutorial: Extract Data Without Code' },
      { id: 'xCwLmKMIn3c', title: '2. How to Scrape Websites Without Code (Bardeen Playbooks)' },
      { id: 'MnwQA5AtIPo', title: '3. Automate Workflows the Easy Way: Bardeen Deep Dive' },
      { id: 'hrmkC_8dq_w', title: '4. How To Scrape Websites with AI (Beginner to Pro)' },
      { id: 'LyrkdEqug60', title: '5. Scrape and Send Data Automatically with Bardeen' },
    ],
    'bardeen': [
      { id: '26Gt_9kFVok', title: '1. The Ultimate Scraper Tutorial: Extract Data Without Code' },
      { id: 'xCwLmKMIn3c', title: '2. How to Scrape Websites Without Code (Bardeen Playbooks)' },
      { id: 'MnwQA5AtIPo', title: '3. Automate Workflows the Easy Way: Bardeen Deep Dive' },
      { id: 'hrmkC_8dq_w', title: '4. How To Scrape Websites with AI (Beginner to Pro)' },
      { id: 'LyrkdEqug60', title: '5. Scrape and Send Data Automatically with Bardeen' },
    ],
    'browse-ai': [
      { id: '9OJwM67qWIc', title: "1. Browse AI 101: Complete Beginner's Guide to Web Scraping" },
      { id: 'oQwYKB0Kxdk', title: '2. Browse AI Tutorial: Automate Web Scraping Without Code' },
      { id: '1D-mqGAaLg0', title: '3. How to Use Browse AI: Robots, Monitoring & Extraction' },
      { id: 'cFlcrsjsvNE', title: '4. Browse AI Official Overview & Point-and-Click Training' },
      { id: '5L7QKvPwtGU', title: '5. How to Scrape Any Website Without Coding with Browse AI' },
    ],
    'browse': [
      { id: '9OJwM67qWIc', title: "1. Browse AI 101: Complete Beginner's Guide to Web Scraping" },
      { id: 'oQwYKB0Kxdk', title: '2. Browse AI Tutorial: Automate Web Scraping Without Code' },
      { id: '1D-mqGAaLg0', title: '3. How to Use Browse AI: Robots, Monitoring & Extraction' },
      { id: 'cFlcrsjsvNE', title: '4. Browse AI Official Overview & Point-and-Click Training' },
      { id: '5L7QKvPwtGU', title: '5. How to Scrape Any Website Without Coding with Browse AI' },
    ],
    'adobe-firefly': [
      { id: '3VYpWxokxps', title: '1. What Is Adobe Firefly? Design Fundamentals with AI' },
      { id: 'VNs1lW8t4hw', title: '2. How to Use Adobe Firefly: Commercial Safety Deep Dive' },
      { id: '35C8JuN1jKY', title: '3. AI Product Photography & Backdrop Staging Tutorial' },
      { id: 'Gni6gzKrXzY', title: '4. Adobe Firefly Beginner Guide: Text to Image & Vectors' },
      { id: 'AY0cw70HyLo', title: '5. Photoshop Generative Fill & Illustrator Integration' },
    ],
    'firefly': [
      { id: '3VYpWxokxps', title: '1. What Is Adobe Firefly? Design Fundamentals with AI' },
      { id: 'VNs1lW8t4hw', title: '2. How to Use Adobe Firefly: Commercial Safety Deep Dive' },
      { id: '35C8JuN1jKY', title: '3. AI Product Photography & Backdrop Staging Tutorial' },
      { id: 'Gni6gzKrXzY', title: '4. Adobe Firefly Beginner Guide: Text to Image & Vectors' },
      { id: 'AY0cw70HyLo', title: '5. Photoshop Generative Fill & Illustrator Integration' },
    ],
    'adcreative-ai': [
      { id: 'eIZhVEIOqgI', title: '1. AdCreative AI Tutorial: How to Create High-Converting Ad Creatives' },
      { id: 'PLnK_mScPRU', title: '2. AdCreative AI Review: Create AI Ads & Product Photos Step by Step' },
      { id: 'bK9s87WiRVY', title: '3. AdCreative AI Complete Tutorial and Review (Full Beginners Guide)' },
      { id: 'MdiBXbyjRgU', title: '4. AdCreative AI Workflow: Make Static and Video Ads for E-Commerce' },
      { id: 'e0ogeT6bd2I', title: '5. Build 20 Ad Variations in One Session with AdCreative AI' },
    ],
    'adcreative': [
      { id: 'eIZhVEIOqgI', title: '1. AdCreative AI Tutorial: How to Create High-Converting Ad Creatives' },
      { id: 'PLnK_mScPRU', title: '2. AdCreative AI Review: Create AI Ads & Product Photos Step by Step' },
      { id: 'bK9s87WiRVY', title: '3. AdCreative AI Complete Tutorial and Review (Full Beginners Guide)' },
      { id: 'MdiBXbyjRgU', title: '4. AdCreative AI Workflow: Make Static and Video Ads for E-Commerce' },
      { id: 'e0ogeT6bd2I', title: '5. Build 20 Ad Variations in One Session with AdCreative AI' },
    ],
    'articleforge': [
      { id: '-xmrrXbXeQY', title: '1. Write a 1,500-Word Article with One Click in Article Forge' },
      { id: 'GOcSAaDy2hA', title: '2. Article Forge Review and Tutorial: Complete Example Articles' },
      { id: '67K7al5Bh78', title: '3. Article Forge Review: Best Long-Form AI Content Tool for SEO' },
      { id: 'YEq8rqvcYzs', title: '4. Article Forge Full Walkthrough: Automated Research & Writing' },
      { id: 'KbALryntua4', title: '5. Article Forge Demo: High-Ranking Content for Niche Sites' },
    ],
    'article-forge': [
      { id: '-xmrrXbXeQY', title: '1. Write a 1,500-Word Article with One Click in Article Forge' },
      { id: 'GOcSAaDy2hA', title: '2. Article Forge Review and Tutorial: Complete Example Articles' },
      { id: '67K7al5Bh78', title: '3. Article Forge Review: Best Long-Form AI Content Tool for SEO' },
      { id: 'YEq8rqvcYzs', title: '4. Article Forge Full Walkthrough: Automated Research & Writing' },
      { id: 'KbALryntua4', title: '5. Article Forge Demo: High-Ranking Content for Niche Sites' },
    ],
    'bertha-ai': [
      { id: 'Vu6-hK2jVPE', title: '1. Bertha AI Tutorial: Write Blog Posts Directly in WordPress' },
      { id: 'NJxsMNaPsH4', title: '2. Bertha AI Review: Best AI Writing Assistant for WordPress?' },
      { id: 'zzZP2wkX3SU', title: '3. How to Write Anything with Bertha AI in Chrome & WordPress' },
      { id: '1JyiR0PZ8kc', title: '4. Bertha AI Review: AI Plugin That Writes Your Website Copy' },
      { id: 'Grs8lsG76_Y', title: '5. Bertha AI WordPress Repository Installation & Quick Tour' },
    ],
    'bertha': [
      { id: 'Vu6-hK2jVPE', title: '1. Bertha AI Tutorial: Write Blog Posts Directly in WordPress' },
      { id: 'NJxsMNaPsH4', title: '2. Bertha AI Review: Best AI Writing Assistant for WordPress?' },
      { id: 'zzZP2wkX3SU', title: '3. How to Write Anything with Bertha AI in Chrome & WordPress' },
      { id: '1JyiR0PZ8kc', title: '4. Bertha AI Review: AI Plugin That Writes Your Website Copy' },
      { id: 'Grs8lsG76_Y', title: '5. Bertha AI WordPress Repository Installation & Quick Tour' },
    ],
    'boomy': [
      { id: 'T6Xsh0I8LvI', title: '1. How to Make Viral Music Tracks in Minutes Using Boomy AI' },
      { id: '1Rnohmwwwkg', title: '2. Generate Original Songs & Stream on Spotify with Boomy' },
      { id: 'x_OMdDt1Ycs', title: '3. Generate Music and Get Paid with Boomy AI (Overview)' },
      { id: '9s18aQ_uwTc', title: '4. Boomy.com: Create Original AI Music in Seconds' },
      { id: 'qIJpwZFA1y8', title: '5. Complete Boomy AI Music Creation & Distribution Tutorial' },
    ],
    'beyondwords': [
      { id: '7qQ17-2mJXM', title: '1. How To Use BeyondWords AI: Bulk Voice Generator & Publishing' },
      { id: 'kXQtDkfpi-0', title: '2. BeyondWords Audio Publishing Strategy & CMS Workflows' },
      { id: 'leUK65JXnfI', title: '3. Natural Text To Speech WordPress Plugin & Audio Embedding' },
      { id: 'kNLwMjuWzX4', title: '4. BeyondWords AI Audio Publishing Platform Overview' },
      { id: 'pvCanp3T9nQ', title: '5. Digital Audio Publishing & Copyright Guidelines for Creators' },
    ],
    'anyword': [
      { id: 'xwf7yd65qg0', title: "1. Understanding Anyword's Predictive Performance Score" },
      { id: 'cT57OW75EQc', title: '2. Anyword In-Depth Walkthrough: Performance Marketing Copy' },
      { id: 'japEvdKL-FQ', title: '3. AI Copywriting: Lift Ad Conversions by 20% with Anyword' },
      { id: 'HOPa9qbK-jA', title: '4. Anyword: Best AI Writing Tool for Marketers & Ad Copy' },
      { id: 'S1no9Lt0KYc', title: '5. Anyword AI Content Generator & Data-Driven Copy Tour' },
    ],
    'claude-3-5-sonnet': [
      { id: '0j42PyBV5fI', title: '1. Claude 3.5 Sonnet Tutorial: Tips & Complete Beginner Guide' },
      { id: '1PRcdCu8n6M', title: '2. How to Use Claude Artifacts for Code, React & Diagrams' },
      { id: '9YGg4JaVN4w', title: '3. Claude Artifacts Masterclass: What They Are & How to Use Them' },
      { id: 'WSPChlfxJyA', title: '4. Full Claude Tutorial: Beginner to Advanced Masterclass' },
      { id: 'eKbR-Pf-Nbc', title: '5. How to Use Claude Sonnet Artifacts (Workflow Guide)' },
    ],
    'claude': [
      { id: '0j42PyBV5fI', title: '1. Claude 3.5 Sonnet Tutorial: Tips & Complete Beginner Guide' },
      { id: '1PRcdCu8n6M', title: '2. How to Use Claude Artifacts for Code, React & Diagrams' },
      { id: '9YGg4JaVN4w', title: '3. Claude Artifacts Masterclass: What They Are & How to Use Them' },
      { id: 'WSPChlfxJyA', title: '4. Full Claude Tutorial: Beginner to Advanced Masterclass' },
      { id: 'eKbR-Pf-Nbc', title: '5. How to Use Claude Sonnet Artifacts (Workflow Guide)' },
    ],
    'chatgpt': [
      { id: 'poM2n8fBcag', title: '1. ChatGPT Tutorial for Beginners: Actually Get Work Done' },
      { id: 'h159eK6Ho-c', title: '2. These Advanced ChatGPT Features Save Me Hours Every Week' },
      { id: '7coWgqORu4Q', title: '3. ChatGPT 4o with Canvas: Interactive Writing & Coding Workspace' },
      { id: 'ttUdFAiRl0Q', title: '4. Top Productivity Hacks & Hidden Features in ChatGPT' },
      { id: 'JmVWz2PFVA0', title: '5. Automated Documents, Presentations & Workflows with ChatGPT' },
    ],
    'deepl': [
      { id: 'yQ_Dhx3Rl14', title: '1. How to Use DeepL: Full Beginner Guide (Translate, Write & Voice)' },
      { id: '6g0N9G_F-sw', title: '2. How to Use DeepL and Python for Automated Translation' },
      { id: 'z4-JBb_BGGc', title: '3. Batch Document & Text Translation Using Free DeepL API' },
      { id: 'yRy7p6eloBs', title: '4. Mass Document Translation Tool: Large-Scale DeepL Workflow' },
      { id: 'WIkgaFE3C2M', title: '5. Translate Full Documents Seamlessly with DeepL Pro' },
    ],
    'huggingface': [
      { id: '3kRB2TXewus', title: '1. What Is Hugging Face and How To Use It (Full Guide)' },
      { id: 'QEaBAZQCtwE', title: '2. Getting Started with Hugging Face: Transformers & Models' },
      { id: '1h6lfzJ0wZw', title: '3. Run 1,000s of AI Models Locally with Hugging Face' },
      { id: 'zuhuh1ZSwSg', title: '4. Everything You Need to Know About Hugging Face Hub' },
      { id: 'qbT15rcsPlU', title: '5. Models, Datasets, and Spaces Deep Dive Tutorial' },
    ],
    'v0': [
      { id: 'cyFVtaLy-bA', title: '1. Build a Full-Stack App in 7 Minutes with v0 (Official Vercel Demo)' },
      { id: '4MuezpikAqc', title: '2. Vercel v0 Full Course: Generate React UI with AI' },
      { id: '-RebeFiPGH8', title: '3. Build Full Web Apps with Vercel v0 (Prompt to Production)' },
      { id: 'P85WmFOanV4', title: '4. Describe Your UI & Get React Code Instantly with v0' },
      { id: 'q2rZZyVTiMc', title: '5. Vercel v0 AI Tutorial for Complete Beginners' },
    ],
    'v0-by-vercel': [
      { id: 'cyFVtaLy-bA', title: '1. Build a Full-Stack App in 7 Minutes with v0 (Official Vercel Demo)' },
      { id: '4MuezpikAqc', title: '2. Vercel v0 Full Course: Generate React UI with AI' },
      { id: '-RebeFiPGH8', title: '3. Build Full Web Apps with Vercel v0 (Prompt to Production)' },
      { id: 'P85WmFOanV4', title: '4. Describe Your UI & Get React Code Instantly with v0' },
      { id: 'q2rZZyVTiMc', title: '5. Vercel v0 AI Tutorial for Complete Beginners' },
    ],
    'midjourney': [
      { id: 'xoZG5WQbgMw', title: '1. How to Use Midjourney for Beginners (Complete Guide)' },
      { id: '802QDNMb_9M', title: '2. Midjourney V6.1 Complete Guide: Style Reference & Prompts' },
      { id: 'u17M_KgpXIU', title: '3. Midjourney v6.1 vs v6.0: SREF, Rendering & New Codes' },
      { id: 'UQ8o0qiNz5k', title: '4. How to Create Consistent Characters in Midjourney (--cref)' },
      { id: 'YghqTNAbKF8', title: '5. Web Alpha Canvas Editing with --cref and --sref' },
    ],
    'perplexity': [
      { id: 'YoWdogtZRw8', title: '1. Learn 80% of Perplexity in Under 10 Minutes (Jeff Su)' },
      { id: 'hHfbBEuE6Rs', title: '2. Master 95% of Perplexity: Complete Pro Search Guide' },
      { id: 'ZCEGRXR2inI', title: '3. Perplexity AI Complete Guide: Stop Googling & Get Verified Answers' },
      { id: 'U0Q7Xomtbw0', title: '4. The Ultimate Perplexity AI Setup for Serious Researchers' },
      { id: 'uudFiA6O6Fc', title: '5. Perplexity Sonar API Client Integration & Developer Guide' },
    ],
    'audiopen': [
      { id: 'TaPk6tSIl5I', title: '1. Make Writing a Breeze with AudioPen AI (Full Review)' },
      { id: 'JdtbGBLkuaM', title: '2. AudioPen AI: Transform Messy Voice Notes into Organized Text' },
      { id: 'EqzTwRHyHuM', title: '3. AudioPen.ai: Voice to Text Summary Walkthrough' },
      { id: 'jkS1hPZLjxg', title: '4. The AudioPen: AI Voice-to-Text for Effortless Note Taking' },
      { id: 'KNKLrZV-_jo', title: '5. Effortless Thought Organization with AudioPen AI' },
    ],
    'beatoven-ai': [
      { id: 'ksbBaGqrowE', title: '1. Beatoven AI Review: The Future of Music Generation?' },
      { id: 'nJ-7dsfVYV0', title: '2. Beatoven AI Music Creation: Step-by-Step Guide' },
      { id: 'Y2lJv72uIDY', title: '3. Compose Original Royalty-Free Music with Beatoven.AI' },
      { id: 'YtNX3s2Aefg', title: '4. Hands-on Beatoven Review: Features, Pricing & Licensing' },
      { id: 'lCAyEX1kBAA', title: '5. How to Make Music with AI: Beatoven & Audio Workflow' },
    ],
    'beatoven': [
      { id: 'ksbBaGqrowE', title: '1. Beatoven AI Review: The Future of Music Generation?' },
      { id: 'nJ-7dsfVYV0', title: '2. Beatoven AI Music Creation: Step-by-Step Guide' },
      { id: 'Y2lJv72uIDY', title: '3. Compose Original Royalty-Free Music with Beatoven.AI' },
      { id: 'YtNX3s2Aefg', title: '4. Hands-on Beatoven Review: Features, Pricing & Licensing' },
      { id: 'lCAyEX1kBAA', title: '5. How to Make Music with AI: Beatoven & Audio Workflow' },
    ],
    'audioshake': [
      { id: 'qYK_8xkIIOw', title: '1. I Tested AI Stem Splitters: AudioShake Studio Test' },
      { id: 'CHJS2uCm5cc', title: '2. How to Make Stems from Your Songs | AudioShake Indie' },
      { id: 'wp7zH71BOBw', title: '3. How to Get Studio-Quality Stems with AudioShake' },
      { id: 'PzO5UGERPrg', title: '4. AI Stem Separation for Record Labels & Music Groups' },
      { id: 'ODys66U0L8k', title: '5. AudioShake Stem Separation Workflow & DAW Export' },
    ],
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
    devin: [
      { id: 'fjHtjT7GO1c', title: '1. Introducing Devin, the first AI software engineer (Cognition)' },
      { id: 'KdanG1kICxg', title: '2. Getting Started with Devin in 8 Minutes (Cognition)' },
      { id: '92VIddlqE8Q', title: '3. Complete Guide to Building With an AI Software Engineer' },
    ],
    'github-copilot': [
      { id: 'IqXNhakuwVc', title: '1. What is GitHub Copilot? (GitHub)' },
      { id: 'n0NlxUyA7FI', title: '2. Getting started with GitHub Copilot (GitHub)' },
      { id: 'DGt21BUu7qQ', title: '3. GitHub Copilot: Your AI Companion for Every Workflow (GitHub)' },
    ],
    'jasper-ai': [
      { id: '4GO82RerfcY', title: '1. Marketing, Reimagined with Jasper (Jasper)' },
      { id: '5ujTEr3w_CY', title: '2. Introducing Jasper Agents & Jasper Canvas (Jasper)' },
      { id: 'W9y2rodf7Zg', title: '3. Jasper AI Tutorial for Beginners (2026)' },
    ],
    descript: [
      { id: 'Bl9wqNe5J8U', title: '1. Introducing Descript (Descript)' },
      { id: 'L4lUwaI7NSI', title: '2. Ultimate Descript Tutorial for Beginners (2026)' },
      { id: 'RgwJNOXGARI', title: '3. Complete Descript Tutorial: Zero to Expert' },
    ],
    'gemini-advanced': [
      { id: '_fuimO6ErKI', title: '1. Google — Welcome to the Gemini era (Google)' },
      { id: 'KUyRq7szZsM', title: '2. Introducing Gemini Omni: Create Anything from Anything (Google)' },
      { id: 'POFoYFEosto', title: '3. Gemini AI Masterclass 2026 (Full Course)' },
    ],
    'pika-labs': [
      { id: 'xSLyQdsBdZY', title: '1. Pikapocalypse (Pika Labs)' },
      { id: 'ARth_tSU3TM', title: '2. How To Use Pika AI Image To Video (Step-By-Step)' },
      { id: '8Ctkra8Aug4', title: '3. How To Generate AI Videos From Text Using Pika Labs' },
    ],
    'replit-agent': [
      { id: 'aWBiZc5XKJM', title: "1. What's the Replit Agent? Find out in 60 Seconds (Replit)" },
      { id: 'IYiVPrxY8-Y', title: '2. Meet the Replit Agent (Replit)' },
      { id: 'G8-6rr3gTj0', title: '3. I Tried Replit Agent 4 - Is It Worth the Hype?' },
    ],
    bluewillow: [
      { id: 'B2UgSmukYGM', title: '1. BlueWillow AI Review: Create Stunning Art for Free' },
      { id: 'a6G34UBriN0', title: '2. Blue Willow AI: Prompt Guide For Amazing Results' },
      { id: 'JnOa0oQbMXM', title: '3. BlueWillow - AI SuperModel or BAD Idea?' },
    ],
    'artflow-ai': [
      { id: 'v7UbfC0dRwQ', title: '1. Artflow AI - Review And Full Tutorial (2026)' },
      { id: 'jZjXACOuIdM', title: '2. Step-by-Step Artflow Tutorial: Characters & Scenes' },
      { id: 'BEse1BzdyuE', title: '3. Artflow AI Full Tutorial' },
    ],
    autodraw: [
      { id: 'VwRbvVrUXTc', title: '1. AutoDraw: Fast Drawing for Everyone (Google for Developers)' },
      { id: '9A9ZsNDf5tM', title: '2. Google AutoDraw Tutorial - A.I. Experiment' },
      { id: 'eFKfS20O248', title: '3. How to use AutoDraw' },
    ],
    bark: [
      { id: '8yzcHGzrBMQ', title: '1. Checking out Bark: a Text to Speech system by Suno AI' },
      { id: 'lDeeSjShilQ', title: '2. Bark AI Full Tutorial: Free Text-to-Speech' },
      { id: 'uLM9idTexD0', title: '3. Suno AI/Bark: Free Text-to-Speech Tool with Multilingual Speech' },
    ],
    assemblyai: [
      { id: 'r8KTOBOMm0A', title: '1. AssemblyAI - Build AI applications with spoken data (AssemblyAI)' },
      { id: '8YLynT_GBg0', title: '2. Live demo of Universal-3.5 Pro Realtime Speech-to-Text (AssemblyAI)' },
      { id: '9sX7wT7rMbg', title: '3. AssemblyAI Speech-to-Text API Honest Review' },
    ],
    'adobe-podcast': [
      { id: 'y6P2OGL5ItY', title: '1. Adobe Podcast Studio (Adobe Podcast)' },
      { id: 'S6bpvW03Q34', title: '2. Fix Your Audio Instantly with Adobe Enhance Speech (Adobe Podcast)' },
      { id: 'qvn8q9FxFoo', title: '3. Adobe Podcast – Enhance Speech v2 is here (Adobe Podcast)' },
    ],
    zapier: [
      { id: 'S3L1Kw087JI', title: '1. Welcome to Zapier! (Zapier)' },
      { id: 'JtdUgJGI_Oo', title: '2. Zapier AI Tutorial for Beginners: Automation Made Simple' },
      { id: 'lD8Llq2heis', title: '3. Learn Zapier in 7 minutes: Automation Tutorial' },
    ],
    'cast-ai': [
      { id: '1cLWs6bmL7s', title: '1. CAST AI Kubernetes cost optimization platform (Cast AI)' },
      { id: '1Jaznn5esFw', title: '2. Questions with CAST AI - What is CAST AI? (Cast AI)' },
      { id: 'D9eRxDzcNUs', title: '3. Demo: The CAST AI Automated Cloud Native Optimization Platform' },
    ],
    akkio: [
      { id: 'Yy30WMDcmxg', title: '1. Akkio Tutorial: Build Predictive Models from Plain Text' },
      { id: 'DRVK_wBRBHs', title: '2. How to Use Akkio AI to Generate Data Reports' },
    ],
    'aleph-alpha': [
      { id: '_rVBilbncz8', title: "1. What's new in Aleph Alpha Kolibri, Germany's open AI model?" },
      { id: 'Mi4Z9_gaRXk', title: '2. Kolibri by Aleph Alpha: Sovereign AI Model Breakdown' },
    ],
    arize: [
      { id: 'MD6vPNCTwdw', title: '1. Arize - AI Observability Overview (Arize AI)' },
      { id: 'dAoOYFx7ZYw', title: '2. Stop Giving Your Agent Tools. Give It a Sandbox - Arize AI' },
      { id: 'ImnZ7s68jw8', title: '3. What Does an AI Engineer Do Now? - Arize AI' },
    ],
    'topaz-labs': [
      { id: 'J6vDYRvjbGY', title: '1. Intro to Photo AI (Topaz Labs)' },
      { id: 'vC01CNmhusU', title: '2. Topaz Labs Video Enhance AI Tutorial (Topaz Labs)' },
      { id: 'Y_NxAJIyvLE', title: "3. Everything We've Released Recently (Topaz Labs)" },
    ],
    'runway-gen3': [
      { id: 'nByslCkykj8', title: '1. Gen-3 Alpha: Available Now (Runway)' },
      { id: 'gyCg0yv3Njw', title: '2. Create Cinematic AI Videos with Runway Gen-3' },
      { id: 'Nd3WM-4Q2ro', title: '3. Runway Gen-3 Text To Video First Look' },
    ],
    'notion-ai': [
      { id: 'Y5FvtQomPh8', title: '1. Getting started with Notion AI (Notion)' },
      { id: 'S92KX8-Hmlc', title: '2. Introducing the new Notion AI (Notion)' },
      { id: '_1ZIgz9FOno', title: '3. Getting started with Notion: your AI workspace (Notion)' },
    ],
    make: [
      { id: 'ADpijI_TqnE', title: '1. What is Make? (Make)' },
      { id: 'XguXU3NjnpE', title: '2. Getting Started with AI Automation in Make (Make)' },
      { id: 'JSA2oezQWOU', title: '3. Make.com Automation Tutorial for Beginners' },
    ],
    'superhuman-ai': [
      { id: 'K_ydsuIGm_c', title: '1. This AI Suite Is Rewriting How Work Gets Done (Superhuman)' },
      { id: 'PJ27AqySjCk', title: '2. The AI Tool That Actually Helps My Business (Superhuman)' },
      { id: 'sPkDsSmfMEY', title: '3. Superhuman Go Tutorial: All-in-One AI Workflow' },
    ],
    girlfriendgpt: [
      { id: 'uP6ymqY734M', title: '1. GirlfriendGPT Review 2025: Better than Character AI? (BestAIGirlfriends)' },
      { id: 'gW0J4V0WtkY', title: "2. I Tested Girlfriend GPT's AI Roleplay (OMG It's Derek)" },
    ],
    axiom: [
      { id: '8Llq6EYiSuo', title: '1. Learn web scraping and data extraction with Axiom.ai and ChatGPT' },
      { id: '-hx_i3akgLc', title: '2. How to get started extracting data with web scrapers made using Axiom.ai' },
    ],
  };


  // Videos for listings added on 29 October 2026. Every ID below was
  // confirmed through YouTube oEmbed before it was added here.
  const EXTRA_VIDEOS: Record<string, VideoItem[]> = {
    'grok': [
      { id: 'G6AwOYT-Gbw', title: '1. How to Use Grok Bot for Beginners (Kevin Stratvert)' },
      { id: 'lGSQV0lIGus', title: '2. How to Use Grok – Complete Beginner\'s Tutorial (2026) (Kevin Stratvert)' },
    ],
    'mistral-le-chat': [
      { id: '639GmZPna_4', title: '1. Mistral Le Chat: Complete Tutorial (Sam Ganguly)' },
    ],
    'cohere': [
      { id: '4J8-D0sgU9A', title: '1. Cohere: Building enterprise LLM agents that work (AI Engineer)' },
    ],
    'qwen': [
      { id: '36zn_Ts4cd0', title: '1. How to Get Started Using Qwen AI: Full Beginner Tutorial (Learn AI Tools)' },
    ],
    'microsoft-copilot': [
      { id: 'd-CuF6dlqLg', title: '1. Microsoft Copilot Tutorial (Kevin Stratvert)' },
      { id: 'WclbTYaieHo', title: '2. Microsoft Copilot for Organizations – Complete Tutorial (Kevin Stratvert)' },
    ],
    'google-ai-studio': [
      { id: '6RWf1peGyog', title: '1. GOOGLE AI STUDIO Masterclass FREE* | Learn in 30 Mins 🔥 (Damini Tripathi)' },
      { id: 'IHOJUJjZbzc', title: '2. Google AI Studio for Beginners (Google Cloud Tech)' },
    ],
    'openrouter': [
      { id: 'fjd2hm6-qtM', title: '1. What is OpenRouter | All about OpenRouter in 10 minutes (codebasics)' },
      { id: 'iZM2DcOhaaY', title: '2. How to Use OpenRouter (Tutorial for Beginners) (MMX)' },
    ],
    'ollama': [
      { id: 'UtSSMs6ObqY', title: '1. Learn Ollama in 15 Minutes - Run LLM Models Locally for FREE (Tech With Tim)' },
      { id: '5RIOQuHOihY', title: '2. What is Ollama? Running Local LLMs Made Simple (IBM Technology)' },
    ],
    'claude-code': [
      { id: 'ntDIxaeo3Wg', title: '1. Claude Code - Full Tutorial for Beginners (Tech With Tim)' },
      { id: 'WdZjoMi6W7Y', title: '2. Ultimate Claude Code Tutorial: How to Use Claude Code for Beginners in 2026 (AI Master)' },
    ],
    'openai-codex': [
      { id: '7XzjQa8z0uc', title: '1. How to Use OpenAI Codex (Step-by-Step Tutorial) (Kevin Stratvert)' },
      { id: 'h-aSOm4Gkr0', title: '2. OpenAI Codex Complete Tutorial (Telusko)' },
    ],
    'lovable': [
      { id: 'rqvtLxwMklo', title: '1. Master Lovable In 24 Minutes (Lovable)' },
      { id: 'y4IJbZ1E1DM', title: '2. Lovable AI Tutorial for Beginners - Build Your First App (Kevin Stratvert)' },
    ],
    'zed': [
      { id: '6JJxg3iG2nE', title: '1. Zed Tutorial 2026: How to Code Smarter with This Code Editor (Dan - Smart Tutorials)' },
      { id: 'K1K84PSgp5g', title: '2. How to use the Agent Panel in Zed (Zed Industries)' },
    ],
    'cline': [
      { id: 'f33Fw6NiPpw', title: '1. Getting Started with Cline—The Best VS Code AI Plugin (ZazenCodes)' },
      { id: 'UBqh6ud5LqY', title: '2. Ideal Setup for Cline (Cline)' },
    ],
    'amazon-q-developer': [
      { id: 'wBM1X6-EDGw', title: '1. 6 Ways to Boost Your Coding Productivity with Amazon Q Developer (AWS Developers)' },
      { id: 'cA8KrHFm4So', title: '2. Amazon Q - Build on AWS like a Pro using Amazon\'s new AI coding assistant (TechWorld with Nana)' },
    ],
    'google-jules': [
      { id: 'LWqxbq2smp0', title: '1. Easily Automate Your Coding With Google Jules - Beginner Tutorial (Nathan Sebhastian)' },
      { id: '2d_bbZwAuUQ', title: '2. How to Use Google Jules AI: Step-by-Step Coding Guide (2026) (Teach That AI)' },
    ],
    'ideogram': [
      { id: '0v2eXIAwTTk', title: '1. Ideogram AI Tutorial for Beginners (2026) (Emma\'s Productivity Lab)' },
      { id: 'ncwXwv2fVz8', title: '2. Quick Tutorial: Ideogram Character Consistency from One Image (Ideogram)' },
    ],
    'stability-ai': [
      { id: 'Nea5jVgn3vA', title: '1. Stability AI Review: Best AI Image Generation Platform in 2026? (WebCraft)' },
    ],
    'recraft': [
      { id: 'pAsj9wjPOSY', title: '1. Recraft Tutorial - 2026 | Where AI meets Artistry | How to Use Recraft (Dan - Smart Tutorials)' },
      { id: '4JP_JQwl0_A', title: '2. Recraft Studio: New Interface Overview (Recraft)' },
    ],
    'gamma': [
      { id: 'KcbXKUR7-a0', title: '1. How to Use Gamma AI (Full Tutorial for Presentations, Websites & More) (Kevin Stratvert)' },
      { id: 'Slr6iP5roLU', title: '2. Gamma AI Tutorial: Create Presentations with AI (Kevin Stratvert)' },
    ],
    'synthesia': [
      { id: 'VY0HP6H9AY0', title: '1. AI Video in 3 Minutes with Synthesia (Full Tutorial) (Synthesia)' },
      { id: 'tgf6Csx17Fw', title: '2. The Only Synthesia AI Tutorial You Will Ever Need (FOR BEGINNERS) (Simon Crowe)' },
    ],
    'heygen': [
      { id: 'RTmlxuroR50', title: '1. How to Use HeyGen in 2026 (Step-by-Step Beginner Tutorial) (Simon Crowe)' },
      { id: 'wi5rDmZTBXs', title: '2. HeyGen Tutorial: How to Create Talking Avatars and AI Videos in 2026 (Step by Step Tutorial) (Grow With Miz)' },
    ],
    'kling-ai': [
      { id: 'PzOH1v5GaW0', title: '1. Kling AI 4.0 Tutorial | How to Make Cinematic AI Videos (FILM CRUX)' },
      { id: 'EWBsU0fSgPs', title: '2. STOP Wasting Credits & Become a Kling AI Master in 8 Minutes (Roboverse)' },
    ],
    'luma-ai': [
      { id: 'vEMcSYOO2RE', title: '1. Luma AI (2025) | The Ultimate Dream Machine Full Tutorial (iyaKen)' },
      { id: 'b0uFzGEcllw', title: '2. How To Use Luma AI | Quick & Easy (Tutorial Library)' },
    ],
    'murf-ai': [
      { id: 'EQ3IYVbyVmc', title: '1. Murf AI Tutorial – How to Use This Voice Generator (Step-by-Step) (Kevin Stratvert)' },
      { id: 'Yo_0pWdsCi4', title: '2. 🔥 Murf AI Review 2026 | Create Realistic AI Voiceovers & Text-to-Speech (TryThisAI)' },
    ],
    'speechify': [
      { id: 'A_0DMgvW7bg', title: '1. How to use Speechify - Tutorial (Speechify)' },
      { id: 'zdgZQqN4OdM', title: '2. How To Use Speechify (2025) | Speechify Tutorial Step-By-Step (Digit Wise)' },
    ],
    'otter-ai': [
      { id: 'yUxlIDKIHhA', title: '1. Otter AI Tutorial: How To Use Otter AI For Beginners (AI Transcribe) (Tutorials by Manizha & Ryan)' },
      { id: 'SyqipCxv0EY', title: '2. How To Use Otter AI To Transcribe Audio - Features and Overview (Elegant Themes)' },
    ],
    'fireflies-ai': [
      { id: 'lRS9cDDA0m4', title: '1. Best AI Tool for Meetings & Lectures: Fireflies.ai Tutorial (JDVM TECH TUTORIALS )' },
      { id: 'tCCrg8AwSbs', title: '2. Fireflies AI Tutorial: How To Use Fireflies AI For Meeting Notes? (Thebusinessdive)' },
    ],
    'grammarly': [
      { id: '_LeqrEmV28g', title: '1. Grammarly Tutorial for Beginners 2026 (Howfinity)' },
      { id: 'fU7OCJwA1a8', title: '2. Grammarly Tutorial: How to Improve Your Writing Instantly (Kevin Stratvert)' },
    ],
    'copy-ai': [
      { id: 'QqAd7wo7uVU', title: '1. How to use Copy.ai | Best AI writing software for small business (Copy.ai tutorial) (Stewart Gauld)' },
      { id: '5dynFzQd_Ao', title: '2. Copy.ai Tutorial 2026 | How To Use Copy.ai (Ai Writing Software) (Tutorials by Manizha & Ryan)' },
    ],
    'writesonic': [
      { id: 'QRj9tY7beg0', title: '1. Writesonic Tutorial for Beginners | AI Content Writing Made Easy (Explified Labs)' },
      { id: 'rpePvRdPZPY', title: '2. Writesonic Tutorial (Beginner to AI EXPERT in 7 MINUTES) (AI Marketing & Creator Tools)' },
    ],
    'surfer-seo': [
      { id: 'aYqQCA1Eq9o', title: '1. Official Surfer Tutorial: A Complete Guide on How to Use SurferSEO (Surfer Academy)' },
    ],
    'glean': [
      { id: 'cWu4gqjX2G0', title: '1. Glean feature walkthrough (Glean)' },
      { id: '7P-C3I0XM1M', title: '2. Intro to Glean (Glean)' },
    ],
    'n8n': [
      { id: 'UIf-SlmMays', title: '1. n8n Tutorial – Zero to Hero Course (freeCodeCamp.org)' },
      { id: 'e3OV3LnrS7o', title: '2. Master 80% of n8n in 36 Minutes (Futurepedia)' },
    ],
    'relevance-ai': [
      { id: 'DoXwynwX7h4', title: '1. Relevance AI Beginner Tutorial 2026 (Start using ASAP) (Tutorials with Jordan)' },
      { id: 'EIvAMkNXfY0', title: '2. Build Your First No-Code AI Agent | Full Relevance AI Tutorial (Ben AI)' },
    ],
    'lindy-ai': [
      { id: 'D-m-eJp8DhE', title: '1. How to Use Lindy AI (Beginner Tutorial for Your First Agent) (Kevin Stratvert)' },
      { id: 'JHjNV0BYxTI', title: '2. Lindy AI Tutorial: Automate Your Workflow with a No-Code AI Assistant (Beginner’s Guide) (AI Academy)' },
    ],
    'pinecone': [
      { id: '2aZ90zcJUJI', title: '1. Pinecone Vector Database Tutorial 2026 | Getting Started With Pinecone Vector Database | Simplilearn (Simplilearn)' },
      { id: 'H6kCi7esgw0', title: '2. Getting Started with Pinecone (Pinecone)' },
    ],
    'weaviate': [
      { id: 'F2HOo3h0hd8', title: '1. Mastering Vector Databases with Weaviate  l Basic to Advance | Generative AI Series (Code Commander)' },
      { id: 'GRtB9a-AOnY', title: '2. How to set up Weaviate Embedded with Python (Weaviate vector database)' },
    ],
    'qdrant': [
      { id: 'DWP_-jMTNH0', title: '1. Qdrant: Perfect Vector Store For RAG in Python (NeuralNine)' },
      { id: '6iVj0eOQEJc', title: '2. What is Qdrant & Why It’s Used | Beginner Guide to Vector Database (JG universe)' },
    ],
    'langchain': [
      { id: 'AOQyRiwydyo', title: '1. Langchain Tutorial For Beginners (2026 Guide) | AI Agents For Data Engineers (Ansh Lamba)' },
      { id: 'cQUUkZnyoD0', title: '2. LangChain Tutorial for Beginners | Generative AI Series 🔥 (CodeWithHarry)' },
    ],
    'llamaindex': [
      { id: 'IWyUUrvmb2A', title: '1. LlamaIndex tutorial in less than 15 mins  (AI Bites)' },
      { id: 'dkisb6FlU-g', title: '2. LlamaIndex Crash Course - AI Agents in Python (NeuralNine)' },
    ],
    'firecrawl': [
      { id: '5nA14JLCWfU', title: '1. Firecrawl MCP + n8n: The Ultimate Web Scraping AI Agent Tutorial (Eric Tech)' },
      { id: '6lxC487hYdI', title: '2. Claude + Firecrawl Just Changed How We Browse the Internet Forever! (Tutorial) (Samin Yasar)' },
    ],
    'exa': [
      { id: '6BctPbNSjqg', title: '1. Introducing Exa Websets (Exa AI Labs)' },
      { id: 'qvwjHF3_J84', title: '2. How to Build Web Search for AI Agents at Scale (Render)' },
    ],
    'tavily': [
      { id: 'PDy9qnbD7VA', title: '1. Getting Started with the Tavily Search API (Tavily)' },
      { id: 'aJs89KXDRxk', title: '2. What is Tavily? The Real-Time Web Search Engine Powering Smarter AI Agents! #tavily (Neuro_Nerds)' },
    ],
    'deepgram': [
      { id: 'GOT3M5RJCAM', title: '1. How to Create Voice AI Agents Using Deepgram (How to Tutor)' },
      { id: 'IoXAQDiwE-A', title: '2. Deepgram Tutorial for Newbies | Voice Agent Software Demo (BizGuide)' },
    ],
    'replicate': [
      { id: '1VOJNDK7yqg', title: '1. Replicate.com EASY AI Setup for Beginners  (updated) (pixel platter)' },
      { id: 'MzOkH3r_5Q8', title: '2. How to Use Replicate to Run AI Models & Generate Content in 2026 (Easy Tutorial) (WebCraft)' },
    ],
    'together-ai': [
      { id: 'RiaundHy1Xc', title: '1. How to run open source AI models on Together AI (Inference + fine-tuning) (Together AI)' },
    ],
  };

  let videos = VIDEO_LIBRARY[currentSlug] || EXTRA_VIDEOS[currentSlug] || (NEW_TOOL_VIDEOS as Record<string, VideoItem[]>)[currentSlug];
  if (!videos) {
    if (currentSlug.includes('beautiful')) {
      videos = VIDEO_LIBRARY['beautiful-ai'];
    } else if (currentSlug.includes('bardeen')) {
      videos = VIDEO_LIBRARY['bardeen-ai'];
    } else if (currentSlug.includes('browse')) {
      videos = VIDEO_LIBRARY['browse-ai'];
    } else if (currentSlug.includes('adobe-firefly') || currentSlug.includes('firefly')) {
      videos = VIDEO_LIBRARY['adobe-firefly'];
    } else if (currentSlug.includes('adcreative')) {
      videos = VIDEO_LIBRARY['adcreative-ai'];
    } else if (currentSlug.includes('articleforge') || currentSlug.includes('article-forge')) {
      videos = VIDEO_LIBRARY['articleforge'];
    } else if (currentSlug.includes('bertha')) {
      videos = VIDEO_LIBRARY['bertha-ai'];
    } else if (currentSlug.includes('boomy')) {
      videos = VIDEO_LIBRARY['boomy'];
    } else if (currentSlug.includes('beyondwords')) {
      videos = VIDEO_LIBRARY['beyondwords'];
    } else if (currentSlug.includes('anyword')) {
      videos = VIDEO_LIBRARY['anyword'];
    } else if (currentSlug.includes('claude')) {
      videos = VIDEO_LIBRARY['claude-3-5-sonnet'];
    } else if (currentSlug.includes('chatgpt') || currentSlug.includes('gpt')) {
      videos = VIDEO_LIBRARY['chatgpt'];
    } else if (currentSlug.includes('deepl')) {
      videos = VIDEO_LIBRARY['deepl'];
    } else if (currentSlug.includes('huggingface') || currentSlug.includes('hugging-face')) {
      videos = VIDEO_LIBRARY['huggingface'];
    } else if (currentSlug.includes('v0')) {
      videos = VIDEO_LIBRARY['v0'];
    } else if (currentSlug.includes('midjourney')) {
      videos = VIDEO_LIBRARY['midjourney'];
    } else if (currentSlug.includes('perplexity')) {
      videos = VIDEO_LIBRARY['perplexity'];
    } else if (currentSlug.includes('audiopen')) {
      videos = VIDEO_LIBRARY['audiopen'];
    } else if (currentSlug.includes('beatoven')) {
      videos = VIDEO_LIBRARY['beatoven-ai'];
    } else if (currentSlug.includes('audioshake')) {
      videos = VIDEO_LIBRARY['audioshake'];
    } else if (currentSlug.includes('bito')) {
      videos = VIDEO_LIBRARY['bito'];
    } else if (currentSlug.includes('sora')) {
      videos = VIDEO_LIBRARY['sora'];
    } else if (currentSlug.includes('bolt')) {
      videos = VIDEO_LIBRARY['bolt-new'];
    } else if (currentSlug.includes('agentgpt') || currentSlug.includes('agent-gpt') || currentSlug.includes('reworkd')) {
      videos = VIDEO_LIBRARY['agentgpt'];
    } else if (currentSlug.includes('whisper') || currentSlug.includes('amazon-codewhisperer')) {
      videos = VIDEO_LIBRARY['whisper'];
    }
  }

  if (!videos || videos.length === 0) return null;

  // VideoObject markup is what lets Google index the demos; without it the
  // embedded iframes are invisible to the video index. Upload dates come from
  // the watch pages (scripts/fetch-video-dates.cjs); a video with no known
  // date is left out rather than given a made-up one.
  const uploadDates = VIDEO_DATES as Record<string, string>;
  const videoObjects = videos
    .filter((vid) => uploadDates[vid.id])
    .map((vid) => ({
      '@type': 'VideoObject',
      name: vid.title,
      description: `${vid.title}: ${toolName} walkthrough embedded in this review.`,
      thumbnailUrl: [`https://i.ytimg.com/vi/${vid.id}/hqdefault.jpg`],
      uploadDate: uploadDates[vid.id],
      embedUrl: `https://www.youtube.com/embed/${vid.id}`,
    }));

  return (
    <>
      {videoObjects.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({ '@context': 'https://schema.org', '@graph': videoObjects }),
          }}
        />
      )}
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
    </>
  );
}