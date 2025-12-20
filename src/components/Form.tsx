import { useState } from "react";
import ApplicantCard from "./ApplicantCard";
import Button from "./Button";
import type { Applicant } from "../types/types";

const intialApplicant = {
  firstName: "",
  lastName: "",
  mobile: "",
  email: "",
  isPrimary: true,
};

export default function Form() {
  const [applicants, setApplicants] = useState<Applicant[]>([intialApplicant]);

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

  function AddApplicant() {}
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

      <Button variant="primary" onClick={AddApplicant}>
        Add Applicant
      </Button>
      <Button variant="primary">Submit</Button>
    </form>
  );
}
