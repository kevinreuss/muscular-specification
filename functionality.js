const MUSCLE_IDS = [
  "bicepsRight",
  "thighLeft",
  "tricepsRight",
  "shoulderRight",
  "bicepsLeft",
  "tricepsLeft",
  "thighRight",
  "shoulderLeft"
];

const muscleStateMap = new Map(MUSCLE_IDS.map((id) => [id, 0]));
const colorMap = new Map([
  [0, "#f8fafc"],
  [1, "#fee2e2"],
  [2, "#fecaca"],
  [3, "#fca5a5"],
  [4, "#f87171"],
  [5, "#ef4444"],
  [6, "#dc2626"],
  [7, "#b91c1c"],
  [8, "#991b1b"],
  [9, "#7f1d1d"]
]);

function setMuscleState(muscleId, nextState) {
  const normalizedState = Math.max(0, Math.min(9, nextState));
  const muscleNode = document.getElementById(muscleId);
  if (!muscleNode) {
    return;
  }

  muscleStateMap.set(muscleId, normalizedState);
  muscleNode.style.fill = colorMap.get(normalizedState);
  muscleNode.setAttribute("data-state", String(normalizedState));
  updateValueRow(muscleId, normalizedState);
  updateTotal();
}

function cycleMuscleState(muscleId) {
  const currentState = muscleStateMap.get(muscleId) || 0;
  setMuscleState(muscleId, currentState < 9 ? currentState + 1 : 0);
}

function updateValueRow(muscleId, state) {
  const valueNode = document.querySelector(`[data-value-for="${muscleId}"]`);
  if (valueNode) {
    valueNode.textContent = String(state);
  }
}

function updateTotal() {
  let total = 0;
  muscleStateMap.forEach((value) => {
    total += value;
  });
  const totalNode = document.getElementById("totalValue");
  if (totalNode) {
    totalNode.textContent = String(total);
  }
}

function buildValueRows() {
  const valueRowsNode = document.getElementById("valueRows");
  if (!valueRowsNode) {
    return;
  }

  valueRowsNode.innerHTML = "";

  MUSCLE_IDS.forEach((muscleId) => {
    const muscleNode = document.getElementById(muscleId);
    if (!muscleNode) {
      return;
    }

    const label = muscleNode.getAttribute("data-label") || muscleId;
    const row = document.createElement("div");
    row.className = "value-row";

    const labelNode = document.createElement("span");
    labelNode.className = "value-row-label";
    labelNode.textContent = label;

    const controls = document.createElement("div");
    controls.className = "value-controls";

    const minusButton = document.createElement("button");
    minusButton.type = "button";
    minusButton.className = "step-button";
    minusButton.textContent = "−";
    minusButton.setAttribute("aria-label", `Decrease ${label}`);
    minusButton.addEventListener("click", () => {
      const currentState = muscleStateMap.get(muscleId) || 0;
      setMuscleState(muscleId, currentState - 1);
    });

    const valueNode = document.createElement("strong");
    valueNode.className = "value-chip";
    valueNode.setAttribute("data-value-for", muscleId);
    valueNode.textContent = "0";

    const plusButton = document.createElement("button");
    plusButton.type = "button";
    plusButton.className = "step-button";
    plusButton.textContent = "+";
    plusButton.setAttribute("aria-label", `Increase ${label}`);
    plusButton.addEventListener("click", () => {
      const currentState = muscleStateMap.get(muscleId) || 0;
      setMuscleState(muscleId, currentState + 1);
    });

    controls.appendChild(minusButton);
    controls.appendChild(valueNode);
    controls.appendChild(plusButton);

    row.appendChild(labelNode);
    row.appendChild(controls);
    valueRowsNode.appendChild(row);
  });
}

function resetAllStates() {
  MUSCLE_IDS.forEach((muscleId) => {
    setMuscleState(muscleId, 0);
  });
}

function wireInteractions() {
  MUSCLE_IDS.forEach((muscleId) => {
    const muscleNode = document.getElementById(muscleId);
    if (!muscleNode) {
      return;
    }
    muscleNode.addEventListener("click", () => cycleMuscleState(muscleId));
  });

  const resetButton = document.getElementById("resetButton");
  if (resetButton) {
    resetButton.addEventListener("click", resetAllStates);
  }
}

function initializeModule() {
  buildValueRows();
  wireInteractions();
  resetAllStates();
}

document.addEventListener("DOMContentLoaded", initializeModule);
