import { ArrowRight } from "lucide-react"

const Header = () => {
    console.log
  return (
    <div className="flex border-2 sticky top-4 m-3 rounded-2xl border-gray-400 items-center justify-between max-w-screen-2xl mx-auto p-4">
      <div>
      <h1 className="text-2xl font-bold">Agent Task</h1>
      </div>
      <div className="">
        <p className=" p-1 font-semibold text-sm text-gray-800">Your one-stop solution for managing agent tasks efficiently</p>
      </div>
      <div className="">
        <button className="bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600 hover:cursor-pointer">
          Login
          <ArrowRight className="inline-block ml-2 transform transition-transform duration-200 hover:translate-x-1" />
        </button>
      </div>
    </div>
  )
}

export default Header