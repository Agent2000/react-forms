import { TextInput } from "@mantine/core";
import { IconAt } from "@tabler/icons-react";

export function Input(props) {
  let iconNickName;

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
    type,
    name,
  } = props;

  if (name === "nickName") {
    iconNickName = <IconAt size={16} />;
  }
  return (
    <TextInput
      type={type}
      name={name}
      leftSectionPointerEvents="none"
      leftSection={iconLeft ? iconLeft : iconNickName}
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
