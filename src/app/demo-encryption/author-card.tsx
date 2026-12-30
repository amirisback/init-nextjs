import type { Dictionary } from "@/lib/dictionaries";

const AUTHOR_GITHUB_URL =
  process.env.NEXT_PUBLIC_AUTHOR_GITHUB_URL || "https://github.com/amirisback";
const AUTHOR_WEBSITE_URL =
  process.env.NEXT_PUBLIC_AUTHOR_WEBSITE_URL || "https://amirisback.github.io/";

interface AuthorCardProps {
  dict: Dictionary["author"];
}

export function AuthorCard({ dict }: AuthorCardProps) {
  return (
    <section
      aria-labelledby="author-name"
      className="mt-8 flex flex-col gap-6 p-8 rounded-3xl border border-zinc-200/80 dark:border-zinc-800/80 bg-white/50 dark:bg-zinc-900/50 md:flex-row md:items-center md:justify-between"
    >
      <div className="max-w-xl">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">{dict.label}</p>
        <h2 id="author-name" className="mt-1 text-xl font-bold">
          {dict.name}
        </h2>
        <p className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {dict.role}
        </p>
        <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
          {dict.description}
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row md:shrink-0">
        <a
          href={AUTHOR_GITHUB_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-5 bg-zinc-900 text-white dark:bg-white dark:text-zinc-900 font-medium rounded-2xl hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-[0.98] transition-all"
        >
          <svg
            aria-hidden="true"
            className="w-5 h-5"
            fill="currentColor"
            viewBox="0 0 16 16"
          >
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          {dict.githubButton}
        </a>
        <a
          href={AUTHOR_WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 py-3 px-5 border border-zinc-200 dark:border-zinc-800 font-medium rounded-2xl hover:bg-zinc-50 dark:hover:bg-zinc-950 active:scale-[0.98] transition-all"
        >
          <svg
            aria-hidden="true"
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 21a9 9 0 100-18 9 9 0 000 18zM3 12h18M12 3c2.5 2.7 3.75 5.7 3.75 9S14.5 18.3 12 21c-2.5-2.7-3.75-5.7-3.75-9S9.5 5.7 12 3z"
            />
          </svg>
          {dict.websiteButton}
        </a>
      </div>
    </section>
  );
}
