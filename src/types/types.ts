export type Page = "form" | "summary";

export type Applicant = {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  isPrimary: boolean;
};

export type ApplicantErrors = {
  firstName?: string;
  lastName?: string;
  mobile?: string;
  email?: string;
};
