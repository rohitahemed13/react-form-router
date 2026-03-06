import React, { useRef } from 'react';

const UnControlled = () => {
    const emailRef = useRef('');
    const passwardRef = useRef('');


    const handleClickedSubmit = e =>{
        e.preventDefault();
        console.log(emailRef.current.value);
        console.log(passwardRef.current.value);
    }
    return (
        <div>
            <form onSubmit={handleClickedSubmit} >
                <input type="email" ref={emailRef} name="email" id="" />  <br />
                <input type="password" ref={passwardRef} name="passward" id="" /> <br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default UnControlled;