export default async function Subpage({params , searchParams}){
    const {subpage}= await params;
    const {searchData}=await searchParams

    return(
        <div>
            <h2>know more about .{subpage}</h2>
            <p>Lorem, ipsum dolor.</p>
        </div>
    )
}