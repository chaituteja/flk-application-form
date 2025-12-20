import styled from "styled-components";

type ButtonVariant = "primary" | "secondary";
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void;
  children: React.ReactNode;
}

const Button = styled.button<ButtonProps>`
  background-color: ${(props) =>
    props.variant === "primary" ? "#1561BB" : "white"};
  color: ${(props) => (props.variant === "primary" ? "white" : "black")};
  padding: 10px 20px;
  border-radius: 5px;
  border: 2px solid #1561bb;
  font-size: 16px;
  cursor: pointer;
`;

export default Button;
