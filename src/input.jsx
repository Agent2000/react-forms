import { TextInput } from "@mantine/core";
import { At } from "tabler-icons-react";

export function Input(props) {
  let icon;

  const {
    placeholder,
    label,
    description,
    variant,
    size,
    radius,
    withAsterisk,
    error,
    iconLeft,
  } = props;

  if (label === "NickName") {
    icon = <At size={16} />;
  }
  return (
    <TextInput
      leftSectionPointerEvents="none"
      leftSection={iconLeft ? iconLeft : icon}
      variant={variant}
      size={size}
      radius={radius}
      label={label}
      withAsterisk={withAsterisk}
      description={description}
      placeholder={placeholder}
      error={error}
    />
  );
}
