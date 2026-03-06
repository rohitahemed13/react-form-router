import React, { useState } from 'react';

const ControlledField = () => {

   const [passward, setPassward] =useState('');
   const [error, setError] = useState('');
    const handleSubmit = e =>{
         e.preventDefault();
         console.log('submitted');
           setPassward(e.target.value);
          if(passward.length < 6){
            setError('6 character are longer than passward');
         }
         else{
            setError('');
         }

    }
    const handlePasswardChange = e =>{
         console.log(e.target.value);
         setPassward(e.target.value);
        //  if(passward.length < 6){
        //     setError('passward must be at least 6 characters');
        //  }
        //  else{
        //     setError('');
        //  }
    }
    return (
        <div>
            <form onSubmit={handleSubmit }>
               <input type="email" name="name" placeholder='Email' required/> <br />
               <input type="text"  name='passward'onChange={handlePasswardChange} defaultValue={passward} placeholder='Passward' required/> <br />
               <input type="submit" value="submit" />
            </form>
            <p style={{color:'red'}}>
                <small>{error}</small>
            </p>
        </div>
    );
};

export default ControlledField;