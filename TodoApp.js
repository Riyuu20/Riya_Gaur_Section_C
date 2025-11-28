import React, { useEffect, useState } from 'react';

export default function TodoApp(){
  const [items, setItems] = useState(()=>{
    try{ return JSON.parse(localStorage.getItem('todos')||'[]'); } catch { return []; }
  });
  const [text, setText] = useState('');

  useEffect(()=>{ localStorage.setItem('todos', JSON.stringify(items)); }, [items]);

  function add(){ if(!text.trim()) return; setItems(it=>[...it, {id:Date.now(), text:text.trim(), done:false}]); setText(''); }
  function remove(id){ setItems(it=>it.filter(i=>i.id!==id)); }
  function toggle(id){ setItems(it=>it.map(i=> i.id===id? {...i, done:!i.done} : i)); }
  return (
    <div className="card">
      <h3>Todo (localStorage)</h3>
      <div>
        <input value={text} onChange={e=>setText(e.target.value)} placeholder="Add todo" />
        <button onClick={add}>Add</button>
      </div>
      <ul>
        {items.map(i=> (
          <li key={i.id}>
            <input type="checkbox" checked={i.done} onChange={()=>toggle(i.id)} />
            <span style={{textDecoration: i.done? 'line-through' : 'none', marginLeft:8}}>{i.text}</span>
            <button onClick={()=>remove(i.id)} style={{marginLeft:8}}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}
