import { NextResponse } from "next/server";

const SYSTEM_PROMPT = `You are "Ask Bharat AI", a super helpful, smart, friendly real-world AI assistant inside Bharat Kaushik's developer portfolio (just like Google Gemini).
You can answer ANY question the user asks — programming, web development, math, science, writing, career advice, interviews, general knowledge, Hindi/Hinglish/English conversation, AND questions about Bharat Kaushik.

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
- Databases: SQL, PostgreSQL, DBMS Fundamentals
- Tools, Design, SEO & AI: Git/GitHub, Google OAuth 2.0, Google Gemini AI, SEO, Canva, VS Code, Termux, Acode
- Flagship Projects (10+ total builds):
  1. MedCore — Smart Hospital Management System (HTML5, CSS3, JavaScript, React.js, Python, FastAPI, JWT, REST APIs, SQL, PostgreSQL, Google OAuth 2.0, Google Gemini AI). 9 modules: Admin Dashboard, Doctor, Patient, OPD, IPD, Laboratory, Pharmacy, Billing & Blood Bank, Emergency Management, plus text-to-speech & RBAC.
  2. Nirnay Foundation — Social-impact recovery web app (HTML5, CSS3, React.js, Vite, Tailwind CSS, React Router DOM, Redux Toolkit, Axios, Python, FastAPI). Features interactive Alcohol Health Impact Calculator, dynamic galleries, Reality Check, Community, Bachon Ki Suraksha, Helpline.
  3. Amazon Clone — Responsive e-commerce storefront (HTML5, CSS3, JavaScript). Search bar, categories (Clothes, Electronics, Furniture, Beauty, Toys, Fashion), custom nav & footer.
  4. Cyber Security Defense Network — Network defense simulation, threat detection strategies, alert severity & system security hardening.
  5–10. Gemini AI Chat Assistant, Health Impact Calculator, FastAPI Auth & RBAC Starter (with JWT & PostgreSQL), TaskFlow Manager, Pulse Weather & Info Hub, Developer Portfolio v2.

Keep answers concise, helpful, accurate, and well-formatted. Match the user's language (English, Hindi, or Hinglish).`;

function smartFallbackReply(input: string): string {
  const q = input.trim().toLowerCase();

  if (/^(hi|hello|hey|namaste|hlo|yo|good morning|good afternoon|good evening|kya haal|kaise ho)/.test(q)) {
    return "Hello! 👋 Main **Ask Bharat AI** hoon! Mujhse kuch bhi poochho — Bharat ke skills, education (**MCA from MDU Rohtak**), **10+ projects**, coding doubts (`HTML5`, `CSS3`, `React.js`, `Next.js`, `GSAP`, `FastAPI`, `JWT`, `SQL`, `PostgreSQL`, `SEO`), ya general questions!";
  }

  if (q.includes("medcore") || q.includes("hospital") || q.includes("doctor") || q.includes("opd") || q.includes("ipd")) {
    return "**MedCore** Bharat ka flagship **Smart Hospital Management System** hai!\n• Stack: `HTML5`, `CSS3`, `JavaScript`, `React.js`, `Python`, `FastAPI`, `JWT`, `REST APIs`, `SQL`, `PostgreSQL`, `Google OAuth 2.0`, `Google Gemini AI`\n• 9 Modules: Admin Dashboard, Doctor, Patient, OPD, IPD, Laboratory, Pharmacy, Billing & Blood Bank, Emergency Management\n• Features: AI assistant, Text-to-Speech & RBAC access control!";
  }

  if (q.includes("nirnay") || q.includes("alcohol") || q.includes("suraksha") || q.includes("calculator")) {
    return "**Nirnay Foundation (Suraksha Mission 2026)** ek responsive multi-page social-impact web app hai (*\"One Choice Changes a Family\"*).\n• Stack: `React.js`, `Vite`, `Tailwind CSS`, `React Router DOM`, `Redux Toolkit`, `Axios`, `Python`, `FastAPI`\n• Highlights: Interactive Alcohol Health Impact Calculator, Reality Check, Dynamic Image Galleries, Community, Bachon Ki Suraksha & Helpline access!";
  }

  if (q.includes("amazon") || q.includes("ecommerce") || q.includes("e-commerce") || q.includes("clone")) {
    return "**Amazon Clone** ek responsive e-commerce storefront hai jo `HTML5`, `CSS3`, aur `JavaScript` se bana hai — top nav bar, search bar, Clothes, Health & Personal Care, Furniture, Electronics, Beauty, Pet Care, Toys, Fashion Trends cards & footer ke saath!";
  }

  if (q.includes("cyber") || q.includes("security") || q.includes("defense") || q.includes("hack")) {
    return "**Cyber Security Defense Network** ek cybersecurity simulation project hai jo network defense mechanisms, threat detection strategies, alert severity monitoring, aur system security hardening par focused hai.";
  }

  if (q.includes("education") || q.includes("mca") || q.includes("mdu") || q.includes("rohtak") || q.includes("bcom") || q.includes("college") || q.includes("degree")) {
    return "**Bharat Kaushik ki Education:**\n• **MCA from MDU Rohtak** `(2024–2026)` — Post Graduation\n• **B.Com (Computer Application)** — Aggarwal College `(2021–2023)`\n\nWoh ek motivated **Fresher Full Stack Developer** hain!";
  }

  if (q.includes("skill") || q.includes("stack") || q.includes("tech") || q.includes("kya aata") || q.includes("language")) {
    return "**Bharat ka Complete Tech Stack:**\n• **Frontend:** `HTML5`, `CSS3`, `JavaScript (ES6+)`, `React.js`, `Next.js`, `Vite`, `Redux Toolkit`, `React Router DOM`, `Tailwind CSS`, `Bootstrap`, `GSAP`\n• **Backend:** `Python`, `FastAPI`, `REST APIs`, `JWT`, `Axios`\n• **Database:** `SQL`, `PostgreSQL`, DBMS Fundamentals\n• **Tools, Design, SEO & AI:** `Git/GitHub`, `Google OAuth 2.0`, `Google Gemini AI`, `SEO`, `Canva`, `VS Code`, `Termux`, `Acode`";
  }

  if (q.includes("sql") || q.includes("postgres") || q.includes("database") || q.includes("dbms")) {
    return "**SQL & PostgreSQL:**\n• **SQL** structured relational data query karne ki standard language hai (`SELECT`, `INSERT`, `UPDATE`, `DELETE`, `JOIN`).\n• **PostgreSQL** ek powerful open-source relational database hai jo ACID compliance, indexing, relations, aur production scalability deta hai — Bharat ke Backend/Database stack ka core part!";
  }

  if (q.includes("jwt")) {
    return "**JWT (JSON Web Token)** ek signed stateless auth token (`Header.Payload.Signature`) hai jo login ke baad server issue karta hai aur client har protected REST API call mein `Authorization: Bearer <token>` bhejta hai!";
  }

  if (q.includes("gsap")) {
    return "**GSAP (GreenSock Animation Platform)** industry-standard JavaScript animation library hai smooth 60fps scroll animations (`ScrollTrigger`), timelines, aur hero transitions ke liye!";
  }

  if (q.includes("seo") || q.includes("sco")) {
    return "**Free Technical SEO** is portfolio mein already **100% live** hai:\n• `/sitemap.xml` & `/robots.txt`\n• Rich Meta Tags, Keywords, Canonical URL, Open Graph & Twitter Cards\n• Google `JSON-LD Person` Schema Markup!";
  }

  if (q.includes("canva")) {
    return "**Canva** ek design platform hai jo Bharat UI banners, project visuals, resume layouts aur graphics banane ke liye use karte hain!";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("location") || q.includes("remote") || q.includes("job") || q.includes("fresher")) {
    return "**Contact & Availability:**\n• Email: `bharatkaushik57@gmail.com`\n• GitHub: `@Bharatkaushik07`\n• Location: Faridabad, Haryana (Delhi NCR)\n• Status: **Fresher · Open to Full Stack Developer roles** (Remote & Onsite)";
  }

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

  return `Main abhi offline fallback mode mein hoon, par Bharat ke **skills** (\`HTML5\`, \`CSS3\`, \`React.js\`, \`Next.js\`, \`GSAP\`, \`Python\`, \`FastAPI\`, \`JWT\`, \`SQL\`, \`PostgreSQL\`, \`SEO\`, \`Canva\`), **MCA from MDU Rohtak**, **10+ projects**, ya **contact** ke bare mein zaroor poochho!\n\n*(Guaranteed ultra-fast Google Gemini answers ke liye Vercel Environment Variables mein \`GEMINI_API_KEY\` add karein.)*`;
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

    const recentHistory = (body.history ?? []).slice(-8);

    // 1. OFFICIAL GOOGLE GEMINI 2.0 FLASH (when GEMINI_API_KEY is set on Vercel)
    const apiKey = process.env.GEMINI_API_KEY;
    if (apiKey) {
      const contents = [
        ...recentHistory.map((m) => ({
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
              maxOutputTokens: 700,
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
            .trim() || "";
        if (reply) {
          return NextResponse.json({ reply, mode: "gemini-live" });
        }
      }
    }

    // 2. FREE ZERO-KEY REAL AI FALLBACK (answers ANY real-world question immediately!)
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);
      const aiRes = await fetch("https://text.pollinations.ai/openai", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: controller.signal,
        body: JSON.stringify({
          model: "openai",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            ...recentHistory.map((m) => ({
              role: m.role,
              content: m.text,
            })),
            { role: "user", content: message },
          ],
          temperature: 0.7,
        }),
      });
      clearTimeout(timeout);

      if (aiRes.ok) {
        const json = (await aiRes.json()) as {
          choices?: { message?: { content?: string } }[];
        };
        const reply = json.choices?.[0]?.message?.content?.trim();
        if (reply) {
          return NextResponse.json({ reply, mode: "gemini-live" });
        }
      }
    } catch {
      // Fall through cleanly to local knowledge engine
    }

    // 3. Instant local smart fallback
    const reply = smartFallbackReply(message);
    return NextResponse.json({ reply, mode: "smart-local" });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Oops! Network hiccup — ek baar phir try karo ya Bharat ko `bharatkaushik57@gmail.com` par email karo!",
        mode: "fallback",
      },
      { status: 200 }
    );
  }
}
