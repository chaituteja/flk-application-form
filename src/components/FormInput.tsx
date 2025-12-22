import styled from "styled-components";

interface FormInputProps {
  label: string;
  name: string;
  id: string;
  type?: string;
  value: string;
  error?: string;
  placeholder?: string;
  onChange: (value: string) => void;
}

const Container = styled.div`
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  flex-direction: column;
`;

const Input = styled.input`
  display: block;
  border: 1px solid gray;
  border-radius: 4px;
  height: 28px;
  font-size: 1rem;
  padding-left: 10px;
  outline: none;
`;

const Label = styled.label`
  display: inline-block;
  margin-bottom: 5px;
  text-align: left;
  font-weight: 500;
`;

const Error = styled.span`
  color: red;
  font-size: 14px;
  min-height: 20px;
  margin-top: 5px;
`;

export default function FormInput({
  label,
  id,
  name,
  type = "text",
  value,
  onChange,
  error,
  placeholder,
}: FormInputProps) {
  return (
    <Container>
      <Label htmlFor={id}>{label}</Label>
      <Input
        id={id}
        name={name}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      <Error>{error}</Error>
    </Container>
  );
}
