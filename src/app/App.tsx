import { HomePage } from '../features/home/HomePage';
import { ThemeToggle } from '../features/theme/ThemeToggle';
import { useTheme } from '../features/theme/useTheme';
import { Footer, Header, TabBar } from '../shared/layout';

export function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <Header themeSlot={<ThemeToggle theme={theme} onToggle={toggleTheme} />} />
      <HomePage />
      <Footer />
      <TabBar active="home" />
    </>
  );
}
