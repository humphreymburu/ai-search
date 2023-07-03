import type { ReactElement } from "react";

interface Links {
  liststyles: string;
  name: string;
  to: string;
  styles?: string;
}

function TopbarLink({ liststyles, name, to, styles }: Links): ReactElement {
  return (
    <li className={`px-1 text-xl ${liststyles}`}>
      <a
        className={`hover:bg-unep-gray active:bg-gray-600 px-4 py-3 text-sm leading-10 ${styles}`}
        href={to}
      >
        {name}
      </a>
    </li>
  );
}

export default TopbarLink;
