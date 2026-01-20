
import { useState } from 'react';
import './App.css';
import About from './components/About';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import Alert from './components/Alert';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

function App() {

  const[mode,setMode] = useState('light');
  const[redMode, setRedMode] = useState(false);
  const[alert,setAlert] = useState(null);
  const showAlert = (message, type)=>{
    setAlert({
      msg:message,
      type:type
    })
  }

  const toggleMode = ()=>{
    if(mode === 'light'){
      setMode('dark');
      document.body.style.backgroundColor  = '#212534';
      showAlert("Dark mode is Enabled","success")
    }
    else{
       setMode('light');
       document.body.style.backgroundColor  = 'white';
        showAlert("Light mode is Enabled","success")
    }
  }

  const toggleRedMode = ()=>{
      setRedMode(!redMode)
      if(!redMode){
        document.body.style.backgroundColor  = '#9b3838';
      }else{
         document.body.style.backgroundColor  = '#fff';
      }
  }
  return (
 <>
  {/* <BrowserRouter> */}
  
  <Navbar title="Textutile" aboutText="About Textutiles" mode={mode} redMode={redMode} toggleMode={toggleMode} toggleRedMode={toggleRedMode}/>
  <Alert alert={alert}/>

  <div className='container'>
    <TextForm heading="Enter the text to Analyse" mode={mode}/>
    {/* <Routes>
        <Route path="/" element={<TextForm heading="Enter the text to Analyse" mode={mode}/>} />
        <Route path="/about" element={<About />} />
      </Routes> */}
       
      
  </div>
{/* </BrowserRouter> */}
 </>
 
  );
}

export default App;
