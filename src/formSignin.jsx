import { Input } from "./input";
import { MoodSmileBeam } from "tabler-icons-react";

export function FormSignin() {
  const iconNickName = <MoodSmileBeam size={16} />;
  return (
    <form className="form">
      <header>
        <h1>Вход:</h1>
      </header>
      <Input label={"Email"} placeholder={"email"} radius={"md"} withAsterisk />
      <Input
        label={"NickName"}
        placeholder={"password"}
        radius={"md"}
        withAsterisk
        iconLeft={iconNickName}
      />
    </form>
  );
}
