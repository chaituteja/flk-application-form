import type { Applicant, ApplicantErrors } from "../types/types";
import Button from "./Button";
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
`;

const ApplicantCardContent = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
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
    <ApplicantCardContainer>
      <h2>Applicant {index + 1}</h2>
      <label>
        <input
          type="checkbox"
          checked={applicant.isPrimary}
          onChange={() => onSetPrimary(index)}
        />
      </label>
      <ApplicantCardContent>
        <FormInput
          label="First Name*"
          name="firstName"
          value={applicant.firstName}
          onChange={(value) => onChange(index, "firstName", value)}
          placeholder="Enter First Name"
          error={errors?.firstName}
        />
        <FormInput
          label="Last Name*"
          name="lastName"
          value={applicant.lastName}
          onChange={(value) => onChange(index, "lastName", value)}
          placeholder="Enter Last Name"
          error={errors?.lastName}
        />
        <FormInput
          label="Mobile Number*"
          name="mobile"
          value={applicant.mobile}
          onChange={(value) => onChange(index, "mobile", value)}
          placeholder="Enter Mobile Number"
          error={errors?.mobile}
        />
        <FormInput
          label="Email*"
          name="email"
          value={applicant.email}
          onChange={(value) => onChange(index, "email", value)}
          placeholder="Enter Email"
          error={errors?.email}
        />
      </ApplicantCardContent>
      {canRemove && (
        <Button variant="primary" type="button" onClick={() => onRemove(index)}>
          Remove Applicant
        </Button>
      )}
    </ApplicantCardContainer>
  );
}
