import { useState } from "react";

export default function Presentation() {
    const [current, setCurrent] = useState(0);
    const total = slides.length;
    const slide = slides[current];
    const go = (dir) => setCurrent((c) => Math.max(0, Math.min(total - 1, c + dir)));

    return (
        <div
            className="min-h-screen flex flex-col"
            style={{ background: "#0f0f1a", color: "white", fontFamily: "'Segoe UI', sans-serif" }}>
            <div
                style={{
                    background: "#1a1a2e",
                    borderBottom: "1px solid #2a2a4a",
                    padding: "10px 24px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between"
                }}>
                <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                    {slides.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => setCurrent(i)}
                            style={{
                                width: i === current ? 24 : 8,
                                height: 8,
                                borderRadius: 4,
                                background:
                                    i === current ? "#818cf8" : i < current ? "#4f46e5" : "#2a2a4a",
                                border: "none",
                                cursor: "pointer",
                                transition: "all 0.3s"
                            }}
                        />
                    ))}
                </div>
                <span style={{ color: "#6b7280", fontSize: 13, fontFamily: "monospace" }}>
                    {current + 1} / {total}
                </span>
            </div>

            <div style={{ flex: 1, overflowY: "auto" }}>{slide.component}</div>

            <div
                style={{
                    background: "#1a1a2e",
                    borderTop: "1px solid #2a2a4a",
                    padding: "12px 32px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center"
                }}>
                <button
                    onClick={() => go(-1)}
                    disabled={current === 0}
                    style={{
                        padding: "8px 20px",
                        borderRadius: 8,
                        background: current === 0 ? "#1e1e3a" : "#2d2d50",
                        border: "1px solid #3a3a6a",
                        color: current === 0 ? "#4a4a6a" : "white",
                        cursor: current === 0 ? "not-allowed" : "pointer",
                        fontSize: 14
                    }}>
                    ← Back
                </button>
                <span
                    style={{
                        color: "#4b5563",
                        fontSize: 13,
                        maxWidth: 300,
                        textAlign: "center",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap"
                    }}>
                    {slide.label}
                </span>
                <button
                    onClick={() => go(1)}
                    disabled={current === total - 1}
                    style={{
                        padding: "8px 20px",
                        borderRadius: 8,
                        background: current === total - 1 ? "#1e1e3a" : "#4f46e5",
                        border: "none",
                        color: current === total - 1 ? "#4a4a6a" : "white",
                        cursor: current === total - 1 ? "not-allowed" : "pointer",
                        fontSize: 14
                    }}>
                    Next →
                </button>
            </div>
        </div>
    );
}

function SlideShell({ children }) {
    return <div style={{ maxWidth: 860, margin: "0 auto", padding: "40px 32px" }}>{children}</div>;
}
function SlideName({ emoji, text }) {
    return (
        <div
            style={{
                fontSize: 13,
                color: "#818cf8",
                fontWeight: 700,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 12
            }}>
            {emoji} {text}
        </div>
    );
}
function H({ children }) {
    return (
        <h2
            style={{
                fontSize: 30,
                fontWeight: 800,
                color: "white",
                marginBottom: 8,
                lineHeight: 1.2
            }}>
            {children}
        </h2>
    );
}
function Sub({ children }) {
    return (
        <p style={{ fontSize: 17, color: "#a5b4fc", marginBottom: 28, lineHeight: 1.6 }}>
            {children}
        </p>
    );
}
function Body({ children }) {
    return (
        <p style={{ fontSize: 15, color: "#cbd5e1", lineHeight: 1.9, marginBottom: 16 }}>
            {children}
        </p>
    );
}
function Card({ children, color = "#1e1e3a", border = "#2a2a4a", style = {} }) {
    return (
        <div
            style={{
                background: color,
                border: `1px solid ${border}`,
                borderRadius: 14,
                padding: "20px 24px",
                marginBottom: 14,
                ...style
            }}>
            {children}
        </div>
    );
}
function Tag({ children, color = "#312e81", text = "#a5b4fc" }) {
    return (
        <span
            style={{
                display: "inline-block",
                background: color,
                color: text,
                borderRadius: 20,
                padding: "3px 12px",
                fontSize: 12,
                fontWeight: 700,
                marginRight: 6,
                marginBottom: 6
            }}>
            {children}
        </span>
    );
}
function Callout({ emoji, title, children, color = "#1e1b4b", border = "#4338ca" }) {
    return (
        <div
            style={{
                background: color,
                border: `1px solid ${border}`,
                borderRadius: 14,
                padding: "18px 22px",
                marginBottom: 16
            }}>
            <div style={{ fontWeight: 800, fontSize: 16, marginBottom: 8, color: "white" }}>
                {emoji} {title}
            </div>
            <div style={{ fontSize: 14, color: "#c7d2fe", lineHeight: 1.85 }}>{children}</div>
        </div>
    );
}
function URLBar({ url }) {
    return (
        <div
            style={{
                background: "#111827",
                border: "1px solid #374151",
                borderRadius: 8,
                padding: "8px 14px",
                fontFamily: "monospace",
                fontSize: 13,
                color: "#6ee7b7",
                display: "flex",
                alignItems: "center",
                gap: 8,
                marginBottom: 8
            }}>
            <span style={{ color: "#4b5563" }}>🔒</span> {url}
        </div>
    );
}
function SectionTitle({ children }) {
    return (
        <div
            style={{
                fontSize: 11,
                fontWeight: 800,
                letterSpacing: 3,
                color: "#6b7280",
                textTransform: "uppercase",
                marginBottom: 12,
                marginTop: 24
            }}>
            {children}
        </div>
    );
}

function QuizCard({ q, qi, answers, revealed, setAnswers, setRevealed }) {
    const chosen = answers[qi];
    const isRevealed = revealed[qi];
    return (
        <Card color="#16162a" border="#2a2a4a">
            <p style={{ fontWeight: 700, fontSize: 16, color: "white", marginBottom: 16 }}>
                {qi + 1}. {q.q}
            </p>
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: 8,
                    marginBottom: 12
                }}>
                {q.options.map((opt, oi) => {
                    let bg = "#1e1e3a",
                        border = "#2a2a4a",
                        col = "#cbd5e1";
                    if (isRevealed) {
                        if (oi === q.answer) {
                            bg = "#14532d";
                            border = "#16a34a";
                            col = "#86efac";
                        } else if (chosen === oi) {
                            bg = "#450a0a";
                            border = "#dc2626";
                            col = "#fca5a5";
                        } else {
                            bg = "#111827";
                            col = "#4b5563";
                        }
                    } else if (chosen === oi) {
                        bg = "#312e81";
                        border = "#6366f1";
                        col = "white";
                    }
                    return (
                        <button
                            key={oi}
                            onClick={() => !isRevealed && setAnswers((a) => ({ ...a, [qi]: oi }))}
                            style={{
                                background: bg,
                                border: `1px solid ${border}`,
                                color: col,
                                borderRadius: 10,
                                padding: "10px 14px",
                                textAlign: "left",
                                cursor: isRevealed ? "default" : "pointer",
                                fontSize: 14,
                                transition: "all 0.2s"
                            }}>
                            {opt}
                        </button>
                    );
                })}
            </div>
            {chosen !== undefined && !isRevealed && (
                <button
                    onClick={() => setRevealed((r) => ({ ...r, [qi]: true }))}
                    style={{
                        background: "#4f46e5",
                        border: "none",
                        color: "white",
                        borderRadius: 8,
                        padding: "8px 18px",
                        cursor: "pointer",
                        fontSize: 13,
                        fontWeight: 700
                    }}>
                    Check My Answer ✓
                </button>
            )}
            {isRevealed && (
                <div
                    style={{
                        background: "#052e16",
                        border: "1px solid #16a34a",
                        borderRadius: 10,
                        padding: "12px 16px",
                        marginTop: 8
                    }}>
                    <span style={{ color: "#86efac", fontWeight: 700 }}>✅ Explanation: </span>
                    <span style={{ color: "#d1fae5", fontSize: 14 }}>{q.explanation}</span>
                </div>
            )}
        </Card>
    );
}

function QuizSlide({ questions }) {
    const [answers, setAnswers] = useState({});
    const [revealed, setRevealed] = useState({});
    return (
        <SlideShell>
            <SlideName emoji="🧠" text="Knowledge Check" />
            <H>Quick Quiz — What Do You Think?</H>
            <Sub>Pick the best answer, then hit "Check My Answer" to see if you got it right.</Sub>
            {questions.map((q, qi) => (
                <QuizCard
                    key={qi}
                    q={q}
                    qi={qi}
                    answers={answers}
                    revealed={revealed}
                    setAnswers={setAnswers}
                    setRevealed={setRevealed}
                />
            ))}
        </SlideShell>
    );
}

const slides = [
    {
        label: "Week 4 Intro",
        component: (
            <div
                style={{
                    minHeight: "80vh",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    textAlign: "center",
                    padding: "40px 32px",
                    background: "linear-gradient(135deg, #0f0f1a 0%, #1a0a2e 50%, #0f1a2e 100%)"
                }}>
                <div style={{ fontSize: 72, marginBottom: 20 }}>🚀</div>
                <div
                    style={{
                        fontSize: 13,
                        color: "#818cf8",
                        fontWeight: 700,
                        letterSpacing: 3,
                        textTransform: "uppercase",
                        marginBottom: 16
                    }}>
                    Era Academy · Week 4
                </div>
                <h1
                    style={{
                        fontSize: 40,
                        fontWeight: 900,
                        color: "white",
                        marginBottom: 12,
                        lineHeight: 1.2,
                        maxWidth: 700
                    }}>
                    Choosing the Right Tool to Build Your Portfolio
                </h1>
                <p
                    style={{
                        fontSize: 18,
                        color: "#a5b4fc",
                        maxWidth: 560,
                        lineHeight: 1.7,
                        marginBottom: 36
                    }}>
                    This week we compare three ways to build React websites — and explain why we
                    picked <strong style={{ color: "white" }}>Next.js</strong> for your resume
                    portfolio project.
                </p>
                <div
                    style={{
                        display: "flex",
                        gap: 12,
                        flexWrap: "wrap",
                        justifyContent: "center"
                    }}>
                    {["🧱 Vanilla React", "⚡ Vite + React", "🏡 Next.js"].map((t) => (
                        <span
                            key={t}
                            style={{
                                padding: "8px 18px",
                                background: "rgba(255,255,255,0.07)",
                                borderRadius: 30,
                                fontSize: 14,
                                border: "1px solid rgba(255,255,255,0.15)"
                            }}>
                            {t}
                        </span>
                    ))}
                </div>
                <p style={{ marginTop: 40, color: "#4b5563", fontSize: 13 }}>
                    Press Next → to begin
                </p>
            </div>
        )
    },

    {
        label: "The Big Picture",
        component: (
            <SlideShell>
                <SlideName emoji="🗺️" text="Big Picture" />
                <H>Before We Compare — What Are We Even Talking About?</H>
                <Sub>
                    Let's zoom way out and make sure we're all on the same page before we dive in.
                </Sub>
                <Body>
                    When you build a website, you need two things:{" "}
                    <strong style={{ color: "white" }}>something to write your code in</strong> and{" "}
                    <strong style={{ color: "white" }}>something to run your code</strong>. React is
                    the tool you write your code in — it lets you build websites out of small,
                    reusable pieces called components. But React by itself is like having a bag of
                    LEGO bricks with no instructions. You can build anything, but you have to figure
                    everything out yourself.
                </Body>
                <Body>
                    That's where <strong style={{ color: "white" }}>frameworks and tools</strong>{" "}
                    come in. A framework is like getting a LEGO set that comes with a guide,
                    pre-sorted pieces, and maybe a partially built base. You still do most of the
                    building, but the hard parts are already figured out for you. Vanilla React,
                    Vite, and Next.js are all different ways to set up and run your React project —
                    each with different strengths.
                </Body>
                <Callout emoji="🎯" title="Why does this matter to you right now?">
                    Because when you start a new project, the very first decision you make is which
                    tool to use. Pick the wrong one and you'll spend hours setting up things that
                    could have been automatic. This week, we want you to understand <em>why</em> we
                    chose Next.js for your portfolio — not just follow instructions blindly.
                    Understanding the "why" makes you a better developer.
                </Callout>
                <Card color="#0f2a1a" border="#166534">
                    <div style={{ fontWeight: 800, color: "#86efac", marginBottom: 8 }}>
                        🏆 Spoiler: We're using Next.js
                    </div>
                    <div style={{ color: "#d1fae5", fontSize: 14, lineHeight: 1.75 }}>
                        By the end of this week, you'll have a real portfolio website — live on the
                        internet — built with Next.js and deployed to Vercel. Anyone in the world
                        can visit it, including future employers. Let's understand what we're
                        working with.
                    </div>
                </Card>
            </SlideShell>
        )
    },

    {
        label: "Vanilla React Explained",
        component: (
            <SlideShell>
                <SlideName emoji="🧱" text="Tool #1" />
                <H>Vanilla React — The Raw Ingredients</H>
                <Sub>
                    This is React with nothing added on top. Just the library itself, nothing else.
                </Sub>
                <Callout emoji="🍳" title="Analogy: Cooking a Meal Completely From Scratch">
                    Imagine you want to cook a birthday dinner. Vanilla React is like going to a
                    farm, growing your own vegetables, raising your own chickens, grinding your own
                    flour — and then figuring out every recipe yourself with no cookbook. You have
                    total control over every single ingredient and step. But it also means you have
                    to figure out literally everything before a single dish hits the table. One
                    wrong decision early on and the whole dinner is off.
                </Callout>
                <Body>
                    When developers talk about "Vanilla React," they mean using React with nothing
                    extra layered on top of it. You install React, open a blank code file, and from
                    that point on, everything is up to you. Want different pages on your site? You
                    have to manually wire that up yourself using a separate tool called React
                    Router. Want your site to load fast for visitors? You have to research and apply
                    performance optimizations yourself. Want to put your site on the internet? You
                    figure out the hosting setup yourself. Every single feature is a separate
                    decision and separate code you write.
                </Body>
                <Body>
                    This isn't necessarily a bad thing for learning. Going through the manual setup
                    teaches you exactly how web apps work under the hood, which makes you a stronger
                    developer long-term. But in professional projects and in this course, we don't
                    start from scratch — we use tools that handle the repetitive setup so we can
                    focus on actually building things.
                </Body>
                <SectionTitle>What Vanilla React is used for</SectionTitle>
                {[
                    {
                        icon: "🎓",
                        title: "Learning how React works at its core",
                        desc: "When you're studying React for the first time — understanding components, props, and state — Vanilla React keeps it simple. No distractions, no extra layers to confuse you. Just the concepts."
                    },
                    {
                        icon: "🧪",
                        title: "Quick experiments and one-off tests",
                        desc: "If a developer wants to test one small React idea in isolation, they might create a tiny Vanilla React setup just for that test. It's quick to throw away when done."
                    },
                    {
                        icon: "📚",
                        title: "Following beginner tutorials online",
                        desc: "Most beginner React tutorials on YouTube or freeCodeCamp use Vanilla React because it's easier to explain without introducing a whole framework at the same time."
                    }
                ].map((item) => (
                    <Card key={item.title}>
                        <div style={{ fontWeight: 700, color: "white", marginBottom: 4 }}>
                            {item.icon} {item.title}
                        </div>
                        <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.75 }}>
                            {item.desc}
                        </div>
                    </Card>
                ))}
                <Card color="#2d1515" border="#7f1d1d">
                    <div style={{ fontWeight: 700, color: "#fca5a5", marginBottom: 4 }}>
                        ⚠️ The Honest Truth About Vanilla React
                    </div>
                    <div style={{ color: "#fecaca", fontSize: 14, lineHeight: 1.75 }}>
                        You'll rarely build a real production project with Vanilla React alone.
                        Think of it like learning to do math by hand before using a calculator —
                        essential for understanding the concepts, but in the real world you'll
                        always use a framework. That's why we move quickly to Vite and Next.js.
                    </div>
                </Card>
            </SlideShell>
        )
    },

    {
        label: "What is Vite?",
        component: (
            <SlideShell>
                <SlideName emoji="⚡" text="Tool #2" />
                <H>Vite — The Super-Fast Starter Kit</H>
                <Sub>
                    Vite (pronounced "veet" — French for "fast") gives you a modern, lightning-quick
                    way to set up and run a React project.
                </Sub>
                <Callout emoji="🏎️" title="Analogy: A Race Car Assembly Kit">
                    Imagine you want to build a race car. Vanilla React is like starting with raw
                    steel beams and welding equipment — you design every part from scratch. Vite is
                    like getting a professional assembly kit: the frame is pre-cut to perfect
                    dimensions, the engine is compatible, the wheels fit. You still decide the
                    color, the interior, the spoiler shape. But the infrastructure that makes it a
                    car is already done correctly. You get to start driving sooner.
                </Callout>
                <Body>
                    Vite is what's called a <strong style={{ color: "white" }}>build tool</strong>.
                    Its main job is two things: first, make your coding experience fast and smooth
                    while you're developing (changes to your code appear in the browser almost
                    instantly — no waiting, no refreshing manually). Second, when you're ready to
                    share your website with the world, Vite packages everything up properly.
                </Body>
                <Body>
                    However, Vite is not a full framework — it doesn't make decisions for you about
                    how your website is structured or how your pages are organized. That flexibility
                    is great for experienced developers who want control, but for beginners building
                    a portfolio, it means more manual setup work that could be handled
                    automatically.
                </Body>
                <SectionTitle>How a Vite website loads — step by step</SectionTitle>
                {[
                    {
                        step: "1",
                        title: "You type a URL into your browser",
                        desc: "Your browser sends a message across the internet to wherever the website lives, asking for the page."
                    },
                    {
                        step: "2",
                        title: "The server sends back a nearly empty page",
                        desc: "The HTML file that comes back is almost blank — it has just enough code to tell the browser 'download these JavaScript files.' No actual visible content yet."
                    },
                    {
                        step: "3",
                        title: "Your browser downloads all the JavaScript",
                        desc: "Now your browser has to download all your React code. Depending on how big the project is and how fast the internet connection is, this could take anywhere from half a second to several seconds."
                    },
                    {
                        step: "4",
                        title: "Your browser runs the JavaScript and builds the page",
                        desc: "This is the final step — your browser reads all that React code and constructs the actual page you see. This is called Client-Side Rendering (CSR) because the 'client' (your browser) does the rendering (building)."
                    }
                ].map((item) => (
                    <div
                        key={item.step}
                        style={{
                            display: "flex",
                            gap: 16,
                            marginBottom: 12,
                            alignItems: "flex-start"
                        }}>
                        <div
                            style={{
                                width: 32,
                                height: 32,
                                minWidth: 32,
                                background: "#312e81",
                                borderRadius: "50%",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                fontWeight: 800,
                                fontSize: 14,
                                color: "#a5b4fc"
                            }}>
                            {item.step}
                        </div>
                        <div
                            style={{
                                background: "#1e1e3a",
                                border: "1px solid #2a2a4a",
                                borderRadius: 10,
                                padding: "12px 16px",
                                flex: 1
                            }}>
                            <div style={{ fontWeight: 700, color: "white", marginBottom: 4 }}>
                                {item.title}
                            </div>
                            <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.75 }}>
                                {item.desc}
                            </div>
                        </div>
                    </div>
                ))}
                <Body>
                    This loading pattern — where the browser does all the building — is called{" "}
                    <strong style={{ color: "#fbbf24" }}>Client-Side Rendering (CSR)</strong>. It
                    works fine for many use cases, but has real drawbacks for a public portfolio.
                    We'll cover those next.
                </Body>
            </SlideShell>
        )
    },

    {
        label: "What is CSR & Why It Matters",
        component: (
            <SlideShell>
                <SlideName emoji="🌐" text="Key Concept" />
                <H>Client-Side Rendering (CSR) — What Does "Client" Even Mean?</H>
                <Sub>
                    This word sounds complicated, but once you understand it, the difference between
                    all three tools will make total sense.
                </Sub>
                <Body>
                    In web development, the word{" "}
                    <strong style={{ color: "white" }}>"client"</strong> just means{" "}
                    <strong style={{ color: "white" }}>the browser on your device</strong> — Chrome,
                    Firefox, Safari on your laptop or phone. It's called a "client" because it's
                    making requests to a server (another computer somewhere on the internet). The
                    word <strong style={{ color: "white" }}>"rendering"</strong> means{" "}
                    <strong style={{ color: "white" }}>
                        building the visual page you see on screen
                    </strong>
                    . So "Client-Side Rendering" means: your browser does all the work to build and
                    display the page.
                </Body>
                <Callout emoji="🍔" title="The Meal Kit Analogy">
                    <strong style={{ color: "#fbbf24" }}>Client-Side Rendering (Vite)</strong> is
                    like a meal kit delivery service. The warehouse (server) sends you a box of raw
                    ingredients — uncooked chicken, unwashed vegetables, unboiled pasta. Your
                    browser is your kitchen. You do all the cooking at home. The food eventually
                    gets made, but only after YOU put in the work.
                    <br />
                    <br />
                    <strong style={{ color: "#86efac" }}>Server-Side Rendering (Next.js)</strong> is
                    like ordering takeout from a restaurant. The kitchen (server) cooks the full
                    meal for you. By the time it arrives at your door, it's hot, plated, and ready
                    to eat immediately. Zero cooking on your end.
                </Callout>
                <SectionTitle>Why CSR is a problem specifically for your portfolio</SectionTitle>
                {[
                    {
                        icon: "🔍",
                        title: "Google can't read your portfolio to show it in search results",
                        desc: "When Google's search robot visits a CSR website, it often sees a nearly blank page — because the actual content only exists after JavaScript runs in a browser. Google's robot doesn't always wait for that. This means even if you have a brilliant portfolio, Google might never show it when someone searches your name. This problem is called an SEO (Search Engine Optimization) issue.",
                        color: "#1a0a2e",
                        border: "#7c3aed",
                        textColor: "#e9d5ff"
                    },
                    {
                        icon: "📱",
                        title: "Slow first load on phones or bad WiFi",
                        desc: "Someone visiting your portfolio from their phone at a coffee shop might stare at a blank white screen for 3 to 5 seconds before anything appears — because all that JavaScript has to download first. For an employer clicking your resume link, that's a terrible first impression. They might click away before your page even loads.",
                        color: "#1a1a0a",
                        border: "#b45309",
                        textColor: "#fed7aa"
                    },
                    {
                        icon: "👁️",
                        title: "The blank screen problem",
                        desc: "With CSR, there's always a moment — sometimes very short, sometimes painfully long — where the user sees nothing but white space. This is sometimes called the 'flash of empty content.' It makes the website feel broken or unfinished, even if it's perfect once it loads.",
                        color: "#1a0a0a",
                        border: "#dc2626",
                        textColor: "#fecaca"
                    }
                ].map((item) => (
                    <Card key={item.title} color={item.color} border={item.border}>
                        <div style={{ fontWeight: 700, color: "white", marginBottom: 6 }}>
                            {item.icon} {item.title}
                        </div>
                        <div style={{ color: item.textColor, fontSize: 14, lineHeight: 1.8 }}>
                            {item.desc}
                        </div>
                    </Card>
                ))}
                <Body>
                    None of these problems are dealbreakers for every project — CSR is great for
                    logged-in apps and dashboards. But for a public portfolio you want employers to
                    find and load instantly? We need something better.
                </Body>
            </SlideShell>
        )
    },

    {
        label: "What is Next.js?",
        component: (
            <SlideShell>
                <SlideName emoji="🏡" text="Tool #3" />
                <H>Next.js — The Professional Full Package</H>
                <Sub>
                    Next.js is a complete framework built on top of React. It solves the problems
                    that Vanilla React and Vite leave unsolved.
                </Sub>
                <Callout emoji="🏠" title="Analogy: Buying a Fully Equipped Model Home">
                    Imagine three ways to get a house. Vanilla React: you buy an empty lot — just
                    land. You hire separate architects, plumbers, electricians, and framers. You
                    coordinate everything from scratch. Vite: you get a house with the walls and
                    roof already built — faster start, but you still wire the electricity yourself
                    and install your own plumbing. Next.js: you buy a fully finished model home.
                    Electricity is wired. Plumbing works. WiFi is set up. Everything is done
                    correctly from day one. You walk in and immediately start decorating the rooms
                    the way you want — because the infrastructure is already perfect.
                </Callout>
                <Body>
                    Next.js was created by a company called{" "}
                    <strong style={{ color: "white" }}>Vercel</strong> in 2016 and has become one of
                    the most widely used web frameworks in the world. Companies like Netflix,
                    TikTok, Hulu, Nike, Uber, and GitHub all use it. The reason is simple: it
                    handles the complex, difficult infrastructure automatically — routing,
                    performance, SEO, server logic — so developers can focus on building features
                    that actually matter to users.
                </Body>
                <SectionTitle>What Next.js gives you that the others don't</SectionTitle>
                {[
                    {
                        icon: "📂",
                        title: "File-Based Routing — we'll explain this in depth next!",
                        desc: "Your website pages come automatically from your folders. Make a folder called 'about' inside the app folder, and your website instantly has a page at /about. Zero routing code needed.",
                        color: "#1e1b4b",
                        border: "#4338ca",
                        textColor: "#c7d2fe"
                    },
                    {
                        icon: "🖥️",
                        title: "Server-Side Rendering (SSR)",
                        desc: "Pages can be built fresh on the server before reaching your browser. You see complete, full content the instant the page arrives — no waiting for JavaScript to run first.",
                        color: "#1a2e1a",
                        border: "#166534",
                        textColor: "#d1fae5"
                    },
                    {
                        icon: "📸",
                        title: "Static Site Generation (SSG)",
                        desc: "Pages are pre-built once when you deploy. Perfect for portfolios — insanely fast load times and free to host.",
                        color: "#1a1a2e",
                        border: "#1d4ed8",
                        textColor: "#bfdbfe"
                    },
                    {
                        icon: "🔌",
                        title: "Built-in API Routes",
                        desc: "Need a contact form that sends emails? Or data from a database? Next.js can handle both your frontend AND your backend logic in the same project.",
                        color: "#2a1a0a",
                        border: "#92400e",
                        textColor: "#fed7aa"
                    }
                ].map((item) => (
                    <Card key={item.title} color={item.color} border={item.border}>
                        <div style={{ fontWeight: 700, color: "white", marginBottom: 6 }}>
                            {item.icon} {item.title}
                        </div>
                        <div style={{ color: item.textColor, fontSize: 14, lineHeight: 1.75 }}>
                            {item.desc}
                        </div>
                    </Card>
                ))}
            </SlideShell>
        )
    },

    {
        label: "File-Based Routing — Deep Dive",
        component: (
            <SlideShell>
                <SlideName emoji="📂" text="Key Concept" />
                <H>File-Based Routing — Let's Really Understand This</H>
                <Sub>
                    This sounds technical but it's one of the most beginner-friendly things about
                    Next.js. Once it clicks, it feels like magic.
                </Sub>
                <Body>
                    Every website you've ever visited has different pages at different addresses.
                    When you go to <strong style={{ color: "white" }}>instagram.com</strong> you see
                    your feed. When you go to{" "}
                    <strong style={{ color: "white" }}>instagram.com/settings</strong> you see
                    account settings. When you go to{" "}
                    <strong style={{ color: "white" }}>instagram.com/yourname</strong> you see
                    someone's profile page. The part after the slash — like /settings or /yourname —
                    is called a <strong style={{ color: "white" }}>route</strong>. Each route shows
                    a different page with different content.
                </Body>
                <Body>
                    In Vanilla React or Vite,{" "}
                    <strong style={{ color: "white" }}>
                        you have to manually write code that maps every URL to a page.
                    </strong>{" "}
                    You write something like "when the URL is /about, show the About component. When
                    the URL is /contact, show the Contact component." You maintain this whole map
                    yourself in a separate routing file. As your site grows, this file gets
                    complicated, and one mistake breaks navigation everywhere.
                </Body>
                <Callout
                    emoji="✨"
                    title="Next.js's Big Idea: Your Folder Structure IS Your Website's Navigation">
                    In Next.js, you don't write any routing code at all. The name of your folder
                    automatically becomes the URL path. Next.js looks at your file structure and
                    creates all the routes for you. Create a folder named "about" and you have a
                    /about page. Create a folder named "contact" and you have a /contact page.
                    Delete the folder and the page is gone. It's that direct.
                </Callout>
                <SectionTitle>
                    Your portfolio's folder structure → your actual website URLs
                </SectionTitle>
                {[
                    {
                        folder: "app/page.tsx",
                        url: "yourname.vercel.app/",
                        what: "🏠 Home — the first page employers see",
                        color: "#166534"
                    },
                    {
                        folder: "app/about/page.tsx",
                        url: "yourname.vercel.app/about",
                        what: "👤 About Me — your background and story",
                        color: "#1d4ed8"
                    },
                    {
                        folder: "app/projects/page.tsx",
                        url: "yourname.vercel.app/projects",
                        what: "💼 Projects — your work and accomplishments",
                        color: "#7c3aed"
                    },
                    {
                        folder: "app/contact/page.tsx",
                        url: "yourname.vercel.app/contact",
                        what: "📬 Contact — how employers can reach you",
                        color: "#b45309"
                    }
                ].map((item) => (
                    <div
                        key={item.folder}
                        style={{
                            display: "grid",
                            gridTemplateColumns: "1fr auto 1fr",
                            gap: 8,
                            alignItems: "center",
                            marginBottom: 10
                        }}>
                        <div
                            style={{
                                background: "#111827",
                                border: "1px solid #374151",
                                borderRadius: 8,
                                padding: "10px 14px",
                                fontFamily: "monospace",
                                fontSize: 13,
                                color: "#fbbf24"
                            }}>
                            📁 {item.folder}
                        </div>
                        <div style={{ color: "#4b5563", fontSize: 20, textAlign: "center" }}>→</div>
                        <div
                            style={{
                                background: "#0f172a",
                                border: `1px solid ${item.color}`,
                                borderRadius: 8,
                                padding: "10px 14px"
                            }}>
                            <div
                                style={{
                                    fontFamily: "monospace",
                                    fontSize: 12,
                                    color: "#6ee7b7",
                                    marginBottom: 3
                                }}>
                                🔒 {item.url}
                            </div>
                            <div style={{ fontSize: 12, color: "#94a3b8" }}>{item.what}</div>
                        </div>
                    </div>
                ))}
                <SectionTitle>See it on a real website right now</SectionTitle>
                <Body>
                    Open a new tab and look at the URL bar as you click around{" "}
                    <strong style={{ color: "white" }}>vercel.com</strong>. Notice how the URL
                    changes to /docs, /pricing, /blog as you navigate. Each of those words in the
                    URL corresponds directly to a folder in Next.js's project. You're literally
                    seeing the folder structure reflected in the browser address bar every time you
                    click a link.
                </Body>
                <Card color="#1e1b4b" border="#4338ca">
                    <div style={{ fontWeight: 700, color: "#a5b4fc", marginBottom: 6 }}>
                        💡 Why This Is Huge for Beginners
                    </div>
                    <div style={{ color: "#c7d2fe", fontSize: 14, lineHeight: 1.75 }}>
                        You never have to learn React Router, never write routing logic, never debug
                        a broken navigation system. You just make folders. The structure of your
                        project files becomes the structure of your website. It's intuitive, visual,
                        and hard to break.
                    </div>
                </Card>
            </SlideShell>
        )
    },

    {
        label: "SSR Explained With Real Sites",
        component: (
            <SlideShell>
                <SlideName emoji="🖥️" text="Key Concept" />
                <H>Server-Side Rendering (SSR) — What Is a "Server" in Plain English?</H>
                <Sub>
                    Let's start from the absolute beginning, because the word "server" trips up
                    almost every beginner.
                </Sub>
                <Body>
                    A <strong style={{ color: "white" }}>server</strong> is just a computer. That's
                    it. But it's a very specific kind of computer — one that lives in a data center
                    somewhere (not your house), stays on 24 hours a day 7 days a week, and has one
                    job:{" "}
                    <strong style={{ color: "white" }}>
                        respond when someone on the internet asks it for something.
                    </strong>{" "}
                    When you type a website address into your browser, you're sending a tiny message
                    across the internet to a server that says "hey, I want to see your website." The
                    server receives that message and sends something back.
                </Body>
                <Body>
                    "Rendering" means building the visual HTML page — the actual content a browser
                    can display. So "Server-Side Rendering" means:{" "}
                    <strong style={{ color: "white" }}>
                        the server builds the complete, finished HTML page before sending it to your
                        browser.
                    </strong>{" "}
                    When your browser receives it, the page is already done. Your browser just
                    displays it — no building required.
                </Body>
                <Callout
                    emoji="🍕"
                    title="Two Pizza Restaurants — Same End Result, Very Different Process">
                    <strong style={{ color: "#fbbf24" }}>Restaurant A (CSR — like Vite):</strong>{" "}
                    You walk in and they hand you a box of raw ingredients — uncooked dough, a jar
                    of sauce, shredded cheese. There's a small oven at your table. You assemble and
                    cook your own pizza. Eventually you eat, but you had to do all the work after
                    arriving. If your table oven is slow (old phone, bad WiFi), you wait even
                    longer.
                    <br />
                    <br />
                    <strong style={{ color: "#86efac" }}>
                        Restaurant B (SSR — like Next.js):
                    </strong>{" "}
                    You call ahead. The kitchen (the server) already knows your order and starts
                    cooking before you leave home. When you walk in, a hot, perfectly made pizza is
                    waiting on the table. You sit down and eat immediately. The kitchen did all the
                    work so you didn't have to.
                </Callout>
                <SectionTitle>
                    Real websites using SSR — visit these and think about why
                </SectionTitle>
                {[
                    {
                        url: "amazon.com",
                        site: "Amazon",
                        why: "Every single product page is built fresh by Amazon's servers. Why? Because stock levels change by the minute, prices update constantly, and your recommendations are personalized specifically to your account. A page built for you at 9am is different from one built for someone else at 9pm. Only SSR can do this.",
                        icon: "🛒",
                        tag: "SSR"
                    },
                    {
                        url: "twitter.com / x.com",
                        site: "X (Twitter)",
                        why: "Your timeline is completely unique to you — it's built by a server that knows exactly who you follow and what you've engaged with. Every person who opens Twitter sees a different page. That personalization requires the server to build it fresh each time.",
                        icon: "🐦",
                        tag: "SSR"
                    },
                    {
                        url: "airbnb.com",
                        site: "Airbnb",
                        why: "When you search for a place to stay in Tokyo for 2 people from Dec 1-5, Airbnb's server filters thousands of listings based on your exact parameters and builds a custom results page just for your search. No pre-built page could do this.",
                        icon: "🏠",
                        tag: "SSR"
                    }
                ].map((item) => (
                    <Card key={item.site} color="#0f1a0f" border="#166534">
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                marginBottom: 6
                            }}>
                            <span style={{ fontSize: 20 }}>{item.icon}</span>
                            <span style={{ fontWeight: 800, color: "white", fontSize: 16 }}>
                                {item.site}
                            </span>
                            <Tag color="#166534" text="#86efac">
                                {item.tag}
                            </Tag>
                        </div>
                        <URLBar url={item.url} />
                        <div style={{ color: "#d1fae5", fontSize: 14, lineHeight: 1.75 }}>
                            {item.why}
                        </div>
                    </Card>
                ))}
            </SlideShell>
        )
    },

    {
        label: "SSG Explained With Real Sites",
        component: (
            <SlideShell>
                <SlideName emoji="📸" text="Key Concept" />
                <H>Static Site Generation (SSG) — Pre-Built and Perfect for Portfolios</H>
                <Sub>
                    This is exactly what we'll use for your portfolio. It's the fastest, cheapest
                    option — and it's ideal when your content doesn't change every minute.
                </Sub>
                <Callout emoji="📰" title="Analogy: A Printed Newspaper vs. a Live News Broadcast">
                    <strong style={{ color: "#fbbf24" }}>SSR</strong> is like a live news broadcast
                    — every time someone tunes in, reporters cover fresh breaking news happening
                    right now. It's up-to-date and dynamic, but requires a full camera crew,
                    satellite uplink, and production team running constantly in real time.
                    <br />
                    <br />
                    <strong style={{ color: "#86efac" }}>SSG</strong> is like printing a newspaper —
                    the reporters write all the articles once, everything gets printed in a big
                    batch in the morning, and copies go out to newsstands all day. Handing someone a
                    paper is fast and cheap. You don't need a live production crew for every reader.
                    The content was "locked in" at print time.
                </Callout>
                <Body>
                    With Static Site Generation, Next.js builds all of your pages{" "}
                    <strong style={{ color: "white" }}>
                        exactly once — at the moment you deploy your website to the internet.
                    </strong>{" "}
                    It creates a set of finished HTML files, like printing those newspapers. When
                    visitors come to your site, they just receive those pre-built files. No server
                    has to think, calculate, run code, or do any work per visitor. It's instant.
                </Body>
                <Body>
                    For your portfolio, this is perfect. Your About page doesn't change every hour.
                    Your Projects page stays the same until you add a new project. Your Contact page
                    is always the same contact info. There's no reason to rebuild those pages every
                    single time someone visits. Build them once at deploy time, and serve them to
                    every visitor instantly.
                </Body>
                <SectionTitle>
                    Why SSG is the right choice for your portfolio specifically
                </SectionTitle>
                {[
                    {
                        icon: "⚡",
                        title: "Fastest possible load time — no excuses",
                        desc: "When an employer clicks the link on your resume, they see your portfolio in under a second. There's no server computing, no JavaScript building in the browser, no waiting. Just instant content. Speed = professionalism.",
                        color: "#0f1a2e",
                        border: "#1d4ed8",
                        textColor: "#bfdbfe"
                    },
                    {
                        icon: "💸",
                        title: "100% free to host on Vercel forever",
                        desc: "Static files are just HTML, CSS, and JavaScript files sitting on a server. They require almost no server resources. Vercel hosts them completely free for public projects. No monthly subscription, no credit card needed, no surprise bills.",
                        color: "#0f2a1a",
                        border: "#166534",
                        textColor: "#d1fae5"
                    },
                    {
                        icon: "🔍",
                        title: "Google can find and index every page",
                        desc: "Since the full HTML content is pre-built and ready when Google's robot visits, it can read every single word of your portfolio perfectly. Your name, your skills, your project descriptions — all indexed. When a recruiter Googles your name, your portfolio has a real chance of appearing.",
                        color: "#1e1b4b",
                        border: "#4338ca",
                        textColor: "#c7d2fe"
                    },
                    {
                        icon: "🛡️",
                        title: "Extremely secure and nearly impossible to hack",
                        desc: "Static files have no database, no server-side logic running, no login system to exploit. There's almost nothing for attackers to target. It's the safest possible way to host a website.",
                        color: "#2a1a0a",
                        border: "#92400e",
                        textColor: "#fed7aa"
                    }
                ].map((item) => (
                    <Card key={item.title} color={item.color} border={item.border}>
                        <div style={{ fontWeight: 700, color: "white", marginBottom: 6 }}>
                            {item.icon} {item.title}
                        </div>
                        <div style={{ color: item.textColor, fontSize: 14, lineHeight: 1.8 }}>
                            {item.desc}
                        </div>
                    </Card>
                ))}
                <SectionTitle>Real websites using SSG right now</SectionTitle>
                {[
                    {
                        url: "tailwindcss.com",
                        name: "Tailwind CSS Website",
                        note: "The entire marketing site and documentation is pre-built. Content doesn't change per visitor, so SSG is perfect — fast loads for millions of developers daily."
                    },
                    {
                        url: "vercel.com/docs",
                        name: "Vercel Documentation",
                        note: "Thousands of documentation pages, all pre-built at deploy time. Loads instantly for every developer who visits."
                    }
                ].map((item) => (
                    <Card
                        key={item.url}
                        color="#111827"
                        border="#374151"
                        style={{ marginBottom: 8 }}>
                        <div style={{ fontWeight: 700, color: "white", marginBottom: 4 }}>
                            🌐 {item.name} <Tag>SSG</Tag>
                        </div>
                        <URLBar url={item.url} />
                        <div style={{ color: "#9ca3af", fontSize: 13, lineHeight: 1.7 }}>
                            {item.note}
                        </div>
                    </Card>
                ))}
            </SlideShell>
        )
    },

    {
        label: "All Three Tools Compared",
        component: (
            <SlideShell>
                <SlideName emoji="📊" text="Compare" />
                <H>All Three Tools Side by Side</H>
                <Sub>
                    Now that we understand each tool deeply, let's see them compared directly — no
                    jargon.
                </Sub>
                <div
                    style={{
                        overflowX: "auto",
                        borderRadius: 14,
                        border: "1px solid #2a2a4a",
                        marginBottom: 24
                    }}>
                    <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 14 }}>
                        <thead>
                            <tr style={{ background: "#1a1a2e" }}>
                                <th
                                    style={{
                                        padding: "14px 18px",
                                        textAlign: "left",
                                        color: "#6b7280",
                                        fontWeight: 700,
                                        fontSize: 12,
                                        letterSpacing: 1,
                                        textTransform: "uppercase"
                                    }}>
                                    Feature
                                </th>
                                <th
                                    style={{
                                        padding: "14px 18px",
                                        textAlign: "left",
                                        color: "#fb923c",
                                        fontWeight: 700
                                    }}>
                                    🧱 Vanilla React
                                </th>
                                <th
                                    style={{
                                        padding: "14px 18px",
                                        textAlign: "left",
                                        color: "#fbbf24",
                                        fontWeight: 700
                                    }}>
                                    ⚡ Vite + React
                                </th>
                                <th
                                    style={{
                                        padding: "14px 18px",
                                        textAlign: "left",
                                        color: "#818cf8",
                                        fontWeight: 700
                                    }}>
                                    🏡 Next.js
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {[
                                {
                                    f: "Setup speed",
                                    v: "🐢 Slow — lots of manual config",
                                    vite: "⚡ Very fast — one command",
                                    nxt: "✅ Template ready instantly"
                                },
                                {
                                    f: "Routing (pages)",
                                    v: "❌ You write all routing code yourself",
                                    vite: "⚠️ Install React Router separately",
                                    nxt: "✅ Automatic — folders = pages"
                                },
                                {
                                    f: "How pages load",
                                    v: "🌐 Browser builds page (CSR)",
                                    vite: "🌐 Browser builds page (CSR)",
                                    nxt: "🖥️ Server or pre-built (SSR/SSG)"
                                },
                                {
                                    f: "Good for Google?",
                                    v: "⚠️ Often not indexed well",
                                    vite: "⚠️ Often not indexed well",
                                    nxt: "✅ Yes — excellent SEO"
                                },
                                {
                                    f: "First load speed",
                                    v: "🐢 Can be slow",
                                    vite: "🐢 Can be slow",
                                    nxt: "🚀 Very fast"
                                },
                                {
                                    f: "Backend included?",
                                    v: "❌ Separate server required",
                                    vite: "❌ Separate server required",
                                    nxt: "✅ Yes — API routes built in"
                                },
                                {
                                    f: "Free hosting?",
                                    v: "⚠️ Possible but complex",
                                    vite: "⚠️ Possible but limited",
                                    nxt: "✅ Vercel — free and easy"
                                },
                                {
                                    f: "Best for",
                                    v: "Learning core React concepts",
                                    vite: "Dashboards, internal tools",
                                    nxt: "Portfolios, public sites, production apps"
                                }
                            ].map((row, i) => (
                                <tr
                                    key={row.f}
                                    style={{ background: i % 2 === 0 ? "#111118" : "#15151f" }}>
                                    <td
                                        style={{
                                            padding: "12px 18px",
                                            color: "#94a3b8",
                                            fontWeight: 600
                                        }}>
                                        {row.f}
                                    </td>
                                    <td style={{ padding: "12px 18px", color: "#6b7280" }}>
                                        {row.v}
                                    </td>
                                    <td style={{ padding: "12px 18px", color: "#9ca3af" }}>
                                        {row.vite}
                                    </td>
                                    <td
                                        style={{
                                            padding: "12px 18px",
                                            color: "#c7d2fe",
                                            fontWeight: 600
                                        }}>
                                        {row.nxt}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Card color="#0f2a1a" border="#166534">
                    <div style={{ fontWeight: 800, color: "#86efac", marginBottom: 6 }}>
                        🎯 Why Next.js Wins for Your Portfolio
                    </div>
                    <div style={{ color: "#d1fae5", fontSize: 14, lineHeight: 1.8 }}>
                        Your portfolio needs to load fast (employers judge in seconds), be
                        discoverable on Google (so recruiters can find you), cost nothing to host
                        (you're a student), and be simple to set up (this is week 4, not week 40).
                        Next.js with SSG checks every single one of those boxes. It's not even
                        close.
                    </div>
                </Card>
            </SlideShell>
        )
    },

    {
        label: "Your Portfolio Project",
        component: (
            <SlideShell>
                <SlideName emoji="🎨" text="Project" />
                <H>Your Portfolio — What We're Actually Building This Week</H>
                <Sub>
                    Let's connect every concept we just learned to the real project you're about to
                    build.
                </Sub>
                <Body>
                    This week you will build a real, professional resume portfolio website using a
                    Next.js template. You'll customize it with your name, photo, skills, and
                    projects — and by the end of the week it will be live on the internet with a
                    real URL you can share with anyone, put on your resume, and link from your
                    LinkedIn. Let's walk through exactly how the concepts we covered today connect
                    to what you're building.
                </Body>
                <SectionTitle>How your portfolio uses what we just learned</SectionTitle>
                {[
                    {
                        icon: "📂",
                        title: "File-Based Routing creates your pages automatically",
                        desc: "You'll have four folders: one each for Home, About, Projects, and Contact. Each folder automatically becomes a page. When you add a new page to your portfolio someday, you just make a new folder. No routing code, no configuration, no debugging a broken navigation system.",
                        badge: "File-Based Routing",
                        badgeColor: "#312e81",
                        badgeText: "#a5b4fc"
                    },
                    {
                        icon: "📸",
                        title: "Static Site Generation makes it blazing fast and free",
                        desc: "When you push your code to Vercel, Next.js builds all four of your pages into finished HTML files right then — once. Every employer who visits your portfolio after that gets those pre-built files in milliseconds. The site never slows down, never goes down, and costs you nothing to host.",
                        badge: "SSG",
                        badgeColor: "#1e3a1e",
                        badgeText: "#86efac"
                    },
                    {
                        icon: "🔍",
                        title: "No CSR means Google can read your portfolio",
                        desc: "Because your pages are fully pre-built HTML (not JavaScript that assembles in the browser), Google's search robot reads every word perfectly. Your name, your skills, your project descriptions — all potentially indexed. This is a massive advantage for job searching.",
                        badge: "SEO Friendly",
                        badgeColor: "#1a2a0a",
                        badgeText: "#bef264"
                    },
                    {
                        icon: "🚀",
                        title: "Deployed on Vercel — live on the internet in minutes",
                        desc: "Vercel, the same company that created Next.js, offers completely free hosting for exactly this kind of static Next.js project. You connect your GitHub account, push your code, and Vercel automatically builds and publishes your site. Every time you make a change and push it, Vercel rebuilds and updates the live site automatically.",
                        badge: "Free Hosting",
                        badgeColor: "#0f2a1a",
                        badgeText: "#34d399"
                    }
                ].map((item) => (
                    <Card key={item.title}>
                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: 8,
                                marginBottom: 8,
                                flexWrap: "wrap"
                            }}>
                            <span style={{ fontSize: 22 }}>{item.icon}</span>
                            <span style={{ fontWeight: 800, color: "white", fontSize: 15 }}>
                                {item.title}
                            </span>
                            <Tag color={item.badgeColor} text={item.badgeText}>
                                {item.badge}
                            </Tag>
                        </div>
                        <div style={{ color: "#94a3b8", fontSize: 14, lineHeight: 1.8 }}>
                            {item.desc}
                        </div>
                    </Card>
                ))}
                <Card color="#1e1b4b" border="#4338ca">
                    <div
                        style={{
                            fontWeight: 800,
                            color: "#a5b4fc",
                            marginBottom: 6,
                            fontSize: 16
                        }}>
                        🏁 What You'll Have By Friday
                    </div>
                    <div style={{ color: "#c7d2fe", fontSize: 15, lineHeight: 1.85 }}>
                        A real URL — something like{" "}
                        <span style={{ fontFamily: "monospace", color: "#818cf8" }}>
                            yourname.vercel.app
                        </span>{" "}
                        — that you can put on your resume today. A portfolio that loads instantly,
                        looks professional, and can be found on Google. This is the first real thing
                        in your developer portfolio, and it starts this week.
                    </div>
                </Card>
            </SlideShell>
        )
    },

    {
        label: "Knowledge Check Quiz",
        component: (
            <QuizSlide
                questions={[
                    {
                        q: "You visit amazon.com and see a product page with live pricing, your personalized recommendations, and real-time stock information. This page is different for every person who visits. What rendering method makes this possible?",
                        options: [
                            "CSR — your browser builds the page from JavaScript",
                            "SSR — Amazon's server builds a fresh page for each visit",
                            "SSG — the page was pre-built once when Amazon deployed their site",
                            "File-based routing — it depends on which folder the page is in"
                        ],
                        answer: 1,
                        explanation:
                            "SSR — Server-Side Rendering! Amazon's servers build a completely fresh, personalized product page every single time someone visits. The prices, stock levels, and recommendations are all different per person and change constantly — which means they can never be pre-built. The server has to build it fresh each visit."
                    },
                    {
                        q: "Your portfolio website has the same content for everyone who visits. It doesn't change between visits unless you update your code. Which rendering method is fastest AND cheapest for this situation?",
                        options: [
                            "SSR — build it fresh on the server every time someone visits",
                            "CSR — let the visitor's browser build it from JavaScript",
                            "SSG — pre-build all the pages once when you deploy the site",
                            "You need a database to store the pages"
                        ],
                        answer: 2,
                        explanation:
                            "SSG — Static Site Generation! Since your portfolio content is the same for every visitor and doesn't change between visits, there's no reason to rebuild it every time. Pre-build it once at deploy time, host it as plain HTML files on Vercel for free, and it loads in milliseconds for every single visitor. Perfect for portfolios."
                    },
                    {
                        q: "You create a folder called 'contact' inside the app folder of your Next.js project, and put a page.tsx file inside it. What happens to your website?",
                        options: [
                            "Nothing yet — you still need to write routing code that maps /contact to this folder",
                            "A page automatically appears at yoursite.com/contact with no extra code",
                            "It creates a database table called 'contact'",
                            "Next.js will throw an error because you need to register the route first"
                        ],
                        answer: 1,
                        explanation:
                            "A page automatically appears at /contact with zero routing code! This is file-based routing — the folder name becomes the URL path automatically. Next.js reads your folder structure and builds all the routes for you. This is one of the biggest beginner-friendly features of Next.js."
                    },
                    {
                        q: "A friend visits your portfolio on their phone with a slow connection. Your site uses SSG (pre-built files). What experience do they have?",
                        options: [
                            "They see a blank white screen while JavaScript downloads and builds the page",
                            "They see the full portfolio almost immediately because the pre-built HTML arrives complete",
                            "The site doesn't work on phones",
                            "They have to wait for a server to build the page for them"
                        ],
                        answer: 1,
                        explanation:
                            "They see the full page almost immediately! With SSG, your pages are already complete HTML files — there's no JavaScript that needs to download and run before the content appears. The browser just receives the finished page and displays it. Even on a slow phone, the content appears fast because there's nothing to compute."
                    },
                    {
                        q: "Why would using Vite (CSR) for your portfolio hurt your chances of employers finding you through Google?",
                        options: [
                            "Google doesn't index websites built with React",
                            "Google's robot sees a nearly blank page because content only appears after JavaScript runs — and Google may not wait for that",
                            "Vite websites don't have URLs that Google can crawl",
                            "Google only searches websites hosted on specific servers"
                        ],
                        answer: 1,
                        explanation:
                            "Google's robot (called Googlebot) visits websites to read their content and decide if they should appear in search results. With CSR (Vite), when Googlebot visits your portfolio it sees an almost empty HTML file — because the actual content only exists after JavaScript runs in a browser. Googlebot often doesn't wait for that. With SSG, the full content is already in the HTML when Googlebot arrives, so it reads everything perfectly and can index your portfolio in search results."
                    }
                ]}
            />
        )
    }
];
