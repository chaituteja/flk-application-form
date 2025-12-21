import type { Applicant } from "../types/types";
import styled from "styled-components";

const Container = styled.div`
  padding: 1rem;
  border: 1px solid #ccc;
  border-radius: 4px;
  margin-top: 1rem;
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
}

export default function SummaryPage({ data }: SummaryPageProps) {
  return (
    <div>
      <h1>Application Information</h1>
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
    </div>
  );
}
