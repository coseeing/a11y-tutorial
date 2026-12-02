import { useLayoutEffect, useRef } from 'react'
import { Table } from '@coseeing/ui'

// Keep the shared table's appearance; only this teaching example lacks headers.
export function WaveLayoutTable({ columns, rows }) {
  const ref = useRef(null)
  useLayoutEffect(() => {
    const replacements = [...ref.current.querySelectorAll('thead th')].map((header) => {
      const cell = document.createElement('td')
      for (const attr of header.attributes) {
        if (attr.name !== 'scope') cell.setAttribute(attr.name, attr.value)
      }
      cell.innerHTML = header.innerHTML
      header.replaceWith(cell)
      return [header, cell]
    })
    return () => { for (const [header, cell] of replacements) cell.replaceWith(header) }
  }, [])
  return <div ref={ref}><Table columns={columns} rows={rows} /></div>
}
