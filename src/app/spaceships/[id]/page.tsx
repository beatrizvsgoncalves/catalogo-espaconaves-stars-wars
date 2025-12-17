'use client';

import Image from 'next/image'
import Link from 'next/link';
import spaceships from '@/data/spaceships.json';
import { useParams } from 'next/navigation';

export default function SpaceshipPage() {
  const params = useParams()
  const spaceship = spaceships.find(ship => ship.id === Number(params.id) ? ship : null)!;

  return (
    <>
      <h1>{spaceship.name}</h1>
      <div className='container-image'>
        <Image src={spaceship.imageUrl} alt={spaceship.name} fill />
      </div>
      <p><strong>Classe:</strong> {spaceship.category}</p>
      <p><strong>Modelo:</strong> {spaceship.model}</p>
      <p>{spaceship.description}</p>

      <div className='button-group'>
        <Link href="/spaceships" className='btn'>Voltar para Espaçonaves</Link>

        <div className='button-group'>
          {spaceship.id > 1 &&
            <Link href={`/spaceships/${spaceship.id - 1}`} className='btn'>Anterior</Link>
          }
          {spaceship.id < spaceships.length &&
            <Link href={`/spaceships/${spaceship.id + 1}`} className='btn'>Próximo</Link>
          }
        </div>
      </div>
    </>
  )
}