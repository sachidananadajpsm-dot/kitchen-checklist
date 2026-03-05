"use client";

import { useState } from "react";

const checklist = [
  "Wash hands",
  "Wear clean apron",
  "Check fridge temperature",
  "Check food storage labels",
  "Ensure chopping boards are clean",
  "Ensure knives are clean",
  "Check sink is clean",
  "Check waste bins are empty"
];

export default function Home() {
  const [name, setName] = useState("");
  const [started, setStarted] = useState(false);
  const [step, setStep] = useState(0);
  const [completed, setCompleted] = useState<boolean[]>(Array(checklist.length).fill(false));

  const handleNext = () => {
    if (!completed[step]) {
      alert("⚠ You must complete this step before continuing.");
      return;
    }

    if (step < checklist.length - 1) {
      setStep(step + 1);
    } else {
      setStep(step + 1);
    }
  };

  if (!started) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <h1 className="text-3xl font-bold mb-6">Kitchen Safety Checklist</h1>

        <input
          className="border p-4 rounded w-full max-w-sm text-lg"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <button
          className="mt-6 bg-blue-600 text-white px-8 py-4 rounded text-xl"
          onClick={() => {
            if (!name) return alert("Enter your name first");
            setStarted(true);
          }}
        >
          Start Checklist
        </button>
      </main>
    );
  }

  if (step >= checklist.length) {
    return (
      <main className="flex flex-col items-center justify-center min-h-screen p-6 text-center">
        <h1 className="text-3xl font-bold text-green-600">✅ Checklist Completed</h1>

        <p className="mt-4 text-lg">
          Completed by <b>{name}</b>
        </p>

        <p className="mt-6 text-red-600 font-bold">
          ⚠ Failure to follow kitchen safety rules may result in food contamination.
        </p>
      </main>
    );
  }

  return (
    <main className="flex flex-col justify-center items-center min-h-screen p-6 text-center">

      <h2 className="text-xl mb-2">Staff: {name}</h2>

      <p className="text-sm text-gray-500 mb-6">
        Step {step + 1} / {checklist.length}
      </p>

      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">

        <h1 className="text-2xl font-bold mb-6">
          {checklist[step]}
        </h1>

        <button
          className={`w-full py-4 text-xl rounded mb-4 ${
            completed[step]
              ? "bg-green-600 text-white"
              : "bg-gray-300"
          }`}
          onClick={() => {
            const newCompleted = [...completed];
            newCompleted[step] = true;
            setCompleted(newCompleted);
          }}
        >
          ✔ DONE
        </button>

        <button
          className="w-full bg-blue-600 text-white py-4 text-xl rounded"
          onClick={handleNext}
        >
          Next →
        </button>

      </div>
    </main>
  );
}