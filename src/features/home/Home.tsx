import { SearchForm } from "@/components/SearchForm";
import { Wordmark } from "@/components/Wordmark";

export function Home() {
  return (
    <main className="mx-auto flex min-h-dvh max-w-[42rem] flex-col items-center px-5 pt-[clamp(5rem,22vh,14rem)] pb-16">
      <h1>
        <Wordmark size="large" />
      </h1>
      <div className="mt-10 w-full">
        <SearchForm autoFocus />
      </div>
    </main>
  );
}
