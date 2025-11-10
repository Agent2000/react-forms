import { useRef } from "react";
import { Input } from "./input";
import { IconMoodSmileBeam } from "@tabler/icons-react";
import { Button } from "@mantine/core";

export function FormSignin(props) {
  const { onSubmit = () => {} } = props;
  const iconNickName = <IconMoodSmileBeam size={16} />;

  const inputs = useRef({
    email: "",
    passwords: "",
  });

  const formRef = useRef(null);

  const handleChange = (event) => {
    inputs.current = {
      ...inputs.current,
      [event.target.name]: event.target.value,
    };
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(inputs.current);
    formRef.current.reset();
  };

  const handleReset = () => {
    inputs.current = {};
  };

  return (
    <form
      ref={formRef}
      className="form"
      onChange={handleChange}
      onSubmit={handleSubmit}
      onReset={handleReset}
    >
      <header>
        <h1>Вход:</h1>
      </header>
      <Input
        name={"email"}
        type="text"
        label={"Email"}
        placeholder={"email"}
        radius={"md"}
        withAsterisk
      />
      <Input
        name="password"
        type="password"
        label={"password"}
        placeholder={"password"}
        radius={"md"}
        withAsterisk
      />
      <Button type={"submit"}>Войти</Button>
    </form>
  );
}
