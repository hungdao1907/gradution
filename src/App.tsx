import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Invitation from './components/Invitation'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Invitation />
      </main>
      <footer>
        © 2026 Đồng Nguyễn Cát Tiên — Thư mời tốt nghiệp
      </footer>
    </>
  )
}

export default App
