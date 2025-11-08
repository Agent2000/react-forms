import { Input } from "./input";

export function FormSignin() {
  return (
    <form className="form">
      <header>
        <h1>Вход:</h1>
      </header>
      <Input placeholder={"email"} label="Имя" />
      <Input placeholder={"password"} label="Пароль" />
    </form>
  );
}
