import { ArrowRight } from "lucide-react"
import './App.css';

const Home = () => {
  return (
    <>
    <div className=" flex justify-center items-center flex-col relative max-w-screen-2xl mx-auto h-[80vh] my-8">
        <div className="absolute rounded-2xl border-2 border-gray-500 inset-0  dotted-bg -z-10"></div>
        <h1 className="font-bold text-8xl p-8 from-blue-400 to-blue-600 bg-gradient-to-r bg-clip-text text-transparent">Welcome to Agent Task</h1>
        <p className="mt-2 text-4xl p-4 font-semibold from-purple-500 to-blue-600 bg-gradient-to-r bg-clip-text text-transparent">Where You Manage Your Tasks Efficiently</p>
        <button className="mt-4 hover:cursor-pointer bg-blue-500 text-white font-bold py-2 px-4 rounded hover:bg-blue-600">
          Get Started
          <ArrowRight className="inline-block ml-2 transform transition-transform duration-200 hover:translate-x-1" />
        </button>
    </div>
        </>
  )
}

export default Home