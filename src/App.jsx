import { useCallback, useState, useEffect } from "react";

function App() {
  return (
    <>
      <PasswordGenerator />
    </>
  );
}
export default App;

function PasswordGenerator() {
  const [password, setPassword] = useState("");
  const [length, setLength] = useState(8);
  const [allowNum, setAllowNum] = useState(false);
  const [allowChar, setAllowChar] = useState(false);

  const generatePassword = useCallback(() => {
    let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    let num = "0123456789";
    let char = "!@#$%^&*()_+~`|}{[]:;?><,./-=";
    let passwrd = "";

    if (allowNum) str += num;
    if (allowChar) str += char;

    for (let i = 1; i <= length; i++) {
      let randomIndex = Math.floor(Math.random() * str.length);
      passwrd += str.charAt(randomIndex);
    }
    setPassword(passwrd);
  }, [length, allowNum, allowChar]);

  useEffect(() => {
    generatePassword();
  }, [length, allowNum, allowChar, generatePassword]);

  return (
    <div className="h-screen max-h-auto  w-full bg-black flex justify-center items-center ">
      <div className="h-[25%] w-[50%] bg-gray-500 rounded-2xl p-4">
        <h1 className="text-center text-2xl text-white font-bold">
          {" "}
          Password Generator
        </h1>
        <div className="flex justify-center items-center gap-2 mt-4 mb-6  ">
          <input
            type="text"
            value={password}
            readOnly
            className="outline-none w-full py-1 px-3 bg-amber-50 rounded-md"
          />
          <button
            onClick={() => navigator.clipboard.writeText(password)}
            className="bg-amber-600 p-1 text-white w-20 font-semibold rounded-md transition-all duration-300 ease-in-out active:scale-95 active:bg-amber-700"
          >
            Copy
          </button>
        </div>

        <div className="flex  gap-2 text-sm text-white">
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={6}
              max={50}
              value={length}
              className="cursor-pointer accent-amber-600"
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <label>Length: {length}</label>
          </div>
          <div className="flex gap-4">
            <label className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={allowNum}
                onChange={() => setAllowNum((prev) => !prev)}
              />
              Numbers
            </label>
            <label className="flex items-center gap-1">
              <input
                type="checkbox"
                checked={allowChar}
                onChange={() => setAllowChar((prev) => !prev)}
              />
              Characters
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
