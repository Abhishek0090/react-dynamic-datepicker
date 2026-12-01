import DemoLoader from "./demo-loader";
import { ThemeToggle } from "./theme";
import NativeDemo from "./native-demo";

export default function Home() {
  return (
    <main className="page">
      <header className="hero">
        <div className="topbar">
          <h1>React Dynamic Datepicker</h1>
          <ThemeToggle />
        </div>
        <p>
          A React and React Native calendar and date picker with week, month and year views, event lists,
          a date input, themes and dark mode. Works with Next.js App Router and Expo.
        </p>
        <pre className="install">npm install react-dynamic-datepicker</pre>
        <nav className="links">
          <a href="https://www.npmjs.com/package/react-dynamic-datepicker">npm</a>
          <a href="https://github.com/Abhishek0090/react-dynamic-datepicker">GitHub</a>
          <a href="https://github.com/Abhishek0090/react-dynamic-datepicker#readme">Docs</a>
          <a href="#react-native">React Native</a>
        </nav>
      </header>
      <DemoLoader />
      <NativeDemo />
    </main>
  );
}
