import { useState } from "react";
import ApplicantCard from "../components/ApplicantCard";
import Button from "../components/Button";
import type { ApplicantErrors, Applicant } from "../types/types";
import { FormFooter } from "./FormPage.styles";
import { Plus } from "lucide-react";

interface FormPageProps {
  onSubmit: (applicants: Applicant[]) => void;
}

function createApplicant(isPrimary = false): Applicant {
  return {
    firstName: "",
    lastName: "",
    mobile: "",
    email: "",
    isPrimary: isPrimary,
  };
}

export default function FormPage({ onSubmit }: FormPageProps) {
  const [applicants, setApplicants] = useState<Applicant[]>([
    createApplicant(true),
  ]);

  const [errors, setErrors] = useState<ApplicantErrors[]>([]);

  function validateApplicant(applicant: Applicant): ApplicantErrors {
    const errors: ApplicantErrors = {};

    if (!applicant.firstName.trim()) {
      errors.firstName = "First name is required";
    }
    if (!applicant.lastName.trim()) {
      errors.lastName = "Last name is required";
    }
    if (!applicant.mobile.trim()) {
      errors.mobile = "Mobile number is required";
    }
    if (!applicant.email.trim()) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(applicant.email)) {
      errors.email = "Email is not valid";
    }

    return errors;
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

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const validationResults = applicants.map(validateApplicant);
    setErrors(validationResults);
    const hasErrors = validationResults.some(
      (error) => Object.keys(error).length > 0
    );
    if (hasErrors) return;
    onSubmit(applicants);
  }

  return (
    <>
      <h1>Applicant Information</h1>
      <p>Please enter the details for each applicant</p>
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
            errors={errors[index]}
          />
        ))}

        <FormFooter>
          <Button $variant="primary" type="button" onClick={handleAddApplicant}>
            <Plus size={22} /> Add Applicant
          </Button>
          <Button $variant="primary" type="submit">
            Submit
          </Button>
        </FormFooter>
      </form>
    </>
  );
}
