// 'use client';

// import { useState } from 'react';
// import Header from '@/layout/Header';
// import Form from '@/components/Form';

// export default function Home() {

//   const [total, setTotal] = useState(4500);

//   console.log('Home Rendered')

//   console.log('Total', total)


//   const increaseTotal = () => {
//     console.log('increaseTotal fired');


//     const newTotal = total * 2; // 4500 * 2 = 9000

//     console.log('newTotal', newTotal) // newTotal 9000

//     setTotal(newTotal); // 9000

//     if (newTotal > 5000) console.log('newTotal exceeded the limit: 5000')

//     console.log('total inside function increaseTotal ====>', total);
//   }


//   return (
//     <div className="p-8">
//       <Header />
//       {/*  <div class="p-8"> */}

//       <h1 className="text-5xl">React Hooks</h1>
//       {/*  <h1 class="text-5xl">React Hooks</h1> */}
//       <h2>useState</h2>
//       {/* <h2>useState</h2> */}

//       <p>I have total of {total}</p>
//       {/* <p>I have total of 4500</p> */}

//       <button onClick={increaseTotal}>Increase Total</button>
//       {/* <button>Increase Total</button> */}

//       <hr />
//       <Form />
//     </div>
//   )
// }


// {/* <script>
//   8479fsdf4r.addEventListener('click', increaseTotal);
// </script> */}
const getPosts= async()=>{
  const res = await fetch ('http://localhost:3000/json/posts.json')
const data=await res.json();
return data;
}
export default async function Posts () {
  const { posts, total , skip}= await getPosts()
return (
  <div>
    <h1> posts page</h1>
    <div>
      {
        posts.map(post =>(
          <div className="fles gap-4 my-4 border" key={post.id}>
            <img src="post.img" alt="" />
            <h2>{post.title}</h2>
          </div>

        ))
      }

    </div>
  </div>
)
}