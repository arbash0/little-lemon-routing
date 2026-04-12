import {
  useState , useRef }from "react";
  import "./App.css";
  function App() { 
  const inputRef = useRef(null); 
  const resultRef = useRef(null); 
  const [result, setResult] = useState(0); 
  
  function plus(e){
    e.preventDefault();
setResult((result) => result+ Number(inputRef.current.value));
  };
  function Minus(e){
e.preventDefault();
setResult((result) => result - Number(inputRef.current.value));
  };
function times(e){
e.preventDefault();
setResult((result) => result * Number(inputRef.current.value));
  };  
  function divide(e){
e.preventDefault();
const val=Number(inputRef.current.value);
if ( val !== 0)
setResult((result) =>result/val)
  else
  alert("error");
  };
  
  function resetInput(e) { 
e.preventDefault();
inputRef.current.value=0;
  }; 
 
  function resetResult(e) { 
  	e.preventDefault();
setResult(0);
  }; 
 
  return ( 
    <div className="App"> 
      <div> 
        <h1>Simplest Working Calculator</h1> 
      </div> 
      <form> 
        <p ref={resultRef} style={{ fontSize: "2rem", fontWeight: "bold" }}> 
          {result} 
        </p>
        <input
          pattern="[0-9]" 
          ref={inputRef} 
          type="number" 
          placeholder="Type a number" 
        /> 
        <button onClick={plus}>add</button> 
        <button onClick={Minus}>subtract</button> 
                <button onClick={times}>multiply</button> 
        <button onClick={divide}>divide</button> 
              <button onClick={resetInput} style={{ backgroundColor: "orange" }}>reset input</button> 
          <button onClick={resetResult} style={{ backgroundColor: "red", color: "white" }}>reset result</button>
      </form> 
    </div> 
  ); 
  } 
export default App; 
  
  
  
  
  
