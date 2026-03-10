import axios from "axios"
import { useState } from "react"

function Reg() {

  const [data, setdata] = useState({
    username: "",
    email: "",
    password: ""
  })

  const changeName = (e) => {
    setdata({ ...data, [e.target.name]: e.target.value })
  }

  const submit = async () => {
    try {

      const res = await axios.post(
        "https://cabsystemsms-1.onrender.com/register",
        data
      )

      alert(res.data)

      setdata({
        username: "",
        email: "",
        password: ""
      })

    } catch (xyz) {
      alert(xyz.response?.data || "Registration Failed")
    }
  }

  return (
    <>
      <h1>Register</h1>

      <input
        name="username"
        value={data.username}
        onChange={changeName}
        placeholder="Enter username"
      />

      <input
        name="email"
        value={data.email}
        onChange={changeName}
        placeholder="Enter email"
      />

      <input
        name="password"
        value={data.password}
        onChange={changeName}
        placeholder="Enter password"
      />

      <button onClick={submit}>Register</button>
    </>
  )
}

export default Reg
