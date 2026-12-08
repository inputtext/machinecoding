import { useMemo, useState } from "react";
import {
  ArrowUpRight,
  FileText,
  Plus,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import { sharedMaterials, studyTopics } from "../data/studyData.js";

export default function StudyMap({ selectedTopic, onSelectTopic, onAskAI }) {
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  const visibleTopics = useMemo(() => {
    const normalisedQuery = query.trim().toLowerCase();

    if (!normalisedQuery) {
      return studyTopics;
    }

    return studyTopics.filter((topic) =>
      (topic.name + " " + topic.detail).toLowerCase().includes(normalisedQuery)
    );
  }, [query]);

  const activeTopic = studyTopics.find((topic) => topic.id === selectedTopic);
  const ActiveTopicIcon = activeTopic ? activeTopic.icon : null;

  return (
    <section className="map-panel" id="workspace" aria-labelledby="map-title">
      <div className="map-panel-header">
        <div>
          <span className="eyebrow">YOUR LEARNING SPACE</span>
          <h2 id="map-title">Study map<span>.</span></h2>
          <p>All your subjects, connected in one place.</p>
        </div>

        <div className="map-actions">
          <button
            className="round-action search-action"
            type="button"
            aria-label={searchOpen ? "Close subject search" : "Search subjects"}
            onClick={() => {
              setSearchOpen((open) => !open);
              setQuery("");
            }}
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>
          <button className="ai-action" type="button" onClick={onAskAI}>
            <Sparkles size={15} />
            <span>Ask AI</span>
          </button>
          <button
            className="round-action add-action"
            type="button"
            aria-label="Jump to AI and machine learning"
            onClick={() => onSelectTopic("ai")}
          >
            <Plus size={19} />
          </button>
        </div>
      </div>

      {searchOpen && (
        <label className="subject-search">
          <Search size={16} aria-hidden="true" />
          <input
            autoFocus
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search your subjects..."
          />
          <span>{visibleTopics.length} found</span>
        </label>
      )}

      <div className="map-stage">
        <svg
          className="map-connectors"
          viewBox="0 0 800 410"
          preserveAspectRatio="none"
          role="presentation"
          aria-hidden="true"
        >
          <path d="M400 66 C310 112 245 139 190 218" />
          <path d="M400 66 C400 120 400 152 400 228" />
          <path d="M400 66 C492 112 554 139 610 218" />
          <path d="M190 218 C220 275 250 306 280 350" />
          <path d="M400 228 C421 279 465 309 520 350" />
          <path d="M610 218 C587 280 555 312 520 350" />
          <circle cx="400" cy="66" r="5" />
          <circle cx="190" cy="218" r="4" />
          <circle cx="400" cy="228" r="4" />
          <circle cx="610" cy="218" r="4" />
        </svg>

        <div className="room-hub">
          <span className="hub-icon">
            <BookOpenIcon />
          </span>
          <span>STUDY ROOM</span>
          <small>6 members online</small>
        </div>

        {visibleTopics.map((topic) => {
          const Icon = topic.icon;
          const isActive = topic.id === selectedTopic;

          return (
            <button
              className={
                "map-node map-node-" +
                topic.id +
                " " +
                topic.color +
                (isActive ? " is-selected" : "")
              }
              key={topic.id}
              type="button"
              style={{ left: topic.x + "%", top: topic.y + "%" }}
              onClick={() => onSelectTopic(topic.id)}
              aria-pressed={isActive}
            >
              <span className="node-icon">
                <Icon size={22} strokeWidth={2.1} />
              </span>
              <span className="node-label">{topic.name}</span>
              <span className="node-plus" aria-hidden="true">
                {isActive ? "✓" : "+"}
              </span>
            </button>
          );
        })}

        <aside className="materials-float" aria-label="Recently shared materials">
          <div className="materials-float-heading">
            <span>Shared notes</span>
            <span className="live-dot" />
          </div>
          {sharedMaterials.slice(0, 2).map((material) => (
            <div className="mini-material" key={material.title}>
              <span className={"mini-file " + material.tone}>
                <FileText size={16} />
              </span>
              <span>
                <strong>{material.title}</strong>
                <small>{material.meta}</small>
              </span>
            </div>
          ))}
          <a href="#features" className="materials-link">
            View library <ArrowUpRight size={13} />
          </a>
        </aside>

        <div className="map-new-topic" aria-hidden="true">
          <Plus size={14} />
          <span>ADD A SUBJECT</span>
        </div>
      </div>

      <div className="map-bottom">
        <div className="selected-topic">
          <span className="selected-mark">
            {ActiveTopicIcon ? <ActiveTopicIcon size={17} /> : <Sparkles size={17} />}
          </span>
          <span>
            <small>SELECTED SUBJECT</small>
            <strong>{activeTopic ? activeTopic.name : "Choose a subject"}</strong>
          </span>
          {activeTopic && <span className="topic-progress">{activeTopic.progress}% explored</span>}
        </div>

        <div className="popular-topics">
          <span className="popular-label">JUMP TO</span>
          {studyTopics.slice(0, 4).map((topic) => (
            <button
              key={topic.id}
              className={topic.id === selectedTopic ? "topic-chip active" : "topic-chip"}
              type="button"
              onClick={() => onSelectTopic(topic.id)}
            >
              {topic.name}
            </button>
          ))}
        </div>
      </div>

      {activeTopic && (
        <div className="topic-detail" aria-live="polite">
          <div>
            <strong>{activeTopic.detail}</strong>
            <span>{activeTopic.description}</span>
          </div>
          <a href="#progress" aria-label={"See progress for " + activeTopic.name}>
            Explore progress <ArrowUpRight size={14} />
          </a>
        </div>
      )}
    </section>
  );
}

function BookOpenIcon() {
  return (
    <svg viewBox="0 0 24 24" width="28" height="28" fill="none" aria-hidden="true">
      <path
        d="M3.5 5.5c3.1-.8 6.1-.1 8.5 1.8v12c-2.4-1.9-5.4-2.6-8.5-1.8v-12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M20.5 5.5c-3.1-.8-6.1-.1-8.5 1.8v12c2.4-1.9 5.4-2.6 8.5-1.8v-12Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}