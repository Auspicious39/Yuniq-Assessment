import React, { useEffect, useMemo, useState } from 'react'
import { User } from './types'
import UserCard from './components/UserCard'

export default function App() {
    const [users, setUsers] = useState<User[]>([])
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [query, setQuery] = useState('')
    const [debouncedQuery, setDebouncedQuery] = useState('')
    const [expandedId, setExpandedId] = useState<number | null>(null)
    const [sortAsc, setSortAsc] = useState(true)

    useEffect(() => {
        setLoading(true)
        fetch('https://jsonplaceholder.typicode.com/users')
            .then((r) => {
                if (!r.ok) throw new Error('Network response not ok')
                return r.json()
            })
            .then((data: User[]) => setUsers(data))
            .catch((err) => setError(err.message || 'Failed to fetch'))
            .finally(() => setLoading(false))
    }, [])

    
    useEffect(() => {
        const t = setTimeout(() => setDebouncedQuery(query.trim()), 300)
        return () => clearTimeout(t)
    }, [query])

    const filtered = useMemo(() => {
        const q = debouncedQuery.toLowerCase()
        let list = users.filter((u: User) => u.name.toLowerCase().includes(q))
        list = list.sort((a: User, b: User) => {
            if (a.name < b.name) return sortAsc ? -1 : 1
            if (a.name > b.name) return sortAsc ? 1 : -1
            return 0
        })
        return list
    }, [users, debouncedQuery, sortAsc])

    return (
        <div className="container">
            <header>
                <h1>Dev Directory</h1>
                <div className="controls">
                    <input
                        aria-label="Search by name"
                        placeholder="Search by name..."
                        value={query}
                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value)}
                    />
                    <button onClick={() => setSortAsc((s: boolean) => !s)}>{sortAsc ? 'A–Z' : 'Z–A'}</button>
                </div>
            </header>

            <main>
                {loading && <div className="info">Loading users…</div>}
                {error && <div className="error">Error: {error}</div>}
                {!loading && !error && (
                    <div className="list">
                        {filtered.map((u: User) => (
                            <UserCard
                                key={u.id}
                                user={u}
                                expanded={expandedId === u.id}
                                onToggle={() => setExpandedId((id: number | null) => (id === u.id ? null : u.id))}
                            />
                        ))}
                        {filtered.length === 0 && <div className="info">No users found.</div>}
                    </div>
                )}
            </main>

            <footer>
                {<small>Data from jsonplaceholder.typicode.com</small>}
            </footer>
        </div>
    )
}
