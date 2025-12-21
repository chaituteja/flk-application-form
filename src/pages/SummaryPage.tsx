import type { Applicant } from "../types/types";

interface SummaryPageProps {
  data: Applicant[];
}

export default function SummaryPage({ data }: SummaryPageProps) {
  return <div>{data.map((applicant) => applicant.firstName)}</div>;
}
