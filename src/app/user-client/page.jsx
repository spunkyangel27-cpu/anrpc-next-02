'use client'
const getUSers=async()=>{
    const res = await fetch ('http://localhost:3000')
    const data = await res.json()
    return data;




}
export default function UserClient(){
    return(
        <div>
            <h2>users -- client users</h2>
        </div>
    )
}