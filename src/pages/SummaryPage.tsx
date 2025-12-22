import Button from "../components/Button";
import type { Applicant } from "../types/types";
import styled from "styled-components";

const Container = styled.div`
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin: 1rem 0;
  background-color: #f9f9f9;
`;
const ContainerHeader = styled.h3`
  font-size: 1.5rem;
  font-weight: bold;
  margin-bottom: 1rem;
`;

const Field = styled.p`
  text-align: left;
  strong {
    margin-right: 0.5rem;
  }
`;

interface SummaryPageProps {
  data: Applicant[];
  onBack: () => void;
}

export default function SummaryPage({ data, onBack }: SummaryPageProps) {
  return (
    <div>
      <h1>Form submitted successfully</h1>
      <p>Applicants information</p>
      {data &&
        data.map((applicant, i) => (
          <Container key={i}>
            <ContainerHeader>
              Applicant {i + 1} {applicant.isPrimary && " - Primary Applicant"}{" "}
            </ContainerHeader>
            <Field>
              <strong>First Name:</strong> {applicant.firstName}
            </Field>
            <Field>
              <strong>Last Name:</strong> {applicant.lastName}
            </Field>
            <Field>
              <strong>Mobile Number:</strong> {applicant.mobile}
            </Field>
            <Field>
              <strong>Email:</strong> {applicant.email}
            </Field>
          </Container>
        ))}
      <Button $variant="primary" type="button" onClick={onBack}>
        New Form
      </Button>
    </div>
  );
}
