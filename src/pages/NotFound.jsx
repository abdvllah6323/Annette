import { Btn } from '../ui'

export default function NotFound() {
  return (
    <section className="wrap py-20">
      <div className="glass mx-auto max-w-xl rounded-[28px] p-10 text-center">
        <p className="font-display text-7xl text-accent">404</p>
        <h1 className="mt-3 text-3xl">We couldn't find that page</h1>
        <p className="mb-6 mt-2 text-muted">It may have moved. Try the shop instead.</p>
        <Btn href="#shop">Go to the shop</Btn>
      </div>
    </section>
  )
}
