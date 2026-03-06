import React from 'react';
import UseInputField from '../Hooks/UseInputField';

const HookFrom = () => {
    const [name, nameOnChange] = UseInputField('');
    const [email, emailOnChange] = UseInputField('');
    const [passward, passwardOnChange] = UseInputField('');

    const handleFieldSubmit = e =>{
        e.preventDefault();
        console.log('submit', name, email, passward);
    }

    return (
        <div>
            <form onSubmit={ handleFieldSubmit}>
                <input type="text" defaultValue={name} onChange={nameOnChange} /> <br />
                <input type="email" name="" onChange={emailOnChange} id="" /><br />
                <input type="password" name="" onChange={ passwardOnChange} id="" />
                <br />
                <input type="submit" value="submit" />
            </form>
        </div>
    );
};

export default HookFrom;