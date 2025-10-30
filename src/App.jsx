



import React, { useState } from 'react'

import "./App.css";


const App = () => {

  const data = [
      {
         id:"name",
         label:"Name",
         inputType:"text",
         buttonName:"Next",
         placeholder:"Your Name..."
      },
       {
         id:"email",
         label:"Email",
         inputType:"email",
         buttonName:"Next",
         placeholder:"Your Email..."
      },
       {
         id:"dob",
         label:"DOB",
         inputType:"date",
         buttonName:"Next",
         placeholder:"..."
      },
       {
         id:"password",
         label:"Password",
         inputType:"password",
         buttonName:"Submit",
         placeholder:""
      }
  ]

  const [forms,setForms] = useState(data);

  const [index,setIndex] = useState(0) ;

  const [isFormSubmitted,setIsFormSubmitted] = useState(false);


  const handleSubmit = (e)=>{
       e.preventDefault();

       if(index === forms.length - 1){
             console.log("form submitted");

       }
       else{
           setIndex(index + 1);
       }

       setIsFormSubmitted(!isFormSubmitted);
       

      

  }

  const handleBack = (e)=>{
           e.preventDefault();

           setIndex(index - 1);

  }

  const [formsData,setFormData] = useState({
      name:'', 
      email:'',
      dob:'',
      password:''

  })

  const handleInputChange = (e)=>{
          
    const id = e.target.id ;

    const val = e.target.value;

    const copyFormData = {...formsData} ;

    copyFormData[id] = val ;

    setFormData(copyFormData);


  }

 // console.log(formsData);




  return (
    <div className='App'>
    { !isFormSubmitted ?    <form onSubmit={handleSubmit} className='container'>
         { index != 0 && <a href='/' onClick={handleBack}>Go to back</a>  }
             <label>{forms[index].label}</label>
             <input value={formsData[forms[index].id]} id={forms[index].id}  onChange={handleInputChange} required type={forms[index].inputType}  placeholder={forms[index].placeholder}/>

             <button>{forms[index].buttonName}</button>
        </form>  

        :

     
     <div>
          <h1>Success!</h1>
          <hr/>

          <span>{formsData.name}</span><br/>

            <span>{formsData.email}</span><br/>

              <span>{formsData.dob}</span><br/>

                <span>{formsData.password}</span><br/>

     </div>

  }

    </div>
  )
}

export default App