import InboxPage from '../pages/Inbox'
 
export function AppShell(){
  return (
    <div className="h-screen flex flex-col">
      <header className="h-12 border-b flex items-center px-4 justify-between">
        <div className="font-semibold">NeliumDesk</div>
        <div className="text-xs text-slate-500">Inbox</div>
      </header>
      <main className="flex-1">
        <InboxPage />
      </main>
    </div>
  )
}
