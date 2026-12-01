export const RUNPOD_ORIGIN = "https://www.runpod.io";

export interface NavDropdownItem {
  title: string;
  description: string;
  href: string;
  featured?: boolean;
}

export const RUNPOD_ANNOUNCEMENTS = [
  {
    text: "B300s are now available on demand on Runpod",
    href: "https://www.runpod.io/pricing",
  },
  {
    text: "Run Inkling 2 Mini on Runpod. Read the guide",
    href: "https://www.runpod.io/blog/inkling-2-mini-on-runpod",
  },
  {
    text: "Run MiniMax H3 image generation on Runpod. Read the guide",
    href: "https://www.runpod.io/blog",
  },
  {
    text: "Run GLM-5.3 on Runpod today",
    href: "https://www.runpod.io/models",
  },
] as const;

export const NAV_PRODUCT_LEFT: NavDropdownItem[] = [
  {
    title: "Pods",
    description: "On-demand GPUs, deployed across 31 global regions.",
    href: `${RUNPOD_ORIGIN}/product/cloud-gpus`,
  },
  {
    title: "Serverless",
    description: "Run API-based AI workloads with serverless GPU endpoints.",
    href: `${RUNPOD_ORIGIN}/product/serverless`,
  },
  {
    title: "Clusters",
    description: "Run multi-node GPU clusters for distributed AI workloads.",
    href: `${RUNPOD_ORIGIN}/product/clusters`,
  },
  {
    title: "Hub",
    description: "Deploy open-source AI models and templates on Runpod.",
    href: `${RUNPOD_ORIGIN}/product/runpod-hub`,
  },
];

export const NAV_PRODUCT_RIGHT: NavDropdownItem = {
  title: "Deployments Models",
  description: "Manage your or our compute from one unified control plane",
  href: `${RUNPOD_ORIGIN}/hybrid-cloud`,
  featured: true,
};

export const NAV_USE_CASES: NavDropdownItem[] = [
  {
    title: "Inference",
    description: "Serve models in real-time with low-latency GPUs.",
    href: `${RUNPOD_ORIGIN}/use-cases/inference`,
  },
  {
    title: "Agents",
    description: "Deploy AI agents that run, react, and scale instantly.",
    href: `${RUNPOD_ORIGIN}/use-cases/agents`,
  },
  {
    title: "Fine-Tuning",
    description: "Train models faster with efficient, scalable compute.",
    href: `${RUNPOD_ORIGIN}/use-cases/fine-tuning`,
  },
  {
    title: "Compute-Heavy Tasks",
    description: "Process massive workloads with zero bottlenecks.",
    href: `${RUNPOD_ORIGIN}/use-cases/compute-heavy-tasks`,
  },
];

export const NAV_RESOURCES: NavDropdownItem[] = [
  {
    title: "Case Studies",
    description: "Loved by leaders. But don’t just take it from us.",
    href: `${RUNPOD_ORIGIN}/case-studies`,
  },
  {
    title: "Articles",
    description: "In-depth perspectives, ideas, and updates from our team.",
    href: `${RUNPOD_ORIGIN}/articles`,
  },
  {
    title: "Reports",
    description: "Data on AI compute, GPU usage, and infrastructure trends.",
    href: `${RUNPOD_ORIGIN}/reports`,
  },
  {
    title: "Press",
    description: "Company news and media coverage.",
    href: `${RUNPOD_ORIGIN}/press`,
  },
  {
    title: "Blog",
    description: "Our team’s insights on building better and scaling smarter.",
    href: `${RUNPOD_ORIGIN}/blog`,
  },
  {
    title: "Model Hub",
    description: "Find a model. Deploy it in minutes.",
    href: `${RUNPOD_ORIGIN}/models`,
  },
];

export const NAV_COMPANY: NavDropdownItem[] = [
  {
    title: "About",
    description: "Redefining cloud compute with speed, scale, and innovation.",
    href: `${RUNPOD_ORIGIN}/about`,
  },
  {
    title: "Partner",
    description: "Bring enterprise-grade GPU infrastructure to your customers.",
    href: `${RUNPOD_ORIGIN}/partners`,
  },
  {
    title: "Careers",
    description: "Join our mission to build the launchpad for AI apps.",
    href: `${RUNPOD_ORIGIN}/careers`,
  },
];

export const WHATS_NEW_POSTS = [
  {
    title: "Runpod Hybrid Cloud: All your AI compute on one control plane",
    date: "December 1, 2026",
    excerpt:
      "Use the Runpod console, CLI, API or MCP server to deploy to the hardware you already own or rent. Burst to Runpod’s cloud when you need more.",
    href: `${RUNPOD_ORIGIN}/blog/runpod-hybrid-cloud`,
    thumb: "/sites/runpod/images/runpod-20hybrid-20cloud.png",
  },
  {
    title:
      "Inkling 2 Mini: Thinking Machines' Open-Weights Agent Model, and How to Run It on Runpod",
    date: "November 25, 2026",
    excerpt:
      "Run Inkling 2 Mini on Runpod with vLLM, SGLang, or llama.cpp. GPU needs from 24GB to 96GB, measured tokens per second, cost per token, and a working API call.",
    href: `${RUNPOD_ORIGIN}/blog/inkling-2-mini-on-runpod`,
    thumb: "/sites/runpod/images/inkling-2-mini-hero-light.avif",
  },
] as const;

export const LIFECYCLE_TABS = [
  {
    id: "pod",
    title: "Launch a GPU pod in seconds.",
    description:
      "Spin up a fully-loaded, GPU-enabled environment in under a minute. From B200s to RTX 4090s, Runpod supports over 30 GPU SKUs.",
    mediaType: "image" as const,
    imageSrc: "/sites/runpod/images/visual-1-p-1080.avif",
    imageAlt: "Runpod console GPU pod launch visual",
  },
  {
    id: "global",
    title: "Deploy globally with a few clicks.",
    description:
      "Run workloads across 31 global regions worldwide, with low-latency performance and global reliability.",
    mediaType: "lottie" as const,
    lottieSrc: "/sites/runpod/lottie/globe.json",
    imageAlt: "Global 31-region Runpod deployment globe",
  },
  {
    id: "serverless",
    title: "Scale on autopilot with Serverless.",
    description:
      "From 0 to thousands of compute workers, adapting to your workload in real time, only paying for what you use.",
    mediaType: "image" as const,
    imageSrc: "/sites/runpod/images/zero-to-production-comp.avif",
    imageAlt: "Zero to production workflow diagram",
  },
] as const;

export const TIMELINE_STEPS = [
  {
    title: "Spin up",
    description:
      "GPU environment in under 30 seconds. 30+ GPU SKUs, 31 global regions.",
    image: "/sites/runpod/images/spinup.webp",
    alt: "GPU environment launch workflow illustration",
  },
  {
    title: "Build",
    description:
      "Train models, fine-tune, process data. Your containers, your framework, your code.",
    image: "/sites/runpod/images/build.svg",
    alt: "AI model training workflow illustration",
  },
  {
    title: "Deploy",
    description:
      "Write your handler. Push to Serverless. Live inference endpoint, auto-scaling, zero idle cost.",
    image: "/sites/runpod/images/iterate.avif",
    alt: "Serverless endpoint deployment workflow illustration",
  },
  {
    title: "Scale",
    description: "0 to hundreds of concurrent workers in under 250ms.",
    image: "/sites/runpod/images/deploy.webp",
    alt: "Scaling workers workflow illustration",
  },
] as const;

export const PLATFORM_BENEFITS = [
  {
    id: "uptime",
    title: "Enterprise grade uptime.",
    description:
      "Runpod handles failovers, ensuring your workloads run smoothly, even when resources don’t.",
  },
  {
    id: "orchestration",
    title: "Managed orchestration.",
    description:
      "Runpod Serverless queues requests and assigns each to a worker, so you don't have to build orchestration.",
  },
  {
    id: "logs",
    title: "Real-time logs.",
    description:
      "Get real-time logs, monitoring, and metrics with no custom frameworks required.",
  },
] as const;

export const SERVERLESS_FEATURES = [
  {
    title: "Autoscale in seconds",
    description: "0 to thousands of workers. Automatically. No config files.",
    cta: "Learn about autoscaling",
    href: `${RUNPOD_ORIGIN}/product/serverless`,
    image: "/sites/runpod/images/autoscale.avif",
    alt: "Autoscaling configuration visual",
    imageSide: "left" as const,
  },
  {
    title: "Sub-200ms cold starts",
    description: "FlashBoot eliminates warm-up engineering. Sub-200ms.",
    cta: "Discover FlashBoot",
    href: `${RUNPOD_ORIGIN}/product/serverless`,
    image: "/sites/runpod/images/flashboot-p-1080.avif",
    alt: "FlashBoot serverless settings visual",
    imageSide: "right" as const,
  },
  {
    title: "Zero idle cost",
    description: "Your endpoint costs nothing when it's not running.",
    cta: "Learn about serverless pricing",
    href: `${RUNPOD_ORIGIN}/product/serverless`,
    image: "/sites/runpod/images/always-on-p-1080.avif",
    alt: "Always-on worker setting visual",
    imageSide: "left" as const,
  },
  {
    title: "Persistent network storage",
    description: "Full AI pipelines, no egress fees.",
    cta: "Learn about network storage",
    href: `${RUNPOD_ORIGIN}/product/serverless`,
    image: "/sites/runpod/images/storage-p-1080.avif",
    alt: "Persistent network storage illustration",
    imageSide: "right" as const,
  },
] as const;

export interface CaseStudyItem {
  id: string;
  partner: string;
  quote: string;
  href: string;
  cover: string;
  coverAlt: string;
  logo: string;
  videoUrl?: string;
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    id: "rendair",
    partner: "Rendair AI",
    quote:
      "\"We didn't seriously evaluate other alternatives before committing to Runpod. We found their approach interesting from the beginning, particularly the ease of integration, and we haven't had a reason to switch since.\"",
    href: `${RUNPOD_ORIGIN}/case-studies/how-rendair-cut-client-render-approvals-from-three-months-to-one`,
    cover:
      "/sites/runpod/case-studies/screenshot-2026-09-01-at-10.17.13-am-p-500.avif",
    coverAlt: "How Rendair scaled to 13M AI-generated images on Runpod",
    logo: "/sites/runpod/logos/untitled-design-8--p-500.avif",
  },
  {
    id: "nodalview",
    partner: "Nodalview",
    quote:
      '"AWS is very reliable and has everything we need, but it is way more expensive than Runpod. With Runpod, we can choose the right card for the job."',
    href: `${RUNPOD_ORIGIN}/case-studies/how-nodalview-chose-what-to-move`,
    cover:
      "/sites/runpod/case-studies/screenshot-2026-09-22-at-12.08.13-pm-p-500.avif",
    coverAlt: "How Nodalview chose what to move",
    logo: "/sites/runpod/logos/nodalview-logo-negative_nodalview-logo-positive-black-1--p-500.avif",
  },
  {
    id: "krnl",
    partner: "KRNL",
    quote:
      '"We could stop worrying about infrastructure and go back to building. That’s the real win.”',
    href: `${RUNPOD_ORIGIN}/case-studies/krnl-runpod-case-study`,
    cover: "/sites/runpod/case-studies/krnl_cover.avif",
    coverAlt:
      "How KRNL AI scaled to 10K+ concurrent users while cutting infra costs 65%.",
    logo: "/sites/runpod/logos/krnl.svg",
  },
  {
    id: "coframe",
    partner: "Coframe",
    quote:
      "“The main value proposition for us was the flexibility Runpod offered. We were able to scale up effortlessly to meet the demand at launch.”",
    href: `${RUNPOD_ORIGIN}/case-studies/coframe-runpod-case-study`,
    cover: "/sites/runpod/case-studies/coframe_cover.avif",
    coverAlt:
      "How Coframe scaled to 100s of GPUs instantly to handle a viral Product Hunt launch.",
    logo: "/sites/runpod/logos/coframe.svg",
  },
  {
    id: "glamlabs",
    partner: "Glam AI",
    quote:
      '"After migration, we were able to cut down our server costs from thousands of dollars per day to only hundreds."',
    href: `${RUNPOD_ORIGIN}/case-studies/glamlabs-runpod-training-case-study`,
    cover: "/sites/runpod/case-studies/glamai_cover.avif",
    coverAlt: "How Glam Labs Powers Viral AI Video Effects with Runpod",
    logo: "/sites/runpod/logos/glam_ai.svg",
  },
  {
    id: "segmind",
    partner: "Segmind",
    quote:
      "Runpod’s scalable GPU infrastructure gave us the flexibility we needed to match customer traffic and model complexity, without overpaying for idle resources.",
    href: `${RUNPOD_ORIGIN}/case-studies/how-segmind-scaled-genai-workloads-10x-without-scaling-costs`,
    cover: "/sites/runpod/case-studies/segmind_cover.avif",
    coverAlt: "How Segmind Scaled GenAI Workloads 10x Without Scaling Costs",
    logo: "/sites/runpod/logos/segmind.svg",
  },
  {
    id: "faceless",
    partner: "faceless.video",
    quote:
      '"Runpod is easily one of the most scalable tools that we use in our infrastructure."',
    href: `${RUNPOD_ORIGIN}/case-studies/how-faceless-video-bootstrapped-to-1m-arr`,
    cover: "/sites/runpod/case-studies/artist-photo-4-p-500.avif",
    coverAlt: "How Faceless.video bootstrapped to $1M+ ARR",
    logo: "/sites/runpod/logos/faceless.video-1-.avif",
  },
  {
    id: "bottodao",
    partner: "BottoDAO",
    quote:
      "\"What's happened is, moving to Runpod, Botto has a better GPU, better graphic models and better resources, but it also costs less. That's something I didn't expect we were going to have.\"",
    href: `${RUNPOD_ORIGIN}/case-studies/how-bottodao-cut-its-ai-art-engines-costs-by-73`,
    cover: "/sites/runpod/case-studies/download.avif",
    coverAlt: "How BottoDAO Cut Its AI Art Engine's Costs by 73%",
    logo: "/sites/runpod/logos/untitled-design.svg",
  },
  {
    id: "osf",
    partner: "Open Source Films",
    quote:
      "\"You guys have genuinely changed the scope of what we've been able to attempt.\"",
    href: `${RUNPOD_ORIGIN}/case-studies/how-open-source-films-built-an-open-source-vfx-and-agentic-development-pipeline-on-runpod`,
    cover:
      "/sites/runpod/case-studies/screenshot-202026-09-18-20at-208.13.41-e2-80-afam.avif",
    coverAlt:
      "How Open Source Films built an open-source VFX and agentic development pipeline on Runpod",
    logo: "/sites/runpod/logos/osf_logo2_03.avif",
  },
  {
    id: "tool",
    partner: "TOOL",
    quote:
      "\"All of these projects, the renders for AMD, the Coca-Cola builds, that has to do with scalability. If we can't scale, we can't deliver. Runpod makes that possible.\"",
    href: `${RUNPOD_ORIGIN}/case-studies/how-tool-scales-big-ai-ideas-on-runpod`,
    cover: "/sites/runpod/case-studies/tool-amd-ces-mountaintop.avif",
    coverAlt: "How TOOL Scales Big AI Ideas on Runpod",
    logo: "/sites/runpod/logos/logo-tool.avif",
    videoUrl: "https://media.getrunpod.io/latest/magic-studios-video.mp4",
  },
  {
    id: "aneta",
    partner: "Aneta",
    quote:
      "\"Runpod has changed the way we ship because we no longer have to wonder if we have access to GPUs. We've saved probably 90% on our infrastructure bill, mainly because we can use bursty compute whenever we need it.\"",
    href: `${RUNPOD_ORIGIN}/case-studies/aneta-runpod-case-study`,
    cover: "/sites/runpod/case-studies/aneta_cover.avif",
    coverAlt: "How Aneta Handles Bursty GPU Workloads Without Overcommitting",
    logo: "/sites/runpod/logos/aneta.svg",
    videoUrl: "https://media.getrunpod.io/latest/aneta-video-1.mp4",
  },
  {
    id: "gendo",
    partner: "Gendo",
    quote:
      '"Runpod has allowed the team to focus more on the features that are core to our product and that are within our skill set, rather than spending time focusing on infrastructure, which can sometimes be a bit of a distraction.”',
    href: `${RUNPOD_ORIGIN}/case-studies/gendo-runpod-case-study`,
    cover: "/sites/runpod/case-studies/gendo_cover.avif",
    coverAlt: "How Gendo uses Runpod Serverless for Architectural Visualization",
    logo: "/sites/runpod/logos/gendo.svg",
    videoUrl: "https://media.getrunpod.io/latest/gendo-video.mp4",
  },
  {
    id: "civitai",
    partner: "Civit AI",
    quote:
      '"Runpod helped us scale the part of our platform that drives creation. That’s what fuels the rest, image generation, sharing, remixing. It starts with training."',
    href: `${RUNPOD_ORIGIN}/case-studies/civitai-runpod-case-study`,
    cover: "/sites/runpod/case-studies/civit_ai_cover.avif",
    coverAlt: "How Civitai Trains 800K Monthly LoRAs in Production on Runpod",
    logo: "/sites/runpod/logos/civitai.svg",
  },
  {
    id: "scatterlab",
    partner: "Scatter Lab",
    quote:
      '"Runpod allowed us to reliably handle scaling from zero to over 1,000 requests per second in our live application."',
    href: `${RUNPOD_ORIGIN}/case-studies/how-scatterlab-powers-1-000-rps-with-runpod`,
    cover: "/sites/runpod/case-studies/scatter-lab-cover.avif",
    coverAlt:
      "How Scatter Lab Powers 1,000+ Inference Requests per Second with Runpod",
    logo: "/sites/runpod/logos/scaller_lab.svg",
    videoUrl: "https://media.getrunpod.io/latest/scatter-lab-video.mp4",
  },
  {
    id: "instaheadshots",
    partner: "InstaHeadshots",
    quote:
      '"Runpod has allowed us to focus entirely on growth and product development without us having to worry about the GPU infrastructure at all."',
    href: `${RUNPOD_ORIGIN}/case-studies/instaheadshots-case-study-serverless`,
    cover: "/sites/runpod/case-studies/instaheadshots_cover.avif",
    coverAlt: "How InstaHeadshots Scales AI-Generated Portraits with Runpod",
    logo: "/sites/runpod/logos/instaheadshots.svg",
  },
];

export const ENTERPRISE_PILLARS = [
  {
    title: "99.9% Uptime",
    description:
      "Run critical workloads with confidence, backed by industry-leading reliability.",
    image: "/sites/runpod/images/uptime.webp",
    alt: "Reliability and uptime illustration",
  },
  {
    title: "Secure by default",
    description:
      "Independently audited SOC 2 Type II compliance for end-to-end data protection.",
    image: "/sites/runpod/images/secure.webp",
    alt: "Security and compliance illustration",
  },
  {
    title: "Scale to thousands of GPUs",
    description:
      "Adapt instantly to demand with infrastructure that grows with you.",
    image: "/sites/runpod/images/scale.webp",
    alt: "Scalable global infrastructure illustration",
  },
] as const;

export const HOMEPAGE_FAQS = [
  {
    question: "What GPU infrastructure does Runpod offer for AI workloads?",
    answer:
      "Runpod offers three primary infrastructure products: Serverless (autoscaling GPU endpoints that scale to zero when idle), Pods (GPU instances for persistent compute and development, available as Reserved (guaranteed) or Spot (interruptible, lower price)), and Clusters (multi-GPU distributed compute for training and large-batch inference). All run on the same GPU catalog, including H100 80GB HBM3, H100 NVL, A100, L40S, and more, accessible on demand with no contracts or minimum commitments.",
    links: [
      { label: "Serverless", href: `${RUNPOD_ORIGIN}/product/serverless` },
      { label: "Pods", href: `${RUNPOD_ORIGIN}/product/cloud-gpus` },
      { label: "Clusters", href: `${RUNPOD_ORIGIN}/product/clusters` },
      { label: "See pricing", href: `${RUNPOD_ORIGIN}/pricing` },
    ],
  },
  {
    question:
      "What is AI Infrastructure as a Service (IaaS), and how does it compare to building your own?",
    answer:
      "AI Infrastructure as a Service (IaaS) provides on-demand, cloud-based access to GPUs, networking, and storage, allowing you to rent infrastructure by the hour or second instead of purchasing and operating hardware. Building your own infrastructure offers full control and can reduce long-term costs at very high utilization, but requires significant upfront investment, procurement time, and operational expertise. AI IaaS platforms like Runpod enable teams to deploy workloads in minutes, scale infrastructure up or down based on demand, and avoid long-term hardware commitments as GPU technology evolves.",
    links: [{ label: "View GPU pricing", href: `${RUNPOD_ORIGIN}/pricing` }],
  },
  {
    question:
      "What is AI agent infrastructure and how does Runpod support it?",
    answer:
      "AI agent infrastructure is the compute, storage, and networking foundation that AI agents use to execute tasks, call external tools, maintain memory, and scale. Runpod supports AI agents with Serverless endpoints for low-latency inference, persistent Pods for stateful agents that remain online, and network volumes for sharing memory and model weights across workers. The Runpod skills package also enables Claude Code, Cursor, and other coding agents to deploy and manage Runpod resources directly.",
    links: [
      {
        label: "Network volumes",
        href: "https://docs.runpod.io/storage/network-volumes",
      },
      {
        label: "Runpod skills package",
        href: "https://docs.runpod.io/get-started/agent-skills",
      },
    ],
  },
  {
    question:
      "What are the best AI infrastructure solutions for deploying models at scale?",
    answer:
      "For large-scale inference, Runpod Serverless provides autoscaling GPU endpoints with sub-200ms cold starts powered by FlashBoot and a built-in job queue across 31 global regions. For training and fine-tuning, Clusters support more than 200 simultaneous GPUs connected with InfiniBand. Organizations with compliance requirements can use Secure Cloud for network-isolated environments. Many teams combine Serverless for production inference, Pods for development and AI agent hosting, and Clusters for distributed training workloads.",
    links: [
      { label: "Serverless", href: `${RUNPOD_ORIGIN}/product/serverless` },
      { label: "Clusters", href: `${RUNPOD_ORIGIN}/product/clusters` },
      { label: "Secure Cloud", href: `${RUNPOD_ORIGIN}/product/cloud-gpus` },
    ],
  },
  {
    question: "Is Runpod suitable for production AI infrastructure?",
    answer:
      "Yes. Runpod provides a 99.99% uptime SLA and hosts data across data center partners with certifications including SOC 2, ISO 27001, and HIPAA, depending on location. Secure Cloud offers network isolation for workloads with stricter compliance requirements, and enterprise customers can arrange dedicated capacity and customized agreements. Refer to the Runpod compliance documentation for the latest SLA and certification details.",
    links: [
      {
        label: "runpod.io/legal/compliance",
        href: `${RUNPOD_ORIGIN}/legal/compliance`,
      },
    ],
  },
] as const;

export const SEARCH_DIRECTORY = [
  { title: "Cloud GPUs (Pods)", category: "Product", href: `${RUNPOD_ORIGIN}/product/cloud-gpus` },
  { title: "Serverless GPU Endpoints", category: "Product", href: `${RUNPOD_ORIGIN}/product/serverless` },
  { title: "Instant InfiniBand Clusters", category: "Product", href: `${RUNPOD_ORIGIN}/product/clusters` },
  { title: "Runpod Hub", category: "Product", href: `${RUNPOD_ORIGIN}/product/runpod-hub` },
  { title: "Runpod Hybrid Cloud", category: "Product", href: `${RUNPOD_ORIGIN}/hybrid-cloud` },
  { title: "GPU Cloud Pricing", category: "Pricing", href: `${RUNPOD_ORIGIN}/pricing` },
  { title: "GPU Benchmarks Directory", category: "Resources", href: `${RUNPOD_ORIGIN}/gpu-compare` },
  { title: "Model Hub", category: "Resources", href: `${RUNPOD_ORIGIN}/models` },
  { title: "Enterprise AI Infrastructure", category: "Enterprise", href: `${RUNPOD_ORIGIN}/enterprise` },
  { title: "Fall 2026 State of AI Compute", category: "Report", href: `${RUNPOD_ORIGIN}/reports/fall-2026-state-of-ai-compute` },
  { title: "1M+ Developers on Runpod", category: "Blog", href: `${RUNPOD_ORIGIN}/blog/one-million-developers` },
  { title: "Runpod Startup Program", category: "Programs", href: `${RUNPOD_ORIGIN}/startup-program` },
] as const;
