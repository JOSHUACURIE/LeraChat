import { useState,useEffect } from "react"
import { Form } from "./form";
function Mainflow(){
    const [formData,setFormData]=useState({
    fullName:"",
    Dob:"",
    gender:"",
    terms:false,
    profilePicture:null
    })
    const[avatarPreview,setAvatarPreview]=useState(null)
    const [countries,setCountries]=useState([]);
    

    const handleChange=(e)=>{
        const{name,value,checked,files,type}=e.target;
        if(type==="file"){
            const file=files[0];


            if(file){setFormData(prev=>({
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
<div className="main-flow">
    <Form
    onChange={handleChange}
    formData={formData}
    avatarPreview={avatarPreview}
    
    />
    
</div>



    )
}


export default Mainflow;