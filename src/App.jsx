import { useState } from "react"
import OpenAI from "openai"

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_KEY,
  dangerouslyAllowBrowser: true
})

export default function App() {
  const [topic, setTopic] = useState("")
  const [platform, setPlatform] = useState("Instagram")
  const [tone, setTone] = useState("Professional")
  const [length, setLength] = useState("Short")
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const generate = async () => {
    setLoading(true)
    setResult("")

    const prompt = `
You are a social media expert.

Write a ${platform} post.

Topic: ${topic}
Tone: ${tone}
Length: ${length}

Include:
Hook
Value
Call to action
Hashtags

Return format:
Caption:
Hashtags:
`

    const response = await openai.chat.completions.create({
      model: "gpt-4.1",
      messages: [
        { role: "system", content: "You are a professional social media copywriter" },
        { role: "user", content: prompt }
      ]
    })

    setResult(response.choices[0].message.content)
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg p-6 space-y-4">
        <h1 className="text-2xl font-bold text-center">AI Post Generator</h1>

        <input
          className="w-full p-3 border rounded"
          placeholder="Enter topic"
          onChange={e => setTopic(e.target.value)}
        />

        <div className="grid grid-cols-2 gap-3">
          <select className="p-2 border rounded" onChange={e => setPlatform(e.target.value)}>
            <option>Instagram</option>
            <option>LinkedIn</option>
          </select>

          <select className="p-2 border rounded" onChange={e => setTone(e.target.value)}>
            <option>Professional</option>
            <option>Casual</option>
            <option>Sales</option>
            <option>Friendly</option>
          </select>

          <select className="p-2 border rounded col-span-2" onChange={e => setLength(e.target.value)}>
            <option>Short</option>
            <option>Medium</option>
            <option>Long</option>
          </select>
        </div>

        <button
          onClick={generate}
          disabled={loading}
          className="w-full bg-black text-white py-3 rounded hover:bg-gray-800"
        >
          {loading ? "Generating..." : "Generate Post"}
        </button>

        <div className="bg-gray-50 p-4 rounded whitespace-pre-wrap text-sm min-h-[120px]">
          {result || "Your generated post will appear here..."}
        </div>
      </div>
    </div>
  )
}
