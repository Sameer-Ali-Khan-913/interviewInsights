import { useMemo, useState } from "react";
import {
  Search, BookOpen, CheckCircle2, Circle, ChevronRight, ArrowLeft,
  Code2, GitBranch, LayoutDashboard, Star, X, Menu, Sparkles
} from "lucide-react";
import { questionData, technologies } from "./data";

const STORAGE_KEY = "interview-prep-learned";

function loadLearned() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
}

function App() {
  const [page, setPage] = useState("home");
  const [selectedTech, setSelectedTech] = useState("All");
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [difficulty, setDifficulty] = useState("All");
  const [learned, setLearned] = useState(loadLearned);
  const [favorites, setFavorites] = useState(() => {
    try { return JSON.parse(localStorage.getItem("interview-prep-favorites")) || []; }
    catch { return []; }
  });
  const [mobileMenu, setMobileMenu] = useState(false);

  const saveLearned = (next) => {
    setLearned(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  };

  const toggleLearned = (id) => {
    saveLearned(learned.includes(id) ? learned.filter(x => x !== id) : [...learned, id]);
  };

  const toggleFavorite = (id) => {
    const next = favorites.includes(id) ? favorites.filter(x => x !== id) : [...favorites, id];
    setFavorites(next);
    localStorage.setItem("interview-prep-favorites", JSON.stringify(next));
  };

  const openTechnology = (tech) => {
    setSelectedTech(tech);
    setCategory("All");
    setDifficulty("All");
    setSearch("");
    setPage("questions");
    setMobileMenu(false);
  };

  const openQuestion = (q) => {
    setSelectedQuestion(q);
    setPage("detail");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const filtered = useMemo(() => {
    return questionData.filter(q => {
      const techMatch = selectedTech === "All" || q.technology === selectedTech;
      const categoryMatch = category === "All" || q.category === category;
      const difficultyMatch = difficulty === "All" || q.difficulty === difficulty;
      const text = `${q.question} ${q.short} ${q.category} ${q.tags.join(" ")}`.toLowerCase();
      return techMatch && categoryMatch && difficultyMatch && text.includes(search.toLowerCase());
    });
  }, [selectedTech, category, difficulty, search]);

  const categories = ["All", ...new Set(questionData.filter(q => selectedTech === "All" || q.technology === selectedTech).map(q => q.category))];

  const progress = Math.round((learned.length / questionData.length) * 100);

  return (
    <div className="app">
      <header className="topbar">
        <button className="brand" onClick={() => setPage("home")}>
          <span className="brand-icon"><Sparkles size={19}/></span>
          <span>Interview<span>Prep</span></span>
        </button>

        <nav className={mobileMenu ? "nav open" : "nav"}>
          <button className={page === "home" ? "active" : ""} onClick={() => {setPage("home"); setMobileMenu(false)}}>Home</button>
          <button className={page === "questions" || page === "detail" ? "active" : ""} onClick={() => {setPage("questions"); setMobileMenu(false)}}>Questions</button>
          <button className={page === "progress" ? "active" : ""} onClick={() => {setPage("progress"); setMobileMenu(false)}}>My Progress</button>
        </nav>

        <button className="menu-btn" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X/> : <Menu/>}
        </button>
      </header>

      {page === "home" && (
        <Home
          technologies={technologies}
          learned={learned}
          total={questionData.length}
          onSelect={openTechnology}
          onQuestions={() => setPage("questions")}
        />
      )}

      {page === "questions" && (
        <QuestionsPage
          selectedTech={selectedTech}
          setSelectedTech={setSelectedTech}
          technologies={technologies}
          search={search}
          setSearch={setSearch}
          category={category}
          setCategory={setCategory}
          categories={categories}
          difficulty={difficulty}
          setDifficulty={setDifficulty}
          filtered={filtered}
          learned={learned}
          favorites={favorites}
          onOpen={openQuestion}
          onToggleLearned={toggleLearned}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {page === "detail" && selectedQuestion && (
        <DetailPage
          question={selectedQuestion}
          learned={learned}
          favorite={favorites.includes(selectedQuestion.id)}
          onBack={() => setPage("questions")}
          onToggleLearned={toggleLearned}
          onToggleFavorite={toggleFavorite}
        />
      )}

      {page === "progress" && (
        <ProgressPage
          learned={learned}
          favorites={favorites}
          progress={progress}
          onOpen={openQuestion}
          onToggleLearned={toggleLearned}
        />
      )}

      <footer>
        <div><b>InterviewPrep</b> — Learn concepts, not just answers.</div>
        <span>{learned.length}/{questionData.length} questions learned</span>
      </footer>
    </div>
  );
}

function Home({ technologies, learned, total, onSelect, onQuestions }) {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><Sparkles size={15}/> INTERVIEW PREPARATION</div>
          <h1>Understand the answer.<br/><em>Explain it confidently.</em></h1>
          <p>150 interview questions across 5 technologies, explained simply with realistic code examples and visual flows.</p>
          <div className="hero-actions">
            <button className="primary" onClick={onQuestions}>Explore Questions <ChevronRight size={18}/></button>
            <div className="mini-stat"><b>{total}</b><span>questions</span></div>
            <div className="mini-stat"><b>{learned.length}</b><span>learned</span></div>
          </div>
        </div>
        <div className="hero-card">
          <div className="code-top"><span></span><span></span><span></span><small>interview.js</small></div>
          <div className="code-body">
            <div><i>01</i><span className="purple">const</span> question = <span className="green">"useState?"</span>;</div>
            <div><i>02</i><span className="purple">const</span> answer = <span className="blue">understand</span>(question);</div>
            <div><i>03</i></div>
            <div><i>04</i><span className="purple">if</span> (answer) &#123;</div>
            <div><i>05</i>&nbsp;&nbsp;explain(<span className="green">"confidently"</span>);</div>
            <div><i>06</i>&#125;</div>
          </div>
          <div className="flow-pill"><GitBranch size={16}/> Question → Explanation → Example → Flow</div>
        </div>
      </section>

      <section className="section">
        <div className="section-heading">
          <div><span className="eyebrow">CHOOSE YOUR STACK</span><h2>What are you preparing for?</h2></div>
          <button className="text-btn" onClick={onQuestions}>View all <ChevronRight size={16}/></button>
        </div>
        <div className="tech-grid">
          {technologies.map(t => {
            const count = questionData.filter(q => q.technology === t.name).length;
            return (
              <button className="tech-card" key={t.name} onClick={() => onSelect(t.name)}>
                <div className="tech-icon">{t.icon}</div>
                <div className="tech-info"><h3>{t.name}</h3><p>{t.description}</p><small>{count} questions</small></div>
                <ChevronRight className="arrow"/>
              </button>
            );
          })}
        </div>
      </section>

      <section className="how section">
        <div className="section-heading"><div><span className="eyebrow">HOW IT WORKS</span><h2>Learn in four steps</h2></div></div>
        <div className="steps">
          {[
            [<BookOpen/>, "Pick a topic", "Choose the language, framework or concept."],
            [<Sparkles/>, "Understand", "Read the simple explanation without jargon."],
            [<Code2/>, "See the example", "Connect the concept to real code."],
            [<GitBranch/>, "Follow the flow", "Visualize how the concept works."]
          ].map(([icon,title,text], i) => <div className="step" key={title}><div className="step-num">0{i+1}</div><div className="step-icon">{icon}</div><h3>{title}</h3><p>{text}</p></div>)}
        </div>
      </section>
    </main>
  );
}

function QuestionsPage(props) {
  const { selectedTech, setSelectedTech, technologies, search, setSearch, category, setCategory, categories, difficulty, setDifficulty, filtered, learned, favorites, onOpen, onToggleLearned, onToggleFavorite } = props;
  return (
    <main className="page">
      <div className="page-title"><div><span className="eyebrow">QUESTION BANK</span><h1>Interview Questions</h1><p>Search, filter and learn the concepts that matter.</p></div></div>

      <div className="tech-tabs">
        <button className={selectedTech === "All" ? "selected" : ""} onClick={() => {setSelectedTech("All");setCategory("All")}}>All</button>
        {technologies.map(t => <button className={selectedTech === t.name ? "selected" : ""} key={t.name} onClick={() => {setSelectedTech(t.name);setCategory("All")}}>{t.name}</button>)}
      </div>

      <div className="filters">
        <div className="search-box"><Search size={18}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search questions, topics..." /></div>
        <select value={category} onChange={e => setCategory(e.target.value)}>{categories.map(c => <option key={c}>{c}</option>)}</select>
        <select value={difficulty} onChange={e => setDifficulty(e.target.value)}><option>All</option><option>Easy</option><option>Medium</option><option>Hard</option></select>
      </div>

      <div className="results-bar"><span>{filtered.length} question{filtered.length !== 1 ? "s" : ""}</span><span>{learned.length} learned</span></div>

      <div className="question-grid">
        {filtered.map(q => (
          <article className="question-card" key={q.id}>
            <div className="card-top"><span className="category">{q.technology} · {q.category}</span><span className={`difficulty ${q.difficulty.toLowerCase()}`}>{q.difficulty}</span></div>
            <button className="question-link" onClick={() => onOpen(q)}>{q.question}</button>
            <p>{q.short}</p>
            <div className="tags">{q.tags.slice(0,3).map(t => <span key={t}>#{t}</span>)}</div>
            <div className="card-bottom">
              <button className={learned.includes(q.id) ? "learned-btn done" : "learned-btn"} onClick={() => onToggleLearned(q.id)}>
                {learned.includes(q.id) ? <CheckCircle2 size={16}/> : <Circle size={16}/>} {learned.includes(q.id) ? "Learned" : "Mark learned"}
              </button>
              <button className={favorites.includes(q.id) ? "star active" : "star"} onClick={() => onToggleFavorite(q.id)} aria-label="Favorite"><Star size={18} fill={favorites.includes(q.id) ? "currentColor" : "none"}/></button>
              <button className="open-btn" onClick={() => onOpen(q)}>Learn <ChevronRight size={16}/></button>
            </div>
          </article>
        ))}
      </div>
      {filtered.length === 0 && <div className="empty"><Search size={35}/><h3>No questions found</h3><p>Try another search or filter.</p></div>}
    </main>
  );
}

function DetailPage({ question, learned, favorite, onBack, onToggleLearned, onToggleFavorite }) {
  return (
    <main className="page detail-page">
      <button className="back-btn" onClick={onBack}><ArrowLeft size={17}/> Back to questions</button>
      <div className="detail-header">
        <div><div className="card-top"><span className="category">{question.technology} · {question.category}</span><span className={`difficulty ${question.difficulty.toLowerCase()}`}>{question.difficulty}</span></div><h1>{question.question}</h1><p>{question.short}</p></div>
        <div className="detail-actions">
          <button className={favorite ? "icon-action active" : "icon-action"} onClick={() => onToggleFavorite(question.id)}><Star size={18} fill={favorite ? "currentColor" : "none"}/></button>
          <button className={learned.includes(question.id) ? "primary learned" : "primary"} onClick={() => onToggleLearned(question.id)}>{learned.includes(question.id) ? <><CheckCircle2 size={18}/> Learned</> : "Mark as learned"}</button>
        </div>
      </div>

      <div className="detail-grid">
        <section className="content-panel"><div className="panel-label"><Sparkles size={16}/> EASY EXPLANATION</div><p className="big-text">{question.explanation}</p></section>
        <section className="content-panel"><div className="panel-label"><Code2 size={16}/> EXAMPLE</div><CodeBlock code={question.example}/></section>
      </div>

      <section className="flow-panel">
        <div className="panel-label"><GitBranch size={16}/> HOW IT WORKS</div>
        <div className="flowchart">{question.flow.map((item, i) => <div className="flow-item" key={item}><div>{item}</div>{i < question.flow.length - 1 && <ChevronRight className="flow-arrow"/>}</div>)}</div>
      </section>

      <div className="tags detail-tags">{question.tags.map(t => <span key={t}>#{t}</span>)}</div>
    </main>
  );
}

function CodeBlock({ code }) {
  const escaped = code.replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return <pre className="code-block"><code dangerouslySetInnerHTML={{__html: escaped}} /></pre>;
}

function ProgressPage({ learned, favorites, progress, onOpen, onToggleLearned }) {
  const learnedQuestions = questionData.filter(q => learned.includes(q.id));
  const favoriteQuestions = questionData.filter(q => favorites.includes(q.id));
  return (
    <main className="page">
      <div className="page-title"><div><span className="eyebrow">YOUR DASHBOARD</span><h1>My Progress</h1><p>Keep track of the concepts you've already learned.</p></div></div>

      <section className="progress-hero">
        <div className="progress-circle" style={{"--progress": `${progress * 3.6}deg`}}><div><b>{progress}%</b><span>complete</span></div></div>
        <div className="progress-copy"><h2>Keep going.</h2><p>You've learned <b>{learned.length}</b> out of <b>{questionData.length}</b> available questions.</p><div className="bar"><span style={{width: `${progress}%`}}/></div></div>
      </section>

      <div className="dashboard-grid">
        <section className="dashboard-panel"><div className="panel-head"><h2>Learned questions</h2><span>{learnedQuestions.length}</span></div>
          {learnedQuestions.length ? learnedQuestions.map(q => <ProgressRow key={q.id} q={q} onOpen={onOpen} onToggle={() => onToggleLearned(q.id)}/>) : <EmptyProgress text="Questions you mark as learned will appear here."/>}
        </section>
        <section className="dashboard-panel"><div className="panel-head"><h2>Favorites</h2><span>{favoriteQuestions.length}</span></div>
          {favoriteQuestions.length ? favoriteQuestions.map(q => <ProgressRow key={q.id} q={q} onOpen={onOpen} />) : <EmptyProgress text="Star important questions to save them here."/>}
        </section>
      </div>
    </main>
  );
}

function ProgressRow({q, onOpen, onToggle}) {
  return <div className="progress-row"><button onClick={() => onOpen(q)}><b>{q.question}</b><small>{q.technology} · {q.category}</small></button>{onToggle && <button className="check" onClick={onToggle}><CheckCircle2 size={19}/></button>}</div>
}
function EmptyProgress({text}) { return <div className="empty small"><BookOpen size={28}/><p>{text}</p></div> }

export default App;