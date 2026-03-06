import React from 'react';

const Controlled = () => {
    const handleClick = (e) =>{
            e.preventDefault();
           const name = e.target.name.value;
           const email = e.target.email.value;
           const passward = e.target.passward.value;
           console.log(name,email,passward);
    }
    return (
        <div>
            <form onSubmit={handleClick} >
                <input type="text" name='name' placeholder='Enter Your Name' /> 
                <br />
                <input type="text" name='email'  className="email" placeholder='Enter Email' />
                <br />
                <input type="text" name='passward' className="paasward" placeholder='passward'  />
                <br />
                <input type="submit" value="Submit" />
            </form>
        </div>
    );
};

export default Controlled;