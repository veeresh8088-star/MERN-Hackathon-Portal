import React, { useEffect, useState } from 'react';

const API = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export default function App(){
  const [hackathons, setHackathons] = useState([]);
  const [form, setForm] = useState({ title: '', description: '', startDate: '', endDate: '' });
  const [reg, setReg] = useState({ name: '', email: '', teamName: '', hackathonId: '' });
  const [subs, setSubs] = useState({ hackathonId: '', teamName: '', projectName: '', repoLink: '', description: '' });

  useEffect(()=>{ fetchHackathons(); }, []);

  async function fetchHackathons(){
    const res = await fetch(API + '/hackathons');
    const data = await res.json();
    setHackathons(data);
  }

  async function createHack(e){
    e.preventDefault();
    await fetch(API + '/hackathons', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form)
    });
    setForm({ title:'', description:'', startDate:'', endDate:'' });
    fetchHackathons();
  }

  async function registerTeam(e){
    e.preventDefault();
    if(!reg.hackathonId){ alert('Select a hackathon'); return; }
    await fetch(`${API}/hackathons/${reg.hackathonId}/register`, {
      method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify({ name: reg.name, email: reg.email, teamName: reg.teamName })
    });
    setReg({ name:'', email:'', teamName:'', hackathonId:'' });
    fetchHackathons();
  }

  async function submitProject(e){
    e.preventDefault();
    await fetch(API + '/submissions', {
      method:'POST', headers:{ 'Content-Type':'application/json' }, body: JSON.stringify(subs)
    });
    setSubs({ hackathonId:'', teamName:'', projectName:'', repoLink:'', description:'' });
    alert('Submission received');
  }

  return (
    <div className="container">
      <h1>MERN Hackathon Portal (Minimal)</h1>

      <div className="card">
        <h2>Create Hackathon</h2>
        <form onSubmit={createHack}>
          <input placeholder="Title" value={form.title} onChange={e=>setForm({...form, title:e.target.value})} required />
          <textarea placeholder="Description" value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
          <input type="date" value={form.startDate} onChange={e=>setForm({...form, startDate:e.target.value})} /> 
          <input type="date" value={form.endDate} onChange={e=>setForm({...form, endDate:e.target.value})} />
          <button type="submit">Create</button>
        </form>
      </div>

      <div className="card">
        <h2>Available Hackathons</h2>
        {hackathons.length === 0 && <p>No hackathons yet.</p>}
        {hackathons.map(h => (
          <div key={h._id} style={{marginBottom:8}}>
            <strong>{h.title}</strong> — {new Date(h.startDate || h.createdAt).toLocaleDateString()} to {new Date(h.endDate || h.createdAt).toLocaleDateString()}
            <p>{h.description}</p>
            <small>Participants: {h.participants?.length || 0}</small>
          </div>
        ))}
      </div>

      <div className="card">
        <h2>Register Team</h2>
        <form onSubmit={registerTeam}>
          <select value={reg.hackathonId} onChange={e=>setReg({...reg, hackathonId: e.target.value})}>
            <option value="">-- Select Hackathon --</option>
            {hackathons.map(h => <option key={h._id} value={h._id}>{h.title}</option>)}
          </select>
          <input placeholder="Team Name" value={reg.teamName} onChange={e=>setReg({...reg, teamName:e.target.value})} required />
          <input placeholder="Contact Person Name" value={reg.name} onChange={e=>setReg({...reg, name:e.target.value})} required />
          <input placeholder="Contact Email" value={reg.email} onChange={e=>setReg({...reg, email:e.target.value})} required />
          <button type="submit">Register</button>
        </form>
      </div>

      <div className="card">
        <h2>Submit Project</h2>
        <form onSubmit={submitProject}>
          <select value={subs.hackathonId} onChange={e=>setSubs({...subs, hackathonId: e.target.value})}>
            <option value="">-- Select Hackathon --</option>
            {hackathons.map(h => <option key={h._id} value={h._id}>{h.title}</option>)}
          </select>
          <input placeholder="Team Name" value={subs.teamName} onChange={e=>setSubs({...subs, teamName:e.target.value})} required />
          <input placeholder="Project Name" value={subs.projectName} onChange={e=>setSubs({...subs, projectName:e.target.value})} required />
          <input placeholder="Repository Link (optional)" value={subs.repoLink} onChange={e=>setSubs({...subs, repoLink:e.target.value})} />
          <textarea placeholder="Short description" value={subs.description} onChange={e=>setSubs({...subs, description:e.target.value})} />
          <button type="submit">Submit</button>
        </form>
      </div>

    </div>
  );
}
