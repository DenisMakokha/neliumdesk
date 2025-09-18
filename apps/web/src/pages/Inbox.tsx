import { useEffect, useMemo, useRef, useState } from 'react'
import axios from 'axios'
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import { useVirtualizer } from '@tanstack/react-virtual'
import { StatusChip } from '../components/ui/chips'
 
function useTickets(params:any){
  return useQuery({
    queryKey:['tickets', params],
    queryFn: async()=> (await axios.get('/api/tickets', { params })).data,
    staleTime: 5_000
  })
}
 
export default function InboxPage(){
  const [selectedId, setSelectedId] = useState<number|null>(null)
  const [selected, setSelected] = useState<number[]>([])
  const [page, setPage] = useState(1)
  const per_page = 50
  const { data, isLoading } = useTickets({ page, per_page })
  const items = data?.items ?? []
 
  // keyboard: j/k list navigation, Enter open
  useEffect(()=>{
    const onKey = (e: KeyboardEvent) => {
      if (['j','k','Enter','/'].includes(e.key)) e.preventDefault()
      if (e.key === '/') (document.getElementById('global-search') as HTMLInputElement|undefined)?.focus()
      if (!items.length) return
      if (e.key === 'j') {
        const idx = Math.max(0, items.findIndex(t => t.id===selectedId) + 1)
        setSelectedId(items[Math.min(idx, items.length-1)]?.id ?? null)
      } else if (e.key === 'k') {
        const idx = Math.max(0, items.findIndex(t => t.id===selectedId) - 1)
        setSelectedId(items[Math.max(idx, 0)]?.id ?? null)
      } else if (e.key === 'Enter' && selectedId) {
        // noop: inspector opens automatically when selectedId is set
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [items, selectedId])
 
  const parentRef = useRef<HTMLDivElement|null>(null)
  const rowVirtualizer = useVirtualizer({
    count: items.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 56,
    overscan: 6,
  })
 
  return (
    <div className="h-full grid grid-cols-[240px_1fr_640px]">
      {/* LEFT NAV */}
      <aside className="border-r p-2 space-y-1">
        {['All Tickets','My Queue','Unassigned','Pending','Resolved','Closed','SLA Breaches'].map(x=>
          <button key={x} className="block w-full text-left px-2 py-1 rounded hover:bg-gray-50 text-sm">{x}</button>
        )}
      </aside>
 
      {/* MIDDLE: INBOX LIST */}
      <section className="relative">
        <header className="h-12 border-b flex items-center px-3 gap-2">
          <input id="global-search" placeholder="Search tickets…" className="border rounded px-2 py-1 text-sm w-80" />
          <div className="text-xs text-slate-500 ml-auto">{data?.total ?? 0} tickets</div>
        </header>
 
        {/* Context Action Bar */}
        {selected.length>0 && (
          <div className="absolute top-12 inset-x-0 z-10 bg-white border-b px-3 py-2 flex items-center gap-2 shadow-sm">
            <span className="text-sm">{selected.length} selected</span>
            <BulkActions ids={selected} clear={()=>setSelected([])} />
          </div>
        )}
 
        <div ref={parentRef} className="h-[calc(100%-48px)] overflow-auto">
          <div style={{ height: rowVirtualizer.getTotalSize(), position: 'relative' }}>
            {rowVirtualizer.getVirtualItems().map(v => {
              const t = items[v.index]
              if (!t) return null
              const isSelected = selectedId === t.id
              const checked = selected.includes(t.id)
              return (
                <div
                  key={t.id}
                  className={`group px-3 py-2 border-b absolute left-0 right-0 ${isSelected?'bg-gray-50':''}`}
                  style={{ transform: `translateY(${v.start}px)` }}
                  onClick={()=> setSelectedId(t.id)}
                >
                  <div className="flex items-start gap-3">
                    <input type="checkbox" className="mt-1"
                      checked={checked}
                      onChange={(e)=> setSelected(s=> e.target.checked ? [...s, t.id] : s.filter(x=>x!==t.id))}
                      onClick={(e)=> e.stopPropagation()} />
 
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-slate-500">{t.code}</span>
                        <span className="font-medium truncate">{t.title}</span>
                      </div>
                      <div className="text-xs text-slate-500 truncate">
                        {(t.requester?.name ?? '—')} • {(t.priority?.name ?? 'Normal')} • {new Date(t.updatedAt).toLocaleString()}
                      </div>
                    </div>
 
                    <div className="flex items-center gap-2">
                      <StatusChip value={t.status} />
                      <QuickActions t={t} />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>
 
      {/* RIGHT: INSPECTOR */}
      <Inspector id={selectedId} />
    </div>
  )
}
 
function QuickActions({ t }:{ t:any }){
  const qc = useQueryClient()
  const patchStatus = useMutation({
    mutationFn: (status:string)=> axios.patch(`/api/tickets/${t.id}/status`, { status }),
    onSuccess: ()=> qc.invalidateQueries({ queryKey:['tickets'] })
  })
  return (
    <div className="opacity-0 group-hover:opacity-100 transition flex gap-1">
      <button className="text-xs border rounded px-2 py-1" onClick={(e)=>{e.stopPropagation(); patchStatus.mutate('pending')}}>Pending</button>
      <button className="text-xs border rounded px-2 py-1" onClick={(e)=>{e.stopPropagation(); patchStatus.mutate('resolved')}}>Resolve</button>
    </div>
  )
}
 
function BulkActions({ ids, clear }:{ ids:number[], clear:()=>void }){
  const qc = useQueryClient()
  const m = useMutation({
    mutationFn: (payload:{ status?:string, priorityId?:number })=> axios.post('/api/tickets/bulk', { ids, patch: payload }),
    onSuccess: ()=> { qc.invalidateQueries({ queryKey:['tickets'] }); clear() }
  })
  return (
    <>
      <button className="text-xs border rounded px-2 py-1" onClick={()=> m.mutate({ status:'pending' })}>Set Pending</button>
      <button className="text-xs border rounded px-2 py-1" onClick={()=> m.mutate({ status:'resolved' })}>Set Resolved</button>
    </>
  )
}
 
function Inspector({ id }:{ id:number|null }){
  const { data } = useQuery({
    queryKey:['ticket', id],
    queryFn: async()=> id ? (await axios.get(`/api/tickets/${id}`)).data : null,
    enabled: id!=null
  })
  if (!id) return <aside className="border-l p-6 text-sm text-slate-500">Select a ticket to view details.</aside>
  if (!data) return <aside className="border-l p-6">Loading…</aside>
 
  return (
    <aside className="border-l flex flex-col">
      <header className="h-12 border-b px-4 flex items-center justify-between">
        <div>
          <div className="text-xs text-slate-500">{data.code}</div>
          <div className="font-medium truncate max-w-[520px]">{data.title}</div>
        </div>
      </header>
      <div className="p-4 space-y-4 overflow-auto">
        <section className="grid grid-cols-2 gap-3">
          <L label="Status"><StatusChip value={data.status} /></L>
          <L label="Priority">{data.priority?.name ?? 'Normal'}</L>
          <L label="Assignee">{data.assignee?.name ?? '—'}</L>
          <L label="Requester">{data.requester?.name}</L>
        </section>
        <section>
          <h3 className="font-medium mb-1">Description</h3>
          <p className="whitespace-pre-wrap text-sm border rounded p-2">{data.description ?? '—'}</p>
        </section>
        <section>
          <h3 className="font-medium mb-2">Conversation</h3>
          <div className="space-y-3">
            {data.comments?.map((c:any)=> (
              <div key={c.id} className="border rounded p-2">
                <div className="text-xs text-gray-500">{c.author?.name} • {new Date(c.createdAt).toLocaleString()} {c.isInternal ? '• Internal' : ''}</div>
                <div className="text-sm whitespace-pre-wrap">{c.body}</div>
              </div>
            ))}
          </div>
          <div className="mt-3">
            <textarea placeholder="Write a reply…" className="w-full border rounded p-2 text-sm h-24" />
            <div className="mt-2 flex items-center justify-between">
              <label className="text-sm inline-flex items-center gap-2"><input type="checkbox"/> Internal note</label>
              <button className="px-3 py-1.5 border rounded text-sm">Send</button>
            </div>
          </div>
        </section>
      </div>
    </aside>
  )
}
 
function L({ label, children }:{ label:string, children:any }){
  return (
    <div>
      <div className="text-xs text-gray-500 mb-1">{label}</div>
      <div className="text-sm">{children}</div>
    </div>
  )
}
