import { useState, useEffect } from "react"
import { Link } from "react-router-dom"

export default function Flashcards() {

  // LOAD FLASHCARDS
  const savedFlashcards =
    JSON.parse(
      localStorage.getItem("flashcards")
    ) || []

  const [flashcards, setFlashcards] =
    useState(savedFlashcards)

  const [question, setQuestion] =
    useState("")

  const [answer, setAnswer] =
    useState("")

  const [search, setSearch] =
    useState("")

  // SAVE TO LOCALSTORAGE
  useEffect(() => {

    localStorage.setItem(
      "flashcards",
      JSON.stringify(flashcards)
    )

  }, [flashcards])

  // ADD
  const addFlashcard = () => {

    if (
      question.trim() === "" ||
      answer.trim() === ""
    ) {

      alert("Please fill all fields")
      return
    }

    const newCard = {
      id: Date.now(),
      question,
      answer
    }

    setFlashcards([
      ...flashcards,
      newCard
    ])

    setQuestion("")
    setAnswer("")
  }

  // DELETE
  const deleteFlashcard = (id) => {

    const updatedCards =
      flashcards.filter(
        (card) => card.id !== id
      )

    setFlashcards(updatedCards)
  }

  // SEARCH
  const filteredCards =
    flashcards.filter((card) =>
      card.question
        .toLowerCase()
        .includes(search.toLowerCase())
    )

  return (

    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-100 p-10">

      {/* NAVBAR */}
      <nav className="bg-white/50 backdrop-blur-xl rounded-full px-10 py-5 flex justify-between items-center shadow-2xl mb-20">

        <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">
          STUDYFLOW
        </h1>

        <div className="flex gap-10 text-2xl font-bold text-blue-800">

          <Link to="/">Home</Link>

          <Link to="/flashcards">
            Flashcards
          </Link>

          <Link to="/stats">
            Stats
          </Link>

        </div>

      </nav>

      {/* TITLE */}
      <h1 className="text-8xl font-black text-blue-700 mb-6">
        FLASHCARD DASHBOARD
      </h1>

      <p className="text-3xl text-blue-900 mb-16">
        Create, manage, and organize your study flashcards.
      </p>

      {/* SEARCH */}
      <div className="bg-white/40 backdrop-blur-xl rounded-[40px] p-10 shadow-xl mb-16">

        <input
          type="text"
          placeholder="Search flashcards..."
          className="w-full p-6 rounded-3xl text-2xl outline-none"
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

      </div>

      {/* ADD CARD */}
      <div className="bg-white/40 backdrop-blur-xl rounded-[40px] p-10 shadow-xl mb-16">

        <h2 className="text-5xl font-black text-blue-700 mb-10">
          Add New Flashcard
        </h2>

        <div className="flex flex-col gap-6">

          <input
            type="text"
            placeholder="Question"
            className="p-6 rounded-3xl text-2xl outline-none"
            value={question}
            onChange={(e) =>
              setQuestion(e.target.value)
            }
          />

          <input
            type="text"
            placeholder="Answer"
            className="p-6 rounded-3xl text-2xl outline-none"
            value={answer}
            onChange={(e) =>
              setAnswer(e.target.value)
            }
          />

          <button
            onClick={addFlashcard}
            className="bg-gradient-to-r from-blue-500 to-indigo-600 text-white text-2xl font-black py-5 rounded-3xl hover:scale-[1.02] duration-300"
          >
            Add Flashcard
          </button>

        </div>

      </div>

      {/* FLASHCARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

        {filteredCards.map((card) => (

          <div
            key={card.id}
            className="bg-white/40 backdrop-blur-xl rounded-[35px] p-10 shadow-xl"
          >

            <h2 className="text-4xl font-black text-blue-700 mb-6">
              {card.question}
            </h2>

            <p className="text-2xl text-blue-900 mb-8">
              {card.answer}
            </p>

            <button
              onClick={() =>
                deleteFlashcard(card.id)
              }
              className="bg-red-500 text-white px-6 py-3 rounded-2xl text-xl font-bold"
            >
              Delete
            </button>

          </div>

        ))}

      </div>

    </div>
  )
}