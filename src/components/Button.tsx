import styled, { css } from "styled-components";
type ButtonVariant = "primary" | "danger";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  $variant?: ButtonVariant;
  children: React.ReactNode;
}

const Button = styled.button<ButtonProps>`
  display: flex;
  align-items: center;
  gap: 3px;
  color: white;
  padding: 8px 14px;
  border-radius: 5px;
  border: 2px solid;
  font-size: 16px;
  line-height: 20px;
  cursor: pointer;
  ${({ $variant }) =>
    $variant === "primary" &&
    css`
      background-color: #1561bb;
      border-color: #1561bb;
      &:hover {
        background-color: #0f4fa1;
        border-color: #0f4fa1;
      }
    `}

  ${({ $variant }) =>
    $variant === "danger" &&
    css`
      background-color: #dc3545;
      border-color: #dc3545;
      &:hover {
        background-color: #c82333;
        border-color: #c82333;
      }
    `}
`;

export default Button;
