import { Link } from "react-router-dom"

export default function Home() {
  const user = JSON.parse(localStorage.getItem("user"))

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-10 overflow-hidden">

      {/* NAVBAR */}
      <nav className="bg-white/50 backdrop-blur-xl rounded-full px-10 py-5 flex justify-between items-center shadow-2xl mb-20">

        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
          STUDYFLOW
        </h1>

        <div className="flex gap-8 text-xl font-bold text-blue-800 items-center">

          <Link to="/">Home</Link>

          <Link to="/flashcards">Flashcards</Link>

          <Link to="/stats">Stats</Link>

          {!user ? (
            <Link to="/login">Login</Link>
          ) : (
            <>
              <span>Welcome, {user.username}</span>

              <button
                onClick={() => {
                  localStorage.removeItem("user")
                  window.location.reload()
                }}
                className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-2xl"
              >
                Logout
              </button>
            </>
          )}
        </div>
      </nav>

      {/* HERO SECTION */}
      <div className="grid grid-cols-2 gap-16 items-center">

        <div>

          <div className="inline-block bg-white/60 px-10 py-5 rounded-full shadow-xl mb-10">
            <p className="text-blue-700 font-bold text-2xl">
              AI POWERED LEARNING PLATFORM
            </p>
          </div>

          <h1 className="text-[120px] font-black leading-none bg-gradient-to-r from-blue-600 to-purple-700 bg-clip-text text-transparent">
            STUDY
            <br />
            SMARTER
          </h1>

          <p className="text-3xl text-blue-900 mt-10 leading-relaxed">
            Organize your flashcards, track your learning progress,
            and boost your productivity with StudyFlow.
          </p>

        </div>

        {/* RIGHT CARD */}
        <div className="bg-white/50 backdrop-blur-xl rounded-[50px] p-16 shadow-2xl">

          <div className="flex justify-between items-center mb-10">

            <h2 className="text-7xl font-black text-blue-700">
              System
              <br />
              Status
            </h2>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-cyan-400"></div>
              <div className="w-8 h-8 rounded-full bg-blue-400"></div>
              <div className="w-8 h-8 rounded-full bg-indigo-400"></div>
            </div>

          </div>

          {/* BAR */}
          <div className="mb-10">

            <div className="flex justify-between mb-3">
              <span className="text-3xl font-bold text-blue-800">
                Memory Boost
              </span>

              <span className="text-3xl font-bold text-blue-800">
                98%
              </span>
            </div>

            <div className="w-full h-8 bg-white rounded-full overflow-hidden">
              <div className="h-full w-[98%] bg-gradient-to-r from-cyan-400 to-blue-600 rounded-full"></div>
            </div>

          </div>

          {/* BAR */}
          <div>

            <div className="flex justify-between mb-3">
              <span className="text-3xl font-bold text-blue-800">
                Focus Level
              </span>

              <span className="text-3xl font-bold text-blue-800">
                85%
              </span>
            </div>

            <div className="w-full h-8 bg-white rounded-full overflow-hidden">
              <div className="h-full w-[85%] bg-gradient-to-r from-cyan-400 to-indigo-600 rounded-full"></div>
            </div>

          </div>

        </div>

      </div>
    </div>
  )
}