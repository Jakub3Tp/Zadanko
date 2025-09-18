import { useState } from 'react'
import './App.css'

function App() {
    const [progress, setProgress] = useState("")
    const isLowerCase = /[a-z]/.test(progress)
    const isUpperCase = /[A-Z]/.test(progress)
    const isNumber = /[0-9]/.test(progress)
    const isSpecialCase = /[!@#$%^&*()]/.test(progress)
    let progressMax = 0


    if (progress.length > 12){
        progressMax += 20
    }
    if (isLowerCase) {
        progressMax += 20
    }
    if (isUpperCase) {
        progressMax += 20
    }
    if (isNumber) {
        progressMax += 20
    }
    if (isSpecialCase) {
        progressMax += 20
    }

    function handleChange(event) {
        event.preventDefault()
    }

    return (
    <>
      <div className='container'>
          <h2>Przetestuj swoje hasło</h2>
          <form onSubmit={handleChange}>
              <input type='text' className='form-control' value={progress} onChange={(event) => setProgress(event.target.value)}></input>
              <div className="progress">
                  <div className='progress-bar' style={{width: progressMax + "%"}}></div>
              </div>
          </form>
          <p>Hasło musi zawierać:</p>
          <p style={isUpperCase ? {color : 'green'} : {color : 'grey'}}>*Dużą litere {isUpperCase ? "✅" : "❌"}</p>
          <p style={isLowerCase ? {color : 'green'} : {color : 'grey'}}>*Małą litere {isLowerCase ? "✅" : "❌"}</p>
          <p style={isNumber ? {color : 'green'} : {color : 'grey'}}>*Cyfre {isNumber ? "✅" : "❌"}</p>
          <p style={isSpecialCase ? {color : 'green'} : {color : 'grey'}}>*Znak specjalny {isSpecialCase ? "✅" : "❌"}</p>
          <p style={progress.length > 12 ? {color : 'green'} : {color : 'grey'}}>*Co najmniej 12 znaków {progress.length > 12 ? "✅" : "❌"}</p>
      </div>
    </>
  )
}

export default App
