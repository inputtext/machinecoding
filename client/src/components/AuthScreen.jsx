import { BookOpen, BrainCircuit, UsersRound } from "lucide-react";
import { SignIn } from "@clerk/react";
import Logo from "./Logo.jsx";

const benefits = [
  {
    icon: UsersRound,
    title: "Learn together",
    description: "Keep your study circle and conversations in one place.",
  },
  {
    icon: BookOpen,
    title: "Keep your materials close",
    description: "Bring notes and study resources into your learning space.",
  },
  {
    icon: BrainCircuit,
    title: "Ask your AI study buddy",
    description: "Get help understanding topics as you work through them.",
  },
];

export default function AuthScreen() {
  return (
    <main className="auth-screen">
      <div className="auth-orbit auth-orbit-one" aria-hidden="true" />
      <div className="auth-orbit auth-orbit-two" aria-hidden="true" />

      <section className="auth-shell">
        <div className="auth-story">
          <Logo />

          <div className="auth-story-copy">
            <span className="auth-kicker">
              <span className="auth-kicker-dot" />
              YOUR SPACE TO LEARN TOGETHER
            </span>

            <h1>
              A better way
              <br />
              to <em>figure it out.</em>
            </h1>

            <p className="auth-lead">
              Your classmates, study materials and AI study buddy — all in one
              calm little corner of the internet.
            </p>

            <div className="auth-benefits">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div className="auth-benefit" key={benefit.title}>
                    <span className="auth-benefit-icon">
                      <Icon size={19} />
                    </span>
                    <span>
                      <strong>{benefit.title}</strong>
                      <small>{benefit.description}</small>
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="auth-story-footer">
            <span className="auth-avatar-stack" aria-hidden="true">
              <i>AR</i>
              <i>SN</i>
              <i>MK</i>
              <i>+</i>
            </span>
            <span>Good things happen when we learn together.</span>
          </div>
        </div>

        <div className="auth-form-column">
          <div className="auth-form-heading">
            <span className="eyebrow">WELCOME TO STUDYCIRCLE</span>
            <h2>Pick up where curiosity starts.</h2>
            <p>Sign in or create your free account to enter your study space.</p>
          </div>

          <div className="auth-clerk-card">
            <SignIn
              routing="hash"
              withSignUp
              fallbackRedirectUrl="/"
              appearance={{
                variables: {
                  colorPrimary: "#8271d4",
                  colorBackground: "#fffefa",
                  colorText: "#252431",
                  colorTextSecondary: "#777483",
                  borderRadius: "14px",
                  fontFamily: "DM Sans, sans-serif",
                },
              }}
            />
          </div>

          <p className="auth-privacy-note">
            Your account is secured by Clerk. Your AI and study tools unlock
            after you sign in.
          </p>
        </div>
      </section>
    </main>
  );
}