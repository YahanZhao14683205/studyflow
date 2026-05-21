import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"

export default function Login() {

  const navigate = useNavigate()

  const [isRegister, setIsRegister] =
    useState(false)

  const [username, setUsername] =
    useState("")

  const [email, setEmail] =
    useState("")

  const [password, setPassword] =
    useState("")

  const handleSubmit = () => {

    if (
      email.trim() === "" ||
      password.trim() === ""
    ) {

      alert("Please fill all fields")
      return
    }

    // REGISTER
    if (isRegister) {

      if (username.trim() === "") {

        alert("Please enter username")
        return
      }

      const user = {
        username,
        email,
        password
      }

      localStorage.setItem(
        "studyflowUser",
        JSON.stringify(user)
      )

      alert("Registration Successful!")

      navigate("/stats")
    }

    // LOGIN
    else {

      const savedUser =
        JSON.parse(
          localStorage.getItem("studyflowUser")
        )

      if (
        savedUser &&
        savedUser.email === email &&
        savedUser.password === password
      ) {

        localStorage.setItem(
          "studyflowUser",
          JSON.stringify(savedUser)
        )

        alert("Login Successful!")

        navigate("/stats")

      } else {

        alert("Invalid Email or Password")

      }
    }
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-10">

      {/* NAVBAR */}
      <nav className="bg-white/50 backdrop-blur-xl rounded-full px-10 py-5 flex justify-between items-center shadow-2xl mb-20">

        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
          STUDYFLOW
        </h1>

        <div className="flex gap-8 text-xl font-bold text-blue-800">

          <Link to="/">Home</Link>

          <Link to="/flashcards">
            Flashcards
          </Link>

          <Link to="/stats">
            Stats
          </Link>

          <Link to="/login">
            Login
          </Link>

        </div>

      </nav>

      {/* CARD */}
      <div className="max-w-2xl mx-auto bg-white/40 backdrop-blur-xl rounded-[50px] p-16 shadow-2xl">

        <h1 className="text-7xl font-black text-blue-700 mb-12 text-center">

          {isRegister
            ? "CREATE ACCOUNT"
            : "WELCOME BACK"}

        </h1>

        <div className="flex flex-col gap-8">

          {isRegister && (
            <input
              type="text"
              placeholder="Username"
              className="p-6 rounded-3xl text-2xl outline-none"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />
          )}

          <input
            type="email"
            placeholder="Email"
            className="p-6 rounded-3xl text-2xl outline-none"
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="p-6 rounded-3xl text-2xl outline-none"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            onClick={handleSubmit}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-2xl font-black py-6 rounded-3xl hover:scale-[1.02] duration-300"
          >

            {isRegister
              ? "REGISTER"
              : "LOGIN"}

          </button>

        </div>

        <div className="text-center mt-10">

          <button
            onClick={() =>
              setIsRegister(!isRegister)
            }
            className="text-2xl font-bold text-blue-700"
          >

            {isRegister
              ? "Already have an account? Login"
              : "Don't have an account? Register"}

          </button>

        </div>

      </div>

    </div>
  )
}