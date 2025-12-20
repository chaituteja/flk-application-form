import { useState } from "react";
import ApplicantCard from "./ApplicantCard";
import Button from "./Button";
import type { Applicant } from "../types/types";

function createApplicant(isPrimary = false): Applicant {
  return {
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    isPrimary: isPrimary,
  };
}

export default function Form() {
  const [applicants, setApplicants] = useState<Applicant[]>([
    createApplicant(true),
  ]);

  function handleSubmit() {
    console.log("hell");
  }
  function handleChange(index: number, field: keyof Applicant, value: string) {
    setApplicants((prev) =>
      prev.map((applicant, i) =>
        i === index ? { ...applicant, [field]: value } : applicant
      )
    );
  }

  function handleAddApplicant() {
    setApplicants((prev) => [...prev, createApplicant(false)]);
  }

  function handleRemoveApplicant(index: number) {
    setApplicants((prev) => {
      if (prev.length === 1) return prev;
      const removedApplicant = prev[index];
      const remainingApplicants = prev.filter((_, i) => i !== index);

      if (removedApplicant.isPrimary) {
        remainingApplicants[0] = {
          ...remainingApplicants[0],
          isPrimary: true,
        };
      }

      return remainingApplicants;
    });
  }

  function handlePrimaryApplicant(index: number) {
    setApplicants((prev) =>
      prev.map((applicant, i) => ({
        ...applicant,
        isPrimary: i === index,
      }))
    );
  }

  return (
    <form onSubmit={handleSubmit}>
      {applicants.map((applicant, index) => (
        <ApplicantCard
          key={index}
          applicant={applicant}
          index={index}
          onChange={handleChange}
          onRemove={handleRemoveApplicant}
          onSetPrimary={handlePrimaryApplicant}
          canRemove={applicants.length > 1}
        />
      ))}

      <Button variant="primary" type="button" onClick={handleAddApplicant}>
        Add Applicant
      </Button>
      <Button variant="primary">Submit</Button>
    </form>
  );
}
