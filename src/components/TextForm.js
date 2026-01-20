import React ,{useState} from 'react'



export default function TextForm(props) {
    const[text, setText] = useState('');
    const handleUpClick = ()=>{
        console.log('You have clicked button');
        let newText = text.toUpperCase();
        setText(newText);
    }
    const handleOnChange = (event)=>{
         setText(event.target.value);
    }
      const handleClear = ()=>{
        let newtext='';
         setText(newtext);
    }
  return (
    <>
     <div className='container'  style={{color:props.mode==='dark'?'white':'black'}}>
       <h1 >{props.heading}</h1> 
       <div className="mb-3">
        <textarea className="form-control" id="myBox" rows="8" value={text} onChange={handleOnChange} style={{backgroundColor:props.mode==='light'?'grey':'white',color:props.mode==='dark'?'black':'white'}}></textarea>

        </div>
        <button className="btn btn-primary mx-1" onClick={handleUpClick}>Convert to uppercase</button>
        <button className="btn btn-primary mx-1" onClick={handleClear}>Clear Text</button>
    </div>
    <div className="container" style={{color:props.mode==='dark'?'white':'black'}}>
        <h1>Your Text summary</h1>
        <p>{text.split(' ').length} words , {text.length} characters</p>
        <h3>Preview</h3>
        {text}
    </div>
    </>
   
  )
}
