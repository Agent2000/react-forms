import { MantineProvider } from "@mantine/core";
import "@mantine/core/styles.css";
import "./App.css";
import { Signin } from "./signin";
import { Signup } from "./signup";

export function App() {
  const onSubmit = (values) => {
    console.log(values);
  };
  return (
    <MantineProvider>
      <Signin onSubmit={onSubmit} />
      <Signup onSubmit={onSubmit}></Signup>
    </MantineProvider>
  );
}
