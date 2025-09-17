'use client'

import { loginUser } from "@/lib/redux/userSlice";
import { useSelector, useDispatch } from "react-redux"

export default function Header() {
    const {user, loggedin } = useSelector(store => store.userSlice)
    console.log('user', user)
    const title = 'my app';
    const dispatch = useDispatch();
    const userData = {
        firstName:'dina',
        lastName:'muneer'
    }
    return (
        <header className="bg-sky-600 px-3 py-6 text-end">
            <h3>Welcome {user?.firstName}</h3>
            {
                loggedin ?
                    <button > logout</button>
                    :
                    <button onClick={()=>dispatch(loginUser('dina,muneer'))} > plz login</button>

            }
        </header>
    )
}