import { useState, useEffect, useRef, useCallback } from "react";

const ICON = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA0MCA0MCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIj4KICA8cmVjdCB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIGZpbGw9IiMwMDAiLz4KICA8dGV4dCB4PSIyMCIgeT0iMjciIGZvbnQtZmFtaWx5PSJtb25vc3BhY2UiIGZvbnQtc2l6ZT0iMjAiIGZvbnQtd2VpZ2h0PSJib2xkIiBmaWxsPSIjZmZmIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIj5PPC90ZXh0Pgo8L3N2Zz4=";

// GIFs - all confirmed direct media URLs from Tenor page fetches
const GIF_OPENING  = "https://media1.tenor.com/m/-NvjO3MRG2EAAAAd/spongebob-im-ready.gif";
const GIF_NAME     = "https://media1.tenor.com/m/IzwwdRSn6MIAAAAd/hotline-bling-drake.gif";
const GIF_MONEY    = "https://media1.tenor.com/m/6hb_HosWS0gAAAAd/dwight-schrute-the-office.gif";
const GIF_CLOSING  = "https://media1.tenor.com/m/DNrIS156OJEAAAAd/mr-burns-excellent.gif";

const WORDMARK = "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMjAgMzAiIHdpZHRoPSIxMjAiIGhlaWdodD0iMzAiPgogIDx0ZXh0IHg9IjAiIHk9IjIyIiBmb250LWZhbWlseT0ibW9ub3NwYWNlIiBmb250LXNpemU9IjE4IiBmb250LXdlaWdodD0iYm9sZCIgZmlsbD0iIzAwMCIgbGV0dGVyLXNwYWNpbmc9IjYiPk9SSTwvdGV4dD4KPC9zdmc+";


const GlobeIcon    = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>);
const TelegramIcon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.894 8.221-1.97 9.28c-.145.658-.537.818-1.084.508l-3-2.21-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.12L7.17 13.6l-2.965-.924c-.643-.204-.657-.643.136-.953l11.57-4.461c.537-.194 1.006.131.983.959z"/></svg>);
const XIcon        = () => (<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>);
const LinkedInIcon = () => (<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>);

const DiscordIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057c.002.022.01.043.027.057a19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.892.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.03zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z"/>
  </svg>
);

const LINKS = [
  { Icon: GlobeIcon,    href:"https://growgami.com/",                       title:"growgami.com" },
  { Icon: TelegramIcon, href:"https://t.me/thecryptowinnerscircle",         title:"telegram" },
  { Icon: XIcon,        href:"https://x.com/growgami",                      title:"x.com/growgami" },
  { Icon: LinkedInIcon, href:"https://www.linkedin.com/company/growgami",   title:"linkedin" },
  { Icon: DiscordIcon,  href:"https://discord.com/invite/3zbyUgV766",       title:"discord" },
];

// total answerable steps for time estimate (excludes branches/gifs)
const TOTAL_STEPS = 12;

const FLOW = [
  { id:0, messages:[
    { type:"gif", src:GIF_OPENING },
    { type:"text", html:"hey! I'm <b>Ori</b>, Growgami's talent bot." },
    { type:"text", html:"we're a web3 growth agency. crypto-native talent only. if that's you, you're in the right place." },
    { type:"text", html:"this is quick, maybe 2 minutes. ready to go?" },
  ], next:{ type:"choices", key:null, choices:["let's go","wait, what is Growgami?"], nextStep:{"let's go":2,"wait, what is Growgami?":1} } },

  { id:1, messages:[
    { type:"text", html:"okay so Growgami builds <b>distribution and GTM systems for crypto products</b>." },
    { type:"text", html:"think 1000+ vetted creators, proven go-to-market playbooks, and custom tech that gets projects to their users fast." },
    { type:"text", html:"we work across strategy, community, content, GTM and more. basically we match the right people to the right projects." },
    { type:"text", html:"more at <a href='https://growgami.com' target='_blank'>growgami.com</a>" },
  ], next:{ type:"choices", key:null, choices:["sounds good, let's go"], nextStep:{"sounds good, let's go":2} } },

  { id:2, messages:[
    { type:"gif", src:GIF_NAME },
    { type:"text", html:"let's start with the basics. what do we call you? name or handle, either works." },
  ], next:{ type:"input", key:"name", placeholder:"your name or handle...", nextStep:3 } },

  { id:3, messages:[
    { type:"text", html:"love that, <b>{name}</b>. two quick ones." },
    { type:"text", html:"what's your <b>email</b> and <b>Telegram handle</b>? (e.g. you@email.com and @yourid)" },
  ], next:{ type:"input", key:"emailTelegram", placeholder:"email and @telegram", nextStep:4 } },

  { id:4, messages:[
    { type:"text", html:"and your <b>Twitter / X link</b>?" },
  ], next:{ type:"input", key:"twitter", placeholder:"https://x.com/yourhandle", nextStep:5 } },

  { id:5, messages:[
    { type:"text", html:"where in the world are you, and what <b>timezone</b> do you operate in? (e.g. Manila, Philippines, UTC+8)" },
  ], next:{ type:"input", key:"locationTimezone", placeholder:"city, country, UTC+X", nextStep:6 } },

  { id:6, messages:[
    { type:"text", html:"now the fun part. what are you actually good at?" },
    { type:"text", html:"give us a <b>primary role</b> and a secondary if you have one. (e.g. strategist, community manager)" },
  ], next:{ type:"input", key:"roles", placeholder:"primary role, secondary role or n/a", nextStep:7 } },

  { id:7, messages:[
    { type:"gif", src:GIF_MONEY },
    { type:"text", html:"what does your <b>weekly schedule</b> look like, and are you after full-time or part-time?" },
    { type:"text", html:"something like: Mon to Fri, 9am to 5pm UTC+8, part-time" },
  ], next:{ type:"input", key:"scheduleWorkType", placeholder:"schedule, full-time or part-time", nextStep:8 } },

  { id:8, messages:[
    { type:"text", html:"and the rate talk. what's your <b>expected weekly rate in USD</b>? stays confidential, just helps us match you better." },
  ], next:{ type:"input", key:"rate", placeholder:"e.g. $500/week", nextStep:9 } },

  { id:9, messages:[
    { type:"text", html:"almost there! drop your <b>CV or portfolio</b>. PDF, PNG, or JPEG only." },
  ], next:{ type:"file", key:"cv", label:"upload CV / portfolio", optional:true, nextStep:10 } },

  { id:10, messages:[
    { type:"text", html:"got a <b>portfolio link</b>? drop it here or type n/a." },
  ], next:{ type:"input", key:"portfolioLink", placeholder:"portfolio link or n/a", nextStep:11 } },

  { id:11, messages:[
    { type:"text", html:"okay <b>{name}</b>, that's a wrap. review your answers below and hit submit when you're good." },
  ], next:{ type:"summary", nextStep:12 } },

  { id:12, messages:[
    { type:"gif", src:GIF_CLOSING },
    { type:"text", html:"you're officially in the Growgami talent pool! the team will review and hit you up if there's a match." },
    { type:"text", html:"while you wait, come hang in the <b>Growgami Garden</b>. it's our community for crypto-native talent. connect, collab, stay in the loop on opportunities." },
    { type:"text", html:"join here: <a href='https://t.me/+7vibplCag3U3YmJk' target='_blank'>t.me/growgami-garden</a>" },
    { type:"text", html:"see you on the other side. Ori out." },
    { type:"text", html:"oh and give us a follow while you're at it, links are right below!" },
  ], next:{ type:"done" } },
]


// custom back reactions per step  -  instant, no typing indicator
const BACK_REACTIONS = {
  2: "let's get your name right.",
  3: "updating your contact details?",
  4: "changing your X profile?",
  5: "updating your location or timezone?",
  6: "reconsidering the role?",
  7: "adjusting your schedule or work preference?",
  8: "reconsidering your rate?",
  9: "swapping your CV?",
  10: "updating your portfolio link?",
};

const SUMMARY_LABELS = {
  name:"name",
  emailTelegram:"email & telegram",
  twitter:"twitter / X",
  locationTimezone:"location & timezone",
  roles:"roles",
  scheduleWorkType:"schedule & work type",
  rate:"weekly rate",
  cv:"CV / portfolio",
  portfolioLink:"portfolio link",
};

function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }
function interp(html, a) { return html.replace(/\{(\w+)\}/g, (_, k) => a[k] || ""); }

const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwrGdpbU9LrThn0_vq_lUfnnEq91cZZrPHr5TeszZ6913P029acOholQutTrVRRCrqEGQ/exec";

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

async function submitToSheets(data, fileObjects) {
  try {
    const payload = { ...data };

    // encode CV file if present
    if (fileObjects.cv) {
      payload.cvBase64 = await fileToBase64(fileObjects.cv);
      payload.cvFileName = fileObjects.cv.name;
      payload.cvMimeType = fileObjects.cv.type || "application/octet-stream";
    }

    try {
      const res = await fetch(APPS_SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "text/plain" },
        body: JSON.stringify(payload),
      });
    } catch (fetchErr) {
      console.error("fetch failed:", fetchErr);
    }
  } catch (err) {
    console.error("submission error:", err);
  }
}

// confetti particle
function spawnConfetti(container) {
  const colors = ["#f9f9f9","#888","#444","#ccc","#fff"];
  for (let i = 0; i < 80; i++) {
    const el = document.createElement("div");
    const size = Math.random() * 8 + 4;
    el.style.cssText = `
      position:absolute;
      width:${size}px;height:${size}px;
      background:${colors[Math.floor(Math.random()*colors.length)]};
      border-radius:${Math.random()>0.5?"50%":"2px"};
      left:${Math.random()*100}%;
      top:50%;
      pointer-events:none;
      opacity:1;
      transform:translateY(0) rotate(0deg);
      transition:transform ${0.8+Math.random()*1.2}s ease-out, opacity ${0.8+Math.random()*0.8}s ease-out ${0.4}s;
    `;
    container.appendChild(el);
    requestAnimationFrame(() => {
      el.style.transform = `translateY(${-200 - Math.random()*300}px) rotate(${Math.random()*720}deg) translateX(${(Math.random()-0.5)*300}px)`;
      el.style.opacity = "0";
    });
    setTimeout(() => el.remove(), 2500);
  }
}

export default function App() {
  const [msgs, setMsgs] = useState([]);
  const [inputVis, setInputVis] = useState(false);
  const [placeholder, setPlaceholder] = useState("");
  const [inputVal, setInputVal] = useState("");
  const [choices, setChoices] = useState([]);
  const [filePrompt, setFilePrompt] = useState(null);
  const [summaryVisible, setSummaryVisible] = useState(false);
  const [summaryEdits, setSummaryEdits] = useState({});
  const [summaryErrors, setSummaryErrors] = useState({});
  const [stepHistory, setStepHistory] = useState([]);
  const [prevAnswers, setPrevAnswers] = useState({});
  const [done, setDone] = useState(false);
  const [typing, setTyping] = useState(false);
  const [progress, setProgress] = useState(0);
  const [celebrating, setCelebrating] = useState(false);

  const sendRef = useRef(null);
  const answers = useRef({});
  const endRef = useRef(null);
  const inputRef = useRef(null);
  const fileRef = useRef(null);
  const fpRef = useRef(null);
  const confettiRef = useRef(null);

  const chatRef = useRef(null);
  const scroll = useCallback(() => {
    setTimeout(() => {
      if (chatRef.current) {
        chatRef.current.scrollTop = chatRef.current.scrollHeight;
      }
      endRef.current?.scrollIntoView({ behavior:"smooth" });
    }, 80);
  }, []);

  const addMsg = useCallback(msg => {
    setMsgs(p => [...p, { ...msg, id: Date.now() + Math.random() }]);
    scroll();
  }, []);

  const run = useCallback(async id => {
    const step = FLOW.find(f => f.id === id);
    if (!step) return;
    // progress based on answerable steps (0-17 = questions, 18+ = wrap up)
    const pct = Math.min(Math.round((id / 11) * 100), 100);
    setProgress(pct);
    setStepHistory(prev => [...prev, id]);

    for (let i = 0; i < step.messages.length; i++) {
      const m = step.messages[i];

      if (m.type === "gif") {
        // GIFs appear instantly with a small pause, no typing indicator
        await sleep(i === 0 ? 400 : 500);
        addMsg({ type:"gif", src: m.src });
        scroll();
      } else {
        // pause before typing starts
        await sleep(i === 0 ? 700 : 1000);
        setTyping(true); scroll();
        const charLen = (m.html || "").replace(/<[^>]+>/g, "").length;
        const typingMs =
          charLen <= 25  ? 600  + Math.random() * 200  :
          charLen <= 60  ? 900  + Math.random() * 400  :
          charLen <= 120 ? 1400 + Math.random() * 400  :
                           1900 + Math.random() * 500  ;
        await sleep(typingMs);
        setTyping(false);
        await sleep(60);
        addMsg({ type:"bot", html: interp(m.html, answers.current) });
      }
    }

    // comfortable pause after last message before input/choices appear
    await sleep(600 + Math.random() * 200);
    const nx = step.next;

    if (nx.type === "input") {
      setPlaceholder(nx.placeholder);
      setInputVis(true);
      setTimeout(() => { scroll(); inputRef.current?.focus(); }, 120);

      sendRef.current = val => {
        if (!val.trim()) return;
        if (nx.key) answers.current[nx.key] = val.trim();
        addMsg({ type:"user", text: val.trim() });
        setInputVis(false); setInputVal("");
        run(nx.nextStep);
      };
    } else if (nx.type === "choices") {
      scroll();
      setChoices(nx.choices.map(c => ({
        label: c,
        onSelect: () => {
          if (nx.key) answers.current[nx.key] = c;
          addMsg({ type:"user", text: c });
          setChoices([]);
          const ns = typeof nx.nextStep === "object" ? (nx.nextStep[c] ?? Object.values(nx.nextStep)[0]) : nx.nextStep;
          run(ns);
        }
      })));
    } else if (nx.type === "file") {
      const fp = { key:nx.key, label:nx.label, optional:nx.optional, nextStep:nx.nextStep };
      fpRef.current = fp; setFilePrompt(fp); scroll();
    } else if (nx.type === "summary") {
      setSummaryVisible(true);
      scroll();
    } else if (nx.type === "done") {
      await submitToSheets(
        { ...answers.current, submittedAt: new Date().toISOString() },
        { cv: answers.current.cvFile }
      );
      setDone(true);
      setProgress(100);
      setCelebrating(true);
      setTimeout(() => {
        if (confettiRef.current) spawnConfetti(confettiRef.current);
      }, 200);
      setTimeout(() => setCelebrating(false), 3000);
    }
  }, [addMsg]);

  useEffect(() => { run(0); }, []);

  const send = () => { if (sendRef.current && inputVal.trim()) sendRef.current(inputVal); };

  const handleFile = file => {
    const fp = fpRef.current; if (!fp) return;
    // immediately clear refs so re-renders can't re-trigger
    fpRef.current = null;
    setFilePrompt(null);
    if (file) {
      answers.current[fp.key] = file.name;
      answers.current[fp.key + "File"] = file;
    }
    if (fileRef.current) fileRef.current.value = ""; // reset file input
    addMsg({ type:"user", text: file ? `${file.name}` : "skipped" });
    run(fp.nextStep);
  };

  const confirmSummary = () => {
    // validate no required fields are blank
    const errors = {};
    Object.entries(SUMMARY_LABELS).forEach(([key]) => {
      const isFile = key === "cv";
      if (isFile) return; // files can't be edited inline
      const edited = summaryEdits[key];
      const original = answers.current[key];
      const val = edited !== undefined ? edited : original;
      if (original && !val?.trim()) errors[key] = true; // was filled, now blank
    });
    if (Object.keys(errors).length > 0) {
      setSummaryErrors(errors);
      return;
    }
    // apply edits to answers
    Object.entries(summaryEdits).forEach(([key, val]) => {
      if (val?.trim()) answers.current[key] = val.trim();
    });
    setSummaryVisible(false);
    setSummaryEdits({});
    setSummaryErrors({});
    addMsg({ type:"user", text:"looks good, sending it!" });
    run(12);
  };

  const goBack = () => {
    setStepHistory(prev => {
      if (prev.length < 2) return prev;
      const newHistory = [...prev];
      newHistory.pop(); // remove current step
      const targetStep = newHistory[newHistory.length - 1]; // peek at previous

      // clear all active UI
      setInputVis(false); setInputVal(""); setChoices([]);
      setFilePrompt(null); setSummaryVisible(false);
      setSummaryEdits({}); setSummaryErrors({});
      setTyping(false);
      sendRef.current = null;

      // strip the last user bubble from chat
      setMsgs(msgs => {
        const copy = [...msgs];
        // find last user message and remove it
        for (let i = copy.length - 1; i >= 0; i--) {
          if (copy[i].type === "user") { copy.splice(i, 1); break; }
        }
        return copy;
      });

      // get the previous answer for pre-fill
      const step = FLOW.find(f => f.id === targetStep);
      const prevAnswerKey = step?.next?.key;
      const prevVal = prevAnswerKey ? answers.current[prevAnswerKey] : "";

      // show instant back reaction then restore input  -  no typing delay
      setTimeout(() => {
        const reaction = BACK_REACTIONS[targetStep];
        if (reaction) {
          addMsg({ type:"bot", html: reaction });
        }

        // restore the input/choices/file for that step
        scroll();
        setTimeout(() => {
          const nx = step?.next;
          if (!nx) return;

          if (nx.type === "input") {
            setPlaceholder(nx.placeholder);
            setInputVal(prevVal || "");
            setInputVis(true);
      
            sendRef.current = val => {
              if (!val.trim()) return;
              answers.current[nx.key] = val.trim();
              addMsg({ type:"user", text: val.trim() });
              setInputVis(false); setInputVal("");
              run(nx.nextStep);
            };
          } else if (nx.type === "choices") {
            setChoices(nx.choices.map(c => ({
              label: c,
              onSelect: () => {
                if (nx.key) answers.current[nx.key] = c;
                addMsg({ type:"user", text: c });
                setChoices([]);
                const ns = typeof nx.nextStep === "object"
                  ? (nx.nextStep[c] ?? Object.values(nx.nextStep)[0])
                  : nx.nextStep;
                run(ns);
              }
            })));
          } else if (nx.type === "file") {
            const fp = { key:nx.key, label:nx.label, optional:nx.optional, nextStep:nx.nextStep };
            fpRef.current = fp; setFilePrompt(fp); scroll();
          }
        }, reaction ? 400 : 0);
      }, 80);

      return newHistory;
    });
  };

  const restart = () => {
    setMsgs([]); setInputVis(false); setInputVal(""); setChoices([]);
    setFilePrompt(null); setSummaryVisible(false); setDone(false);
    setTyping(false); setProgress(0); setCelebrating(false);
    setSummaryEdits({}); setSummaryErrors({}); setStepHistory([]); setPrevAnswers({});
    answers.current = {}; sendRef.current = null; fpRef.current = null;
    run(0);
  };

  const progressLabel = `${Math.min(progress, 100)}%`;

  return (
    <div style={{ minHeight:"100vh", minHeight:"100dvh", background:"#0d0d0d",
      backgroundImage:`url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80'%3E%3Cpath d='M0 40 Q20 0 40 40 Q60 80 80 40' fill='none' stroke='%23ffffff07' stroke-width='1'/%3E%3Cpath d='M0 40 Q20 80 40 40 Q60 0 80 40' fill='none' stroke='%23ffffff05' stroke-width='1'/%3E%3C/svg%3E")`,
      backgroundSize:"80px 80px",
      display:"flex", flexDirection:"column", alignItems:"center", justifyContent:"center",
      fontFamily:"'Geist Mono','DM Mono',monospace", padding:"0", position:"relative" }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@300;400&display=swap');
        *{box-sizing:border-box;-webkit-tap-highlight-color:transparent;}
        .msg-in{animation:fadeUp 0.3s ease forwards;opacity:0}
        @keyframes fadeUp{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}
        .bounce span{display:inline-block;width:5px;height:5px;background:#3a3a3a;border-radius:50%;animation:bloop 1.2s infinite}
        .bounce span:nth-child(2){animation-delay:.2s}.bounce span:nth-child(3){animation-delay:.4s}
        @keyframes bloop{0%,60%,100%{transform:translateY(0);opacity:.3}30%{transform:translateY(-5px);opacity:1}}
        .cs::-webkit-scrollbar{width:3px}.cs::-webkit-scrollbar-track{background:transparent}.cs::-webkit-scrollbar-thumb{background:#252525;border-radius:2px}
        .cbtn{background:transparent;border:1px solid #2e2e2e;color:#888;font-family:'Geist Mono','DM Mono',monospace;font-size:12px;padding:9px 18px;border-radius:2px;cursor:pointer;transition:all 0.15s;letter-spacing:0.04em;white-space:nowrap}
        .cbtn:hover,.cbtn:active{background:#f9f9f9;color:#0d0d0d;border-color:#f9f9f9}
        .sbtn{width:44px;height:44px;min-width:44px;border-radius:2px;background:#f9f9f9;border:none;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.15s;flex-shrink:0}
        .sbtn:hover,.sbtn:active{background:#ddd}
        .fbtn{background:transparent;border:1px solid #2e2e2e;color:#888;font-family:'Geist Mono','DM Mono',monospace;font-size:12px;padding:11px 20px;border-radius:2px;cursor:pointer;transition:all 0.15s;text-align:left;letter-spacing:0.04em;width:100%;max-width:280px}
        .fbtn:hover,.fbtn:active{background:#f9f9f9;color:#0d0d0d;border-color:#f9f9f9}
        .skipbtn{background:transparent;border:1px solid #1e1e1e;color:#444;font-family:'Geist Mono','DM Mono',monospace;font-size:11px;padding:8px 16px;border-radius:2px;cursor:pointer;transition:all 0.15s;width:fit-content}
        .skipbtn:hover{border-color:#444;color:#777}
        .inp{flex:1;min-width:0;background:#111;border:1px solid #252525;border-radius:2px;padding:13px 14px;color:#f9f9f9;font-family:'Roboto',sans-serif;font-weight:300;font-size:16px;transition:border-color 0.15s;outline:none;-webkit-appearance:none}
        .inp::placeholder{color:#3a3a3a}
        .inp:focus{border-color:#666}
        .rbtn{background:none;border:1px solid #1e1e1e;color:#3a3a3a;font-family:'Geist Mono','DM Mono',monospace;font-size:10px;padding:5px 11px;border-radius:2px;cursor:pointer;transition:all 0.15s;letter-spacing:0.05em;white-space:nowrap}
        .rbtn:hover{border-color:#444;color:#777}
        .lbtn{display:flex;align-items:center;justify-content:center;flex:1;height:38px;background:transparent;border:1px solid #1e1e1e;color:#555;border-radius:2px;cursor:pointer;transition:all 0.2s;text-decoration:none;flex-shrink:0}
        .lbtn:hover{border-color:#666;color:#f9f9f9;background:#111}
        .lbtn:active{background:#1a1a1a}
        .confirm-btn{background:#f9f9f9;border:none;color:#0d0d0d;font-family:'Geist Mono','DM Mono',monospace;font-size:12px;padding:11px 24px;border-radius:2px;cursor:pointer;transition:all 0.15s;letter-spacing:0.05em;font-weight:500;width:100%}
        .confirm-btn:hover{background:#ddd}
        b{color:#f9f9f9;font-weight:500}
        a{color:#aaa;text-decoration:underline;text-underline-offset:3px}
        a:hover{color:#f9f9f9}
        @keyframes celebrate{0%{transform:scale(1)}40%{transform:scale(1.04)}100%{transform:scale(1)}}
        .celebrating{animation:celebrate 0.4s ease}
        @media(max-width:520px){
          .chat-wrap{border-radius:0!important;border-left:none!important;border-right:none!important}
          .link-bar{border-radius:0!important;border-left:none!important;border-right:none!important}
          .wordmark{display:none}
        }
      `}</style>

      <img src={WORDMARK} alt="Ori" className="wordmark"
        style={{ position:"fixed", bottom:16, right:24, height:20, width:"auto",
          objectFit:"contain", opacity:0.30, pointerEvents:"none", userSelect:"none", zIndex:0 }} />

      <div className={`chat-wrap${celebrating?" celebrating":""}`}
        ref={confettiRef}
        style={{ width:"100%", maxWidth:500,
          height:"min(760px,calc(100dvh - 52px))", display:"flex", flexDirection:"column",
          background:"#0d0d0d", border:"1px solid #1c1c1c", borderRadius:"3px 3px 0 0",
          overflow:"hidden", boxShadow:"0 0 0 1px #111", position:"relative", zIndex:1 }}>

        {/* Header */}
        <div style={{ display:"flex", alignItems:"center", gap:10, padding:"13px 16px",
          borderBottom:"1px solid #181818", background:"#0a0a0a", flexShrink:0 }}>
          <img src={ICON} alt="Ori" style={{ width:26, height:26, objectFit:"contain", flexShrink:0 }} />
          <div style={{ minWidth:0 }}>
            <div style={{ display:"flex", alignItems:"center", gap:8 }}>
              <span style={{ fontFamily:"'Geist Mono','DM Mono',monospace", fontWeight:500,
                fontSize:13, color:"#f9f9f9", letterSpacing:"0.1em" }}>ORI</span>
              
            </div>
            <div style={{ fontSize:10, display:"flex", alignItems:"center", gap:5 }}>
              <span style={{ width:5, height:5, borderRadius:"50%", background:"#22c55e",
                boxShadow:"0 0 4px #22c55e", display:"inline-block", flexShrink:0 }} />
              <span style={{ color:"#444", letterSpacing:"0.04em" }}>talent intake</span>
            </div>
          </div>
          <button className="rbtn" onClick={restart} style={{ marginLeft:"auto" }}>restart</button>
        </div>

        {/* Progress bar + label */}
        <div style={{ position:"relative", height:20, background:"#0d0d0d",
          borderBottom:"1px solid #181818", flexShrink:0, display:"flex", alignItems:"center" }}>
          <div style={{ position:"absolute", left:0, top:0, bottom:0,
            width:`${progress}%`, background:"#1e1e1e", transition:"width 0.6s ease" }} />
          <div style={{ position:"absolute", left:0, top:0, height:1,
            width:`${progress}%`, background:"#f9f9f9", transition:"width 0.6s ease",
            boxShadow:"0 0 4px rgba(249,249,249,0.3)" }} />
          <span style={{ position:"relative", zIndex:1, fontSize:10, color:"#3a3a3a",
            letterSpacing:"0.1em", padding:"0 12px", fontFamily:"'Geist Mono','DM Mono',monospace" }}>
            {progress === 0 ? "let's go" : progress >= 100 ? "submitted" : `${progressLabel} there`}
          </span>
        </div>

        {/* Messages */}
        <div ref={chatRef} className="cs" style={{ flex:1, overflowY:"auto", padding:"20px 16px",
          display:"flex", flexDirection:"column", gap:10, overscrollBehavior:"contain" }}>

          {msgs.map(msg =>
            msg.type === "user" ? (
              <div className="msg-in" key={msg.id} style={{ display:"flex", justifyContent:"flex-end" }}>
                <div style={{ maxWidth:"75%", padding:"10px 14px", borderRadius:"2px 2px 0 2px",
                  background:"#f9f9f9", color:"#0d0d0d", fontSize:14, lineHeight:1.65,
                  fontFamily:"'Roboto',sans-serif", fontWeight:400, wordBreak:"break-word" }}>
                  {msg.text}
                </div>
              </div>

            ) : msg.type === "gif" ? (
              <div className="msg-in" key={msg.id} style={{ display:"flex", alignItems:"flex-end", gap:8 }}>
                <img src={ICON} alt="Ori" style={{ width:18, height:18, objectFit:"contain",
                  flexShrink:0, marginBottom:2, opacity:0.55 }} />
                <div style={{ maxWidth:"82%", borderRadius:"2px 2px 2px 0", overflow:"hidden",
                  border:"1px solid #1e1e1e" }}>
                  <img src={msg.src} alt="" style={{ width:"100%", display:"block",
                    maxHeight:200, objectFit:"cover" }} />
                </div>
              </div>
            ) : (
              <div className="msg-in" key={msg.id} style={{ display:"flex", alignItems:"flex-end", gap:8 }}>
                <img src={ICON} alt="Ori" style={{ width:18, height:18, objectFit:"contain",
                  flexShrink:0, marginBottom:2, opacity:0.55 }} />
                <div style={{ maxWidth:"82%", padding:"10px 14px", borderRadius:"2px 2px 2px 0",
                  background:"#141414", border:"1px solid #1e1e1e", fontSize:14, lineHeight:1.8,
                  color:"#b0b0b0", fontFamily:"'Roboto',sans-serif", fontWeight:300, wordBreak:"break-word" }}
                  dangerouslySetInnerHTML={{ __html: msg.html }} />
              </div>
            )
          )}

          {/* Typing indicator */}
          {typing && (
            <div className="msg-in" style={{ display:"flex", alignItems:"flex-end", gap:8 }}>
              <img src={ICON} alt="" style={{ width:18, height:18, objectFit:"contain", flexShrink:0, opacity:0.55 }} />
              <div className="bounce" style={{ padding:"13px 16px", borderRadius:"2px 2px 2px 0",
                background:"#141414", border:"1px solid #1e1e1e", display:"flex", gap:5, alignItems:"center" }}>
                <span /><span /><span />
              </div>
            </div>
          )}

          {/* Choice buttons */}
          {choices.length > 0 && (
            <div className="msg-in" style={{ display:"flex", flexDirection:"column", gap:8, alignItems:"center" }}>
              <div style={{ display:"flex", flexWrap:"wrap", gap:8, justifyContent:"center" }}>
                {choices.map(c => (
                  <button key={c.label} className="cbtn" onClick={c.onSelect}>{c.label}</button>
                ))}
              </div>
              {stepHistory.length > 1 && stepHistory[stepHistory.length - 1] >= 2 && (
                <button onClick={goBack}
                  style={{ background:"none", border:"none", color:"#2e2e2e", fontFamily:"'Geist Mono','DM Mono',monospace",
                    fontSize:11, cursor:"pointer", textAlign:"left", padding:"0 2px", letterSpacing:"0.05em",
                    transition:"color 0.15s", width:"fit-content" }}
                  onMouseEnter={e => e.target.style.color="#666"}
                  onMouseLeave={e => e.target.style.color="#2e2e2e"}>
                  ← go back
                </button>
              )}
            </div>
          )}

          {/* File upload */}
          {filePrompt && (
            <div className="msg-in" style={{ display:"flex", flexDirection:"column", gap:8, paddingLeft:26 }}>
              <input ref={fileRef} type="file" accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg" style={{ display:"none" }}
                onChange={e => handleFile(e.target.files?.[0] || null)} />
              <button className="fbtn" onClick={() => fileRef.current?.click()}>{filePrompt.label}</button>
              {filePrompt.optional && (
                <button className="skipbtn" onClick={() => handleFile(null)}>skip</button>
              )}
              {stepHistory.length > 1 && stepHistory[stepHistory.length - 1] >= 2 && (
                <button onClick={goBack}
                  style={{ background:"none", border:"none", color:"#2e2e2e", fontFamily:"'Geist Mono','DM Mono',monospace",
                    fontSize:11, cursor:"pointer", textAlign:"left", padding:"0 2px", letterSpacing:"0.05em",
                    transition:"color 0.15s", width:"fit-content" }}
                  onMouseEnter={e => e.target.style.color="#666"}
                  onMouseLeave={e => e.target.style.color="#2e2e2e"}>
                  ← go back
                </button>
              )}
            </div>
          )}

          {/* Answer summary card - editable */}
          {summaryVisible && (
            <div className="msg-in" style={{ paddingLeft:26 }}>
              <div style={{ background:"#0f0f0f", border:"1px solid #252525", borderRadius:3,
                padding:"16px", display:"flex", flexDirection:"column", gap:8 }}>
                <div style={{ fontSize:10, color:"#444", letterSpacing:"0.12em",
                  textTransform:"uppercase", marginBottom:4, fontFamily:"'Geist Mono','DM Mono',monospace" }}>
                  your application. tap any field to edit
                </div>
                {Object.entries(SUMMARY_LABELS).map(([key, label]) => {
                  const original = answers.current[key];
                  if (!original) return null;
                  const isFile = key === "cv";
                  const editedVal = summaryEdits[key];
                  const currentVal = editedVal !== undefined ? editedVal : original;
                  const hasError = summaryErrors[key];
                  return (
                    <div key={key} style={{ display:"flex", gap:8, fontSize:12, lineHeight:1.5, alignItems:"center" }}>
                      <span style={{ color:"#3a3a3a", minWidth:110, fontFamily:"'Geist Mono','DM Mono',monospace",
                        letterSpacing:"0.04em", flexShrink:0 }}>{label}</span>
                      {isFile ? (
                        <span style={{ color:"#555", fontFamily:"'Roboto',sans-serif",
                          fontWeight:300, wordBreak:"break-all", fontStyle:"italic" }}>{original}</span>
                      ) : (
                        <input
                          defaultValue={original}
                          onChange={e => {
                            setSummaryEdits(prev => ({ ...prev, [key]: e.target.value }));
                            if (summaryErrors[key]) setSummaryErrors(prev => ({ ...prev, [key]: false }));
                          }}
                          style={{ flex:1, background: hasError ? "#1a0a0a" : "#0a0a0a",
                            border: hasError ? "1px solid #7a2020" : "1px solid #222",
                            borderRadius:2, padding:"4px 8px", color: hasError ? "#ff6b6b" : "#888",
                            fontFamily:"'Roboto',sans-serif", fontWeight:300, fontSize:12,
                            outline:"none", minWidth:0 }}
                        />
                      )}
                    </div>
                  );
                })}
                {Object.keys(summaryErrors).some(k => summaryErrors[k]) && (
                  <div style={{ fontSize:11, color:"#7a2020", letterSpacing:"0.04em",
                    fontFamily:"'Geist Mono','DM Mono',monospace" }}>
                    highlighted fields can't be empty, please fill them in
                  </div>
                )}
                <button className="confirm-btn" onClick={confirmSummary}
                  style={{ marginTop:8 }}>
                  looks good, submit
                </button>
              </div>
            </div>
          )}

          {/* Done */}
          {done && (
            <div className="msg-in" style={{ textAlign:"center", padding:"24px 0 8px",
              fontSize:10, color:"#555", letterSpacing:"0.18em",
              fontFamily:"'Geist Mono','DM Mono',monospace", textTransform:"uppercase" }}>
              application received
            </div>
          )}

          <div ref={endRef} />
        </div>

        {/* Input */}
        {inputVis && (
          <div style={{ padding:"12px 16px 16px", borderTop:"1px solid #181818",
            background:"#0a0a0a", display:"flex", flexDirection:"column", gap:8, flexShrink:0 }}>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <input className="inp" ref={inputRef} value={inputVal}
                onChange={e => setInputVal(e.target.value)}
                onKeyDown={e => { if (e.key==="Enter") { e.preventDefault(); send(); } }}
                placeholder={placeholder} />
              <button className="sbtn" onClick={send}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#0d0d0d">
                  <path d="M2 21l21-9L2 3v7l15 2-15 2z"/>
                </svg>
              </button>
            </div>
            {stepHistory.length > 1 && stepHistory[stepHistory.length - 1] >= 2 && (
              <button onClick={goBack}
                style={{ background:"none", border:"none", color:"#2e2e2e", fontFamily:"'Geist Mono','DM Mono',monospace",
                  fontSize:11, cursor:"pointer", textAlign:"left", padding:"0 2px", letterSpacing:"0.05em",
                  transition:"color 0.15s" }}
                onMouseEnter={e => e.target.style.color="#666"}
                onMouseLeave={e => e.target.style.color="#2e2e2e"}>
                ← go back
              </button>
            )}
          </div>
        )}
      </div>

      {/* Link bar */}
      <div className="link-bar" style={{ width:"100%", maxWidth:500,
        display:"flex", alignItems:"center", justifyContent:"center", gap:6,
        padding:"8px 16px", background:"#0a0a0a",
        borderLeft:"1px solid #1c1c1c", borderRight:"1px solid #1c1c1c",
        borderBottom:"1px solid #1c1c1c", borderTop:"1px solid #181818",
        borderRadius:"0 0 3px 3px", zIndex:1 }}>
        {LINKS.map(({ Icon, href, title }) => (
          <a key={href} href={href} target="_blank" rel="noopener noreferrer"
            className="lbtn" title={title} aria-label={title}>
            <Icon />
          </a>
        ))}
      </div>
    </div>
  );
}
