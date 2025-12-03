import { Header } from "./components/Header"

function App() {
  return (
    <div className="max-w-[1440px] mx-auto">
      <div className="mx-5.5 md:mx-10 lg:mx-16">
        <Header />

        <h1
          className="mt-6 text-center font-semibold text-[34px] md:mt-8 md:text-[42px] lg:mt-10 lg:text-[48px]"
          style={{ color: "var(--main-text-color)" }}
        >
          Test Task: Mobile Header & Text Block
        </h1>
      </div>
    </div>
  )
}

export default App
