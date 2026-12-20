import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="wrap page">
      <header className="page-head">
        <h1>This page doesn’t exist</h1>
        <p>The link may be old or mistyped. The projects page is a good place to pick things up.</p>
      </header>
      <div className="button-row">
        <Link className="button" href="/projects">See my projects</Link>
        <Link className="button is-quiet" href="/">Go to the home page</Link>
      </div>
    </div>
  )
}
