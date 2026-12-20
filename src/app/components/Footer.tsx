import { EMAIL, GITHUB, LINKEDIN, RESUME } from '@/lib/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap site-footer-row">
        <p>Josh Visser, Toronto</p>
        <ul>
          <li><a href={`mailto:${EMAIL}`}>Email</a></li>
          <li><a href={LINKEDIN} target="_blank" rel="noopener noreferrer">LinkedIn</a></li>
          <li><a href={GITHUB} target="_blank" rel="noopener noreferrer">GitHub</a></li>
          <li><a href={RESUME} target="_blank" rel="noopener">Résumé</a></li>
        </ul>
      </div>
    </footer>
  )
}
