'use client';

import spaceships from '@/data/spaceships.json'
import Link from 'next/link'
import { useParams } from 'next/navigation'

export default function CategoryPage() {
  const params = useParams()
  const categoryName = params.category as string
  const category = categoryName.replace(/-/g, ' ').split(/\s+/).map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
  const ships = spaceships.filter(ship => ship.category === category)
  console.log(category)

  return (
    <>
      <h1>{category}</h1>
      <ul>
        {ships.map(ship => (
          <li key={ship.id}>
            <Link href={`/spaceships/${ship.id}`}>{ship.name}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}