import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import "./App.css";
import { FormSignin } from "./sgnin";

export function App() {
  const onSubmit = (inputs) => {
    console.log(inputs);
  };
  return (
    <MantineProvider>
      <Signin onSubmit={onSubmit} />
    </MantineProvider>
  );
}
