import Link from 'next/link';

export default function Home() {
  return (
    <>
      <h1>Conheça as Naves do Universo Star Wars</h1>
      <Link href="/spaceships" className='btn'>Ver Todas</Link>
    </>
  );
}
