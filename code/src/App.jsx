import { useState } from "react";
import "./styles.css";

// ---- Topic 1: Rendering Lists with map() ----
import T1E1 from "./examples/topic1-map/Example1";
import T1E2 from "./examples/topic1-map/Example2";
import T1E3 from "./examples/topic1-map/Example3";
import T1E4 from "./examples/topic1-map/Example4";
import T1E5 from "./examples/topic1-map/Example5";
import T1E6 from "./examples/topic1-map/Example6";
import T1E7 from "./examples/topic1-map/Example7";

// ---- Topic 2: Conditional Rendering ----
import T2E1 from "./examples/topic2-conditional/Example1";
import T2E2 from "./examples/topic2-conditional/Example2";
import T2E3 from "./examples/topic2-conditional/Example3";
import T2E4 from "./examples/topic2-conditional/Example4";
import T2E5 from "./examples/topic2-conditional/Example5";
import T2E6 from "./examples/topic2-conditional/Example6";
import T2E7 from "./examples/topic2-conditional/Example7";
import T2E8 from "./examples/topic2-conditional/Example8";
import T2E9 from "./examples/topic2-conditional/Example9";

// ---- Topic 3: Styling Components ----
import T3E1 from "./examples/topic3-styling/Example1";
import T3E2 from "./examples/topic3-styling/Example2";
import T3E3 from "./examples/topic3-styling/Example3";
import T3E4 from "./examples/topic3-styling/Example4";
import T3E5 from "./examples/topic3-styling/Example5";
import T3E6 from "./examples/topic3-styling/Example6";
import T3E7 from "./examples/topic3-styling/Example7";

// ---- Topic 4: Reusable Components & Layout ----
import T4E1 from "./examples/topic4-components/Example1";
import T4E2 from "./examples/topic4-components/Example2";
import T4E3 from "./examples/topic4-components/Example3";
import T4E4 from "./examples/topic4-components/Example4";
import T4E5 from "./examples/topic4-components/Example5";
import T4E6 from "./examples/topic4-components/Example6";
import T4E7 from "./examples/topic4-components/Example7";
import T4E8 from "./examples/topic4-components/Example8";
import T4E9 from "./examples/topic4-components/Example9";
import T4E10 from "./examples/topic4-components/Example10";

// ---- Topic 5: Accessibility Basics ----
import T5E1 from "./examples/topic5-accessibility/Example1";
import T5E2 from "./examples/topic5-accessibility/Example2";
import T5E3 from "./examples/topic5-accessibility/Example3";
import T5E4 from "./examples/topic5-accessibility/Example4";
import T5E5 from "./examples/topic5-accessibility/Example5";
import T5E6 from "./examples/topic5-accessibility/Example6";
import T5E7 from "./examples/topic5-accessibility/Example7";
import T5E8 from "./examples/topic5-accessibility/Example8";

// Each topic groups its progressive examples. The picker below lets the
// instructor jump to any single example during class — each one runs alone.
const TOPICS = [
  {
    name: "Topic 1 — Rendering Lists with map()",
    examples: [
      ["1. Array of strings", T1E1],
      ["2. Array of objects", T1E2],
      ["3. Custom components", T1E3],
      ["4. Callback params", T1E4],
      ["5. Proper keys", T1E5],
      ["6. Wrong keys (comments)", T1E6],
      ["7. Missing return (comments)", T1E7],
    ],
  },
  {
    name: "Topic 2 — Conditional Rendering",
    examples: [
      ["1. Ternary", T2E1],
      ["2. && operator", T2E2],
      ["3. Early return", T2E3],
      ["4. ?? nullish", T2E4],
      ["5. || vs ??", T2E5],
      ["6. Login", T2E6],
      ["7. Loading", T2E7],
      ["8. Empty state", T2E8],
      ["9. Error state", T2E9],
    ],
  },
  {
    name: "Topic 3 — Styling Components",
    examples: [
      ["1. Import CSS + className", T3E1],
      ["2. Global CSS conflicts", T3E2],
      ["3. CSS Modules", T3E3],
      ["4. Inline styles", T3E4],
      ["5. Conditional className", T3E5],
      ["6. clsx", T3E6],
      ["7. Tailwind overview", T3E7],
    ],
  },
  {
    name: "Topic 4 — Reusable Components & Layout",
    examples: [
      ["1. Simple Button", T4E1],
      ["2. Reuse Button", T4E2],
      ["3. Passing props", T4E3],
      ["4. children prop", T4E4],
      ["5. Card component", T4E5],
      ["6. Composition", T4E6],
      ["7. UI primitives", T4E7],
      ["8. Flexbox layout", T4E8],
      ["9. Grid layout", T4E9],
      ["10. Full UI", T4E10],
    ],
  },
  {
    name: "Topic 5 — Accessibility Basics",
    examples: [
      ["1. Semantic HTML", T5E1],
      ["2. Button vs Div", T5E2],
      ["3. Button vs Link", T5E3],
      ["4. Labels", T5E4],
      ["5. Lists", T5E5],
      ["6. Images / alt", T5E6],
      ["7. Keyboard", T5E7],
      ["8. Fix problems", T5E8],
    ],
  },
];

function App() {
  // Track which topic and example are selected.
  const [topicIndex, setTopicIndex] = useState(0);
  const [exampleIndex, setExampleIndex] = useState(0);

  const topic = TOPICS[topicIndex];
  // The selected example is a [label, Component] pair.
  const Current = topic.examples[exampleIndex][1];

  return (
    <div className="app">
      <aside className="sidebar">
        {TOPICS.map((t, ti) => (
          <div key={t.name} className="topic-group">
            <h3 className="topic-name">{t.name}</h3>
            {t.examples.map(([label], ei) => {
              const isActive = ti === topicIndex && ei === exampleIndex;
              return (
                <button
                  key={label}
                  className={isActive ? "nav-item active" : "nav-item"}
                  onClick={() => {
                    setTopicIndex(ti);
                    setExampleIndex(ei);
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>
        ))}
      </aside>

      <main className="stage">
        <h2 className="stage-title">{topic.examples[exampleIndex][0]}</h2>
        {/* Render the currently selected example component. */}
        <Current />
      </main>
    </div>
  );
}

export default App;
