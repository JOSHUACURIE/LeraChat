import { useState,useEffect } from "react"
import { Step1 } from "./step1";
import { Step2 } from "./Step2";
import { Step3 } from "./Step3";

function Signupflow(){
    const[formData,setFormData]=useState({
        fullName:"",
        gender:"",
        Dob:"",
        country:"",
        bio:"",
        profilePicture:null,
        terms:false,

    })
    const[currentStep,setCurrentStep]=useState(1);
    const [countries,setCountries]=useState([]);
    const [avatarPreview,setAvatarPreview]=useState(null);


    const handleForward=()=>{
        setCurrentStep((prev)=>prev + 1);
    }

    const handleBack=()=>{
        setCurrentStep((prev)=>prev - 1);
    }
    const handleChange=(e)=>{
        const{name,value,type,checked,files}=e.target;

        if(type === "file"){
            const file=files[0];
            if(file){
                setFormData(prev=>({
                    ...prev,
                    [name]:file
                }));
                setAvatarPreview(URL.createObjectURL(file))
            }
            return;
        }
        setFormData(prev=>({
      ...prev,
      [name]:
      type==="checkbox"?
      checked:
      type==="file"?
      files[0]:
      value
        }));
      };


useEffect(()=>{
    return()=>{
        if(avatarPreview){
            URL.revokeObjectURL(avatarPreview);
        }
    };
},[avatarPreview])

useEffect(()=>{
    fetch("/countries.json")
    .then((res)=>res.json())
    .then((data)=>{
        setCountries(data.countries);
    })
    
},[])
        return(
             <div>
         {currentStep===1 &&(
        <Step1
  formData={formData}
  onChange={handleChange}
  onNext={handleForward}
/>


    )}
     {currentStep===2 && (
   <Step2
  formData={formData}
  onChange={handleChange}
  onNext={handleForward}
  onBack={handleBack}
/>

      )}
     {currentStep===3 &&(
        <Step3
        formData={formData}
        onChange={handleChange}
        onBack={handleBack}
        onNext={handleForward}
        avatarPreview={avatarPreview}
        countries={countries}
        
        />
     )}
        </div>
    )
}

export default Signupflow;