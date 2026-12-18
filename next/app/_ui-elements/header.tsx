import Image from "next/image";

export default function Header() {
  return (
    <header className="mainheader fixed-head">
      <nav className="mainnav">
        <a
          href="https://www.pivottable.dev/"
          target="blank">
          <Image
            src="/logo.svg"
            alt="PivotTableDev logo"
            className="logo"
            width={100}
            height={100}
          />
        </a>
        <ul>
          <li>
            <a
              href="https://www.pivottable.dev/doc/react/intro"
              target="blank">
              Docs
            </a>
          </li>
          <li>
            <a
              href="https://www.pivottable.dev/api-reference/intro"
              target="blank">
              API reference
            </a>
          </li>
          <li>
            <a
              href="https://www.pivottable.dev/roadmap"
              target="blank">
              Roadmap
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
