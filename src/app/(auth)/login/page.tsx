import { LoginForm } from "@/components/auth/login-form";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Login - Task Board",
  description: "Login to your task board",
};

export default function LoginPage() {
  return <LoginForm />;
}
