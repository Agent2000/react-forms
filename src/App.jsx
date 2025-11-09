import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import "./App.css";
import { FormSignin } from "./formSignin";

export function App() {
  return (
    <MantineProvider>
      <FormSignin />
    </MantineProvider>
  );
}
