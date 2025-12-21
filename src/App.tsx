import { useState } from "react";
import "./App.css";
import type { Applicant, Page } from "./types/types";
import FormPage from "./pages/FormPage";
import SummaryPage from "./pages/SummaryPage";

function App() {
  const [page, setPage] = useState<Page>("form");
  const [submittedFormData, setSubmittedFormData] = useState<
    Applicant[] | null
  >(null);

  function handleFormSubmit(data: Applicant[]) {
    setSubmittedFormData(data);
    setPage("summary");
  }

  return (
    <main>
      {page === "form" && <FormPage onSubmit={handleFormSubmit} />}
      {page === "summary" && submittedFormData && (
        <SummaryPage data={submittedFormData} />
      )}
    </main>
  );
}

export default App;
