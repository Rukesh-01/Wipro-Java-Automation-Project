import { useState } from 'react'
import Page from '../components/Page.jsx'
import { BASE_URL } from '../services/api.js'

const defaults = { browser: 'Chrome', environment: 'QA', webUrl: 'https://www.saucedemo.com/', apiUrl: 'https://dummyjson.com/', deviceName: 'emulator-5554' }
const labels = { browser: 'Browser', environment: 'Environment', webUrl: 'Web URL', apiUrl: 'API base URL', deviceName: 'Android device name' }
const options = { browser: ['Chrome', 'Firefox', 'Edge'], environment: ['QA', 'Local'] }
const load = () => { try { return { ...defaults, ...JSON.parse(localStorage.getItem('settings')) } } catch { return defaults } }

export default function Settings({ backend }) {
  const [form, setForm] = useState(load)
  const [message, setMessage] = useState('')
  const change = e => { setForm({ ...form, [e.target.name]: e.target.value }); setMessage('') }
  const save = () => {
    try { localStorage.setItem('settings', JSON.stringify(form)); setMessage('Settings saved in this browser') }
    catch { setMessage('Could not save settings') }
  }
  return (
    <Page title="Settings" note="Saved in this browser only. Tests will use them from Phase 7. Do not enter passwords or tokens.">
      <div className="card max-w-xl space-y-4">
        {Object.keys(labels).map(key => {
          const props = { name: key, value: form[key], onChange: change, className: 'mt-1 w-full rounded-lg border p-2' }
          return (
            <label key={key} className="block text-sm font-medium">{labels[key]}
              {options[key] ? <select {...props}>{options[key].map(o => <option key={o}>{o}</option>)}</select> : <input {...props} />}
            </label>
          )
        })}
        <button className="btn" onClick={save}>Save settings</button>
        <p role="status" className="text-sm text-green-700">{message}</p>
        <p className="text-sm text-slate-500">Backend: {BASE_URL} ({backend.data ? 'connected' : 'not connected'})</p>
      </div>
    </Page>
  )
}
