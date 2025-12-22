import { Trash2 } from "lucide-react";
import type { Applicant, ApplicantErrors } from "../types/types";
import Button from "./Button";
import FormCheckbox from "./FormCheckbox";
import FormInput from "./FormInput";
import styled from "styled-components";

type ApplicantCardProps = {
  applicant: Applicant;
  index: number;
  onChange: (index: number, field: keyof Applicant, value: string) => void;
  onRemove: (index: number) => void;
  onSetPrimary: (index: number) => void;
  canRemove: boolean;
  errors?: ApplicantErrors;
};

const ApplicantCardContainer = styled.div`
  background-color: white;
  padding: 20px;
  margin: 20px 0;
  border-radius: 5px;
`;

const ApplicantCardContent = styled.div`
  display: grid;
  grid-template-columns: 1fr;
  gap: 20px;
  margin-bottom: 20px;
  @media (min-width: 768px) {
    grid-template-columns: repeat(2, 1fr);
  }
`;

const ApplicantCardHeader = styled.h2`
  font-size: 1.6rem;
  font-weight: 600;
  margin-top: 1rem;
  margin-bottom: 1rem;
  padding-bottom: 0.5rem;
  border-bottom: 2px solid #eee;
`;

export default function ApplicantCard({
  applicant,
  index,
  onChange,
  onRemove,
  onSetPrimary,
  canRemove,
  errors,
}: ApplicantCardProps) {
  return (
    <ApplicantCardContainer data-testid={"applicant-card-" + index}>
      <ApplicantCardHeader>Applicant {index + 1}</ApplicantCardHeader>
      <ApplicantCardContent>
        <FormInput
          label="First Name*"
          id={"applicant" + index + " firstName"}
          name="firstName"
          value={applicant.firstName}
          onChange={(value) => onChange(index, "firstName", value)}
          placeholder="Enter First Name"
          error={errors?.firstName}
        />
        <FormInput
          label="Last Name*"
          id={"applicant" + index + " lastName"}
          name="lastName"
          value={applicant.lastName}
          onChange={(value) => onChange(index, "lastName", value)}
          placeholder="Enter Last Name"
          error={errors?.lastName}
        />
        <FormInput
          label="Mobile Number*"
          id={"applicant" + index + " mobile"}
          name="mobile"
          value={applicant.mobile}
          onChange={(value) => onChange(index, "mobile", value)}
          placeholder="Enter Mobile Number"
          error={errors?.mobile}
        />
        <FormInput
          label="Email*"
          id={"applicant" + index + " email"}
          name="email"
          value={applicant.email}
          onChange={(value) => onChange(index, "email", value)}
          placeholder="Enter Email"
          error={errors?.email}
        />
        <FormCheckbox
          label="Primary Applicant"
          id={"applicant" + index + " primary"}
          checked={applicant.isPrimary}
          onChange={() => onSetPrimary(index)}
        />
      </ApplicantCardContent>
      {canRemove && (
        <Button $variant="danger" type="button" onClick={() => onRemove(index)}>
          <Trash2 size={16} /> Remove
        </Button>
      )}
    </ApplicantCardContainer>
  );
}
