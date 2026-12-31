import Link from "next/link";
import { navLinks } from "@/data/nav";
import { posts } from "@/data/writing";
import { showWritingLinks } from "@/lib/writing";
import { QuestionBlock } from "./QuestionBlock";

const linkStyle = "inline-block py-1 text-gray-700 hover:text-accent transition-colors";

export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-2 md:grid-cols-4 gap-8">
        <div className="col-span-2 md:col-span-1">
          <p className="font-semibold text-gray-900">Jeremy Tillman</p>
          <p className="mt-1 text-gray-600">
            Head of Product at Analog, former President of Ghostery
          </p>
          <p className="text-gray-600">New York City</p>
        </div>

        <ul>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link href={link.href} className={linkStyle}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        <ul>
          {showWritingLinks(posts) && (
            <li>
              <Link href="/writing" className={linkStyle}>
                Writing
              </Link>
            </li>
          )}
          <li>
            <Link href="/build" className={linkStyle}>
              Build
            </Link>
          </li>
          <li>
            <Link href="/work/ship-it" className={linkStyle}>
              Ship It!, the game
            </Link>
          </li>
        </ul>

        <ul className="col-span-2 md:col-span-1">
          <li>
            <Link href="/contact" className={linkStyle}>
              Get in touch
            </Link>
          </li>
          <li>
            <a href="mailto:jeremy@tillhouse.co" className={linkStyle}>
              jeremy@tillhouse.co
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/jrtillman/"
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              LinkedIn
            </a>
          </li>
          <li>
            <a
              href="https://github.com/tillhouse"
              target="_blank"
              rel="noopener noreferrer"
              className={linkStyle}
            >
              GitHub
            </a>
          </li>
        </ul>
      </div>
      <div className="pb-8 flex items-center justify-center gap-4 text-gray-600 text-sm">
        <p>© {new Date().getFullYear()} Jeremy Tillman</p>
        <QuestionBlock />
      </div>
    </footer>
  );
}
