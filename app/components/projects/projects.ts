import {
  SiDocker,
  SiNodedotjs,
  SiPostgresql,
  SiTypescript,
  SiExpress,
  SiReact,
  SiPrisma,
  SiZod,
  SiShadcnui,
  SiMysql,
  SiCloudinary,
  SiGooglegemini,
  SiHono,
  SiJavascript,
  SiReactquery,
  SiSqlite,
  SiKnexdotjs,
  SiNextdotjs,
  SiNestjs,
  SiSocketdotio,
  SiRedis,
  SiCloudflare,
  SiExcalidraw,
  SiRabbitmq,
  SiVite,
  SiTailwindcss,
  SiNginx,
  SiSwagger,
  SiJest,
  SiGithubactions,
  SiMongodb,
  SiVitest,
  SiJsonwebtokens,
} from "react-icons/si";
import { Rocket, Shield, Workflow } from "lucide-react";
import type { SkillCategory } from "../home/skills";

export type Tech = {
  name: string;
  icon: React.ElementType;
};

export type Screenshot = {
  src: string;
  /** What the screen shows, for screen readers and search */
  alt: string;
  /** One plain-English line shown under the image */
  caption: string;
};

/** One area of the product: what it lets people do, shown with one screen as proof */
export type FeatureGroup = {
  title: string;
  points: string[];
  /** Still image; shown when there is no clip, and linked from the clip when it matches */
  shot?: Screenshot;
  /** Short clip of the area in use; shown instead of the still when present */
  video?: { mp4: string; webm?: string; poster: string; caption: string };
};

export type ProjectMedia = {
  /** Short muted, looping walkthrough of one real workflow */
  video?: { mp4: string; webm?: string; poster: string; caption: string };
  screenshots?: Screenshot[];
  /** Grouped feature list with a screen per group; shown instead of the plain gallery */
  features?: FeatureGroup[];
  /** Shown under the media, e.g. that the data is made up */
  note?: string;
};

export type Project = {
  id: number;
  title: string;
  /** URL segment for /projects/<slug> */
  slug: string;
  /** The kind of work the project is mostly about; sets its colour */
  area: SkillCategory;
  status: string;
  /** One plain-English sentence for non-technical readers */
  summary: string;
  /** Short result or highlight shown under the summary */
  impact: string;
  /** What it does for the people using it, in business terms; replaces `impact` on the home page */
  outcome?: string;
  /** Shown in "Selected projects" on the home page */
  featured?: boolean;
  description: string;
  tech: Tech[];
  date: string;
  demo?: string;
  demoCredentials?: {
    username: string;
    password: string;
  };
  repositories?: { label: string; url: string }[];
  media?: ProjectMedia;
};

export const projects: Project[] = [
  {
    id: 8,
    title: "Multi-Booking Engine",
    slug: "multi-booking-engine",
    area: "api",
    featured: true,
    summary:
      "Books a hotel and a flight together as one trip, and safely undoes every step if any part fails.",
    impact: "Automatic retries and rollback when a step fails",
    outcome: "Customers are never charged for a trip that didn't fully book",
    status: "Stable",
    description:
      "A distributed orchestration engine for multi-product bookings (hotel + flight). Each booking becomes a staged execution graph defined in YAML (availability, fraud check, payment, allotment, notification) whose steps are dispatched asynchronously over a RabbitMQ topic exchange to independent agent workers. Step outcomes are written back to PostgreSQL via Prisma for idempotency, failed steps retry through dead-letter queues, and failures trigger Saga-pattern compensations (refunding payment, releasing seats and rooms) or partial-booking decisions. Includes a React client that polls live step status, a simulation mode for failures and sold-out items, and Docker images deployed on Dokploy.",
    tech: [
      { name: "NestJS", icon: SiNestjs },
      { name: "RabbitMQ", icon: SiRabbitmq },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "TypeScript", icon: SiTypescript },
      { name: "React", icon: SiReact },
      { name: "Prisma", icon: SiPrisma },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Vite", icon: SiVite },
      { name: "Tailwind CSS", icon: SiTailwindcss },
      { name: "Docker", icon: SiDocker },
      { name: "Nginx", icon: SiNginx },
      { name: "Dokploy", icon: Rocket },
      { name: "Swagger", icon: SiSwagger },
      { name: "Zod", icon: SiZod },
      { name: "Jest", icon: SiJest },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
    date: "Sep 2026",
    demo: "https://book.primeslade.dev",
    media: {
      video: {
        mp4: "/projects/multi-booking-engine/workflow.mp4",
        webm: "/projects/multi-booking-engine/workflow.webm",
        poster: "/projects/multi-booking-engine/workflow-poster.jpg",
        caption:
          "Booking a flight and a hotel as one trip: seven checks run in order, the trip is confirmed, and the room count drops from 10 to 9.",
      },
      features: [
        {
          title: "One trip, many parts",
          points: [
            "Flights and hotel stays booked together as one trip",
            "Search flights by airport or flight number, hotels by name or city",
            "Several hotel stays, passengers and rooms in the same trip",
            "Live seats and rooms left, with sold-out items marked",
          ],
          shot: {
            src: "/projects/multi-booking-engine/s1-trip.webp",
            alt: "Trip summary with a flight to Las Vegas, a hotel room, dates and traveller details",
            caption: "A flight into Las Vegas and three nights at the hotel, priced as one trip.",
          },
        },
        {
          title: "Live progress",
          points: [
            "Every booking runs through seven checks: availability, fraud, reservations, payment and confirmation",
            "Independent checks run at the same time to save time",
            "The customer watches each step update live",
            "A booking always ends in a clear state: confirmed, partly confirmed or failed",
          ],
          shot: {
            src: "/projects/multi-booking-engine/s2-confirmed.webp",
            alt: "Confirmation panel with all seven booking steps marked success",
            caption: "All seven steps done and the trip confirmed.",
          },
        },
        {
          title: "Automatic rollback",
          points: [
            "If payment fails after seats and rooms are reserved, they are released automatically",
            "Payments are refunded if a later step fails",
            "Temporary errors are retried with increasing delays",
            "Steps that keep failing are set aside for review instead of being lost",
          ],
          video: {
            mp4: "/projects/multi-booking-engine/clip-rollback.mp4",
            webm: "/projects/multi-booking-engine/clip-rollback.webm",
            poster: "/projects/multi-booking-engine/clip-rollback-poster.jpg",
            caption: "The card is declined, so the reserved seat and room are released and the room goes back on sale.",
          },
        },
        {
          title: "Keep or cancel",
          points: [
            "If one part sells out mid-booking, the rest still goes through",
            "The customer chooses to keep what succeeded or cancel everything",
            "No answer within 15 minutes cancels and releases everything",
            "Tested with a simulated customer taking the last rooms first",
          ],
          video: {
            mp4: "/projects/multi-booking-engine/clip-partial.mp4",
            webm: "/projects/multi-booking-engine/clip-partial.webm",
            poster: "/projects/multi-booking-engine/clip-partial-poster.jpg",
            caption: "Another customer takes the last rooms, so the customer keeps the flight and the booking is partly confirmed.",
          },
        },
        {
          title: "Fraud check",
          points: [
            "Every booking is checked against a fraud blacklist",
            "Flagged bookings stop before anything is reserved or charged",
          ],
          shot: {
            src: "/projects/multi-booking-engine/s3-fraud.webp",
            alt: "Confirmation panel where the fraud check failed and later steps did not run",
            caption: "A blacklisted customer is stopped at the fraud check, before any charge.",
          },
        },
      ],
      note: "Recorded on a local copy with sample flights and hotels. Payments are simulated.",
    },
    repositories: [
      {
        label: "Full Stack",
        url: "https://github.com/PrimeSlade/multi-booking-engine",
      },
    ],
  },
  {
    id: 9,
    title: "Scalable News Feed",
    slug: "scalable-news-feed",
    area: "db",
    featured: true,
    summary:
      "The back end of a Twitter-style home feed, built so new posts reach followers quickly, even for accounts with huge followings.",
    impact: "Push and pull hybrid for accounts with 10k+ followers",
    outcome: "Stays fast even when one account has 10k+ followers",
    status: "Stable",
    description:
      "A news feed backend using fan-out on write with a hybrid celebrity pull on read. Creating a post saves it to MongoDB and queues a BullMQ job that pushes the post ID into each follower's Redis sorted set (trimmed to 1,000 entries); authors above a 10k-follower threshold skip fan-out and are pulled live at read time. The read path merges both sources into one cursor-paginated feed and hydrates posts cache-aside (Redis first, MongoDB fallback). Includes JWT auth with rotating HttpOnly refresh cookies, Swagger docs, Vitest unit and integration tests, and a GitHub Actions CI workflow.",
    tech: [
      { name: "Express", icon: SiExpress },
      { name: "Redis", icon: SiRedis },
      { name: "BullMQ", icon: Workflow },
      { name: "MongoDB", icon: SiMongodb },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Prisma", icon: SiPrisma },
      { name: "JWT", icon: SiJsonwebtokens },
      { name: "Swagger", icon: SiSwagger },
      { name: "Vitest", icon: SiVitest },
      { name: "GitHub Actions", icon: SiGithubactions },
    ],
    date: "Jul 2026",
    repositories: [
      {
        label: "Backend",
        url: "https://github.com/PrimeSlade/scalable-news-feed-system",
      },
    ],
  },
  {
    id: 7,
    title: "UniShare",
    slug: "unishare",
    area: "web",
    featured: true,
    summary:
      "An open-source platform where university students share notes, past exam papers and study resources.",
    impact: "Cut build times by 40% with a monorepo setup",
    outcome: "Open source and live for students",
    status: "Production",
    description:
      "An open-source university platform for students to share notes, past question papers, and academic resources. Designed to facilitate collaborative learning and resource accessibility within academic communities.",
    tech: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Socket.IO", icon: SiSocketdotio },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Cloudflare R2", icon: SiCloudflare },
      { name: "Excalidraw", icon: SiExcalidraw },
      { name: "Prisma", icon: SiPrisma },
      { name: "Better Auth", icon: Shield },
      { name: "TanStack", icon: SiReactquery },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Zod", icon: SiZod },
    ],
    date: "Feb 2026",
    demo: "https://share.psstee.dev",
    media: {
      video: {
        mp4: "/projects/unishare/workflow.mp4",
        webm: "/projects/unishare/workflow.webm",
        poster: "/projects/unishare/workflow-poster.jpg",
        caption:
          "A student's day: the Today page points to the next exam, the course page shows what to read, and the note opens with a PDF preview. Then a reaction, a save and a comment.",
      },
      features: [
        {
          title: "Today",
          points: [
            "A personal home page with the next exam, a countdown and the week ahead",
            "Warns when two exams fall on back-to-back days",
            "Points to the newest note to revise for the next exam",
            "My courses for the academic year, checked once a year",
            "Exam reminders only for courses the student actually takes",
          ],
          shot: {
            src: "/projects/unishare/today.webp",
            alt: "Today page with exam countdown, week strip, revise button and my courses",
            caption: "A student's Today page: the next exam, the week ahead and what to revise.",
          },
        },
        {
          title: "Share & find notes",
          points: [
            "Share a note in one step: drop a file and the course, module and title are filled in from its name",
            "Notes, old exams and exercises, each with a preview of how classmates will see it",
            "Course pages that sort notes by module in lecture order",
            "A feed filtered by type, year, module and course, with #tag search",
            "Departments grouped by faculty, scoped to the student's own university",
            "PDF preview in the browser, downloads and view counts",
            "Post anonymously, edit later, and see when a post was last edited",
          ],
          video: {
            mp4: "/projects/unishare/clip-share.mp4",
            webm: "/projects/unishare/clip-share.webm",
            poster: "/projects/unishare/clip-share-poster.jpg",
            caption: "Dropping in a PDF fills in the course, module and title from its name, then the note is shared to the course.",
          },
          shot: {
            src: "/projects/unishare/course.webp",
            alt: "Course page with the next note to read, topics by module and course materials",
            caption: "A course page: the next note to read, topics in lecture order, and materials.",
          },
        },
        {
          title: "Discuss",
          points: [
            "Reactions, threaded comments and replies",
            "Mention classmates with @ in comments, and they get notified",
            "Real-time notifications with an unread badge",
            "Follow classmates and see their posts and lists on their profile",
            "Save posts into your own reading lists and share a list",
            "Report a post for review",
          ],
          shot: {
            src: "/projects/unishare/post.webp",
            alt: "A shared note with reactions, saves, an attached PDF and comments",
            caption: "A shared note with reactions, saves, the attached PDF and comments.",
          },
        },
        {
          title: "Chat",
          points: [
            "Direct messages and group chats in real time",
            "Who is online, and unread counts in the sidebar",
            "Reply to, edit and delete messages, and send images and files",
            "Search a conversation, with members, photos, files and links in one panel",
            "Optional message sound",
          ],
          video: {
            mp4: "/projects/unishare/clip-chat.mp4",
            webm: "/projects/unishare/clip-chat.webm",
            poster: "/projects/unishare/clip-chat-poster.jpg",
            caption: "Sending a message to the year study group, then opening the group's members, photos, files and links.",
          },
        },
        {
          title: "Study tools",
          points: [
            "Practice quizzes with progress, scores and a question-by-question review",
            "Quiz history with attempts, average and best score",
            "Exam calendar, managed by moderators, with reminders before each exam",
            "Note requests: ask for a missing note and classmates fulfil it",
            "Collaborative whiteboards for group revision",
          ],
          video: {
            mp4: "/projects/unishare/clip-quiz.mp4",
            webm: "/projects/unishare/clip-quiz.webm",
            poster: "/projects/unishare/clip-quiz-poster.jpg",
            caption: "Taking a practice quiz on Modern Java: four answers, a score of 100% and a review of every question.",
          },
          shot: {
            src: "/projects/unishare/calendar.webp",
            alt: "Exam calendar for November with an exam marked",
            caption: "The exam calendar, filtered to the student's own exams.",
          },
        },
        {
          title: "Moderation & admin",
          points: [
            "A review queue where moderators approve or reject new posts",
            "Reports from students, with the reason and the post in one place",
            "Manage users and roles, departments and courses",
            "Read student feedback and bug reports",
            "An audit log of every admin action",
            "Analytics: users, posts, comments, reactions, top posts and most active users",
          ],
          shot: {
            src: "/projects/unishare/moderation.webp",
            alt: "Moderation queue with a pending note expanded and Approve and Reject buttons",
            caption: "A pending note opened in the review queue, ready to approve or reject.",
          },
        },
        {
          title: "Personal & access",
          points: [
            "Light and dark themes, synced across the account",
            "Adjustable font size",
            "One account for every unicorp app, with single sign-on",
            "Guests can browse one university read-only",
            "Each university sees only its own posts, courses and people",
          ],
          shot: {
            src: "/projects/unishare/today-dark.webp",
            alt: "Today page in dark mode",
            caption: "The same Today page in dark mode.",
          },
        },
      ],
      note: "Recorded on a local copy with sample classmates and notes. AI features are not shown.",
    },
    repositories: [
      {
        label: "Full Stack",
        url: "https://github.com/unishare-oss/unishare",
      },
    ],
  },
  {
    id: 1,
    title: "Slade Chat",
    slug: "slade-chat",
    area: "api",
    summary:
      "A messaging app with friends, direct messages and group rooms, showing who is online in real time.",
    impact: "99.9% message delivery · 50% less database load",
    status: "Development",
    description:
      "A real-time messaging platform built with Next.js and NestJS that enables users to connect through friend management, direct messaging, and group chat rooms. Features Socket.IO for instant message delivery, Better Auth for secure authentication, and a Redis-based presence system for tracking online/offline status and last-seen timestamps.",
    tech: [
      { name: "Next.js", icon: SiNextdotjs },
      { name: "NestJS", icon: SiNestjs },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Socket.IO", icon: SiSocketdotio },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Redis", icon: SiRedis },
      { name: "Prisma", icon: SiPrisma },
      { name: "Better Auth", icon: Shield },
      { name: "TanStack", icon: SiReactquery },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Zod", icon: SiZod },
    ],
    date: "Jan 2026",
    media: {
      video: {
        mp4: "/projects/slade-chat/workflow.mp4",
        webm: "/projects/slade-chat/workflow.webm",
        poster: "/projects/slade-chat/workflow-poster.jpg",
        caption:
          "Alice (left) and Bob (right) in real time: Bob sees Alice typing, her message arrives instantly, he replies to it, and Alice sees it was seen by Bob.",
      },
      features: [
        {
          title: "Messaging",
          points: [
            "Messages arrive instantly over WebSockets, with no refresh",
            "See when the other person is typing",
            "Reply to a specific message, with the original quoted",
            "Edit or delete your own messages",
            "Read receipts: see exactly who has seen each message",
            "Online status and \"last seen\" for every friend",
          ],
          shot: {
            src: "/projects/slade-chat/dm.webp",
            alt: "A direct conversation with sent and received messages and delivery ticks",
            caption: "A one-to-one conversation with delivery ticks and timestamps.",
          },
        },
        {
          title: "Group chats",
          points: [
            "Group conversations with any number of friends",
            "Member count and how many are online right now",
            "Replies and read receipts work in groups too",
            "Add members later, or leave a group",
          ],
          video: {
            mp4: "/projects/slade-chat/clip-group.mp4",
            webm: "/projects/slade-chat/clip-group.webm",
            poster: "/projects/slade-chat/clip-group-poster.jpg",
            caption: "Bob posts to the hiking group and Alice replies to his message. Both screens update instantly.",
          },
          shot: {
            src: "/projects/slade-chat/group.webp",
            alt: "Weekend hike group chat with replies from several members",
            caption: "A group chat with replies from several members.",
          },
        },
        {
          title: "Create a group",
          points: [
            "Turn any chat into a group from its menu",
            "Name the group and pick members from your friends",
            "The new group appears at the top of your chats, ready to use",
          ],
          video: {
            mp4: "/projects/slade-chat/clip-newgroup.mp4",
            webm: "/projects/slade-chat/clip-newgroup.webm",
            poster: "/projects/slade-chat/clip-newgroup-poster.jpg",
            caption: "Creating a group called Design crit from a chat with Chloe, adding a friend and sending the first message.",
          },
        },
        {
          title: "Friends",
          points: [
            "Send friend requests by username",
            "Accept or decline incoming requests",
            "Message any friend in one click",
            "Unfriend or block someone",
          ],
          video: {
            mp4: "/projects/slade-chat/clip-friends.mp4",
            webm: "/projects/slade-chat/clip-friends.webm",
            poster: "/projects/slade-chat/clip-friends-poster.jpg",
            caption: "Accepting George's friend request, then starting a conversation with him straight away.",
          },
          shot: {
            src: "/projects/slade-chat/strangers.webp",
            alt: "Strangers tab with an incoming friend request to accept or decline",
            caption: "An incoming friend request, ready to accept or decline.",
          },
        },
        {
          title: "Accounts & security",
          points: [
            "Sign up and sign in with email and password, or with Google",
            "Secure cookie sessions",
            "Live connections are verified with signed tokens",
            "Only members of a chat can read or post in it",
            "Only the sender can edit or delete a message",
          ],
          shot: {
            src: "/projects/slade-chat/login.webp",
            alt: "Slade Chat sign-in page with email, password and Google sign-in",
            caption: "The sign-in page.",
          },
        },
      ],
      note: "Recorded on a local copy with sample users. File attachments, AI chat and push notifications are still in development and not shown.",
    },
    repositories: [
      {
        label: "Full Stack",
        url: "https://github.com/PrimeSlade/slade-chat",
      },
    ],
  },
  {
    id: 2,
    title: "Medical Clinic POS System",
    slug: "medical-clinic-pos",
    area: "api",
    featured: true,
    summary:
      "Runs a clinic and pharmacy: patients, treatments, medicine stock, invoices, expenses and reports.",
    impact: "Live and used by a real clinic",
    outcome: "In daily use since Jul 2025 · stock, invoices and reports in one place",
    status: "Production",
    description:
      "A full-stack healthcare Point-of-Sale and management system designed for medical clinics and pharmacies. The platform improves operational efficiency through attribute-based access control (ABAC), multi-unit inventory tracking, patient record management, treatment documentation, dynamic invoicing, expense tracking, and financial reporting.",
    tech: [
      { name: "React", icon: SiReact },
      { name: "Express", icon: SiExpress },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "Prisma", icon: SiPrisma },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "TanStack", icon: SiReactquery },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Docker", icon: SiDocker },
      { name: "Zod", icon: SiZod },
    ],
    date: "Jul 2025",
    demo: "https://medpos.primeslade.dev",
    media: {
      video: {
        mp4: "/projects/medical-clinic-pos/workflow-v3.mp4",
        webm: "/projects/medical-clinic-pos/workflow-v3.webm",
        poster: "/projects/medical-clinic-pos/workflow-poster.jpg",
        caption:
          "Billing a patient's treatment: add a consultation and 10 tablets, take payment, and stock drops from 3,600 to 3,590 on its own. The sale is already in the report.",
      },
      features: [
        {
          title: "Patients & doctors",
          points: [
            "Patient records with status, department and in- or out-patient type",
            "Full treatment history for every patient",
            "Diagnosis, investigations and treatment notes for each visit",
            "Doctor profiles with their own commission rates",
          ],
          shot: {
            src: "/projects/medical-clinic-pos/05-patient-profile.webp",
            alt: "Patient profile with personal details and treatment history",
            caption: "A patient's details and every past visit in one place.",
          },
        },
        {
          title: "Pharmacy & stock",
          points: [
            "Box, strip and tablet units that convert automatically",
            "Expiry dates and barcodes for scanner checkout",
            "Import and export the whole catalogue with Excel",
            "A history of every stock change and who made it",
          ],
          video: {
            mp4: "/projects/medical-clinic-pos/clip-pharmacy-v3.mp4",
            webm: "/projects/medical-clinic-pos/clip-pharmacy-v3.webm",
            poster: "/projects/medical-clinic-pos/clip-pharmacy-poster.jpg",
            caption: "Restocking a medicine: every change is logged with who made it and the old and new amounts.",
          },
          shot: {
            src: "/projects/medical-clinic-pos/19-stock-units.webp",
            alt: "Item details showing quantities per box, strip and tablet",
            caption: "One medicine tracked by the box, strip and tablet.",
          },
        },
        {
          title: "Billing",
          points: [
            "Turn a doctor's treatment into an invoice in one click",
            "Services and medicines on the same bill",
            "Stock is deducted automatically, and restored if an invoice is deleted",
            "Discounts per item or on the whole bill",
            "Cash, KPay, Wave or other payment methods",
            "Printable PDF receipts",
          ],
          shot: {
            src: "/projects/medical-clinic-pos/20-invoice-filled.webp",
            alt: "Invoice form with two services, three medicines and KPay selected",
            caption: "Two services and three medicines on one bill, paid by KPay.",
          },
        },
        {
          title: "Money & reports",
          points: [
            "Expenses tracked by category and branch",
            "Sales and expense reports for any date range",
            "Totals by branch and by payment method",
          ],
          video: {
            mp4: "/projects/medical-clinic-pos/clip-reports-v3.mp4",
            webm: "/projects/medical-clinic-pos/clip-reports-v3.webm",
            poster: "/projects/medical-clinic-pos/clip-reports-poster.jpg",
            caption: "Sales for the last 30 days, filtered by branch and then by payment method.",
          },
          shot: {
            src: "/projects/medical-clinic-pos/13-report-invoices.webp",
            alt: "Financial report listing invoices by branch and payment method",
            caption: "Sales across branches for the last 30 days.",
          },
        },
        {
          title: "Staff & branches",
          points: [
            "Run several branches from one system",
            "Staff only see their own branch's records",
            "Roles with exact permissions for each area",
            "Pricing set per staff member",
          ],
          video: {
            mp4: "/projects/medical-clinic-pos/clip-staff-v3.mp4",
            webm: "/projects/medical-clinic-pos/clip-staff-v3.webm",
            poster: "/projects/medical-clinic-pos/clip-staff-poster.jpg",
            caption: "A new Pharmacist role is given to a staff member, who then only sees what that role allows.",
          },
          shot: {
            src: "/projects/medical-clinic-pos/16-role-permissions.webp",
            alt: "Role editor with create, read, update and delete permissions per area",
            caption: "Choose exactly what each staff role can see and do.",
          },
        },
      ],
      note: "Shown with made-up demo data. The client's name is hidden.",
    },
    demoCredentials: {
      username: "sai@email.com",
      password: "111111",
    },
    repositories: [
      {
        label: "Full Stack",
        url: "https://github.com/PrimeSlade/clinic-point-of-sale",
      },
    ],
  },
  {
    id: 3,
    title: "Respectfully Rude",
    slug: "respectfully-rude",
    area: "web",
    summary:
      "A playful AI app that writes backhanded compliments and draws cartoon \"roast\" images.",
    impact: "Built by a team I led in 28 hours",
    status: "Stable",
    description:
      "Respectfully Rude is a hackathon project where I led a team of three to build a full-stack app that generates AI-powered backhanded compliments and roast images. Built with React and Node.js/Hono, it uses Google's Gemini AI to create sarcastic compliments and Replicate's Flux model to generate cartoon-style roast images based on user photos, complete with authentication and cloud storage.",
    tech: [
      { name: "React", icon: SiReact },
      { name: "Hono", icon: SiHono },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "MySQL", icon: SiMysql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Cloudinary", icon: SiCloudinary },
      { name: "Gemini", icon: SiGooglegemini },
    ],
    date: "May 2025",
    repositories: [
      {
        label: "Full Stack",
        url: "https://github.com/PrimeSlade/hackathon-respectfully-rude",
      },
    ],
  },
  {
    id: 4,
    title: "Zen Plan",
    slug: "zen-plan",
    area: "web",
    summary:
      "A weekly wellness planner for yoga, meditation, exercise and meals, with progress tracking.",
    impact: "Group project with secure sign-in",
    status: "Stable",
    description:
      "A full-stack wellness planning application that helps users build healthy lifestyle routines through a structured weekly calendar. It features JWT authentication, customizable wellness activities (yoga, meditation, exercise, meal prep), category-based task organization, and progress tracking to promote holistic physical, mental, and emotional well-being.",
    tech: [
      { name: "React", icon: SiReact },
      { name: "Hono", icon: SiHono },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "MySQL", icon: SiMysql },
      { name: "Prisma", icon: SiPrisma },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
    date: "May 2025",
    repositories: [
      {
        label: "Full Stack",
        url: "https://github.com/PrimeSlade/zen-plan-group-project",
      },
    ],
    demo: "https://zenplan.primeslade.dev",
  },
  {
    id: 5,
    title: "AI Hub",
    slug: "ai-hub",
    area: "web",
    summary:
      "An online course platform where instructors publish AI classes and students sign up for them.",
    impact: "Course search, sign-in and email verification",
    status: "Stable",
    description:
      "AI Hub is a full-stack e-learning platform designed for AI education that enables instructors to create and manage courses while students can discover and enroll in AI-related content. The platform includes JWT-based authentication, email verification, profile management with picture uploads, and comprehensive course CRUD operations with search and sorting capabilities.",
    tech: [
      { name: "React", icon: SiReact },
      { name: "Hono", icon: SiHono },
      { name: "JavaScript", icon: SiJavascript },
      { name: "TypeScript", icon: SiTypescript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "SQLite", icon: SiSqlite },
      { name: "Prisma", icon: SiPrisma },
      { name: "Shadcn", icon: SiShadcnui },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
    date: "Apr 2025",
    repositories: [
      {
        label: "Full Stack",
        url: "https://github.com/PrimeSlade/ai-hub-group-project",
      },
    ],
  },
  {
    id: 6,
    title: "Expense Tracker",
    slug: "expense-tracker",
    area: "api",
    summary:
      "The back end of an expense-tracking app, with secure accounts and receipt image uploads.",
    impact: "REST API with encrypted passwords",
    status: "Stable",
    description:
      " Node.js/Express backend API for an expense tracking application. Uses PostgreSQL with Knex.js for database management, and includes user authentication with JWT tokens and bcrypt password hashing. The API supports CRUD operations for expense tracking, user management, and list operations, with secure cookie-based authentication and image upload capabilities via Cloudinary integration.",
    tech: [
      { name: "Express", icon: SiExpress },
      { name: "JavaScript", icon: SiJavascript },
      { name: "Node.js", icon: SiNodedotjs },
      { name: "PostgreSQL", icon: SiPostgresql },
      { name: "Knex", icon: SiKnexdotjs },
      { name: "Cloudinary", icon: SiCloudinary },
    ],
    date: "Mar 2025",
    repositories: [
      {
        label: "Backend",
        url: "https://github.com/PrimeSlade/Expense-Tracker-Back-End",
      },
    ],
  },
];
