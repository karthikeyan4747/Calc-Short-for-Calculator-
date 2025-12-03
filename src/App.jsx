import {useState} from "react";

export default function App(){

  const [value,setValue] = useState("");

  function handleClick(val){
    setValue(value+val);
  }

  function HandleClear(){
    setValue("");
  }

  function Calc(){
    try{
      const result = eval(value);
      setValue(String(result));
    }catch(err){
      setValue("Error Lil Bro");
    }
  }

  return(
      <div className="calc" >
        <h1>Calc(Short for Calculator)</h1>

        <input type="text" disabled value={value} className="inp" style={{width:360,height:30,marginBottom:9}} ></input>

      <div  style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10}}>
        <button onClick={() => handleClick("7")}>7</button>
        <button onClick={() => handleClick("8")}>8</button>
        <button onClick={() => handleClick("9")}>9</button>
        <button onClick={() => handleClick("/")}>/</button>

        <button onClick={() => handleClick("4")}>4</button>
        <button onClick={() => handleClick("5")}>5</button>
        <button onClick={() => handleClick("6")}>6</button>
        <button onClick={() => handleClick("*")}>*</button>

        <button onClick={() => handleClick("1")}>1</button>
        <button onClick={() => handleClick("2")}>2</button>
        <button onClick={() => handleClick("3")}>3</button>
        <button onClick={() => handleClick("-")}>-</button>

        <button onClick={() => handleClick("0")}>0</button>
        <button onClick={() => handleClick(".")}>.</button>
        <button onClick={Calc}>=</button>
        <button onClick={() => handleClick("+")}>+</button>
        <button onClick={()=>HandleClear()} className="rbtn">Reset</button>

      </div>
      </div>
    
  )

}