// Options follow the same order as the Traditional Chinese cards.
export const english = [
  {
    scenario:
      "You are about to work on search. Give the current commit a new branch name.",
    options: [
      "Create search and stay on main",
      "Create search and switch to it",
      "Create a new commit",
    ],
    why: "git branch creates a name pointing at the current commit. HEAD stays on main until you switch.",
  },
  {
    scenario:
      "A teammate updated the docs branch. Switch to it to pick up their work.",
    options: [
      "Move main to docs",
      "Merge docs into main",
      "Switch HEAD to docs and keep both branch tips in place",
    ],
    why: "git switch changes the current branch. Both names still point at their original commits.",
  },
  {
    scenario: "The fix is ready. Can main take it with a fast-forward merge?",
    options: [
      "Create a two-parent commit",
      "Move main to fix without creating a commit",
      "Move fix back to main",
    ],
    why: "main points at an ancestor of fix. Moving main forward to fix keeps the existing history intact.",
  },
  {
    scenario:
      "Same fix, same command. This time main points at C2. Will a fast-forward still work?",
    options: [
      "Automatically create a merge commit",
      "Move main to fix",
      "Reject the merge and leave both tips in place",
    ],
    why: "C2 is outside the ancestry of fix. Git refuses the merge because --ff-only requires a fast-forward.",
  },
  {
    scenario:
      "You want the history to record when feature joined main, even though a fast-forward is possible.",
    options: [
      "Point main at a new two-parent commit",
      "Point feature at a new two-parent commit",
      "Move both names to the same existing commit",
    ],
    why: "Git adds a commit whose first parent is the old main and whose second parent is feature. The current branch, main, advances.",
  },
  {
    scenario:
      "Inspect the previous version while keeping the tip of main in place.",
    options: [
      "Move main back one commit",
      "Point HEAD directly at the previous commit",
      "Delete the newest commit",
    ],
    why: "In detached HEAD state, HEAD identifies a commit directly. main still points at its original tip.",
  },
];

export const interfaceText = {
  "#help": "Graph guide ↗",
  "#workbook-title": "Git branch lab",
  ".intro p": "Read the history. Predict what one Git command will change.",
  "#progress-title": "Your progress",
  "aside h2": "Exercises",
  "#before": "Before",
  "#after": "After",
  ".caption span:first-child": "○ Commit",
  ".caption span:nth-child(2)": "━ Parent edge",
  ".headkey": "● HEAD location",
  legend: "What happens when you run this?",
  "#submit": "Check prediction →",
  "dialog h2": "Reading the graph",
  "dialog p:first-of-type":
    "C0, C1 and so on are local commit labels. Follow a line to the left to find a parent. Separate lanes show a fork in the history.",
  "dialog p:last-of-type":
    "Branch labels sit above their commit. The orange node marks HEAD. After answering, switch between Before and After to compare.",
  "dialog button": "Got it",
  "#share": "Share exercise",
  "#language": "繁體中文",
};
