import { Link } from "react-router";

const footerLinks = [
  { title: "Support Queue", href: "/apps/tickets" },
  { title: "Knowledge Base", href: "/apps/blog/post" },
  { title: "GitHub", href: "https://github.com/hashim-work-svg/halcyon-desk", external: true },
];

export default function Footer() {
  return (
    <div className="flex md:flex-row flex-col items-center justify-between gap-3 text-center">
      <p className="text-sm text-muted-foreground">
        © 2026{" "}
        <span className="font-medium text-foreground">Halcyon Desk</span>
        {" · "}Customized from the MIT-licensed{" "}
        <a
          href="https://github.com/shadcndashboard/shadcndashboard"
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-4 hover:text-foreground text-muted-foreground"
        >
          shadcndashboard
        </a>{" "}
        template.
      </p>

      <div className="flex gap-4">
        {footerLinks.map((item) =>
          item.external ? (
            <a
              key={item.title}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm hover:text-foreground text-muted-foreground"
            >
              {item.title}
            </a>
          ) : (
            <Link
              key={item.title}
              to={item.href}
              className="text-sm hover:text-foreground text-muted-foreground"
            >
              {item.title}
            </Link>
          )
        )}
      </div>
    </div>
  );
}
