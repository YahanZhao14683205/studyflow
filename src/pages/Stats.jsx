import { Link, useNavigate } from "react-router-dom"

export default function Stats() {

  const navigate = useNavigate()

  // USER
  const storedUser =
    localStorage.getItem("studyflowUser")

  const user = storedUser
    ? JSON.parse(storedUser)
    : {
        username: "Guest",
        email: "student@studyflow.com"
      }

  // FLASHCARDS
  const storedFlashcards =
    localStorage.getItem("flashcards")

  const flashcards = storedFlashcards
    ? JSON.parse(storedFlashcards)
    : []

  // STATS
  const totalCards = flashcards.length

  const studyHours =
    totalCards * 2

  const completion =
    totalCards === 0
      ? 0
      : Math.min(
          100,
          Math.floor((totalCards / 10) * 100)
        )

  const focusLevel =
    totalCards === 0
      ? 50
      : Math.min(
          100,
          50 + totalCards * 5
        )

  // LOGOUT
  const handleLogout = () => {

    localStorage.removeItem(
      "studyflowUser"
    )

    navigate("/login")
  }

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-10">

      {/* NAVBAR */}
      <nav className="bg-white/50 backdrop-blur-xl rounded-full px-10 py-5 flex justify-between items-center shadow-2xl mb-20">

        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
          STUDYFLOW
        </h1>

        <div className="flex gap-10 text-2xl font-bold text-blue-800 items-center">

          <Link to="/">Home</Link>

          <Link to="/flashcards">
            Flashcards
          </Link>

          <Link to="/stats">
            Stats
          </Link>

          <span>
            Welcome, {user.username}
          </span>

          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-8 py-3 rounded-3xl shadow-lg hover:scale-105 transition"
          >
            Logout
          </button>

        </div>

      </nav>

      {/* PROFILE */}
      <div className="bg-white/40 backdrop-blur-xl rounded-[40px] p-12 shadow-2xl mb-16">

        <h1 className="text-8xl font-black text-blue-700 mb-6">
          Welcome back, {user.username}
        </h1>

        <p className="text-3xl text-blue-900 mb-4">
          Email: {user.email}
        </p>

        <p className="text-3xl text-blue-900">
          Productivity Level: Advanced Learner
        </p>

      </div>

      {/* STATS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

        <div className="bg-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl">

          <h2 className="text-4xl font-bold text-blue-700 mb-6">
            Flashcards
          </h2>

          <p className="text-8xl font-black">
            {totalCards}
          </p>

        </div>

        <div className="bg-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl">

          <h2 className="text-4xl font-bold text-blue-700 mb-6">
            Study Hours
          </h2>

          <p className="text-8xl font-black">
            {studyHours}h
          </p>

        </div>

        <div className="bg-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl">

          <h2 className="text-4xl font-bold text-blue-700 mb-6">
            Completion
          </h2>

          <p className="text-8xl font-black">
            {completion}%
          </p>

        </div>

        <div className="bg-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl">

          <h2 className="text-4xl font-bold text-blue-700 mb-6">
            Focus Level
          </h2>

          <p className="text-8xl font-black">
            {focusLevel}%
          </p>

        </div>

      </div>

    </div>
  )
}