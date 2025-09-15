import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {useForm} from 'react-hook-form'

function App() {
   const {
    register,
    handleSubmit,
    formState: { errors,isSubmitting },
  } = useForm();
 async function data(data){
    setTimeout(() => {
      alert("Form submitted successfully!");
    }, 3000);
  }

  return (
    <form  className="form" onSubmit={handleSubmit(data) } >
     <div>
      <label htmlFor="">First Name:</label>
      <input {...register('firstName',{required:true, minLength:{value:2,message:"First name must be at least 2 characters long"},
      maxLength:{value:10,message:"First name must be at most 10 characters long"}})} />

     {errors.firstName && <p>{errors.firstName.message}</p>}
     </div>
     <br />
     <div>
      <label htmlFor="">Last Name:</label>
      <input {...register('lastName',{required:true, minLength:{value:2,message:"Last name must be at least 2 characters long"}})} />
     {errors.lastName && <p>{errors.lastName.message}</p>}
     </div>
      <br />
      <label htmlFor="age">Age:</label>
      <input {...register('age',{required:true,pattern:{value:/^[0-9]+$/,message:"Age must be a number"}})} />
      {errors.age && <p>{errors.age.message}</p>}
      <br />
      <br />
      <button type="submit" disabled={isSubmitting} value={isSubmitting ? "Submitting..." : "Submit"}>Submit</button>
    </form>


    
  )
}

export default App
