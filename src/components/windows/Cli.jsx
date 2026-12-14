import MacWindow from "./MacWindow";
import TerminalModule from "react-console-emulator";
import "./cli.scss";

const Terminal = TerminalModule.default || TerminalModule;

const commands = {
  about: {
    description: "Learn about Shaurya.",
    fn: () =>
      "Hi! I'm Shaurya Prakash Verma, a developer who enjoys building clean, interactive web experiences.",
  },
  skills: {
    description: "List my technical skills.",
    fn: () =>
      "JavaScript • React • HTML • CSS • SCSS • Vite • Git • Responsive Design",
  },
  projects: {
    description: "Show my featured portfolio projects.",
    fn: () =>
      "Portfolio Mac • GitHub Explorer • Spotify Embed • Interactive Resume",
  },
  experience: {
    description: "Show my experience overview.",
    fn: () =>
      "Frontend development, responsive UI design, and interactive React applications.",
  },
  contact: {
    description: "Show my contact information.",
    fn: () => "Email: shauryaprakashverma@example.com",
  },
  resume: {
    description: "Show where to find my resume.",
    fn: () => "Open the Resume icon on the dock to view my resume.",
  },
  echo: {
    description: "Echo a passed string.",
    usage: "echo <string>",
    fn: (...args) => args.join(" "),
  },
};

const Cli = ({ windowName, setWindowsState }) => {
  return (
    <MacWindow windowName={windowName} setWindowsState={setWindowsState}>
      <div className="cli-window">
        <Terminal
          commands={commands}
          welcomeMessage={[
            "Welcome to Shaurya's portfolio terminal!",
            "Available commands:",
            "  help       - Show all available commands",
            "  clear      - Clear the terminal",
            "  about      - Learn about Shaurya",
            "  skills     - List technical skills",
            "  projects   - Show featured projects",
            "  experience - Show experience overview",
            "  contact    - Show contact information",
            "  resume     - Find the resume",
            "  echo       - Echo a passed string",
            "",
            "Type 'help' to see the command list again.",
          ]}
          promptLabel={"shauryaprakashverma:~$"}
          promptLabelStyle={{
            color: "lightgreen",
            fontWeight: "bold",
            marginRight: "8px",
          }}
          styleEchoBack="labelOnly"
        />
      </div>
    </MacWindow>
  );
};

export default Cli;
