export type PriceRow = {
  vendor: string;
  plan: string;
  price: string;
  detail: string;
};

export type Competitor = {
  name: string;
  domain: string;
  url: string;
  bestFor: string;
  priceSummary: string;
  strengths: string[];
  limits: string[];
  source: string;
};

export type MediaFigure = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  sourceLabel: string;
  sourceUrl: string;
};

export type VideoItem = {
  id: string;
  title: string;
  channel: string;
  thumbnail: string;
};

export type AlternativesEntry = {
  slug: string;
  name: string;
  domain: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  standfirst: string;
  hero: MediaFigure;
  intro: string[];
  baselineHeading: string;
  baselineNote: string;
  baseline: PriceRow[];
  baselineSource: string;
  videos: VideoItem[];
  comparisonHeading: string;
  comparisonIntro: string;
  competitors: Competitor[];
  inlineFigure: MediaFigure;
  sections: { heading: string; paragraphs: string[] }[];
  faq: { q: string; a: string }[];
  methodology: string[];
  sources: { label: string; url: string; accessed: string }[];
  related: { label: string; href: string }[];
  checkedDate?: string;
  publishedIso?: string;
  videosIntro?: string;
};

const ACCESSED = '29 October 2026';

export const ALTERNATIVES_CONTENT: Record<string, AlternativesEntry> = {
  tavily: {
    slug: 'tavily',
    name: 'Tavily',
    domain: 'tavily.com',
    metaTitle: 'Tavily Alternatives 2026: 5 Search APIs and Their Real Prices',
    metaDescription:
      'Five Tavily alternatives priced from vendor pages: Exa, Brave, Perplexity Search, Serper and Firecrawl, with per-1,000-query costs and sources.',
    h1: 'Tavily Alternatives: Five Search APIs Compared on Published Prices',
    standfirst:
      'Every figure on this page comes from the vendor’s own pricing page, checked on 29 October 2026. Nothing is estimated.',
    hero: {
      src: '/images/alternatives/tavily-plans-pricing.png',
      width: 1440,
      height: 858,
      alt: 'Tavily pricing page with four plan cards: Researcher free, Pay As You Go at $0.008 per credit, Project at $30 per month, and Enterprise custom',
      caption:
        'Tavily’s four plan cards, captured from tavily.com/pricing on 29 October 2026. The Project card carries a “slide to adjust plan” control; $30 per month for 4,000 API credits is the setting shown here.',
      sourceLabel: 'tavily.com/pricing',
      sourceUrl: 'https://www.tavily.com/pricing',
    },
    intro: [
      'Tavily sells web search to AI agents through a credit system. The free Researcher plan includes 1,000 API credits each month with no card required. Pay as you go costs $0.008 per credit, and the Project plan costs $30 per month for 4,000 credits with higher rate limits.',
      'That pricing is simple, but it is not the cheapest way to run a high-volume agent. Several providers publish lower per-request rates, and each one returns a different shape of data. This page compares the five alternatives that developers ask about most.',
      'One warning before the numbers. Tavily states that credits are consumed according to the request type, so deeper or higher-volume requests cost more than a basic search. The multipliers live in its documentation rather than on the pricing page. That means $0.008 is the price of a credit, not the price of a search.',
    ],
    baselineHeading: 'What Tavily charges today',
    baselineNote:
      'Taken from tavily.com/pricing. Tavily does not publish the credit cost of each endpoint on that page, so per-search cost depends on the request type.',
    baseline: [
      {
        vendor: 'Tavily',
        plan: 'Researcher',
        price: 'Free',
        detail: '1,000 API credits per month, no credit card required.',
      },
      {
        vendor: 'Tavily',
        plan: 'Pay as you go',
        price: '$0.008 per credit',
        detail: 'No monthly minimum. Billed only for what you use.',
      },
      {
        vendor: 'Tavily',
        plan: 'Project',
        price: '$30 per month',
        detail: '4,000 API credits per month plus higher rate limits.',
      },
      {
        vendor: 'Tavily',
        plan: 'Enterprise',
        price: 'Custom',
        detail: 'Custom API call volume, custom rate limits, SLAs and security terms.',
      },
      {
        vendor: 'Tavily',
        plan: 'Startup programme',
        price: '100,000 free credits',
        detail: 'Application required. Also a separate free tier for students.',
      },
    ],
    baselineSource: 'https://www.tavily.com/pricing',
    videos: [
      {
        id: 'PDy9qnbD7VA',
        title: 'Getting Started with the Tavily Search API',
        channel: 'Tavily',
        thumbnail: '/images/alternatives/yt-PDy9qnbD7VA.jpg',
      },
      {
        id: 'hnfprm6T7wM',
        title: 'How to Create a Tavily API Key – Step-by-Step Tutorial',
        channel: 'AIDailyHub',
        thumbnail: '/images/alternatives/yt-hnfprm6T7wM.jpg',
      },
    ],
    comparisonHeading: 'Five alternatives and what each one costs',
    comparisonIntro:
      'These are list prices, not quotes. Where a vendor sells credit packs or instance hours, the price is shown in the unit that vendor publishes.',
    competitors: [
      {
        name: 'Exa',
        domain: 'exa.ai',
        url: 'https://exa.ai/pricing',
        bestFor: 'Semantic discovery and clean page contents for RAG pipelines.',
        priceSummary:
          'Lite search $4 per 1,000 requests, Auto $7, Deep $12. Contents $1 per 1,000 pages. Answer $5 per 1,000.',
        strengths: [
          'Published per-endpoint prices with no credit conversion step.',
          'Free starter tier with $10 of credits every month plus a $10 sign-up bonus.',
          'Contents endpoint returns full page text at $1 per 1,000 pages.',
        ],
        limits: [
          'Deep search costs three times Lite search.',
          'Each additional result above ten adds $1 per 1,000 requests.',
        ],
        source: 'https://exa.ai/pricing',
      },
      {
        name: 'Brave Search API',
        domain: 'brave.com',
        url: 'https://brave.com/search/api/',
        bestFor: 'Teams that want an independent index with no Google or Bing fallback.',
        priceSummary:
          'Search $5 per 1,000 requests at 50 queries per second. Answers $4 per 1,000 requests plus $5 per million tokens.',
        strengths: [
          'Brave states that every result comes from its own index.',
          'Includes $5 of free credits every month on both plans.',
          'Answers plan is OpenAI SDK compatible and supports citations.',
        ],
        limits: [
          'The Answers plan is limited to 2 queries per second.',
          'Token charges are added on top of the per-request fee.',
        ],
        source: 'https://brave.com/search/api/',
      },
      {
        name: 'Perplexity Search API',
        domain: 'perplexity.ai',
        url: 'https://docs.perplexity.ai/getting-started/pricing',
        bestFor: 'Ranked results with extracted page text and no generated answer.',
        priceSummary:
          'Standard search $5 per 1,000 successful requests. Fast search $1 per 1,000. No token charges.',
        strengths: [
          'One request can carry up to five queries and is billed as one unit.',
          'Extracted text length does not change the price.',
          'Invalid, rate-limited and failed requests are not billed.',
        ],
        limits: [
          'Returns web results only, so you pay a model separately to write the answer.',
          'A successful response is billed even when it returns no results.',
        ],
        source: 'https://docs.perplexity.ai/getting-started/pricing',
      },
      {
        name: 'Serper',
        domain: 'serper.dev',
        url: 'https://serper.dev/',
        bestFor: 'Cheap Google SERP data at very large volumes.',
        priceSummary:
          '$50 for 50,000 credits ($1 per 1,000), falling to $0.30 per 1,000 at a 12.5 million credit top-up.',
        strengths: [
          'No subscription: credits are bought as one-off top-ups.',
          '2,500 free queries on sign-up with no credit card.',
          'Default limit of 300 queries per second on Ultimate credits.',
        ],
        limits: [
          'You are buying Google result data, not a proprietary index.',
          'The cheapest rate requires a $3,750 upfront purchase.',
        ],
        source: 'https://serper.dev/',
      },
      {
        name: 'Firecrawl',
        domain: 'firecrawl.dev',
        url: 'https://www.firecrawl.dev/pricing',
        bestFor: 'Agents that need to crawl and extract whole sites, not just search.',
        priceSummary:
          'Free 1,000 credits monthly. Hobby $19 per month for 5,000 credits, which the pricing page equates to 2,500 searches.',
        strengths: [
          'One credit balance covers search, scrape and crawl.',
          'Hobby costs $16 per month when billed annually.',
          'Unused credits roll over on the Scale plan for one month.',
        ],
        limits: [
          'A search costs more credits than a single scraped page.',
          'Rollover is not available on Hobby, Standard or Growth.',
        ],
        source: 'https://www.firecrawl.dev/pricing',
      },
    ],
    inlineFigure: {
      src: '/images/alternatives/exa-products-pricing.png',
      width: 1440,
      height: 790,
      alt: 'Exa pricing page product row showing Search from $4 per 1,000 requests, Agent at $0.012 to $1.00 per run, Contents at $1 per 1,000 pages and Monitors at $15 per 1,000 requests',
      caption:
        'Exa’s product row on the same day. Search is listed from $4 per 1,000 requests, Contents at $1 per 1,000 pages, Agent runs from $0.012, and Monitors at $15 per 1,000 requests.',
      sourceLabel: 'exa.ai/pricing',
      sourceUrl: 'https://exa.ai/pricing',
    },
    sections: [
      {
        heading: 'What does each provider cost per 1,000 searches?',
        paragraphs: [
          'Tavily pay as you go works out at $8 per 1,000 credits, because each credit costs $0.008. The Project plan is slightly cheaper at $7.50 per 1,000 credits if you use the full 4,000. Both figures assume one credit per search, which Tavily does not guarantee for advanced requests.',
          'Exa publishes three search prices. Lite costs $4 per 1,000 requests, Auto costs $7 and Deep costs $12. Brave charges $5 per 1,000 searches on its standard plan. Perplexity charges $5 per 1,000 standard requests, or $1 on its fast search mode.',
          'Serper is the outlier. A $50 top-up buys 50,000 credits, which is $1 per 1,000 queries, and the rate falls to $0.30 at the largest pack. Firecrawl does not sell searches directly, but its Hobby plan equates 5,000 credits to 2,500 searches for $19, which is about $7.60 per 1,000.',
          'Those numbers are not interchangeable. Serper returns Google results, Brave returns its own index, and Exa returns neural matches. A $1 query and a $12 query can both be correct purchases for different jobs.',
        ],
      },
      {
        heading: 'Why do teams leave Tavily?',
        paragraphs: [
          'The first reason is billing predictability. Tavily charges per credit, and the credit cost changes with the request type. A team that budgets from the headline rate can be surprised when deeper searches consume more credits than expected.',
          'The second is the ceiling on self-serve plans. Tavily lists a free tier, pay as you go, a $30 Project plan and Enterprise. Any volume above 4,000 monthly credits on a fixed plan runs through sales, which slows down teams that scale quickly.',
          'The third is credit exhaustion. Tavily’s own FAQ says that requests stop when monthly credits run out, until the balance resets or the account is upgraded. That behaviour is fine for prototypes and awkward for production agents that cannot pause.',
          'None of this makes Tavily a bad product. It means the right alternative depends on whether you are optimising for price, for an independent index, or for a data shape that your pipeline already understands.',
        ],
      },
      {
        heading: 'Which alternative fits which job?',
        paragraphs: [
          'If raw cost is the only constraint and Google results are acceptable, Serper wins clearly. At $1 per 1,000 queries it is eight times cheaper than Tavily pay as you go, and the largest pack cuts that to $0.30.',
          'If you are building retrieval for a RAG system, Exa is the closest match. Its Contents endpoint returns full page text at $1 per 1,000 pages, and its search endpoints are priced separately so you can choose depth per call.',
          'If independence from Google matters, Brave is the strongest option. The company states that no query falls back to another engine, and the $5 monthly credit covers small projects without a card.',
          'If you only need ranked snippets and will run your own model, Perplexity’s Search API is the cleanest fit. It bills per successful request, ignores extracted text length, and lets five queries share one billing unit.',
          'If your agent must open pages and follow links, Firecrawl replaces search and scraping in one bill. That is usually cheaper than pairing a search API with a separate crawler.',
        ],
      },
      {
        heading: 'What changes when you switch?',
        paragraphs: [
          'Every provider returns a different JSON schema. Tavily returns results with relevance scores and an optional answer field. Exa returns neural matches with highlights. Brave returns web, news and image blocks. Serper mirrors Google’s organic results. None of these are drop-in replacements.',
          'Billing units also differ. Tavily sells credits, Exa sells requests, Serper sells prepaid credits that never expire on a subscription clock, and Firecrawl sells credits shared by search and crawl. Model the monthly bill from your real query mix before you migrate.',
          'The safe method is a fixed test set. Take fifty real queries from your logs, run them against two providers, and compare result quality, latency and total cost. Published price tables tell you the invoice, not whether the results are good enough.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is Tavily free to start?',
        a: 'Yes. The Researcher plan includes 1,000 API credits per month with no credit card, and credits reset on the first day of each month.',
      },
      {
        q: 'Which Tavily alternative is cheapest per search?',
        a: 'Serper is the cheapest published rate at $1 per 1,000 queries on a $50 top-up, falling to $0.30 at 12.5 million credits. It returns Google results rather than a proprietary index, so compare it only if that data suits your pipeline.',
      },
      {
        q: 'Do these prices include a written answer?',
        a: 'Mostly no. Perplexity’s Search API returns ranked results without a model. Exa charges $5 per 1,000 for its Answer endpoint. Brave Answers adds $5 per million tokens on top of $4 per 1,000 requests.',
      },
      {
        q: 'How current are these prices?',
        a: 'Every figure was read from the vendor’s pricing page on 29 October 2026. Prices change without notice, so confirm on the linked source before you commit to a plan.',
      },
    ],
    methodology: [
      'Every vendor page linked in this article was opened on 29 October 2026 in a browser with no account signed in. Prices were copied as published, in the unit the vendor uses, and stored next to the URL they came from.',
      'Where a page sells credits rather than searches, this article converts the figure to a per-1,000 price in the text and shows the arithmetic. It does not assume that one credit equals one search unless the vendor states that.',
      'No latency, accuracy or uptime claim on this page comes from testing. Nothing here is paid placement, and no vendor reviewed the article before publication. If a vendor does not publish a number, the page says so instead of filling the gap.',
    ],
    sources: [
      { label: 'Tavily pricing', url: 'https://www.tavily.com/pricing', accessed: ACCESSED },
      { label: 'Exa API pricing', url: 'https://exa.ai/pricing', accessed: ACCESSED },
      { label: 'Brave Search API plans', url: 'https://brave.com/search/api/', accessed: ACCESSED },
      {
        label: 'Perplexity API pricing',
        url: 'https://docs.perplexity.ai/getting-started/pricing',
        accessed: ACCESSED,
      },
      { label: 'Serper credit pricing', url: 'https://serper.dev/', accessed: ACCESSED },
      { label: 'Firecrawl pricing', url: 'https://www.firecrawl.dev/pricing', accessed: ACCESSED },
    ],
    related: [
      { label: 'Tavily API deep dive', href: '/guides/tavily-api' },
      { label: 'Perplexity Sonar API guide', href: '/guides/perplexity-sonar-api' },
      { label: 'Exa API guide', href: '/guides/exa-api' },
      { label: 'Brave Search API guide', href: '/guides/brave-search-api' },
    ],
  },

  'perplexity-api': {
    slug: 'perplexity-api',
    name: 'Perplexity API',
    domain: 'perplexity.ai',
    metaTitle: 'Perplexity API Alternatives: Search vs Answer Costs (2026)',
    metaDescription:
      'Perplexity API alternatives compared on published prices: Tavily, Exa, Brave, OpenAI web search and Serper, with retrieval and answer costs split out.',
    h1: 'Perplexity API Alternatives: Retrieval and Answer Costs Compared',
    standfirst:
      'Perplexity splits search from generation. This comparison keeps that split visible, using vendor prices checked on 29 October 2026.',
    hero: {
      src: '/images/alternatives/perplexity-api-pricing-page.png',
      width: 1440,
      height: 900,
      alt: 'Perplexity API pricing page with the cost estimator set to 1,000 standard Search API requests, showing an estimate of $5',
      caption:
        'The pricing page captured 29 October 2026, with the Search API tab set to 1,000 requests. The estimate reads $0.005 per request and notes that it uses search_type “web” at $5 per 1,000 requests.',
      sourceLabel: 'docs.perplexity.ai/getting-started/pricing',
      sourceUrl: 'https://docs.perplexity.ai/getting-started/pricing',
    },
    intro: [
      'Perplexity’s developer platform now sells several products under one account. The Search API returns ranked web results as JSON. The Agent API runs hosted models with tools. An Embeddings API covers vectors, and a Decisions API answers scored questions.',
      'That structure matters when you shop for alternatives. A cheap per-request search price does not include a written answer, and an answer API does not always expose raw results. Comparing the two as if they were the same product produces bad decisions.',
      'The prices below separate retrieval from generation. Every number is copied from the vendor’s own documentation, and each row links to the page it came from.',
    ],
    baselineHeading: 'What the Perplexity API charges today',
    baselineNote:
      'Taken from the Perplexity API pricing page. Search API billing counts successful requests, not queries inside a request.',
    baseline: [
      {
        vendor: 'Perplexity',
        plan: 'Search API, standard',
        price: '$5 per 1,000 requests',
        detail: 'Ranked results with extracted text. Up to 20 results per query, five queries per request.',
      },
      {
        vendor: 'Perplexity',
        plan: 'Search API, fast',
        price: '$1 per 1,000 requests',
        detail: 'Lower-latency results in the same response format.',
      },
      {
        vendor: 'Perplexity',
        plan: 'Agent API web search tool',
        price: '$2.50 per 1,000 invocations',
        detail: 'Standard web search inside an agent run. Fast search costs $1 per 1,000.',
      },
      {
        vendor: 'Perplexity',
        plan: 'Agent API models',
        price: 'Provider rates',
        detail: 'Third-party models are billed at each provider’s published token rates, plus tool costs.',
      },
      {
        vendor: 'Perplexity',
        plan: 'Embeddings, standard',
        price: '$0.004–$0.03 per 1M tokens',
        detail: '0.6B model at $0.004, 4B model at $0.03. Contextualised versions cost $0.008 and $0.05.',
      },
      {
        vendor: 'Perplexity',
        plan: 'Code sandbox',
        price: '$0.03 per session',
        detail: 'Each session is billed on a 20-minute window, not a runtime cap.',
      },
    ],
    baselineSource: 'https://docs.perplexity.ai/getting-started/pricing',
    videos: [
      {
        id: 'rasKjj2OZM0',
        title: 'How to use Perplexity Search API | Python | UV | Demo',
        channel: 'Coders Academy',
        thumbnail: '/images/alternatives/yt-rasKjj2OZM0.jpg',
      },
      {
        id: '46XRqjOjzE0',
        title: 'Walkthrough of Perplexity Labs AI API',
        channel: 'Janakiram MSV',
        thumbnail: '/images/alternatives/yt-46XRqjOjzE0.jpg',
      },
    ],
    comparisonHeading: 'Five alternatives, split by what they deliver',
    comparisonIntro:
      'Three of these can return a finished answer, and two return retrieval only. The price column shows which is which.',
    competitors: [
      {
        name: 'Tavily',
        domain: 'tavily.com',
        url: 'https://www.tavily.com/pricing',
        bestFor: 'Agent loops that want Markdown context and an optional short answer.',
        priceSummary:
          'Free 1,000 credits per month. Pay as you go $0.008 per credit, or $30 per month for 4,000 credits.',
        strengths: [
          'An include_answer option returns a short synthesised answer with the results.',
          'Domain allow and deny lists are supported per request.',
          'Framework integrations exist for common agent libraries.',
        ],
        limits: [
          'Credit cost varies by request type, so the headline rate is not per search.',
          'Requests stop when the monthly credit balance is exhausted.',
        ],
        source: 'https://www.tavily.com/pricing',
      },
      {
        name: 'Exa',
        domain: 'exa.ai',
        url: 'https://exa.ai/pricing',
        bestFor: 'Semantic retrieval and full page contents for RAG.',
        priceSummary:
          'Lite $4, Auto $7, Deep $12 per 1,000 requests. Contents $1 per 1,000 pages. Answer $5 per 1,000.',
        strengths: [
          'Answer endpoint is priced separately, so you can switch generation off.',
          'Contents endpoint returns full page text per 1,000 pages.',
          'Free tier includes $10 of credits every month.',
        ],
        limits: [
          'Every extra result above ten adds $1 per 1,000 requests.',
          'Answer quality depends on the retrieved page set, which you must tune.',
        ],
        source: 'https://exa.ai/pricing',
      },
      {
        name: 'Brave Search API',
        domain: 'brave.com',
        url: 'https://brave.com/search/api/',
        bestFor: 'Grounding on an independent index with a citation-friendly Answers plan.',
        priceSummary:
          'Search $5 per 1,000 requests. Answers $4 per 1,000 requests plus $5 per million input and output tokens.',
        strengths: [
          'No fallback to Google or Bing, which Brave states explicitly.',
          'Answers plan supports streaming and is OpenAI SDK compatible.',
          'Includes $5 of free credits every month.',
        ],
        limits: [
          'Answers is capped at 2 queries per second.',
          'Token billing makes the final cost depend on answer length.',
        ],
        source: 'https://brave.com/search/api/',
      },
      {
        name: 'OpenAI web search',
        domain: 'openai.com',
        url: 'https://platform.openai.com/docs/pricing',
        bestFor: 'Teams already running OpenAI models that want search inside the same call.',
        priceSummary:
          'Web search $10 per 1,000 calls, plus search content tokens at model rates. Non-reasoning preview tool costs $25 per 1,000.',
        strengths: [
          'Search results flow straight into the model response, with no second bill.',
          'Cheapest current model, gpt-6-luna, is listed at $0.10 input and $0.50 output per 1M tokens.',
          'The same key covers chat, search, file search and containers.',
        ],
        limits: [
          'You cannot buy retrieval without also paying for tokens.',
          'Search content tokens are billed in addition to the call fee.',
        ],
        source: 'https://platform.openai.com/docs/pricing',
      },
      {
        name: 'Serper',
        domain: 'serper.dev',
        url: 'https://serper.dev/',
        bestFor: 'Pure Google SERP retrieval at the lowest published unit price.',
        priceSummary:
          '$50 for 50,000 credits ($1 per 1,000), down to $0.30 per 1,000 at 12.5 million credits.',
        strengths: [
          'Top-up model with no monthly subscription.',
          '2,500 free queries on sign-up, no credit card required.',
          'High default concurrency on Ultimate credits.',
        ],
        limits: [
          'No generated answer: you supply the model and the prompt.',
          'Results mirror Google, including its ranking behaviour.',
        ],
        source: 'https://serper.dev/',
      },
    ],
    inlineFigure: {
      src: '/images/alternatives/perplexity-api-tool-pricing-table.png',
      width: 1440,
      height: 700,
      alt: 'Perplexity API documentation Tool Pricing table listing web search at $0.0025 per invocation, fast search at $0.001 and image search at $0.0025',
      caption:
        'The Tool Pricing table further down the same page. Agent tool calls are billed per invocation on top of the model’s token rate, which is why a single agent answer carries several line items.',
      sourceLabel: 'docs.perplexity.ai/getting-started/pricing',
      sourceUrl: 'https://docs.perplexity.ai/getting-started/pricing',
    },
    sections: [
      {
        heading: 'What does a Perplexity API request actually cost?',
        paragraphs: [
          'A standard Search API request costs $0.005, which is $5 per 1,000. That request can carry up to five queries, and it is still billed as one unit. Invalid, rate-limited and failed requests are not billed at all.',
          'The fast mode costs $0.001 per request. It returns the same response format with lower latency, so it suits autocomplete and voice agents where speed matters more than depth.',
          'Neither price includes a written answer. If you want prose with citations, you either call the Agent API or run your own model over the returned snippets. The Agent API adds tool costs such as $2.50 per 1,000 web searches, plus the model’s own token bill.',
          'That split is why some teams move to Tavily. A single call can return results and a short answer, which removes one integration step and one bill. The trade-off is less control over which model writes the answer.',
        ],
      },
      {
        heading: 'When is Perplexity the right choice?',
        paragraphs: [
          'Perplexity is strongest when you want ranked SERP-style results with page text already extracted. The pricing is transparent, five queries share a billing unit, and the extracted text length does not change the fee.',
          'It is weaker when you need full-site crawling. The Search API returns results, not an entire domain. Firecrawl and similar crawlers are the right tool for that job, and they are priced per page or per credit.',
          'It is also weaker when your finance team wants one predictable invoice. Search fees, tool fees and model tokens arrive as separate line items, and the total depends on how your agent behaves at runtime.',
        ],
      },
      {
        heading: 'How to compare answers fairly',
        paragraphs: [
          'Answer quality is not priced. Two providers can charge the same $5 per 1,000 requests and return very different snippets. The only reliable test is your own query set with your own evaluation criteria.',
          'Build a set of fifty real questions, then score each provider on whether the cited page contains the answer. Track cost per correct answer rather than cost per request. That metric exposes providers that look cheap but require two calls to be useful.',
          'Check the billing rules too. Perplexity bills a successful response even when it returns no results, while Serper only deducts credits for successful responses. Firecrawl does not charge for a scrape that returns nothing, but it does charge one credit for a 403 or 404 page.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is the Perplexity API the same as Perplexity Pro?',
        a: 'No. Perplexity Pro is the consumer subscription. The API is billed separately through the developer platform, with its own keys, rate limits and usage tiers.',
      },
      {
        q: 'Which alternative is cheapest for retrieval only?',
        a: 'Serper lists $1 per 1,000 queries on a $50 top-up, falling to $0.30 at the largest pack. Perplexity’s own fast search is $1 per 1,000 requests, and Exa Lite is $4 per 1,000.',
      },
      {
        q: 'Can I get a cited answer without running a model?',
        a: 'Yes. Tavily offers an answer option alongside results, Exa sells an Answer endpoint at $5 per 1,000, and Brave Answers charges $4 per 1,000 requests plus $5 per million tokens.',
      },
      {
        q: 'Does Perplexity still sell Sonar?',
        a: 'The documentation now lists Search, Agent, Embeddings and Decisions APIs, and includes a migration guide for Sonar. Check the current docs before you write new code against the old model names.',
      },
    ],
    methodology: [
      'The Perplexity rows come from the developer pricing page read on 29 October 2026, including the tool table that sits below the main estimator. Search, tool and token prices were recorded separately because Perplexity bills them separately.',
      'Failed requests are excluded from the per-1,000 figures because Perplexity states that invalid, rate-limited and failed requests are not billed. The page’s own note that a successful response can still return no results is reported as-is.',
      'No answer-quality or latency test was run for this article. Nothing here is paid placement, and no vendor reviewed the page. Competitor prices were read from their own pages on the same day.',
    ],
    sources: [
      {
        label: 'Perplexity API pricing',
        url: 'https://docs.perplexity.ai/getting-started/pricing',
        accessed: ACCESSED,
      },
      { label: 'Tavily pricing', url: 'https://www.tavily.com/pricing', accessed: ACCESSED },
      { label: 'Exa API pricing', url: 'https://exa.ai/pricing', accessed: ACCESSED },
      { label: 'Brave Search API plans', url: 'https://brave.com/search/api/', accessed: ACCESSED },
      {
        label: 'OpenAI API pricing',
        url: 'https://platform.openai.com/docs/pricing',
        accessed: ACCESSED,
      },
      { label: 'Serper credit pricing', url: 'https://serper.dev/', accessed: ACCESSED },
    ],
    related: [
      { label: 'Perplexity Sonar API guide', href: '/guides/perplexity-sonar-api' },
      { label: 'Tavily API deep dive', href: '/guides/tavily-api' },
      { label: 'Tavily alternatives compared', href: '/alternatives/tavily' },
      { label: 'Perplexity AI review', href: '/tools/perplexity' },
    ],
  },

  cohere: {
    slug: 'cohere',
    name: 'Cohere',
    domain: 'cohere.com',
    metaTitle: 'Cohere Alternatives 2026: Embedding, Rerank and LLM Prices',
    metaDescription:
      'Cohere alternatives compared on published prices: Voyage AI, OpenAI, Anthropic, AI21 and Perplexity embeddings, with per-million-token costs and sources.',
    h1: 'Cohere Alternatives: Embedding, Rerank and Language Model Prices',
    standfirst:
      'Cohere publishes instance rates and enterprise contact forms. These five alternatives publish per-token prices, checked on 29 October 2026.',
    hero: {
      src: '/images/alternatives/cohere-model-vault-pricing.png',
      width: 1440,
      height: 798,
      alt: 'Cohere pricing page Model Vault table listing Embed 5 Fast at $3.00 per hour or $2,000 per month, Rerank 5 at $4.00 per hour or $2,500 per month, and Parse 5 XL at $7.00 per hour or $4,300 per month',
      caption:
        'The Model Vault table on cohere.com/pricing, captured 29 October 2026. Every row is priced per instance hour or per month: Embed 5 from $3.00 per hour, Rerank 5 at $4.00 per hour, Parse 5 XL at $7.00 per hour. No token prices appear in this table.',
      sourceLabel: 'cohere.com/pricing',
      sourceUrl: 'https://cohere.com/pricing',
    },
    intro: [
      'Cohere’s public pricing page is built for enterprise buyers. North and Compass are sold through a contact form. Model Vault, the dedicated inference platform, is priced per instance hour or per month. Current self-serve API rates are not listed there: the page’s FAQ quotes prices for older Command models instead.',
      'That is a problem for developers who want to estimate a bill before a sales call. The five alternatives below publish per-million-token prices, which makes a cost model possible in a spreadsheet.',
      'The comparison covers the three jobs Cohere is usually bought for: text generation with Command, embeddings with Embed, and reranking with Rerank. Keep those jobs separate when you read the table, because no single provider wins all three.',
    ],
    baselineHeading: 'What Cohere charges today',
    baselineNote:
      'Taken from cohere.com/pricing. North and Compass require a sales conversation. Model Vault rates are per instance, not per token.',
    baseline: [
      {
        vendor: 'Cohere',
        plan: 'North platform',
        price: 'Custom',
        detail: 'Enterprise quote required. Includes generative models, search and agents.',
      },
      {
        vendor: 'Cohere',
        plan: 'Compass search',
        price: 'Custom',
        detail: 'Enterprise quote required. Includes connectors, parsing and a managed index.',
      },
      {
        vendor: 'Cohere',
        plan: 'Model Vault, Embed 5 Small',
        price: '$3.00 per hour',
        detail: 'Or $2,000 per month per instance. Medium instances cost $5.00 per hour or $3,250 per month.',
      },
      {
        vendor: 'Cohere',
        plan: 'Model Vault, Rerank 5',
        price: '$4.00 per hour',
        detail: 'Or $2,500 per month per instance. Parse 5 Medium is the same rate.',
      },
      {
        vendor: 'Cohere',
        plan: 'Model Vault, Parse 5 XL',
        price: '$7.00 per hour',
        detail: 'Or $4,300 per month per instance.',
      },
      {
        vendor: 'Cohere',
        plan: 'Trial API key',
        price: 'Free',
        detail: 'Rate limited and not permitted for production or commercial use.',
      },
      {
        vendor: 'Cohere',
        plan: 'Production API key',
        price: 'Pay as you go',
        detail: 'Billed at the end of each month or when the balance reaches $250.',
      },
    ],
    baselineSource: 'https://cohere.com/pricing',
    videos: [
      {
        id: 'OP9Y8AD72zs',
        title: 'Building a RAG app using Cohere LLM, Embedding, and Reranker in Langflow',
        channel: 'Langflow',
        thumbnail: '/images/alternatives/yt-OP9Y8AD72zs.jpg',
      },
      {
        id: 'Uh9bYiVrW_s',
        title: 'RAG But Better: Rerankers with Cohere AI',
        channel: 'James Briggs',
        thumbnail: '/images/alternatives/yt-Uh9bYiVrW_s.jpg',
      },
    ],
    comparisonHeading: 'Five alternatives with published token prices',
    comparisonIntro:
      'These split into two jobs: vectors for retrieval and models for generation. Decide which job you are replacing before comparing prices.',
    competitors: [
      {
        name: 'Voyage AI',
        domain: 'voyageai.com',
        url: 'https://docs.voyageai.com/docs/pricing',
        bestFor: 'Embeddings and reranking, the two jobs Cohere’s Embed and Rerank models do.',
        priceSummary:
          'voyage-4 $0.06 per 1M tokens, voyage-4-large $0.12, voyage-4-lite $0.02. Rerank 3 at $0.05 per 1M tokens.',
        strengths: [
          'The first 200 million tokens are free on voyage-4 models and rerank-3.',
          'Batch API gives a 33 percent discount on the standard rate.',
          'Rerank pricing is estimated at $0.0025 per request with 100 documents.',
        ],
        limits: [
          'No general-purpose chat model to pair with the vectors.',
          'Multimodal embeddings add a pixel charge of $0.60 per billion pixels.',
        ],
        source: 'https://docs.voyageai.com/docs/pricing',
      },
      {
        name: 'OpenAI',
        domain: 'openai.com',
        url: 'https://platform.openai.com/docs/pricing',
        bestFor: 'A single vendor for chat, search, files and containers.',
        priceSummary:
          'gpt-6.1-terra $1 input and $5 output per 1M tokens. gpt-6-luna $0.10 and $0.50. Batch halves both rates.',
        strengths: [
          'Flagship gpt-6-astra is listed at $10 input and $50 output per 1M tokens.',
          'Web search costs $10 per 1,000 calls, with tokens billed at model rates.',
          'Prompt caching bills cached input well below the standard input rate.',
        ],
        limits: [
          'No dedicated reranking endpoint: retrieval tuning is your job.',
          'Search content tokens are billed on top of the call fee.',
        ],
        source: 'https://platform.openai.com/docs/pricing',
      },
      {
        name: 'Anthropic',
        domain: 'anthropic.com',
        url: 'https://www.anthropic.com/pricing',
        bestFor: 'Long-running agents and coding work where Cohere’s Command models are a poor fit.',
        priceSummary:
          'Sonnet 5.5 $2 input and $10 output per MTok. Opus 5.5 $4 and $20. Fable 5.1 $10 and $50.',
        strengths: [
          'Batch processing takes 50 percent off the standard rate.',
          'Prompt caching is priced explicitly for reads and writes.',
          'Haiku 5.5 is the cheap tier for high-volume classification.',
        ],
        limits: [
          'No embedding or reranking product, so retrieval needs another vendor.',
          'MTok pricing is higher than Cohere’s legacy Command rates.',
        ],
        source: 'https://www.anthropic.com/pricing',
      },
      {
        name: 'AI21',
        domain: 'ai21.com',
        url: 'https://www.ai21.com/pricing',
        bestFor: 'Low-cost Jamba models with a 7-day free trial.',
        priceSummary:
          'Jamba Mini $0.20 input and $0.40 output per 1M tokens. Jamba Large $2 and $8 per 1M tokens.',
        strengths: [
          'Jamba Mini is one of the cheapest published input prices on this list.',
          'Free trial includes $10 of credits for seven days with no card.',
          'Pay-as-you-go plan includes unlimited seats.',
        ],
        limits: [
          'No published embedding or rerank pricing on the pricing page.',
          'Custom plans are required for volume discounts and private hosting.',
        ],
        source: 'https://www.ai21.com/pricing',
      },
      {
        name: 'Perplexity',
        domain: 'perplexity.ai',
        url: 'https://docs.perplexity.ai/getting-started/pricing',
        bestFor: 'Cheap embeddings paired with live web search in one account.',
        priceSummary:
          'pplx-embed models cost $0.004 to $0.03 per 1M tokens. Contextualised versions cost $0.008 to $0.05.',
        strengths: [
          'The 0.6B embedding model at $0.004 per 1M tokens is the lowest rate here.',
          'Search API adds ranked web results at $5 per 1,000 requests.',
          'Extracted text length does not change the search price.',
        ],
        limits: [
          'No reranking endpoint, so Cohere Rerank has no direct replacement here.',
          'Embedding dimensions differ from Cohere’s, which forces a re-index.',
        ],
        source: 'https://docs.perplexity.ai/getting-started/pricing',
      },
    ],
    inlineFigure: {
      src: '/images/alternatives/voyage-ai-embedding-pricing.png',
      width: 1440,
      height: 658,
      alt: 'Voyage AI pricing page text embedding table listing voyage-4 at $0.06 per million tokens, voyage-4-large at $0.12 and 200 million free tokens for every account',
      caption:
        'Voyage AI’s text embedding table on 29 October 2026. The note above it says the first 200 million tokens are free for every account on the voyage-4 family; the same page documents a 33 percent discount for the batch API.',
      sourceLabel: 'docs.voyageai.com/docs/pricing',
      sourceUrl: 'https://docs.voyageai.com/docs/pricing',
    },
    sections: [
      {
        heading: 'Why do teams look for Cohere alternatives?',
        paragraphs: [
          'The first reason is pricing transparency. A developer who wants to estimate next month’s bill cannot do it from Cohere’s pricing page alone. North and Compass require a call, and current Command API rates are not listed there.',
          'The second is commitment. Model Vault is sold per instance hour or per month, with a $2,000 monthly floor for the smallest Embed configuration. That suits steady production load and punishes experimentation.',
          'The third is trial restrictions. Cohere’s own FAQ says trial keys are rate limited and may not be used for production or commercial purposes. Teams that prototype on a trial key must move to a production key before launch.',
          'The fourth is model fit. Command models are strong at retrieval-augmented generation and enterprise search, but teams building coding agents often prefer a different family entirely.',
        ],
      },
      {
        heading: 'Embeddings and reranking: the real price gap',
        paragraphs: [
          'Cohere’s Model Vault lists Embed 5 at $3.00 per hour for a small instance, or $2,000 per month. Voyage AI lists voyage-4 at $0.06 per million tokens, with the first 200 million tokens free. Those units are not directly comparable, but the difference in commitment is obvious.',
          'For a team indexing ten million tokens, Voyage’s published rate implies a bill of $0.60 once the free allowance is used. A dedicated instance costs $2,000 per month whether you use it or not. Self-serve token pricing wins for bursty workloads, and dedicated instances win for steady high volume with strict isolation.',
          'Reranking follows the same pattern. Voyage rerank-3 costs $0.05 per million tokens and the first 200 million are free. Cohere’s Rerank 5 is sold as a $4.00 hourly instance or $2,500 monthly. Again, the choice depends on utilisation, not on a single headline number.',
        ],
      },
      {
        heading: 'Language models: what a Command migration costs',
        paragraphs: [
          'Cohere’s FAQ still publishes rates for older Command models. Command is listed at $1.00 input and $2.00 output per million tokens. Command R is $0.50 and $1.50. Command R+ 08-2024 is $2.50 and $10.00. Aya Expanse is $0.50 and $1.50.',
          'Against those rates, OpenAI’s gpt-6.1-terra at $1.00 and $5.00 is more expensive on output and equal on input. AI21’s Jamba Mini at $0.20 and $0.40 is far cheaper. Anthropic’s Sonnet 5.5 at $2.00 and $10.00 sits above the legacy Command R tier.',
          'Cheaper output tokens are not automatically cheaper answers. A model that needs two attempts, or a longer prompt, can cost more than a stronger model that answers once. Measure cost per completed task, not cost per token.',
        ],
      },
      {
        heading: 'What breaks when you switch providers?',
        paragraphs: [
          'Embeddings are not portable. Vectors from different models live in different spaces, so switching means re-indexing the entire corpus. Check dimensions before you migrate: Perplexity’s 0.6B model returns 1024 dimensions and its 4B model returns 2560, while Voyage publishes dimensions per model.',
          'Rerank APIs also differ. Some accept a query and a list of documents, others accept pre-tokenised pairs. Response fields and score ranges are not standardised. Budget a week of integration work even for a small pipeline.',
          'Finally, check rate limits and trial terms. A production key behaves differently from a trial key at every vendor on this list, and the published price usually assumes production access.',
        ],
      },
    ],
    faq: [
      {
        q: 'Is Cohere free to try?',
        a: 'Yes. Cohere creates a trial API key for every new account. Trial calls are free, but the key is rate limited and cannot be used for production or commercial work.',
      },
      {
        q: 'What is the cheapest Cohere alternative for embeddings?',
        a: 'On published rates, Perplexity’s 0.6B embedding model at $0.004 per 1M tokens is the lowest on this page. Voyage AI’s voyage-4-lite is $0.02 per 1M with 200 million free tokens.',
      },
      {
        q: 'Does Cohere publish Command API prices?',
        a: 'The pricing page does not list current Command rates. Its FAQ lists older Command, Command R and Command R+ prices, and North and Compass are quoted through sales.',
      },
      {
        q: 'Can I replace Cohere Rerank directly?',
        a: 'Voyage AI sells reranking at $0.05 per 1M tokens for rerank-3, and the first 200 million tokens are free. The API shape differs, so plan for integration work rather than a drop-in swap.',
      },
    ],
    methodology: [
      'Cohere’s pricing page was read on 29 October 2026. It lists North and Compass as contact-sales products and prices Model Vault per instance hour and per month. The token rates quoted in this article belong to older Command models and are labelled that way.',
      'Competitor prices were copied from each vendor’s own page in US dollars, per million tokens, unless the page uses a different unit. Free allowances are listed only where the vendor publishes them, such as Voyage AI’s 200 million free tokens.',
      'No embedding quality, rerank accuracy or latency test was run for this article. Embedding spaces are not interchangeable, so a cheaper vendor is not automatically a drop-in replacement. Nothing here is paid placement, and no vendor reviewed the page.',
    ],
    sources: [
      { label: 'Cohere pricing', url: 'https://cohere.com/pricing', accessed: ACCESSED },
      { label: 'Voyage AI pricing', url: 'https://docs.voyageai.com/docs/pricing', accessed: ACCESSED },
      { label: 'OpenAI API pricing', url: 'https://platform.openai.com/docs/pricing', accessed: ACCESSED },
      { label: 'Anthropic API pricing', url: 'https://www.anthropic.com/pricing', accessed: ACCESSED },
      { label: 'AI21 pricing', url: 'https://www.ai21.com/pricing', accessed: ACCESSED },
      {
        label: 'Perplexity API pricing',
        url: 'https://docs.perplexity.ai/getting-started/pricing',
        accessed: ACCESSED,
      },
    ],
    related: [
      { label: 'Tavily alternatives compared', href: '/alternatives/tavily' },
      { label: 'Perplexity API alternatives', href: '/alternatives/perplexity-api' },
      { label: 'Groq review', href: '/tools/groq' },
      { label: 'AI guides and pricing', href: '/guides' },
    ],
  },

  chatgpt: {
    slug: 'chatgpt',
    name: 'ChatGPT',
    domain: 'chatgpt.com',
    metaTitle: 'ChatGPT Alternatives 2026: 5 Rivals and Their Published Prices',
    metaDescription:
      'Five ChatGPT alternatives priced from vendor pages: Claude, Google Gemini, Perplexity, Grok and Mistral, with dated screenshots and sources.',
    h1: 'ChatGPT Alternatives: Five Assistants Compared on Published Prices',
    standfirst:
      'Every price below was read from the vendor’s own pricing page on 7 November 2026. Where a vendor sells only through a quote, this page says so instead of inventing a number.',
    checkedDate: '7 November 2026',
    publishedIso: '2026-11-07',
    hero: {
      src: '/images/alternatives/chatgpt-alternatives-claude-plans-crop.png',
      width: 1440,
      height: 660,
      alt: 'Claude pricing page cropped to four individual plan cards: Free at $0, Pro at $17 per month with annual billing, Max at $100 per month and Ultra at $200 per month',
      caption:
        'Claude’s individual plans on claude.com/pricing, captured 7 November 2026 and cropped to the plan cards. Pro is $17 per month on annual billing ($200 up front) or $20 billed monthly. Max is $100 per month and Ultra is $200. Claude is the first alternative in the table below.',
      sourceLabel: 'claude.com/pricing',
      sourceUrl: 'https://claude.com/pricing',
    },
    intro: [
      'ChatGPT now sells four personal plans. Free costs $0, Go costs $8 per month, Plus costs $20 per month, and Pro starts at $100 per month. OpenAI lists Pro as “From $100” because buyers choose one of three usage tiers. Each price is per user, per month, as printed on chatgpt.com/pricing.',
      'The rivals are not arranged the same way. Grok publishes five personal tiers between $0 and $200. Claude publishes four between $0 and $200. Perplexity sells two paid plans, both quoted with annual billing. Google folds its AI plans into Google One storage subscriptions, and Mistral leads with an agent called Vibe.',
      'That makes a straight price comparison misleading. A $20 plan can include a terabyte of storage, an API credit allowance, or nothing but chat. This page puts the five ladders side by side, states which unit each vendor uses, and leaves blank anything a vendor does not publish.',
    ],
    baselineHeading: 'What ChatGPT charges today',
    baselineNote:
      'Taken from chatgpt.com/pricing on 7 November 2026. Pro is listed as “From $100 per month” because OpenAI offers three usage tiers. Business and Enterprise plans sit on a separate tab of the pricing page and are not quoted here.',
    baseline: [
      {
        vendor: 'ChatGPT',
        plan: 'Free',
        price: '$0 per month',
        detail:
          'Unlimited text chats with GPT-6, subject to abuse guardrails. Web, iOS and Android apps with unlimited chat history.',
      },
      {
        vendor: 'ChatGPT',
        plan: 'Go',
        price: '$8 per month',
        detail:
          'Everything in Free plus more messages with tools. OpenAI’s own note says this plan may include ads.',
      },
      {
        vendor: 'ChatGPT',
        plan: 'Plus',
        price: '$20 per month',
        detail:
          'Adds advanced reasoning models, expanded memory and context, projects, scheduled tasks, custom GPTs and expanded Codex usage.',
      },
      {
        vendor: 'ChatGPT',
        plan: 'Pro',
        price: 'From $100 per month',
        detail:
          'A choice of three usage tiers, Pro reasoning on GPT-6 Astra, longer Codex and Work sessions, and up to $500 in monthly API credits.',
      },
    ],
    baselineSource: 'https://chatgpt.com/pricing/',
    videos: [
      {
        id: 'qan82QT8Ql4',
        title: 'Gemini vs. ChatGPT vs. Claude vs. Grok vs. Perplexity! (The Best Way To Use Each One)',
        channel: 'Paul J Lipsky',
        thumbnail: '/images/alternatives/yt-qan82QT8Ql4.jpg',
      },
      {
        id: 'nvX2ML8IPwg',
        title: 'Claude vs ChatGPT vs Gemini vs Perplexity: The BEST AI for Research?',
        channel: 'Andy Stapleton',
        thumbnail: '/images/alternatives/yt-nvX2ML8IPwg.jpg',
      },
    ],
    videosIntro:
      'Two public videos that put ChatGPT against the assistants on this page. The player only loads from YouTube once you press play, so nothing is fetched from YouTube while you read.',
    comparisonHeading: 'Five alternatives and their published prices',
    comparisonIntro:
      'Each card summarises the vendor’s own plan ladder as it appeared on 7 November 2026. Prices are in US dollars and exclude tax unless the vendor says otherwise.',
    competitors: [
      {
        name: 'Claude',
        domain: 'claude.com',
        url: 'https://claude.com/pricing',
        bestFor: 'Long writing and coding sessions, with four paid tiers from $17 to $200 a month.',
        priceSummary:
          'Free $0. Pro $17/mo with annual billing ($200 up front) or $20 monthly. Max $100/mo. Ultra $200/mo.',
        strengths: [
          'Pro costs $17 per month on annual billing, $3 below ChatGPT Plus.',
          'Max includes $100 a month in API credits; Ultra doubles that to $200.',
          'The free plan covers chat, web search, file creation, code, memory and Artifacts.',
        ],
        limits: [
          'Usage limits apply per five-hour and weekly window on every tier.',
          'Ultra costs ten times Pro and is aimed at the longest tasks.',
        ],
        source: 'https://claude.com/pricing',
      },
      {
        name: 'Google Gemini',
        domain: 'gemini.google.com',
        url: 'https://one.google.com/about/plans',
        bestFor:
          'Anyone already paying for Google storage who wants Gemini inside Gmail, Docs and the Gemini app.',
        priceSummary:
          'Google AI Plus $9.99/mo with 2 TB. Google AI Pro $19.99/mo with 5 TB. Annual billing saves up to 16%.',
        strengths: [
          'Google AI Plus is the cheapest paid AI tier on this page at $9.99 a month.',
          'Storage can be shared with up to five other people on either plan.',
          'AI Pro bundles YouTube Premium Lite and Google Home Premium Standard.',
        ],
        limits: [
          'The AI plans are sold as Google One storage subscriptions, not as standalone chatbots.',
          'The $1.99 Basic plan adds 100 GB of storage and no AI features.',
        ],
        source: 'https://one.google.com/about/plans',
      },
      {
        name: 'Perplexity',
        domain: 'perplexity.ai',
        url: 'https://www.perplexity.ai/pro',
        bestFor: 'Research with cited sources rather than open-ended chat.',
        priceSummary:
          'Pro $17/mo when billed annually. Max $167/mo when billed annually. A free tier is listed but not priced on the page.',
        strengths: [
          'Pro is $17 a month on annual billing, $3 below ChatGPT Plus.',
          'Pro adds deep research and access to several top third-party models.',
          'Max raises the monthly credit allowance to 10,000 plus 35,000 bonus credits.',
        ],
        limits: [
          'Both paid prices shown require annual billing; no monthly rate appeared on the page.',
          'Max at $167 a month is the most expensive research-focused plan here.',
        ],
        source: 'https://www.perplexity.ai/pro',
      },
      {
        name: 'Grok',
        domain: 'grok.com',
        url: 'https://x.ai/pricing',
        bestFor: 'X users who want chat, image and video generation bundled with X features.',
        priceSummary:
          'Free $0. Plus $8/mo. Premium $30/mo. Super $100/mo. Ultra $200/mo. Teams from $30/user/mo.',
        strengths: [
          'Plus matches ChatGPT Go at $8 a month and adds Grok API access and Cursor.',
          'Premium adds 4x Plus usage, image and video generation, code hosting and cloud agents.',
          'Ultra offers 50x the Plus usage pool for $200 a month.',
        ],
        limits: [
          'Five consumer tiers make the ladder harder to compare than ChatGPT’s four.',
          'Third-party models used through Cursor are billed separately.',
        ],
        source: 'https://x.ai/pricing',
      },
      {
        name: 'Mistral',
        domain: 'mistral.ai',
        url: 'https://mistral.ai/pricing',
        bestFor: 'European buyers who want open-weight models and a low-cost agent plan.',
        priceSummary:
          'Free $0. Pro $14.99/mo, or $5.99 for verified students. Team $24.99/user/mo. Enterprise by quote.',
        strengths: [
          'Pro at $14.99 undercuts ChatGPT Plus by $5.01 a month.',
          'The pricing FAQ lists a $5.99 monthly rate for verified students.',
          'The FAQ states that open-weight models can be self-hosted by customers.',
        ],
        limits: [
          'Paid plans are described around Vibe, Mistral’s agent, rather than a plain chat product.',
          'Prices are marked as excluding taxes, and the Team plan is billed per user.',
        ],
        source: 'https://mistral.ai/pricing',
      },
    ],
    inlineFigure: {
      src: '/images/alternatives/chatgpt-alternatives-mistral-plans.png',
      width: 1440,
      height: 900,
      alt: 'Mistral pricing page in US dollars showing four plan cards: Free, Pro at $14.99 per month, Team at $24.99 per user per month and Enterprise by quote',
      caption:
        'Mistral’s plan cards on mistral.ai/pricing, captured 7 November 2026 in US dollars. Pro is $14.99 per month excluding taxes, Team is $24.99 per user per month, and Enterprise is sold through a quote. The page’s FAQ lists a $5.99 student rate for Pro.',
      sourceLabel: 'mistral.ai/pricing',
      sourceUrl: 'https://mistral.ai/pricing',
    },
    sections: [
      {
        heading: 'Why do people look for ChatGPT alternatives?',
        paragraphs: [
          'The first reason is advertising. OpenAI’s pricing page states that the $8 Go plan may include ads. None of the five alternative pricing pages shown here mentions ads inside a paid chat product; Grok’s ad reductions apply to the X timeline. That distinction matters to anyone who uses an assistant for work or study.',
          'The second is the shape of the price ladder. ChatGPT jumps from $20 to a $100 starting point. Claude fills the gap with Max at $100 and then Ultra at $200. Grok spreads five tiers across the same range, and Google starts at $9.99. A buyer with a $10 budget has more options outside ChatGPT.',
          'The third is bundling. Google AI plans carry 2 TB or 5 TB of shared storage. Grok bundles X Premium features such as a checkmark and reduced ads. Claude attaches API credits to its top tiers. ChatGPT attaches credits only to its personal Pro plan.',
          'The fourth is model choice. Perplexity’s page says subscribers can select between top AI models. ChatGPT routes requests across its own GPT-6 family. Neither approach is better in every case, but researchers often prefer to pick the model themselves.',
        ],
      },
      {
        heading: 'What the cheapest paid tier actually buys',
        paragraphs: [
          'Two plans cost $8 a month: ChatGPT Go and Grok Plus. Go adds more messages with tools and may show ads. Grok Plus adds a shared usage pool, Grok API access, Cursor and X perks. The sticker price is identical, and the contents are not.',
          'Between $9.99 and $20 the field widens. Google AI Plus costs $9.99 with 2 TB of storage. Mistral Pro costs $14.99 and includes $25.50 a month in API credits. Claude Pro and Perplexity Pro both cost $17 on annual billing, while ChatGPT Plus costs $20.',
          'Claude’s annual price deserves a closer look. Pro is $17 per month only if you pay $200 up front for a year. Billed monthly, the same plan is $20. Perplexity’s page quoted annual rates for both Pro and Max and showed no monthly figure.',
          'The right comparison is what you already pay for. If you buy Google storage, AI Plus or AI Pro replaces part of that bill. If you write code against an API, Mistral’s credit allowance has real value. If you only chat, the cheapest tier that clears your usage limit is the rational buy.',
        ],
      },
      {
        heading: 'The $100-and-up tier: what changes',
        paragraphs: [
          'At this level the plans stop competing on chat and start competing on capacity. ChatGPT Pro starts at $100 and lets buyers pick one of three usage tiers. It also includes up to $500 a month in API credits, which is the largest credit allowance on this page.',
          'Claude Max costs $100 and includes $100 a month in API credits. Claude Ultra costs $200 and doubles that to $200, while removing the five-hour limit for verified accounts. Grok Super costs $100 and advertises 15 times the Plus usage pool; Grok Ultra costs $200 for 50 times that pool.',
          'Perplexity Max is the odd one out at $167 a month on annual billing. It sells research capacity rather than model access: 10,000 monthly credits, 35,000 bonus credits and what the page calls maximum Computer usage. No API credit allowance is listed for it.',
          'A simple rule applies here. If you chat, buy the cheaper tier and upgrade when you hit limits. If you build, compare the credit allowances, because the $500 allowance on ChatGPT Pro is five times Claude’s Max allowance at the same starting price.',
        ],
      },
      {
        heading: 'What to check before you switch',
        paragraphs: [
          'Check the billing period first. Claude Pro is $17 a month only with a $200 annual payment. Perplexity quoted annual prices for both plans. Google says annual billing saves up to 16 percent. A monthly price and an annual price are not the same number.',
          'Check what the price excludes. Mistral marks its prices as excluding taxes. Grok says its prices exclude applicable taxes and fees such as VAT. Claude says prices do not include applicable tax. Add your local rate before you compare two plans.',
          'Check how usage limits are counted. Claude counts usage in five-hour and weekly windows. Grok multiplies a shared pool, so Premium is four times Plus and Super is fifteen times. ChatGPT Pro offers three tiers without publishing a multiplier on the pricing page.',
          'Finally, assume nothing moves with you. None of the five pricing pages described a way to import ChatGPT history or memory. Export the conversations you need, keep your prompts in a document, and expect a new assistant to start without your old context.',
        ],
      },
    ],
    faq: [
      {
        q: 'What is the cheapest ChatGPT alternative?',
        a: 'Grok Plus costs $8 a month, the same as ChatGPT Go. Google AI Plus costs $9.99, Mistral Pro costs $14.99, and Claude Pro and Perplexity Pro cost $17 a month on annual billing.',
      },
      {
        q: 'Is Claude cheaper than ChatGPT Plus?',
        a: 'Claude Pro is $17 per month when you pay $200 for a year, or $20 when billed monthly. ChatGPT Plus is $20 a month. On annual billing Claude is cheaper; month to month the two cost the same.',
      },
      {
        q: 'Do any of these alternatives have a free plan?',
        a: 'Yes. Claude and Grok both publish a $0 plan, and Mistral lists a Free plan. Perplexity’s page says its paid plans build on a free tier. Google sells its AI features through Google One, where the AI plans start at $9.99.',
      },
      {
        q: 'How much is ChatGPT Pro?',
        a: 'OpenAI lists Pro as “From $100 per month” because buyers choose one of three usage tiers. It includes up to $500 in monthly API credits, longer Codex sessions and Pro reasoning on GPT-6 Astra.',
      },
      {
        q: 'Which alternative gives the most API credits?',
        a: 'ChatGPT Pro lists up to $500 a month, the highest on this page. Claude Ultra includes $200 a month, Claude Max includes $100, and Mistral Pro includes $25.50. Perplexity lists Computer credits rather than an API allowance.',
      },
      {
        q: 'Do these prices include tax?',
        a: 'Mistral and Grok state that their prices exclude taxes, and Claude states that prices do not include applicable tax. Add your local rate before comparing two plans at different list prices.',
      },
    ],
    methodology: [
      'The ChatGPT, Claude, Google One, Perplexity, Grok and Mistral pricing pages were read on 7 November 2026 with no account signed in. Prices are the subscription prices shown for individual buyers in US dollars, and annual-only rates are labelled as such.',
      'OpenAI and xAI block automated page capture, so their plan text was read through a read-only text renderer on the same day. No screenshot from either site appears on this page. The two screenshots shown were captured directly from claude.com/pricing and mistral.ai/pricing on 7 November 2026.',
      'Storage allowances, API credits and bundled subscriptions are quoted exactly as each vendor describes them. Where a vendor sells a plan only through a quote, the page says so and shows no figure. No answer quality, speed or uptime test was run for this article, and no vendor reviewed it.',
    ],
    sources: [
      { label: 'ChatGPT pricing', url: 'https://chatgpt.com/pricing/', accessed: '7 November 2026' },
      { label: 'Claude pricing', url: 'https://claude.com/pricing', accessed: '7 November 2026' },
      {
        label: 'Google One plans and pricing',
        url: 'https://one.google.com/about/plans',
        accessed: '7 November 2026',
      },
      { label: 'Perplexity Pro plans', url: 'https://www.perplexity.ai/pro', accessed: '7 November 2026' },
      { label: 'Grok pricing', url: 'https://x.ai/pricing', accessed: '7 November 2026' },
      { label: 'Mistral pricing', url: 'https://mistral.ai/pricing', accessed: '7 November 2026' },
    ],
    related: [
      { label: 'ChatGPT review', href: '/tools/chatgpt' },
      { label: 'Claude review', href: '/tools/claude-3-5-sonnet' },
      { label: 'Perplexity AI review', href: '/tools/perplexity' },
      { label: 'Grok review', href: '/tools/grok' },
      { label: 'Tavily alternatives compared', href: '/alternatives/tavily' },
    ],
  },
};

export function getAlternativesEntry(slug: string): AlternativesEntry | undefined {
  return ALTERNATIVES_CONTENT[slug];
}

export function getAlternativesSlugs(): string[] {
  return Object.keys(ALTERNATIVES_CONTENT);
}

export function getAllAlternatives(): AlternativesEntry[] {
  return Object.values(ALTERNATIVES_CONTENT);
}
