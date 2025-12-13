import { useEffect, useState } from 'react'
import api from '../utils/api'
import { useAuth } from '../utils/auth'

export default function Dashboard(){
  const { user, token, logout } = useAuth()
  const [tasks, setTasks] = useState([])
  const [title, setTitle] = useState('')
  const [desc, setDesc] = useState('')
  const [q, setQ] = useState('')

  useEffect(()=>{ if(token) fetchTasks() }, [token])

  const fetchTasks = async ()=>{
    const r = await api.get('/api/tasks' + (q ? `?q=${encodeURIComponent(q)}` : ''))
    setTasks(r.data)
  }

  const add = async (e)=>{
    e.preventDefault();
    await api.post('/api/tasks', { title, description: desc })
    setTitle(''); setDesc(''); fetchTasks();
  }

  const toggle = async (t)=>{ await api.put(`/api/tasks/${t.id}`, { completed: !t.completed }); fetchTasks(); }
  const remove = async (t)=>{ await api.delete(`/api/tasks/${t.id}`); fetchTasks(); }

  if (!user) return <div className="p-6">Please login.</div>

  return (
    <div className="max-w-3xl mx-auto p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold">Dashboard</h2>
          <p className="text-sm">Welcome, {user.name}</p>
        </div>
        <div>
          <button className="px-3 py-2 bg-gray-200 rounded" onClick={logout}>Logout</button>
        </div>
      </div>

      <div className="mt-6">
        <form onSubmit={add} className="space-y-2">
          <input placeholder="title" value={title} onChange={(e)=>setTitle(e.target.value)} className="border p-2 w-full" />
          <textarea placeholder="description" value={desc} onChange={(e)=>setDesc(e.target.value)} className="border p-2 w-full" />
          <button className="px-3 py-2 bg-blue-600 text-white rounded">Add Task</button>
        </form>
      </div>

      <div className="mt-6">
        <input placeholder="Search" value={q} onChange={(e)=>setQ(e.target.value)} className="border p-2 w-full" />
        <button className="mt-2 px-3 py-2 bg-gray-200" onClick={fetchTasks}>Search</button>
      </div>

      <div className="mt-6 space-y-3">
        {tasks.map(t => (
          <div key={t.id} className="p-3 border rounded flex items-center justify-between">
            <div>
              <div className="font-medium">{t.title}</div>
              <div className="text-sm text-gray-600">{t.description}</div>
            </div>
            <div className="space-x-2">
              <button className="px-2 py-1 bg-green-200 rounded" onClick={()=>toggle(t)}>{t.completed ? 'Undo' : 'Done'}</button>
              <button className="px-2 py-1 bg-red-200 rounded" onClick={()=>remove(t)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
