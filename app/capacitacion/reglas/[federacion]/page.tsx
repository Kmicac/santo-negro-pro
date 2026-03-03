import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

type Props = {
  params: Promise<{ federacion: string }>
}

export default async function ReglaDetallePlaceholderPage({ params }: Props) {
  const { federacion } = await params
  const title = federacion.toUpperCase()

  return (
    <div className="flex min-h-screen flex-col bg-[#050506] text-zinc-100">
      <Navbar />

      <main className="relative flex-1 pt-28">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.16)_1px,_transparent_0)] bg-[length:18px_18px] opacity-25" />
        <div className="relative z-10 mx-auto flex min-h-[75svh] w-full max-w-4xl items-center justify-center px-4 text-center">
          <div className="rounded-2xl border border-zinc-800 bg-zinc-900/85 p-8">
            <h1 className="text-3xl font-semibold text-zinc-50 sm:text-4xl">{title}</h1>
            <p className="mt-4 text-zinc-300">Esta pagina de reglas se publicara en la siguiente etapa.</p>
            <Link
              href="/capacitacion/reglas#reglas"
              className="mt-6 inline-flex rounded-full border border-zinc-700 bg-zinc-950 px-4 py-2 text-sm text-zinc-200 hover:bg-zinc-900"
            >
              Volver a Reglas
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
