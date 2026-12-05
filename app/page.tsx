import ThemeToggle from '@/components/theme-comp/theme-toggle';

export default function Home() {
  return (
    // <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 font-sans dark:bg-black">
    //   <main className="flex w-full max-w-3xl flex-1 flex-col items-center justify-between bg-white px-16 py-32 sm:items-start dark:bg-black">
    //     Lorem display
    //   </main>
    // </div>
    <div className="flex flex-1 flex-col font-sans dark:bg-primary dark:text-charcoal-50">
      <header className="flex w-full justify-between px-10 py-5">
        <span className="inline-block">RR</span>
        <nav>
          <ol className="flex items-center gap-5">
            <ThemeToggle></ThemeToggle>
            <li>Work</li>
            <li>Skills</li>
            <li>Projects</li>
            <li>Contact</li>
          </ol>
        </nav>
      </header>
      <main className="flex w-full flex-col px-16 py-32">this is main page</main>
    </div>
  );
}
