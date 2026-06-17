import React from 'react'
import { User } from '../types'

type Props = {
  user: User
  expanded: boolean
  onToggle: () => void
}

export default function UserCard({ user, expanded, onToggle }: Props) {
  return (
    <div className="card" onClick={onToggle} role="button" tabIndex={0}>
      <div className="card-main">
        <div className="name">{user.name}</div>
        <div className="email">{user.email}</div>
        <div className="company">{user.company.name}</div>
      </div>
      {expanded && (
        <div className="card-extra">
          <div>Phone: <a href={`tel:${user.phone}`}>{user.phone}</a></div>
          <div>Website: <a href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a></div>
        </div>
      )}
    </div>
  )
}
