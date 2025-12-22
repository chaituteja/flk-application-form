import styled from "styled-components";

interface FormCheckboxProps {
  label: string;
  id: string;
  checked: boolean;
  onChange: () => void;
}

const Label = styled.label`
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
`;

const Input = styled.input.attrs({ type: "checkbox" })`
  border: 0;
  height: 1px;
  width: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
`;

const StyledCheckbox = styled.div<{ checked: boolean }>`
  width: 18px;
  height: 18px;
  border-radius: 4px;
  border: 2px solid #2563eb;
  background-color: ${({ checked }) => (checked ? "#2563eb" : "transparent")};
  display: flex;
  align-items: center;
  justify-content: center;
`;

const Checkmark = styled.div`
  width: 4px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
`;

export default function FormCheckbox({
  label,
  id,
  onChange,
  checked,
}: FormCheckboxProps) {
  return (
    <Label htmlFor={id}>
      <Input
        id={id}
        checked={checked}
        onChange={onChange}
        type="checkbox"
      ></Input>
      <StyledCheckbox checked={checked}>
        {checked && <Checkmark />}
      </StyledCheckbox>
      {label}
    </Label>
  );
}
