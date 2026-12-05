'use client';

import { useTheme } from 'next-themes';
import React, { useEffect, useState } from 'react';

function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return <div className="h-9 w-20" />; // Placeholder to prevent layout shift
  }

  return (
    <select
      name="ToggleBtn"
      id="toggleBtn"
      value={resolvedTheme}
      onChange={(event: React.ChangeEvent<HTMLSelectElement>) => setTheme(event.target.value)}
    >
      <option value="dark">Dark</option>
      <option value="light">Light</option>
      <option value="system">Use System</option>
    </select>
  );
}

export default ThemeToggle;
