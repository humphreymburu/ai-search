import Link from "next/link";
import { useRouter } from "next/router";

export default function KnowledgeNav() {
  const { pathname } = useRouter();

  const links = [
    { href: "/search", label: "Keyword Search" },
    { href: "/summary", label: "AI Summary" },
    { href: "/chat", label: "Chat" },
  ];

  return (
    <nav className="kb-nav">
      <Link href="/search" className="kb-nav-logo">
        <span className="kb-nav-mark">✳</span>
        <span className="kb-nav-name">
          UNEP <span>Knowledge</span>
        </span>
      </Link>

      <div className="kb-nav-links">
        {links.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            className={`kb-nav-link${pathname === href ? " active" : ""}`}
          >
            {label}
          </Link>
        ))}
      </div>

      <div className="kb-nav-right">
        <Link href="/resources" className="kb-nav-pill">
          Classic search
        </Link>
      </div>
    </nav>
  );
}
