"use client";
import { useState } from "react";
import { InkIcon } from "./InkIcon";

const states = [
  "|Superposition⟩",
  "|Simulating QDCs⟩",
  "|Debugging Entanglement⟩",
  "|Writing LaTeX⟩",
];
export function ObserveCat() {
  const [index, setIndex] = useState(0);
  return (
    <button
      className="observe"
      type="button"
      title="Observe the cat to change its state"
      onClick={() => setIndex((previous) => (previous + 1) % states.length)}
    >
      <InkIcon name="eye" />
      <span>Observe</span>
      <span className="state" aria-live="polite">
        {states[index]}
      </span>
    </button>
  );
}
