import { Outlet, Link, createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="paper-card p-10 max-w-md text-center">
        <h1 className="font-script text-7xl text-[var(--burgundy)]">oops 🙈</h1>
        <p className="mt-2 font-serif text-foreground">tillu baba this page doesn't exist</p>
        <div className="mt-6">
          <Link to="/" className="btn-cute">go home 🏠</Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "for tillu baba 🎀" },
      { name: "description", content: "a tiny surprise site for shanya" },
      { property: "og:title", content: "for tillu baba 🎀" },
      { name: "twitter:title", content: "for tillu baba 🎀" },
      { property: "og:description", content: "a tiny surprise site for shanya" },
      { name: "twitter:description", content: "a tiny surprise site for shanya" },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/46efb1e3-da48-4f2a-9a57-c5824cf0822d/id-preview-6c2a73bc--e6c76d4e-08f5-44d9-84a4-99e0cbbd14ea.lovable.app-1777803373987.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/46efb1e3-da48-4f2a-9a57-c5824cf0822d/id-preview-6c2a73bc--e6c76d4e-08f5-44d9-84a4-99e0cbbd14ea.lovable.app-1777803373987.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:type", content: "website" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Caveat:wght@500;700&family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,600;1,9..144,500&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: () => <Outlet />,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}
