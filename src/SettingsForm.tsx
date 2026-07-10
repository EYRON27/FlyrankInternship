import React, { useState } from 'react';

export default function SettingsForm() {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [notifications, setNotifications] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Saved:', { username, email, notifications });
    alert('Settings saved!');
  };

  return (
    <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
      <h2>Settings</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <div>
          <label>Username: </label>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} />
        </div>
        <div>
          <label>Email: </label>
          <input type="text" value={email} onChange={e => setEmail(e.target.value)} />
        </div>
        <div>
          <label>
            <input type="checkbox" checked={notifications} onChange={e => setNotifications(e.target.checked)} />
            Receive Notifications
          </label>
        </div>
        <button type="submit">Save</button>
      </form>
    </div>
  );
}
