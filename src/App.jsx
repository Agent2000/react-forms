import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import "./App.css";
import { FormSignin } from "./formSignin";

export function App() {
  const onSubmit = (inputs) => {
    console.log(inputs);
  };
  return (
    <MantineProvider>
      <FormSignin onSubmit={onSubmit} />
    </MantineProvider>
  );
}
