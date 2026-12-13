import { useState } from "react";
import { PageHead, Panel } from "../components/ui.jsx";
import PyLab from "../components/PyLab.jsx";

const starter = `import numpy as np

# Change anything here and press Run code.
scores = np.array([62, 71, 78, 85, 90])

print("mean:", scores.mean())
print("range:", scores.max() - scores.min())
print("above average:", scores[scores > scores.mean()])
`;

const snippets = [
  {
    name: "Empty file",
    code: `# Your script
print("ready")
`,
  },
  { name: "NumPy baseline", code: starter },
  {
    name: "Pandas table",
    code: `import pandas as pd

df = pd.DataFrame({
    "city": ["Hyderabad", "Warangal", "Guntur"],
    "rain_mm": [112, 96, 74],
})

print(df)
print("wettest:", df.loc[df["rain_mm"].idxmax(), "city"])
`,
  },
  {
    name: "Plot a trend",
    code: `import matplotlib.pyplot as plt

months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"]
users = [120, 180, 165, 240, 310, 402]

plt.figure(figsize=(6, 3.2))
plt.plot(months, users, marker="o", color="#4f46e5")
plt.title("Monthly lab logins")
plt.ylabel("Students")
plt.grid(alpha=0.25)
plt.tight_layout()
plt.show()
`,
  },
  {
    name: "Group and summarise",
    code: `import pandas as pd

df = pd.DataFrame({
    "branch": ["DS", "DS", "Cloud", "Cloud", "DS"],
    "marks": [78, 91, 66, 84, 72],
})

print(df.groupby("branch")["marks"].agg(["mean", "max", "count"]))
`,
  },
];

export default function Playground() {
  const [code, setCode] = useState(starter);

  return (
    <div>
      <PageHead
        kicker="Python bench"
        title="Write it, run it, see it."
        lead="This is real Python running in your browser through WebAssembly. Variables stay alive between runs. First run downloads the runtime, so give it a few seconds."
      />

      <div className="mb-4 flex flex-wrap gap-2">
        {snippets.map((snippet) => (
          <button
            key={snippet.name}
            type="button"
            onClick={() => setCode(snippet.code)}
            className={`chip ${code === snippet.code ? "border-teal/50 text-white" : ""}`}
          >
            {snippet.name}
          </button>
        ))}
      </div>

      <PyLab initialCode={code} height={380} />

      <Panel className="mt-6">
        <h2 className="text-sm font-semibold">What loads, and when</h2>
        <ul className="mt-3 grid gap-2 text-sm text-soft sm:grid-cols-2">
          <li>Calls print and errors show in the output panel.</li>
          <li>numpy, pandas, scipy and matplotlib load on first use.</li>
          <li>seaborn is not included. Use matplotlib instead.</li>
          <li>scikit-learn is the heavy one. Expect about fifteen seconds.</li>
          <li>plt.show() saves the figure and shows it as an image.</li>
          <li>Files you write stay in memory until the tab closes.</li>
        </ul>
      </Panel>
    </div>
  );
}
