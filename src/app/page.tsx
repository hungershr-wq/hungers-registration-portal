import Link from "next/link";

const roles = [
  { title: "Employer", detail: "Register your organization and hiring requirements.", href: "/register/employer" },
  { title: "Candidate", detail: "Create your profile and share your career interests.", href: "/register/candidate" },
  { title: "Artist", detail: "Showcase your talent and professional details.", href: "/register/artist" },
  { title: "Guest", detail: "Join the HUNGERS community.", href: "/register/guest" }
];

export default function Home() {
  return <main className="shell">
    <header className="top"><div className="brand">HUNGERS<span>.</span></div><span className="tag">REGISTRATION PORTAL</span></header>
    <section className="hero">
      <p className="eyebrow">WELCOME TO HUNGERS</p>
      <h1>One community.<br/><em>Many opportunities.</em></h1>
      <p className="lead">Choose how you would like to join the HUNGERS network.</p>
    </section>
    <section className="cards">{roles.map((role, i) => <Link className="role" href={role.href} key={role.title}>
      <span className="number">0{i + 1}</span><h2>{role.title}</h2><p>{role.detail}</p><span className="arrow">Register ↗</span>
    </Link>)}</section>
    <footer>© {new Date().getFullYear()} HUNGERS. All rights reserved.</footer>
  </main>;
}