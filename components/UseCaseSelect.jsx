"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { useCases } from "../data/useCases";

export default function UseCaseSelect() {
  const router = useRouter();
  const [selected, setSelected] = useState("");

  function handleChange(event) {
    const slug = event.target.value;
    setSelected(slug);

    if (slug) router.push(`/contact?reason=appointment&useCase=${slug}`);
  }

  return (
    <label className="use-case-select">
      <span>How will EquiKai support you?</span>
      <select value={selected} onChange={handleChange}>
        <option value="">Select your role</option>
        {useCases.map((useCase) => (
          <option value={useCase.slug} key={useCase.slug}>
            {useCase.label.replace(/^For\s+/i, "")}
          </option>
        ))}
      </select>
    </label>
  );
}
