import Confetti from "./confetti";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center justify-center gap-8 bg-zinc-50 px-6 font-sans dark:bg-black">
      <Confetti />
      <span className="rounded-full bg-zinc-200 px-4 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
        Em construção
      </span>
      <p className="max-w-2xl text-center text-2xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 sm:text-3xl">
        Estamos nesse exato momento reconstruindo o Tabnews, um lugar na
        internet para quem trabalha na internet e precisa consumir conteúdos com
        valor concreto.
      </p>
      <a
        href="https://www.tabnews.com.br"
        target="_blank"
        rel="noopener noreferrer"
        className="flex h-12 items-center justify-center rounded-full bg-foreground px-6 text-base font-medium text-background transition-colors hover:bg-[#383838] dark:hover:bg-[#ccc]"
      >
        Visitar o site oficial
      </a>
    </main>
  );
}
