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

  return (
    <form onSubmit={handleSubmit}>
      {applicants.map((applicant, index) => (
        <ApplicantCard
          key={index}
          applicant={applicant}
          index={index}
          onChange={handleChange}
        />
      ))}

      <Button variant="primary" type="button" onClick={handleAddApplicant}>
        Add Applicant
      </Button>
      <Button variant="primary" type="button" onClick={handleAddApplicant}>
        Add Applicant
      </Button>
      <Button variant="primary">Submit</Button>
    </form>
  );
}
