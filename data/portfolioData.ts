export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  fullDetails: string[];
  techStack: string[];
  category: 'Full-Stack' | 'Next.js' | 'Backend & System Design';
  liveUrl?: string;
  githubUrl?: string;
  badge?: string;
  image: string;
  featured: boolean;
  architectureHighlights: string[];
}

export interface SkillCategory {
  category: string;
  skills: { name: string; icon?: string; level?: string }[];
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  date: string;
  readTime: string;
  excerpt: string;
  tags: string[];
  content: string;
}

export const PORTFOLIO_DATA = {
  personal: {
    name: "Divyansh Yadav",
    handle: "codewithdevu",
    title: "Full-Stack Software Engineer",
    tagline: "Product-focused Engineer who builds high-performance web apps, async media processing pipelines, and scalable APIs.",
    location: "Ajmer, Rajasthan, India",
    email: "divyanshyadav8302@gmail.com",
    phone: "+91-8302949280",
    status: "🟢 Open for Full-Time, Freelance & Collabs",
    bio: [
      "I am a Full-Stack Software Engineer specializing in building robust, production-grade applications. I focus on high-throughput backend architectures, async processing queues, and crisp frontend experiences.",
      "Currently pursuing B.Sc. in Mathematics while architecting scalable software systems like DivyanshTube (asynchronous video processing with BullMQ & FFmpeg) and Mystery Message (type-safe anonymous messaging platform)."
    ],
    socials: {
      github: "https://github.com/codewithdevu",
      x: "https://x.com/divyansh_devv",
      linkedin: "https://www.linkedin.com/in/divyansh-yadav-08649b322/",
      email: "mailto:divyanshyadav8302@gmail.com"
    },
    stats: [
      { label: "Core Stack", value: "Full-Stack + Next.js 15" },
      { label: "Async Pipelines", value: "BullMQ & Redis" },
      { label: "Video Tech", value: "FFmpeg & HLS" },
      { label: "Math Background", value: "B.Sc. Mathematics" }
    ]
  },

  projects: [
    {
      id: "jheelrakshak",
      title: "JheelRakshak",
      subtitle: "Geo-Tagged Civic-Tech Lake Protection Platform",
      badge: "Top 10 · Google Cloud Hackathon, Udaipur (Dec 20, 2026)",
      description: "Top 10 project at the Google Cloud Event Hackathon in Udaipur (Dec 20, 2026). Built a bilingual (EN/Hindi) civic-tech platform for Udaipur lake stewardship featuring geo-tagged grievance reporting, privacy-first EXIF metadata stripping, an interactive public complaint map, location-based officer routing, and side-by-side before-and-after cleanup verification.",
      fullDetails: [
        "Selected in the Top 10 at the Google Cloud Event Hackathon in Udaipur (Dec 20, 2026).",
        "Built a bilingual (English / हिन्दी) civic-tech platform connecting Udaipur citizens with field officers for transparent lake grievance reporting and cleanup verification.",
        "Implemented geo-tagged reporting with automatic EXIF metadata stripping for reporter privacy while preserving accurate GeoJSON coordinates for ward/zone-based routing.",
        "Engineered an interactive public map powered by MapTiler vector tiles and OpenStreetMap with satellite toggle, lake and status filtering, GPS location lookup, and anonymized live pins.",
        "Designed role-based workflows across citizen reporting, officer action queues, and administrative manual review with real-time notifications and before/after resolution photography.",
        "Integrated Google Identity Services authentication, Cloudinary media delivery, and a live public ledger backed by REST API endpoints."
      ],
      techStack: ["Next.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "Redis (Upstash)", "BullMQ", "Socket.IO", "Leaflet", "MapTiler", "GeoJSON", "Cloudinary", "Google OAuth", "Vercel", "Render"],
      category: "Full-Stack",
      liveUrl: "https://jheelrakshak-frontend.vercel.app/",
      githubUrl: "https://github.com/codewithdevu/jheelrakshak-frontend",
      image: "/jheelrakshak_preview.jpg",
      featured: true,
      architectureHighlights: [
        "Top 10 · Google Cloud Event Hackathon, Udaipur (Dec 20, 2026)",
        "Bilingual (EN / हिन्दी) Civic-Tech UI",
        "Geo-Tagged Reporting with EXIF Stripping",
        "Interactive MapTiler Vector & Satellite Map",
        "Before / After Cleanup Evidence & Live Public Ledger"
      ]
    },
    {
      id: "divyanshtube",
      title: "DivyanshTube",
      subtitle: "Scalable Asynchronous Video Streaming Platform",
      description: "Engineered a high-performance video streaming platform featuring multi-resolution video uploads, background transcoding workers, adaptive HLS playback, and channel analytics.",
      fullDetails: [
        "Engineered a scalable video streaming platform supporting multi-resolution video uploads, adaptive stream playback, and channel interactions.",
        "Architected an asynchronous video processing pipeline utilizing BullMQ and Redis queue workers to handle heavy FFmpeg processing in the background without blocking API threads.",
        "Implemented dynamic video transcoding using FFmpeg to convert raw uploaded videos into adaptive HTTP Live Streaming (HLS) segments (.m3u8 format) for low-latency playback.",
        "Architected a hybrid storage infrastructure utilizing AWS S3 for raw/transcoded video storage and Cloudinary for optimized image assets.",
        "Designed high-performance REST APIs with JWT dual-token (Access/Refresh) authentication, MongoDB Aggregation Pipelines for analytics, and pagination for user feeds."
      ],
      techStack: ["React", "Node.js", "Express", "MongoDB", "Redis", "BullMQ", "AWS S3", "FFmpeg", "HLS"],
      category: "Full-Stack",
      liveUrl: "https://divyansh-tube.vercel.app/",
      githubUrl: "https://github.com/codewithdevu/full-stack-project",
      image: "/divyanshtube_preview.jpg",
      featured: true,
      architectureHighlights: [
        "Asynchronous FFmpeg Queue with BullMQ & Redis",
        "Adaptive HTTP Live Streaming (.m3u8)",
        "MongoDB Aggregation Pipelines for analytics",
        "AWS S3 + Cloudinary Storage Architecture"
      ]
    },
    {
      id: "mystery-message",
      title: "Mystery Message",
      subtitle: "Full-Stack Anonymous Messaging Platform",
      description: "Developed a full-stack anonymous messaging application utilizing Next.js 15 (App Router) and TypeScript for strict end-to-end type safety and automated OTP email delivery pipelines.",
      fullDetails: [
        "Developed a full-stack anonymous messaging application using Next.js 15 (App Router) and TypeScript for strict end-to-end type safety.",
        "Integrated secure credential-based authentication utilizing NextAuth.js paired with custom Mongoose schemas for session persistence.",
        "Engineered automated email verification and OTP delivery pipelines using Resend API and custom serverless API routes.",
        "Implemented robust request validation using Zod schemas on both client and server sides to protect backend routes from malformed payloads.",
        "Built a responsive dashboard UI with Shadcn UI and Tailwind CSS, featuring real-time message toggling and dynamic toast notifications."
      ],
      techStack: ["Next.js 15", "TypeScript", "NextAuth.js", "MongoDB", "Tailwind CSS", "Shadcn UI", "Zod", "Resend API"],
      category: "Next.js",
      liveUrl: "https://mystery-message-chi-tan.vercel.app/",
      githubUrl: "https://github.com/codewithdevu/Mystery-Message",
      image: "/mysterymessage_preview.jpg",
      featured: true,
      architectureHighlights: [
        "Next.js 15 App Router + Server Actions",
        "Strict End-to-End TypeScript + Zod Validation",
        "Resend API Serverless OTP Pipeline",
        "Real-time Toggleable Anonymous Inbox"
      ]
    }
  ] as Project[],

  skills: [
    {
      category: "Languages",
      skills: [
        { name: "JavaScript (ES6+)" },
        { name: "TypeScript" },
        { name: "Python" }
      ]
    },
    {
      category: "Frontend",
      skills: [
        { name: "React.js" },
        { name: "Next.js 15 (App Router)" },
        { name: "Redux Toolkit" },
        { name: "Tailwind CSS" },
        { name: "Shadcn UI" },
        { name: "HTML5" },
        { name: "CSS3" }
      ]
    },
    {
      category: "Backend & APIs",
      skills: [
        { name: "Node.js" },
        { name: "Express.js" },
        { name: "RESTful APIs" },
        { name: "JWT Authentication" },
        { name: "NextAuth.js" },
        { name: "Zod Validation" }
      ]
    },
    {
      category: "Databases & Caching",
      skills: [
        { name: "MongoDB" },
        { name: "Mongoose (Aggregation Pipelines)" },
        { name: "Redis" }
      ]
    },
    {
      category: "DevOps, Cloud & Streaming",
      skills: [
        { name: "Docker" },
        { name: "AWS S3" },
        { name: "BullMQ (Async Queues)" },
        { name: "Video Transcoding (FFmpeg, HLS)" },
        { name: "Cloudinary" }
      ]
    },
    {
      category: "Tools & Platforms",
      skills: [
        { name: "Git" },
        { name: "GitHub" },
        { name: "Postman" },
        { name: "VS Code" },
        { name: "Linux / Bash" },
        { name: "Vercel" },
        { name: "Render" },
        { name: "Resend API" }
      ]
    }
  ] as SkillCategory[],

  blogs: [] as BlogPost[]
};
