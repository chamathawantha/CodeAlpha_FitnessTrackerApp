import React, { useState } from 'react';
import './App.css';

function App() {
  const [logs, setLogs] = useState([
    { id: 1, exercise: "Running", duration: 30, calories: 300, date: "2026-06-01" },
    { id: 2, exercise: "Cycling", duration: 45, calories: 400, date: "2026-06-02" },
    { id: 3, exercise: "Push-ups", duration: 20, calories: 150, date: "2026-06-03" },
  ]);
  const [exercise, setExercise] = useState('');
  const [duration, setDuration] = useState('');
  const [calories, setCalories] = useState('');
  const [date, setDate] = useState('');
  const [showForm, setShowForm] = useState(false);

  const totalCalories = logs.reduce((sum, l) => sum + Number(l.calories), 0);
  const totalDuration = logs.reduce((sum, l) => sum + Number(l.duration), 0);

  const handleAdd = () => {
    if (exercise && duration && calories && date) {
      setLogs([...logs, { id: Date.now(), exercise, duration: Number(duration), calories: Number(calories), date }]);
      setExercise(''); setDuration(''); setCalories(''); setDate('');
      setShowForm(false);
    }
  };

  const handleDelete = (id) => {
    setLogs(logs.filter(l => l.id !== id));
  };

  const maxCalories = Math.max(...logs.map(l => l.calories), 1);

  return (
    <div className="App">
      <div className="container">
        <h1>💪 Fitness Tracker</h1>

        <div className="summary">
          <div className="summary-card">
            <h3>🔥 Total Calories</h3>
            <p>{totalCalories} kcal</p>
          </div>
          <div className="summary-card">
            <h3>⏱️ Total Duration</h3>
            <p>{totalDuration} mins</p>
          </div>
          <div className="summary-card">
            <h3>🏋️ Workouts</h3>
            <p>{logs.length} sessions</p>
          </div>
        </div>

        <div className="chart-section">
          <h2>📊 Calories Chart</h2>
          <div className="chart">
            {logs.map((log) => (
              <div key={log.id} className="bar-wrapper">
                <div className="bar" style={{ height: `${(log.calories / maxCalories) * 150}px` }}></div>
                <p className="bar-label">{log.exercise.slice(0, 6)}</p>
                <p className="bar-value">{log.calories}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="log-section">
          <div className="log-header">
            <h2>📝 Activity Log</h2>
            <button className="btn add-btn" onClick={() => setShowForm(!showForm)}>+ Add</button>
          </div>

          {showForm && (
            <div className="form-box">
              <input placeholder="Exercise (e.g. Running)" value={exercise} onChange={e => setExercise(e.target.value)} />
              <input type="number" placeholder="Duration (mins)" value={duration} onChange={e => setDuration(e.target.value)} />
              <input type="number" placeholder="Calories burned" value={calories} onChange={e => setCalories(e.target.value)} />
              <input type="date" value={date} onChange={e => setDate(e.target.value)} />
              <div>
                <button className="btn save-btn" onClick={handleAdd}>Save</button>
                <button className="btn cancel-btn" onClick={() => setShowForm(false)}>Cancel</button>
              </div>
            </div>
          )}

          {logs.map((log) => (
            <div key={log.id} className="log-item">
              <div className="log-info">
                <h3>{log.exercise}</h3>
                <p>⏱️ {log.duration} mins &nbsp; 🔥 {log.calories} kcal &nbsp; 📅 {log.date}</p>
              </div>
              <button className="btn delete-btn" onClick={() => handleDelete(log.id)}>🗑️</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;