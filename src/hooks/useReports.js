import { useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient.js'

function toReport(row) {
  const time = new Date(row.created_at).toLocaleString('ko-KR', {
    dateStyle: 'short',
    timeStyle: 'short',
  })
  return { ...row, time }
}

export function useReports() {
  const [reports, setReports] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    async function loadReports() {
      const { data, error } = await supabase
        .from('reports')
        .select('*')
        .order('created_at', { ascending: false })

      if (error) {
        console.error(error)
        setStatus('error')
        return
      }
      setReports(data.map(toReport))
      setStatus('success')
    }

    loadReports()
  }, [])

  async function addReport(values) {
    const { data, error } = await supabase
      .from('reports')
      .insert(values)
      .select()
      .single()

    if (error) {
      console.error(error)
      return false
    }
    setReports([toReport(data), ...reports])
    return true
  }

  async function updateReport(id, values) {
    const { data, error } = await supabase
      .from('reports')
      .update(values)
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error(error)
      return false
    }
    setReports(reports.map((item) => (item.id === id ? toReport(data) : item)))
    return true
  }

  async function deleteReport(id) {
    const { error } = await supabase
      .from('reports')
      .delete()
      .eq('id', id)
      .select()
      .single()

    if (error) {
      console.error(error)
      return false
    }
    setReports(reports.filter((item) => item.id !== id))
    return true
  }

  return { reports, status, addReport, updateReport, deleteReport }
}