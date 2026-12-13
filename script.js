const languages = [
  "Python",
  "JavaScript",
  "TypeScript",
  "Rust",
  "Go",
  "C",
  "C++",
  "C#",
  "Java",
  "Swift",
  "Kotlin",
  "PHP",
  "Ruby",
  "SQL",
  "HTML",
  "CSS",
  "Shell / Bash",
  "Scala",
  "Haskell",
  "Lua",
  "Dart",
  "R",
  "Perl",
  "Objective-C",
  "Elixir",
  "Clojure",
  "F#",
  "Assembly",
  "MATLAB",
  "PowerShell"
];

const samples = {
  Python: `def greet(name):
    return f"Hello, {name}!"

print(greet("Omni"))`,

  JavaScript: `function greet(name) {
  return \`Hello, \${name}!\`;
}

console.log(greet("Omni"));`,

  TypeScript: `function greet(name: string): string {
  return \`Hello, \${name}!\`;
}

console.log(greet("Omni"));`,

  Rust: `fn greet(name: &str) -> String {
    format!("Hello, {}!", name)
}

fn main() {
    println!("{}", greet("Omni"));
}`,

  Go: `package main

import "fmt"

func main() {
    fmt.Println("Hello, Omni!")
}`,

  SQL: `SELECT
  'Hello, Omni!' AS greeting;`
};

const languageSelect = document.querySelector("#language");
const codeSample = document.querySelector("#code-sample");
const notice = document.querySelector("#notice");

languages.forEach((language) => {
  const option = document.createElement("option");
  option.value = language;
  option.textContent = language;
  languageSelect.appendChild(option);
});

function updateLanguage() {
  const language = languageSelect.value;

  document.querySelector("#selected-language").textContent = language;
  document.querySelector("#language-label").textContent =
    language.toUpperCase();

  codeSample.textContent =
    samples[language] ||
    `// ${language} selected
// Connect an AI provider to generate code.`;
}

languageSelect.addEventListener("change", updateLanguage);
updateLanguage();

let noticeTimer;

function showNotice(message) {
  notice.textContent = message;
  notice.style.display = "block";

  clearTimeout(noticeTimer);
  noticeTimer = setTimeout(() => {
    notice.style.display = "none";
  }, 2800);
}

document.querySelectorAll("[data-command]").forEach((button) => {
  button.addEventListener("click", () => {
    const prompt = document.querySelector("#prompt");
    prompt.value = button.dataset.command;
    prompt.focus();
  });
});

document.querySelector("#command-form").addEventListener("submit", (event) => {
  event.preventDefault();

  const prompt = document.querySelector("#prompt").value.trim();

  if (!prompt) {
    showNotice("Type a request or choose a quick action first.");
    return;
  }

  showNotice("Prototype only: connect a backend to process this request.");
});

document.querySelector("#save-button").addEventListener("click", () => {
  showNotice("Demo: connect storage to save items to your Knowledge Vault.");
});

document.querySelector("#task-button").addEventListener("click", () => {
  showNotice("Demo: connect a database to create and save planner tasks.");
});

// Customization panel
const customizePanel = document.querySelector("#customize-panel");
const customizeButton = document.querySelector("#customize-button");
const accentInput = document.querySelector("#accent-color");
const textSizeSelect = document.querySelector("#text-size");
const compactCheckbox = document.querySelector("#compact-layout");

function applyPreferences(preferences) {
  document.documentElement.style.setProperty("--blue", preferences.accent);
  document.documentElement.style.fontSize = `${preferences.textSize}px`;
  document.body.classList.toggle("compact", preferences.compact);
}

function savePreferences() {
  const preferences = {
    accent: accentInput.value,
    textSize: textSizeSelect.value,
    compact: compactCheckbox.checked
  };

  localStorage.setItem("omniPreferences", JSON.stringify(preferences));
  applyPreferences(preferences);
}

try {
  const savedPreferences = JSON.parse(
    localStorage.getItem("omniPreferences")
  );

  if (savedPreferences) {
    accentInput.value = savedPreferences.accent;
    textSizeSelect.value = savedPreferences.textSize;
    compactCheckbox.checked = savedPreferences.compact;
    applyPreferences(savedPreferences);
  }
} catch {
  localStorage.removeItem("omniPreferences");
}

customizeButton.addEventListener("click", () => {
  customizePanel.hidden = !customizePanel.hidden;
  customizeButton.setAttribute(
    "aria-expanded",
    String(!customizePanel.hidden)
  );
});

document.querySelector("#close-customize").addEventListener("click", () => {
  customizePanel.hidden = true;
  customizeButton.setAttribute("aria-expanded", "false");
});

accentInput.addEventListener("input", savePreferences);
textSizeSelect.addEventListener("change", savePreferences);
compactCheckbox.addEventListener("change", savePreferences);

document.querySelector("#reset-customize").addEventListener("click", () => {
  localStorage.removeItem("omniPreferences");

  accentInput.value = "#3b82f6";
  textSizeSelect.value = "15";
  compactCheckbox.checked = false;

  applyPreferences({
    accent: "#3b82f6",
    textSize: "15",
    compact: false
  });

  showNotice("Screen settings reset.");
});
