import { useEffect, useState } from 'react';
import SeoHead from '../components/SeoHead.jsx';
import CodePlayground from '../components/CodePlayground.jsx';
import { learningPaths } from '../../lib/data/catalog.js';
import { projects } from '../../lib/data/projects.js';
import { sitePath } from '../../lib/site-path.js';
import { getCourseLastLesson, PROGRESS_EVENT, readProgress } from '../../lib/services/progress.js';
import './HomePage.css';

const firstProject = projects.find((project) => project.status === 'available');

function lessonHref(lesson) {
  if (!lesson) return '/cours';
  if (lesson.type === 'legacy-lesson') {
    return `/apprendre?cours=${lesson.legacyCourseId}&lecon=${encodeURIComponent(lesson.title)}`;
  }
  return `/cours/${lesson.courseId}/lecons/${lesson.slug}`;
}

const heroExample = {
  id: 'home-hero',
  files: {
    html: '<!DOCTYPE html>\n<html>\n<body>\n\n  <h1>Ma première page</h1>\n  <p>Bienvenue sur CodeCraft.</p>\n  <button>Cliquer ici</button>\n\n</body>\n</html>',
    css: 'body {\n  font-family: sans-serif;\n  padding: 24px;\n  background: #f1f1f1;\n}\nh1 { color: #04AA6D; }\nbutton {\n  background: #04AA6D;\n  color: white;\n  border: 0;\n  padding: 10px 16px;\n  border-radius: 5px;\n}',
    javascript: 'document.querySelector("button").addEventListener("click", () => {\n  alert("Bravo ! Tu viens d’exécuter ton premier code.");\n});'
  }
};

export default function HomePage() {
  const [lastLesson, setLastLesson] = useState(null);

  useEffect(() => {
    function refresh() {
      const progress = readProgress();
      const candidates = learningPaths
        .map((course) => getCourseLastLesson(course.id, progress))
        .filter(Boolean);
      setLastLesson(candidates[0] ?? null);
    }
    refresh();
    window.addEventListener(PROGRESS_EVENT, refresh);
    window.addEventListener('storage', refresh);
    return () => {
      window.removeEventListener(PROGRESS_EVENT, refresh);
      window.removeEventListener('storage', refresh);
    };
  }, []);

  return (
    <>
      <SeoHead
        title="CodeCraft : apprendre HTML, CSS, JavaScript, Python et PHP"
        description="Apprends HTML, CSS, JavaScript, Python et PHP avec des tutoriels clairs, des exemples pratiques, des exercices et des projets guidés."
        path="/"
      />

      <section className="hero">
        <div className="hero-copy">
          <p className="hero-kicker">Apprendre le développement web</p>
          <h1>Apprends à coder</h1>
          <p className="hero-lead">avec les langages du Web.</p>
          <p className="hero-text">
            Des tutoriels simples, des exemples modifiables, des exercices et des projets pour apprendre HTML, CSS, JavaScript, Python et PHP à ton rythme.
          </p>
          <div className="hero-actions">
            {lastLesson ? (
              <a className="primary-button" href={sitePath(lessonHref(lastLesson))}>Continuer : {lastLesson.title}</a>
            ) : (
              <a className="primary-button" href={sitePath('/cours/html')}>Commencer avec HTML</a>
            )}
            <a className="hero-link" href={sitePath('/reference')}>Consulter les références</a>
          </div>
        </div>
        <div className="hero-example">
          <div className="example-card">
            <div className="example-card-head">
              <span>Exemple HTML</span>
              <span className="example-badge">Essaie toi-même</span>
            </div>
            <CodePlayground example={heroExample} title="Exemple HTML" />
          </div>
        </div>
      </section>

      <section className="language-band html-band">
        <div className="band-copy">
          <h2>HTML</h2>
          <p>Le langage pour structurer les pages web</p>
          <div className="band-actions">
            <a className="primary-button" href={sitePath('/cours/html')}>Apprendre HTML</a>
            <a className="secondary-link" href={sitePath('/reference')}>Référence HTML</a>
          </div>
        </div>
        <div className="band-code">
          <div className="code-window">
            <div className="code-window-title">Exemple HTML</div>
            <pre><code>{`<!DOCTYPE html>
<html>
<head>
  <title>Ma page</title>
</head>
<body>

  <h1>Mon titre</h1>
  <p>Mon premier paragraphe.</p>

</body>
</html>`}</code></pre>
            <a className="primary-button small" href={sitePath('/cours/html')}>Essayer maintenant</a>
          </div>
        </div>
      </section>

      <section className="language-band css-band">
        <div className="band-copy">
          <h2>CSS</h2>
          <p>Le langage pour styliser les pages web</p>
          <div className="band-actions">
            <a className="primary-button" href={sitePath('/cours/css')}>Apprendre CSS</a>
            <a className="secondary-link dark" href={sitePath('/reference')}>Référence CSS</a>
          </div>
        </div>
        <div className="band-code">
          <div className="code-window">
            <div className="code-window-title">Exemple CSS</div>
            <pre><code>{`body {
  background-color: #f1f1f1;
  font-family: sans-serif;
}

h1 {
  color: #04AA6D;
  text-align: center;
}`}</code></pre>
            <a className="primary-button small" href={sitePath('/cours/css')}>Essayer maintenant</a>
          </div>
        </div>
      </section>

      <section className="language-band js-band">
        <div className="band-copy">
          <h2>JavaScript</h2>
          <p>Le langage pour rendre les pages interactives</p>
          <div className="band-actions">
            <a className="primary-button" href={sitePath('/cours/javascript')}>Apprendre JavaScript</a>
            <a className="secondary-link" href={sitePath('/reference')}>Référence JavaScript</a>
          </div>
        </div>
        <div className="band-code">
          <div className="code-window dark-code">
            <div className="code-window-title">Exemple JavaScript</div>
            <pre><code>{`const button = document.querySelector('button');

button.addEventListener('click', () => {
  document.getElementById('demo')
    .textContent = 'Bonjour !';
});`}</code></pre>
            <a className="primary-button small" href={sitePath('/cours/javascript')}>Essayer maintenant</a>
          </div>
        </div>
      </section>

      <section className="language-band python-band">
        <div className="band-copy">
          <h2>Python</h2>
          <p>Un langage clair pour automatiser, analyser et créer</p>
          <div className="band-actions">
            <a className="primary-button" href={sitePath('/cours/python')}>Apprendre Python</a>
            <a className="secondary-link dark" href={sitePath('/reference')}>Référence Python</a>
          </div>
        </div>
        <div className="band-code">
          <div className="code-window">
            <div className="code-window-title">Exemple Python</div>
            <pre><code>{`nom = "Awa"
fruits = ["mangue", "banane", "pomme"]

for fruit in fruits:
    print(nom, "aime", fruit)`}</code></pre>
            <a className="primary-button small" href={sitePath('/cours/python')}>Essayer maintenant</a>
          </div>
        </div>
      </section>

      <section className="language-band php-band">
        <div className="band-copy">
          <h2>PHP</h2>
          <p>Le langage serveur pour créer des sites dynamiques</p>
          <div className="band-actions">
            <a className="primary-button" href={sitePath('/cours/php')}>Apprendre PHP</a>
            <a className="secondary-link" href={sitePath('/reference')}>Référence PHP</a>
          </div>
        </div>
        <div className="band-code">
          <div className="code-window dark-code">
            <div className="code-window-title">Exemple PHP</div>
            <pre><code>{`<?php
$nom = "Awa";
$fruits = ["mangue", "banane", "pomme"];

foreach ($fruits as $fruit) {
  echo $nom . " aime " . $fruit . "\n";
}
?>`}</code></pre>
            <a className="primary-button small" href={sitePath('/cours/php')}>Essayer maintenant</a>
          </div>
        </div>
      </section>

      <section className="features">
        <div className="section-title">
          <h2>Pourquoi apprendre avec CodeCraft ?</h2>
          <p>Une approche simple, pratique et progressive.</p>
        </div>
        <div className="feature-grid">
          <article className="feature-card">
            <h3>Tutoriels clairs</h3>
            <p>Chaque notion est expliquée avec des mots simples, un exemple concret et les points importants à retenir.</p>
          </article>
          <article className="feature-card">
            <h3>Essaie toi-même</h3>
            <p>Modifie le code directement dans la page et vois le résultat immédiatement dans un aperçu isolé.</p>
          </article>
          <article className="feature-card">
            <h3>Exercices guidés</h3>
            <p>Vérifie ta compréhension avec des QCM, des réponses courtes et des exercices de code progressifs.</p>
          </article>
          <article className="feature-card">
            <h3>Progression locale</h3>
            <p>Ton avancement est enregistré sur cet appareil pour que tu puisses reprendre facilement où tu t’es arrêté.</p>
          </article>
        </div>
      </section>

      <section className="courses-overview">
        <div className="section-title">
          <h2>Commence ton parcours</h2>
          <p>Choisis un langage et avance étape par étape, du front-end au back-end.</p>
        </div>
        <div className="course-cards">
          {learningPaths.map((path) => (
            <article className="course-pick" key={path.id} style={{ '--course-color': path.color }}>
              <div className="course-pick-icon">{path.symbol}</div>
              <h3>{path.title}</h3>
              <p>{path.description}</p>
              <div className="course-pick-meta">
                <span>{path.lessonCount} leçons</span>
                <span>{path.subtitle}</span>
              </div>
              <a className="primary-button small" href={sitePath(`/cours/${path.id}`)}>Apprendre {path.title}</a>
            </article>
          ))}
        </div>
      </section>

      {firstProject && (
        <section className="project-callout">
          <div>
            <p className="eyebrow">Pratique</p>
            <h2>Construis un vrai projet</h2>
            <p>Applique ce que tu as appris avec des projets guidés. Commence par « {firstProject.title} ».</p>
          </div>
          <a className="primary-button" href={sitePath(`/projets/${firstProject.id}`)}>Voir le projet</a>
        </section>
      )}
    </>
  );
}
