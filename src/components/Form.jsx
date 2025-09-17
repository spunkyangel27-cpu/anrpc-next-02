'use client';

import { useState } from "react";

export default function Form() {

    const [username, setUsername] = useState('');

    const handleTextChange = e => {
        console.log('handleTextChange fired');
        setUsername(e.target.value);
    }

    const [email, setEmail] = useState('');
    const emailChange = x => {
        console.log('emailChange done');
        setEmail(x.target.value);
    }


    return (
        <div>
            <div className="border rounded-md p-3 my-6 flex items-center gap-2">
                <label htmlFor="username">Username</label>
                <input onChange={handleTextChange} type="text" className="border px-4 py-1 rounded" />
            </div>
            <span>{username}</span>
            <hr />
            <div className="border rounded-md p-3 my-6 flex items-center gap-2">
                <label htmlFor="email">Email</label>
                <input onChange={emailChange} type="text" className="border px-4 py-1 rounded" />
            </div>
            <span>{email}</span>
        </div>
    )
}