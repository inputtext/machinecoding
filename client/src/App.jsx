import { useCallback, useEffect, useRef, useState } from "react";
import { useAuth, UserButton } from "@clerk/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CircleQuestionMark,
  Menu,
  Plus,
  Sparkles,
  UsersRound,
  X,
} from "lucide-react";
import Logo from "./components/Logo.jsx";
import FeatureTile from "./components/FeatureTile.jsx";
import StudyMap from "./components/StudyMap.jsx";
import AIAssistant from "./components/AIAssistant.jsx";
import AuthScreen from "./components/AuthScreen.jsx";
import { members, quickActions } from "./data/studyData.js";

gsap.registerPlugin(ScrollTrigger);

const navigation = [
  { label: "Home", href: "#home" },
  { label: "Progress", href: "#progress" },
  { label: "Explore", href: "#features" },
  { label: "Study rooms", href: "#workspace" },
  { label: "AI tutor", href: "#ai-preview" },
];

export default function App() {
  const { isLoaded, isSignedIn } = useAuth();

  if (!isLoaded) {
    return (
      <main className="auth-loading-screen">
        <span className="auth-loading-mark"><span /></span>
        <p>Getting your study space ready...</p>
      </main>
    );
  }

  if (!isSignedIn) {
    return <AuthScreen />;
  }

  return <StudyCircleApp />;
}

function StudyCircleApp() {
  const pageRef = useRef(null);
  const [selectedTopic, setSelectedTopic] = useState("algorithms");
  const [activeNav, setActiveNav] = useState("Home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [showNotice, setShowNotice] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);

  useEffect(() => {
    const page = pageRef.current;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!page || reduceMotion) {
      return undefined;
    }

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .from(".topbar", { y: -18, opacity: 0, duration: 0.55 })
        .from(
          ".intro-copy > *",
          { y: 18, opacity: 0, duration: 0.55, stagger: 0.09 },
          "-=0.24"
        )
        .from(
          ".feature-tile",
          { y: 22, opacity: 0, duration: 0.5, stagger: 0.1 },
          "-=0.22"
        )
        .from(
          ".map-panel",
          { y: 24, opacity: 0, duration: 0.65 },
          "-=0.48"
        )
        .from(
          ".map-node",
          { scale: 0.84, opacity: 0, duration: 0.38, stagger: 0.07 },
          "-=0.22"
        );

      gsap.from(".online-member", {
        y: 12,
        opacity: 0,
        duration: 0.4,
        stagger: 0.07,
        delay: 0.65,
        ease: "power2.out",
      });

      gsap.from(".feature-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.13,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".feature-strip",
          start: "top 82%",
          once: true,
        },
      });
    }, page);

    return () => context.revert();
  }, []);

  function handleNavClick(label) {
    setActiveNav(label);
    setMenuOpen(false);
  }

  const closeAiPanel = useCallback(() => {
    setAiOpen(false);
  }, []);

  function openAiPanel() {
    setActiveNav("AI tutor");
    setMenuOpen(false);
    setAiOpen(true);
  }

  function handleNotice() {
    setShowNotice(true);
    window.setTimeout(() => setShowNotice(false), 2800);
  }

  return (
    <main className="site-background" ref={pageRef}>
      <div className="background-orbit orbit-one" aria-hidden="true" />
      <div className="background-orbit orbit-two" aria-hidden="true" />

      <div className="page-wrap">
        <div className="app-shell" id="home">
          <header className="topbar">
            <Logo />

            <nav
              className={menuOpen ? "nav-links is-open" : "nav-links"}
              aria-label="Main navigation"
            >
              {navigation.map((item) => (
                <a
                  href={item.href}
                  key={item.label}
                  className={activeNav === item.label ? "nav-link active" : "nav-link"}
                  onClick={(event) => {
                    if (item.label === "AI tutor") {
                      event.preventDefault();
                      openAiPanel();
                      return;
                    }

                    handleNavClick(item.label);
                  }}
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="topbar-actions">
              <button
                className="icon-button notification-button"
                type="button"
                aria-label="Notifications"
                onClick={handleNotice}
              >
                <Bell size={18} />
                <span className="notification-dot" />
              </button>
              <div className="clerk-profile-button">
                <UserButton showName />
              </div>
              <button
                className="mobile-menu-button"
                type="button"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen((open) => !open)}
              >
                {menuOpen ? <X size={21} /> : <Menu size={21} />}
              </button>
            </div>
          </header>

          <div className="workspace-layout">
            <aside className="left-column">
              <div className="intro-copy">
                <span className="welcome-label">
                  <Sparkles size={13} />
                  A LITTLE MORE TOGETHER
                </span>
                <h1>
                  Learning feels
                  <br />
                  better <em>together.</em>
                </h1>
                <p>
                  One shared space for study groups, helpful notes and questions
                  that finally make sense.
                </p>
              </div>

              <div className="quick-actions-grid">
                {quickActions.map((action) => (
                  <FeatureTile key={action.title} {...action} />
                ))}
              </div>

              <section className="members-section" aria-labelledby="members-title">
                <div className="section-row">
                  <div>
                    <strong id="members-title">Your study circle</strong>
                    <span>People learning with you</span>
                  </div>
                  <button
                    className="small-add-button"
                    type="button"
                    aria-label="Invite a classmate"
                    onClick={handleNotice}
                  >
                    <Plus size={17} />
                  </button>
                </div>

                <div className="member-list">
                  {members.map((member) => (
                    <div
                      className={"online-member " + member.tone}
                      key={member.initials}
                      title={member.name}
                      aria-label={member.name}
                    >
                      {member.initials}
                      <span className="member-online-dot" />
                    </div>
                  ))}
                  <span className="member-count">+4</span>
                </div>
              </section>

              <section className="focus-card" aria-label="Today's learning focus">
                <div className="focus-icon">
                  <Check size={18} />
                </div>
                <div className="focus-copy">
                  <span>TODAY'S LITTLE WIN</span>
                  <strong>Review binary search trees</strong>
                  <small>Keep your learning streak going</small>
                </div>
                <div className="focus-progress" aria-label="68 percent complete">
                  <span />
                </div>
                <strong className="focus-percent">68%</strong>
              </section>

              <div className="side-note">
                <CircleQuestionMark size={15} />
                <span>Good questions make great study sessions.</span>
              </div>
            </aside>

            <StudyMap
              selectedTopic={selectedTopic}
              onSelectTopic={setSelectedTopic}
              onAskAI={openAiPanel}
            />
          </div>
        </div>

        <section className="feature-strip" id="features">
          <div className="feature-strip-heading">
            <div>
              <span className="eyebrow">MADE FOR YOUR NEXT STUDY SESSION</span>
              <h2>
                Less tab-hopping.
                <br />
                More <em>figuring it out.</em>
              </h2>
            </div>
            <p>
              Keep the people, resources and little learning wins around the
              same table.
            </p>
          </div>

          <div className="feature-card-grid">
            <article className="feature-card feature-card-lilac" id="workspace-teaser">
              <span className="feature-card-icon"><UsersRound size={21} /></span>
              <span className="feature-card-kicker">01 / COLLABORATE</span>
              <h3>Study rooms that feel like your group table.</h3>
              <p>
                Bring classmates together, share ideas and keep conversations
                around the subject.
              </p>
              <a href="#workspace">Explore the study map <ArrowUpRight size={15} /></a>
            </article>

            <article className="feature-card feature-card-yellow" id="ai-preview">
              <span className="feature-card-icon"><Sparkles size={21} /></span>
              <span className="feature-card-kicker">02 / UNDERSTAND</span>
              <h3>An AI study buddy that knows your notes.</h3>
              <p>
                Ask questions with your shared materials as context, not just
                whatever the internet says.
              </p>
              <button type="button" onClick={openAiPanel}>
                Open your AI study buddy <ArrowUpRight size={15} />
              </button>
            </article>

            <article className="feature-card feature-card-mint" id="progress">
              <span className="feature-card-icon"><Check size={21} /></span>
              <span className="feature-card-kicker">03 / KEEP GOING</span>
              <h3>Progress you can actually see.</h3>
              <p>
                Keep track of topics, study goals and the effort you put in
                throughout the week.
              </p>
              <a href="#home">Back to your space <ArrowUpRight size={15} /></a>
            </article>
          </div>
        </section>

        <footer className="page-footer">
          <div>
            <Logo />
            <span>Make room for better questions.</span>
          </div>
          <a href="#home">
            Back to top <ArrowRight size={15} />
          </a>
        </footer>
      </div>

      {showNotice && (
        <div className="toast-message" role="status">
          <span><Check size={16} /></span>
          This interaction will be connected in the next build phase.
        </div>
      )}

      <AIAssistant isOpen={aiOpen} onClose={closeAiPanel} />
    </main>
  );
}