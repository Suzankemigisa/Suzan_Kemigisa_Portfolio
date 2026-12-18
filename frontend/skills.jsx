import { useEffect, useRef, useState } from 'react'
import styles from './skills.module.css'
import Icon from './icons.jsx'

const categories = [
  {
    icon: 'bot', color: 'purple', title: 'AI / LLM Engineering',
    skills: [
      { name: 'LangChain / LangGraph',    pct: 95 },
      { name: 'RAG Pipelines',            pct: 90 },
      { name: 'OpenAI / Anthropic / Gemini APIs', pct: 92 },
      { name: 'Prompt Engineering',       pct: 93 },
      { name: 'AI Agents & Memory',       pct: 88 },
      { name: 'LangSmith / Evals',        pct: 80 },
      { name: 'LLM Orchestration', pct: 88 },
    ],
  },
  {
    icon: 'server', color: 'gold', title: 'Backend & APIs',
    skills: [
      { name: 'Python / FastAPI',          pct: 95 },
      { name: 'Node.js / Express',         pct: 80 },
      { name: 'Supabase / PostgreSQL',     pct: 85 },
      { name: 'REST APIs / SSE Streaming', pct: 88 },
      { name: 'Docker / Render / Vercel',  pct: 80 },
      { name: 'pytest / unittest',         pct: 85 },
      { name: 'MongoDB', pct: 80 },
    ],
  },
  {
    icon: 'monitor', color: 'rose', title: 'Frontend',
    skills: [
      { name: 'React / Next.js',  pct: 88 },
      { name: 'Vue.js',           pct: 78 },
      { name: 'TypeScript / JS',  pct: 85 },
      { name: 'Tailwind CSS',     pct: 90 },
      { name: 'HTML / CSS',       pct: 95 },
      { name: 'Streamlit',        pct: 86 },
      { name: 'Remix / React Router', pct: 85 },
    ],
  },
  {
    icon: 'lab', color: 'teal', title: 'ML / Data',
    skills: [
      { name: 'NLP / HuggingFace',     pct: 83 },
      { name: 'pgvector / ChromaDB',   pct: 85 },
      { name: 'TensorFlow / PyTorch',  pct: 72 },
      { name: 'Data Analysis',         pct: 82 },
      { name: 'Qualitative Research',  pct: 88 },
      { name: 'MLOps / Pipelines',     pct: 78 },
    ],
  },
]

const toolGroups = [
  {
    label: 'Dev & Collaboration', icon: 'tool',
    tools: ['Git', 'GitHub', 'VS Code', 'Cursor', 'Jira', 'Notion', 'Slack', 'Linear'],
  },
  {
    label: 'AI & Cloud Platforms', icon: 'zap',
    tools: ['OpenAI Platform', 'Anthropic Console', 'Vercel', 'Render', 'Supabase', 'LangSmith', 'HuggingFace', 'Docker'],
  },
  {
    label: 'Data & Productivity', icon: 'chart',
    tools: ['Google Sheets', 'Excel', 'Airtable', 'Postman', 'pgAdmin', 'Figma', 'Trello', 'Zoom'],
  },
]

const levelFor = pct => (pct >= 90 ? 'Expert' : pct >= 82 ? 'Advanced' : 'Proficient')

export default function Skills() {
  const gridRef = useRef(null)
  const [inView, setInView] = useState(false)

  // Animate bars when the grid scrolls into view
  useEffect(() => {
    const el = gridRef.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect() } },
      { threshold: 0.15 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section className={styles.section} id="skills">
      <div className="sec-label">Technical Skills</div>
      <h2 className="sec-title">My <em>Stack</em></h2>

      <div className={styles.grid} ref={gridRef}>
        {categories.map((cat, ci) => (
          <article
            key={cat.title}
            className={styles.card}
            style={{ '--delay': `${ci * 90}ms` }}
          >
            <header className={styles.head}>
              <div className={styles.icon}><Icon name={cat.icon} size={22} /></div>
              <div className={styles.headText}>
                <h4 className={styles.catTitle}>{cat.title}</h4>
              </div>
            </header>

            <div className={styles.skills}>
              {cat.skills.map((sk, i) => (
                <div key={sk.name} className={styles.skillRow}>
                  <div className={styles.skillTop}>
                    <span className={styles.skillName}>{sk.name}</span>
                    <span className={styles.level}>{levelFor(sk.pct)}</span>
                  </div>
                  <div className={styles.barBg} role="progressbar" aria-valuenow={sk.pct} aria-valuemin={0} aria-valuemax={100} aria-label={sk.name}>
                    <div
                      className={styles.bar}
                      style={{
                        width: inView ? `${sk.pct}%` : '0%',
                        transitionDelay: `${ci * 90 + i * 70}ms`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </article>
        ))}
      </div>

      <div className={styles.toolsSection}>
        <div className={styles.toolsHeader}>
          <h3 className={styles.toolsTitle}>Tools <em>&amp;</em> Platforms</h3>
        </div>
        <div className={styles.toolsGrid}>
          {toolGroups.map(group => (
            <div key={group.label} className={styles.toolGroup}>
              <div className={styles.toolGroupHead}>
                <span className={styles.toolGroupLabel}>{group.label}</span>
              </div>
              <div className={styles.toolPills}>
                {group.tools.map(t => (
                  <span key={t} className={styles.toolPill}>{t}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}