import spaceships from '@/data/spaceships.json'
import Link from 'next/link'

export default function CategoriesPage() {
  const categories = [...new Set(spaceships.map(ship => ship.category))]

  return (
    <>
      <h1>Categorias</h1>

      <ul>
        {categories.map(category => (
          <li key={category}>
            <Link href={`/categories/${category.replace(/\s+/g, '-').toLowerCase()}`}>{category}</Link>
          </li>
        ))}
      </ul>
    </>
  )
}