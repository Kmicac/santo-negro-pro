import Image from "next/image"
import { Navbar } from "@/components/navbar"
import { SmoothScroll } from "@/components/smooth-scroll"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { SNPLogo } from "@/components/snp-logo"
import { Footer } from "@/components/footer"

type Event = {
  id: string
  title: string
  location: string
  date: string
  image: string
}

const events: Event[] = [
  {
    id: "evento-01",
    title: "ADCC Open Buenos Aires",
    location: "Buenos Aires",
    date: "18 de Abril",
    image: "/events/capturas/evento-01.png",
  },
  {
    id: "evento-02",
    title: "AJP Tour Santiago de Chile",
    location: "Chile",
    date: "16 de Mayo 2026",
    image: "/events/capturas/evento-02.png",
  },
  {
    id: "evento-03",
    title: "ADCC Open Caracas",
    location: "Caracas",
    date: "27 de Junio",
    image: "/events/capturas/evento-03.png",
  },
  {
    id: "evento-04",
    title: "ADCC Open Santiago",
    location: "Santiago, Chile",
    date: "11 de Julio",
    image: "/events/capturas/evento-04.png",
  },
  {
    id: "evento-05",
    title: "Cordoba Santo Negro Series",
    location: "Argentina",
    date: "01 de Agosto 2026",
    image: "/events/capturas/evento-05.png",
  },
  {
    id: "evento-06",
    title: "ADCC Open Bogota",
    location: "Colombia",
    date: "08 de Agosto",
    image: "/events/capturas/evento-06.png",
  },
  {
    id: "evento-07",
    title: "AJP Tour Buenos Aires",
    location: "Argentina",
    date: "05 de Septiembre 2026",
    image: "/events/capturas/evento-07.png",
  },
  {
    id: "evento-08",
    title: "ADCC 2026 World Championship",
    location: "Krakow, Poland",
    date: "12 y 13 de Septiembre",
    image: "/events/capturas/evento-08.png",
  },
  {
    id: "evento-09",
    title: "ADCC Open Guayaquil",
    location: "Ecuador",
    date: "19 de Septiembre",
    image: "/events/capturas/evento-09.png",
  },
  {
    id: "evento-10",
    title: "ADCC Open Lima",
    location: "Peru",
    date: "25 de Octubre",
    image: "/events/capturas/evento-10.png",
  },
  {
    id: "evento-11",
    title: "Open Argentina GI / NOGI",
    location: "Argentina",
    date: "21 al 23 de Noviembre 2026",
    image: "/events/capturas/evento-11.png",
  },
  {
    id: "evento-12",
    title: "South American Championship",
    location: "Santiago de Chile",
    date: "12 de Diciembre 2026",
    image: "/events/capturas/evento-12.png",
  },
]

function EventCard({ event }: { event: Event }) {
  return (
    <Card className="group gap-0 overflow-hidden rounded-2xl border-zinc-800 bg-zinc-900 p-0 shadow-[0_18px_45px_rgba(0,0,0,0.6)] transition hover:-translate-y-1 hover:border-zinc-500">
      <div className="relative aspect-[3/4] w-full overflow-hidden">
        <Image
          src={event.image}
          alt={event.title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition duration-300 group-hover:scale-[1.02] group-hover:brightness-110"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/90 via-black/65 to-transparent" />

        <div className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/90 px-2.5 py-1 text-[10px] font-medium text-zinc-200">
          <SNPLogo className="h-3.5 w-3.5" variant="white" />
          Santo Negro Producciones
        </div>

        <div className="absolute inset-x-0 bottom-0 space-y-2 p-4">
          <p className="text-[11px] uppercase tracking-wide text-zinc-300">
            {event.location} | {event.date}
          </p>
          <h3 className="text-lg font-semibold leading-tight text-zinc-50">{event.title}</h3>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/35 bg-zinc-900/90 px-3 py-1 text-xs text-zinc-100">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
            </span>
            Inscripciones abiertas
          </div>

          <Button
            variant="outline"
            className="mt-2 inline-flex items-center justify-between rounded-full border-zinc-400/70 bg-zinc-900/90 px-4 py-1.5 text-xs font-medium text-zinc-100 hover:border-zinc-200 hover:bg-zinc-900"
            asChild
          >
            <a href={`/eventos/${event.id}`}>
              Ver detalles e inscribirme
              <span className="ml-2 text-[13px]">→</span>
            </a>
          </Button>
        </div>
      </div>
    </Card>
  )
}

export default function EventosPage() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#050506] text-zinc-100">
        <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle,_rgba(255,255,255,0.16)_1px,_transparent_0)] bg-[length:18px_18px] opacity-25" />

        <Navbar />

        <main className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-24 md:py-28">
          <section className="pt-10 text-center sm:pt-12">
            <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/70 px-4 py-1 text-xs font-medium text-zinc-400">
              Inscripciones
            </div>

            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl md:text-5xl">
              Proximos eventos
            </h1>

            <p className="mx-auto mt-4 max-w-xl text-sm text-zinc-400 sm:text-base">
              Elegi el torneo al que queres inscribirte. Todos los eventos oficiales se gestionan desde esta pagina.
            </p>
          </section>

          <section id="eventos" className="mt-2 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <EventCard key={event.id} event={event} />
            ))}
          </section>
        </main>

        <div className="relative z-10">
          <Footer />
        </div>
      </div>
    </SmoothScroll>
  )
}
