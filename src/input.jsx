import { TextInput } from "@mantine/core";

export function Input(props) {
  const { placeholder, label } = props;
  return <TextInput label={label} placeholder={placeholder} />;
}
