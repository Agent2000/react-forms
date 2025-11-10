import { Button, Radio } from "@mantine/core";
import { Input } from "./input";
import { useRef, useState } from "react";
import { IconMoodSmileBeam } from "@tabler/icons-react";

export function Signup(props) {
  const { onSubmit = () => {} } = props;

  const inputs = useRef({
    name: "",
    nickName: "",
    email: "",
    sex: "",
    password: "",
    confirmPassword: "",
  });

  const formRef = useRef(null);

  const iconNickName = <IconMoodSmileBeam size={16} />;
  const [sexValue, setSexValue] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(inputs.current);
    formRef.current.reset();
  };

  const handleChange = (event) => {
    inputs.current = {
      ...inputs.current,
      [event.target.name]: event.target.value,
    };
  };

  return (
    <form
      ref={formRef}
      className="form"
      onSubmit={handleSubmit}
      onChange={handleChange}
    >
      <header>
        <h1>Регистрация:</h1>
      </header>

      <Input
        type={"text"}
        name={"name"}
        label={"Имя"}
        placeholder={"Имя"}
        withAsterisk
      />
      <Input
        type={"text"}
        name={"nickName"}
        label={"Ник"}
        placeholder={"Ник"}
        iconLeft={iconNickName}
        withAsterisk
      />
      <Input
        type={"text"}
        name={"email"}
        label={"email"}
        placeholder={"email"}
        withAsterisk
      />
      <Radio.Group
        name="sex"
        label="Пол"
        value={sexValue}
        onChange={setSexValue}
      >
        <Radio value="male" label="Мужской" />
        <Radio value="female" label="Женский" />
      </Radio.Group>
      <Input
        type={"password"}
        name={"password"}
        label={"Пароль"}
        withAsterisk
      />
      <Input
        type={"password"}
        name={"confirmPassword"}
        label={"Подтвердить пароль"}
        withAsterisk
      />
      <Button type="submit">Зарегистрироваться</Button>
    </form>
  );
}
