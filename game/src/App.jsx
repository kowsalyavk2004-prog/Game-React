

import './App.css'
import { useEffect } from 'react'

function App() {
  useEffect(() => {

    let top1 = 0;
    let left1 = 0;
    let box = document.querySelector(".box")
    document.addEventListener("keydown", (e) => {
      console.log(e.key);

      switch (e.key) {
        case "ArrowDown":
          top1 += 10
          break;
        case "ArrowUp":
          top1 -= 10
          break;
        case "ArrowRight":
          left1 += 10
          break;
        case "ArrowLeft":
          left1 -= 10
          break;
      }
      console.log(top1);
      console.log(left1);
      box.style.top = top1 + "px"

      box.style.left = left1 + "px"
    })
  }, [])

  return (
    <><div className="contain">
      <div className="box">
        <img src="https://i.pinimg.com/originals/22/94/62/2294623e26b0d9dc73e8d7612792b819.gif" alt="cycle" />
      </div>





    </div>

    </>
  )
}

export default App
