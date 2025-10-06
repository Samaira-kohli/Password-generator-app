// password generator
import { use, useState, useCallback, useEffect, useRef } from 'react'
import './App.css'

function App() {
  let [length, setLength] = useState(8)
  let [char, setChar] = useState(false)
  let [num, setNum] = useState(false)
  let [password, setPassword] = useState("")

  const passGenerator = useCallback(() => {
    let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    let numbers = "123456789"
    let charSpecial = "!@#$%^&*_=[]{}/|"
    let pas = ""

    if (num) {
      str = str + numbers
    }

    if (char) {
      str = str + charSpecial
    }

    for (let i = 1; i <= length; i++) {
      let index = Math.floor(Math.random() * (str.length))
      pas = pas + str.charAt(index)
    }

    setPassword(pas)

  }, [length, char, num])

  useEffect(() => {
    passGenerator()
  }, [length, char, num])


  // use refernce hook
  const passRef = useRef(null)

  let copyToClipBoard = useCallback(() => {
    passRef.current?.select()
    window.navigator.clipboard.writeText(password)
  }, [password])

  return (
    <>
      <div className='bg-[#9CAFAA] gap-7 min-w-[400px] min-h-screen flex flex-col justify-center rounded-xl items-center'>
        <h1 className='text-5xl'>Password Generator</h1>

        <div className='flex w-[500px] h-10'>
          <input ref={passRef} type="text" value={password} placeholder=' Password' readOnly className='outline-none w-full rounded-l-lg text-zinc-600 px-3 font-semibold' />
          <button onClick={copyToClipBoard} className='bg-yellow-500 rounded-r-lg px-3 hover:bg-[#FFB823]' >copy</button>
        </div>

        <div className='flex gap-4 cursor-pointer outline-none'>
          <label><input type="range" min={6} max={20} value={length} onChange={(e) => setLength(e.target.value)} className='cursor-pointer bg-green-600' /> Length: {length}</label>
          {/* toggles between true and false. */}
          <label><input type="checkbox" defaultChecked={num} onChange={() => { setNum((prev) => !prev) }} className='cursor-pointer'></input> Numbers</label>
          <label><input type="checkbox" defaultChecked={char} onChange={() => { setChar((prev) => !prev) }} className='cursor-pointer'></input> Symbols</label>
        </div>

      </div>
    </>
  )
}

export default App
