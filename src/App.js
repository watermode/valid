import React from "react";
import { useForm } from "react-hook-form";
import "./index.css";

function App() {
  // Инициализация useForm с проверкой только при onSubmit
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    mode: "onSubmit",
  });

  // Функция, вызываемая при успешной отправке
  const onSubmit = (data) => {
    console.log("Отправлено:", JSON.stringify(data));
    // Сброс с нужными начальными значениями
    reset({
      login: "",
      firstName: "Пам’ятай",
      lastName: "Про курсову роботу",
    });
  };

  return (
    <div className="App">
      <h1>React Hook Form — Лабораторна №11</h1>

      <form onSubmit={handleSubmit(onSubmit)}>
        {/* Поле Login */}
        <label>
          Login:
          <input
            {...register("login", {
              required: "Поле логіну є обов’язковим!",
              pattern: {
                value: /^[A-Za-z]+$/,
                message: "Тільки латиниця без пробілів!",
              },
              minLength: {
                value: 3,
                message: "Мінімум 3 символи!",
              },
              maxLength: {
                value: 20,
                message: "Максимум 20 символів!",
              },
            })}
          />
        </label>
        <div style={{ height: 40 }}>
          {errors?.login && <p>{errors.login.message}</p>}
        </div>

        {/* Поле First Name */}
        <label>
          First Name:
          <input
            {...register("firstName", {
              required: "Поле обов'язкове для заповнення!",
              minLength: {
                value: 5,
                message: "Мінімальна кількість символів — 5!",
              },
            })}
          />
        </label>
        <div style={{ height: 40 }}>
          {errors?.firstName && <p>{errors.firstName.message}</p>}
        </div>

        {/* Поле Last Name */}
        <label>
          Last Name:
          <input
            {...register("lastName", {
              required: "Поле обов'язкове для заповнення!",
              minLength: {
                value: 5,
                message: "Мінімальна кількість символів — 5!",
              },
              maxLength: {
                value: 25,
                message: "Максимальна кількість символів — 25!",
              },
            })}
          />
        </label>
        <div style={{ height: 40 }}>
          {errors?.lastName && <p>{errors.lastName.message}</p>}
        </div>

        <input type="submit" value="Відправити" />
      </form>
    </div>
  );
}

export default App;
