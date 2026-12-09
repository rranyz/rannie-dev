import ThemeToggle from '@/components/theme-comp/theme-toggle';

function MainHeader() {
  return (
    <header className="w-full px-14">
      <nav className="flex justify-between border-b-2 py-4">
        <span className="inline-block">RR</span>
        <ol className="flex items-center gap-5">
          <ThemeToggle />
          <li>Work</li>
          <li>Skills</li>
          <li>Projects</li>
          <li>Contact</li>
        </ol>
      </nav>
    </header>
  );
}

export default MainHeader;
