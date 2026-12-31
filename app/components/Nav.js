import Link from "next/link";

export default function Nav() {
  return (
    <header className="navbar">
      <Link href="/" className="brand">Jon-Michael Kerestes</Link>
      <nav className="navlinks">
        <Link href="/services">Services</Link>
        <Link href="/physical-intelligence-lab">Physical Intelligence Lab</Link>
        <Link href="/athletic-development">Athletic &amp; Martial Arts Development</Link>
        <Link href="/athletes-and-parents">Coaching for Athletes and Parents</Link>
        <Link href="/#useful-question">Practice</Link>
        <Link href="/questions">Questions</Link>
        <Link href="/apply">Apply</Link>
      </nav>
    </header>
  );
}
