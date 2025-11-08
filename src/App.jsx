import { MantineProvider } from "@mantine/core";
import "./App.css";
import { FormSignin } from "./formSignin";

export function App() {
  return (
    <MantineProvider>
      <FormSignin />
    </MantineProvider>
  );
}
