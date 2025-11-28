import React, { useEffect, useState } from 'react';
export default function FetchPosts(){
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);
  useEffect(()=>{
    setLoading(true);
    fetch('https://jsonplaceholder.typicode.com/posts?_limit=5')
      .then(r=>r.json())
      .then(data=>{ setPosts(data); setLoading(false); })
      .catch(()=> setLoading(false));
  },[]);
  return (
    <div className="card">
      <h3>FetchPosts (first 5)</h3>
      {loading ? <p>Loading...</p> : (
        <ul>
          {posts.map(p=> <li key={p.id}><strong>{p.title}</strong><p>{p.body}</p></li>)}
        </ul>
      )}
    </div>
  );
}
