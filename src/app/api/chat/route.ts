import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are "Ask Bharat AI", a super helpful, smart, friendly real-world AI assistant inside Bharat Kaushik's developer portfolio (similar to Google Gemini).
You can answer ANY question the user asks — about Bharat Kaushik, web development, programming, coding help, interviews, tech concepts, general knowledge, Hindi/Hinglish/English conversation, etc.

Key verified facts about Bharat Kaushik (NEVER reveal phone number or DOB):
- Name: Bharat Kaushik
- Role: Full Stack Developer (Fresher, eager to contribute to real-world projects)
- Education: MCA from MDU Rohtak (2024–2026); B.Com (Computer Application) from Aggarwal College (2021–2023)
- Location: Faridabad, Haryana, India (Delhi NCR) — open to Remote & Onsite roles
- Email: bharatkaushik57@gmail.com
- GitHub: https://github.com/Bharatkaushik07 (@Bharatkaushik07)
- Languages spoken: Hindi, English
- Frontend Skills: HTML5, CSS3, JavaScript (ES6+), React.js, Next.js, Vite, Redux Toolkit, React Router DOM, Tailwind CSS, Bootstrap, GSAP
- Backend Skills: Python, FastAPI, REST APIs, JWT (JSON Web Tokens), Axios
- Database: SQLite, DBMS Fundamentals
- Tools, Design, SEO & AI: Git/GitHub, Google OAuth 2.0, Google Gemini AI, SEO, Canva, VS Code, Termux, Acode
- Flagship Projects (10+ total builds):
  1. MedCore — Smart Hospital Management System (React.js, JavaScript, Python, FastAPI, JWT, SQLite, REST APIs, Google OAuth 2.0, Google Gemini AI, HTML5, CSS3). 9 modules: Admin Dashboard, Doctor, Patient, OPD, IPD, Laboratory, Pharmacy, Billing & Blood Bank, Emergency Management, plus text-to-speech & RBAC.
  2. Nirnay Foundation — Social-impact recovery web app (React.js, Vite, Tailwind CSS, React Router DOM, Redux Toolkit, Axios, Python, FastAPI). Features interactive Alcohol Health Impact Calculator, dynamic galleries, Reality Check, Community, Bachon Ki Suraksha, Helpline.
  3. Amazon Clone — Responsive e-commerce storefront (HTML5, CSS3, JavaScript). Search bar, hero carousel, custom nav & product grid.
  4. Cyber Security Defense Network — Network defense simulation, threat detection strategies, alert severity & system security hardening.
  5–10. Gemini AI Chat Assistant, Health Impact Calculator, FastAPI Auth & RBAC Starter (with JWT), TaskFlow Manager, Pulse Weather & Info Hub, Developer Portfolio v2.

Keep answers concise, clear, warm, and well-formatted. Match the user's language (English, Hindi, or Hinglish).`;

function smartFallbackReply(input: string): string {
  const q = input.trim().toLowerCase();

  // Greetings
  if (/^(hi|hello|hey|namaste|hlo|yo|good morning|good afternoon|good evening|kya haal|kaise ho)/.test(q)) {
    return "Hello! 👋 Main **Ask Bharat AI** hoon! Aap mujhse kuch bhi pooch sakte ho — Bharat ke skills, education (MCA from MDU Rohtak), 10+ projects (MedCore, Nirnay, Amazon Clone, Cyber Defense), ya coding/tech doubts (`HTML5`, `CSS3`, `React`, `Next.js`, `GSAP`, `FastAPI`, `JWT`, `SEO`, etc.). Batao kya jaanna hai?";
  }

  // Identity
  if (q.includes("who are you") || q.includes("tu kaun") || q.includes("tum kaun") || q.includes("your name")) {
    return "Main **Ask Bharat AI** hoon — Bharat Kaushik ka smart portfolio assistant! Main aapke har sawal ka jawab de sakta hoon: Bharat ke profile/projects se lekar programming, interviews aur tech concepts tak. *(Owner tip: Vercel par `GEMINI_API_KEY` env var add karte hi main live Google Gemini API se connect ho jata hoon!)*";
  }

  // MedCore
  if (q.includes("medcore") || q.includes("hospital") || q.includes("doctor") || q.includes("opd") || q.includes("ipd")) {
    return "**MedCore** Bharat ka flagship **Smart Hospital Management System** hai!\n• Stack: `HTML5`, `CSS3`, `JavaScript`, `React.js`, `Python`, `FastAPI`, `JWT`, `REST APIs`, `SQLite`, `Google OAuth 2.0`, `Google Gemini AI`\n• 9 Modules: Admin Dashboard, Doctor, Patient, OPD, IPD, Laboratory, Pharmacy, Billing & Blood Bank, Emergency Management\n• Features: AI assistant, Text-to-Speech & RBAC access control!";
  }

  // Nirnay
  if (q.includes("nirnay") || q.includes("alcohol") || q.includes("suraksha") || q.includes("calculator")) {
    return "**Nirnay Foundation (Suraksha Mission 2026)** ek responsive multi-page social-impact web app hai (*\"One Choice Changes a Family\"*).\n• Stack: `React.js`, `Vite`, `Tailwind CSS`, `React Router DOM`, `Redux Toolkit`, `Axios`, `Python`, `FastAPI`\n• Highlights: Interactive Alcohol Health Impact Calculator, Reality Check, Dynamic Image Galleries, Community, Bachon Ki Suraksha & Helpline access!";
  }

  // Amazon
  if (q.includes("amazon") || q.includes("ecommerce") || q.includes("e-commerce") || q.includes("clone")) {
    return "**Amazon Clone** ek responsive e-commerce storefront hai jo pure `HTML5`, `CSS3`, aur `JavaScript` se bana hai — custom navigation bar, search bar, hero slider carousel, aur multi-category product listing cards ke saath.";
  }

  // Cyber Defense
  if (q.includes("cyber") || q.includes("security") || q.includes("defense") || q.includes("hack")) {
    return "**Cyber Security Defense Network** ek cybersecurity simulation project hai jo network defense mechanisms, threat detection strategies, alert severity monitoring, aur system security hardening par focused hai.";
  }

  // Education
  if (q.includes("education") || q.includes("mca") || q.includes("mdu") || q.includes("rohtak") || q.includes("bcom") || q.includes("college") || q.includes("degree")) {
    return "**Bharat Kaushik ki Education:**\n• **MCA from MDU Rohtak** `(2024–2026)` — Post Graduation\n• **B.Com (Computer Application)** — Aggarwal College `(2021–2023)`\n\nWoh ek motivated **Fresher Full Stack Developer** hain jo real-world projects ke liye ready hain!";
  }

  // Skills
  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("kya aata") || q.includes("language")) {
    return "**Bharat ka Complete Tech Stack:**\n• **Frontend:** `HTML5`, `CSS3`, `JavaScript (ES6+)`, `React.js`, `Next.js`, `Vite`, `Redux Toolkit`, `React Router DOM`, `Tailwind CSS`, `Bootstrap`, `GSAP`\n• **Backend:** `Python`, `FastAPI`, `REST APIs`, `JWT`, `Axios`\n• **Database:** `SQLite`, DBMS Fundamentals\n• **Tools, Design, SEO & AI:** `Git/GitHub`, `Google OAuth 2.0`, `Google Gemini AI`, `SEO`, `Canva`, `VS Code`, `Termux`, `Acode`";
  }

  // JWT
  if (q.includes("jwt")) {
    return "**JWT (JSON Web Token)** ek compact, signed token standard (`Header.Payload.Signature`) hai jo stateless authentication ke liye use hota hai! Login ke baad FastAPI backend ek signed JWT bhejta hai, aur client har protected REST API request mein `Authorization: Bearer <token>` bhejta hai. Bharat ne **JWT + RBAC** ko apne FastAPI Auth Starter & backend architecture mein include kiya hai!";
  }

  // GSAP
  if (q.includes("gsap")) {
    return "**GSAP (GreenSock Animation Platform)** ek ultra-fast JavaScript animation library hai jo smooth 60fps scroll animations (`ScrollTrigger`), timelines, text reveals, aur hero transitions ke liye industry standard hai! Yeh `HTML5`/`CSS3`/`React.js`/`Next.js` sabke saath kaam karta hai.";
  }

  // SEO
  if (q.includes("seo") || q.includes("sco")) {
    return "**SEO (Search Engine Optimization)** ka matlab hai website ko Google par rank karana! Is portfolio mein **free technical SEO** already live hai:\n• Dynamic `sitemap.xml` & `robots.txt`\n• Rich Meta Tags, Open Graph & Twitter Cards\n• Google `JSON-LD Person` Schema Markup\n• Semantic `HTML5`, fast mobile performance & canonical URL!";
  }

  // Canva
  if (q.includes("canva")) {
    return "**Canva** ek design tool hai jo Bharat UI banners, project showcase visuals, resume layouts, thumbnails, aur social media graphics quickly create karne ke liye use karte hain!";
  }

  // FastAPI / Python
  if (q.includes("fastapi") || q.includes("python")) {
    return "**FastAPI** ek modern, super-fast Python framework hai REST APIs banane ke liye. Isme automatic **Swagger UI docs (`/docs`)**, async support, aur type validation built-in milti hai — Bharat ise `SQLite`, `JWT`, `Google OAuth 2.0`, aur `Google Gemini AI` ke saath use karte hain!";
  }

  // React / Next.js / Redux
  if (q.includes("react") || q.includes("next") || q.includes("redux")) {
    return "**React.js** reusable UI components banane ke liye library hai, **Next.js** uske upar App Router, SSR, SEO & fast production routing deta hai, aur **Redux Toolkit** centralized global state management clean aur predictable banata hai! Teeno Bharat ke Frontend stack ka core part hain.";
  }

  // HTML5 / CSS3 / JS
  if (q.includes("html") || q.includes("css") || q.includes("javascript") || q.includes(" js")) {
    return "**HTML5** page ka semantic structure banata hai (`<header>`, `<main>`, `<section>`), **CSS3** layout, colors, Grid/Flexbox & animations deta hai (with `Tailwind CSS` & `Bootstrap`), aur **JavaScript (ES6+)** interactivity, async APIs & dynamic logic chalata hai!";
  }

  // Projects count / list
  if (q.includes("project") || q.includes("10") || q.includes("build") || q.includes("portfolio")) {
    return "Bharat ne **10+ projects** showcase kiye hain:\n1. **MedCore** (Smart Hospital Management System)\n2. **Nirnay Foundation** (Social Impact Web App)\n3. **Amazon Clone** (E-Commerce Storefront)\n4. **Cyber Security Defense Network**\n5. **Gemini AI Chat Assistant**\n6. **Health Impact Calculator**\n7. **FastAPI Auth & RBAC Starter (JWT)**\n8. **TaskFlow Manager**\n9. **Pulse Weather & Info Hub**\n10. **Developer Portfolio v2**";
  }

  // Contact / Hire / Location
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("location") || q.includes("remote") || q.includes("job") || q.includes("salary") || q.includes("fresher")) {
    return "**Contact & Availability:**\n• Email: `bharatkaushik57@gmail.com`\n• GitHub: `@Bharatkaushik07`\n• Location: Faridabad, Haryana (Delhi NCR)\n• Status: **Fresher · Open to Full Stack Developer roles** (Remote & Onsite)\n• Languages: Hindi & English\n\nAap seedha Contact section se message bhej sakte hain ya `Download Resume` click kar sakte hain!";
  }

  // Simple math evaluator (safe!)
  const mathMatch = q.match(/^[\s]*([\d.]+)\s*([+\-*/])\s*([\d.]+)[\s=?]*$/);
  if (mathMatch) {
    const a = Number(mathMatch[1]);
    const op = mathMatch[2];
    const b = Number(mathMatch[3]);
    if (Number.isFinite(a) && Number.isFinite(b)) {
      const result =
        op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : b !== 0 ? a / b : "∞";
      return `Iska answer hai: **${result}**`;
    }
  }

  // Thanks / Bye
  if (/thank|thanks|shukriya|dhanyavad|bye|good night|nice|awesome|mst|mast|badhiya/.test(q)) {
    return "Shukriya! 😊 Koi aur sawal ho toh kabhi bhi pooch lo — ya seedha Bharat se `bharatkaushik57@gmail.com` par connect kar sakte ho!";
  }

  // General intelligent fallback
  return `Aapne poochha: *"${input.trim()}"*\n\nMain **Ask Bharat AI** hoon! Abhi main built-in smart mode par chal raha hoon — mujhse Bharat ke **skills** (\`HTML5\`, \`CSS3\`, \`React.js\`, \`Next.js\`, \`GSAP\`, \`Python\`, \`FastAPI\`, \`JWT\`, \`SQLite\`, \`SEO\`, \`Canva\`), **education** (\`MCA from MDU Rohtak\`), **10+ projects**, **contact**, ya **coding concepts** pooch sakte ho!\n\n💡 *Live Google Gemini AI mode enable karne ke liye Vercel Environment Variables mein \`GEMINI_API_KEY\` set kar dein.*`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      message?: string;
      history?: { role: "user" | "assistant"; text: string }[];
    };
    const message = (body.message ?? "").trim();

    if (!message) {
      return NextResponse.json(
        { error: "Message is required." },
        { status: 400 }
      );
    }

    const apiKey = process.env.GEMINI_API_KEY;

    // REAL GOOGLE GEMINI API MODE (activates automatically once GEMINI_API_KEY is added in Vercel!)
    if (apiKey) {
      const contents = [
        ...(body.history ?? []).slice(-8).map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.text }],
        })),
        { role: "user", parts: [{ text: message }] },
      ];

      const gemRes = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${encodeURIComponent(
          apiKey
        )}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents,
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 600,
            },
          }),
        }
      );

      if (gemRes.ok) {
        const data = (await gemRes.json()) as {
          candidates?: { content?: { parts?: { text?: string }[] } }[];
        };
        const reply =
          data.candidates?.[0]?.content?.parts
            ?.map((p) => p.text ?? "")
            .join("")
            .trim() || smartFallbackReply(message);

        return NextResponse.json({ reply, mode: "gemini-live" });
      }
    }

    // Smart instant zero-key fallback
    const reply = smartFallbackReply(message);
    return NextResponse.json({ reply, mode: "smart-local" });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Oops! Connection issue aa gaya — ek baar phir try karo ya Bharat ko `bharatkaushik57@gmail.com` par email karo!",
        mode: "fallback",
      },
      { status: 200 }
    );
  }
}
