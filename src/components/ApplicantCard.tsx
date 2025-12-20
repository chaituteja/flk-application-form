import type { Applicant } from "../types/types";
import FormInput from "./FormInput";
import styled from "styled-components";

type ApplicantCardProps = {
  applicant: Applicant;
  index: number;
  onChange: (index: number, field: keyof Applicant, value: string) => void;
};

const ApplicantCardContainer = styled.div`
  background-color: white;
  padding: 20px;
`;

const ApplicantCardContent = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
`;

export default function ApplicantCard({
  applicant,
  index,
  onChange,
}: ApplicantCardProps) {
  return (
    <ApplicantCardContainer>
      <h2>Applicant {index + 1}</h2>
      <ApplicantCardContent>
        <FormInput
          label="First Name"
          name="firstName"
          value={applicant.firstName}
          onChange={(value) => onChange(index, "firstName", value)}
          placeholder="Enter First Name"
        />
        <FormInput
          label="Last Name"
          name="lastName"
          value={applicant.lastName}
          onChange={(value) => onChange(index, "lastName", value)}
          placeholder="Enter Last Name"
        />
        <FormInput
          label="Mobile Number"
          name="mobile"
          value={applicant.mobile}
          onChange={(value) => onChange(index, "mobile", value)}
          placeholder="Enter Mobile Number"
        />
        <FormInput
          label="Email"
          name="email"
          value={applicant.email}
          onChange={(value) => onChange(index, "email", value)}
          placeholder="Enter Email"
        />
      </ApplicantCardContent>
    </ApplicantCardContainer>
  );
}
