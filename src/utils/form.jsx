import './form.css'

export const Form=({onChange,formData,avatarPreview})=>{
    return(
        <div className="form-container">
            <div className="form-cards">
            <div className="form-header">
                <h1>Welcome to LeraChat</h1>
                <p>Where you meet friends and peers</p>
            </div>
         <form className="form-data"> 

            <div className='data'>
<label htmlFor="fullName">
    Name: 
</label>
<input
name="fullName"
type="text"
id="fullName"
onChange={onChange}
value={formData?.fullName || ""}
/></div>
<div className='data'>
<label>
    Gender: 
</label>

<input
type="text"
name="gender"
value={formData?.gender|| ""}
id="gender"
onChange={onChange}
/></div>
<div className='data'>
<label>Date of Birth</label>
<input
type="date"
onChange={onChange}
value={formData?.Dob||""}
id="Dob"
name="Dob"

/>
</div>

         </form>
            </div>

        </div>
    )
}