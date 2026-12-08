import { useCallback, useEffect, useState } from 'react'
import { getSystemStatus } from '../services/api.js'

export default function useBackendStatus() {
  const [state, setState] = useState({ loading: true, data: null, error: null })
  const refresh = useCallback(async () => {
    setState(s => ({ ...s, loading: true }))
    try {
      setState({ loading: false, data: await getSystemStatus(), error: null })
    } catch (e) {
      setState({ loading: false, data: null, error: e.message })
    }
  }, [])
  useEffect(() => { refresh() }, [refresh])
  return { ...state, refresh }
}
