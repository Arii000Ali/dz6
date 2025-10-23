import { useState, useEffect } from "react";
import axios from 'axios';
import {useForm} from 'react-hook-form';
import { yupResolver } from "@hookform/resolvers/yup";
import Register from "./Register";
import schema from "./shecma";

function App() {
  const [users, setUsers] = useState([]);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const submitForm = (data) => {
    axios
      .post("http://localhost:5000/user", data)
      .then(() => {
        console.log("Успешно добавлено");
        getUsers();
        reset();
      })
      .catch((err) => {
        console.error("Ошибка при отправке данных", err);
      });
  };

  const getUsers = () => {
    axios
      .get("http://localhost:5000/user")
      .then((res) => {
        setUsers(res.data);
      })
      .catch((err) => console.error(err));
  };

  useEffect(() => {
    getUsers();
  }, []);
  return <>
    <Register
        errors={errors}
        register={register}
        submitForm={submitForm}
        handleSubmit={handleSubmit}
      />
      
      </>;
}

export default App;
