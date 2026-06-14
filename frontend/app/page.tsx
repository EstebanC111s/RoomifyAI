import ImageUploader from "../components/ImageUploader";

export default function Home() {
  return (
    <main className="min-h-screen bg-zinc-100 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-6xl space-y-10">
        <section className="overflow-hidden rounded-[2rem] border border-zinc-200 bg-white shadow-sm">
          <div className="grid gap-10 px-6 py-10 sm:px-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-12 lg:py-14">
            <div className="space-y-6">
              <div className="inline-flex rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-medium uppercase tracking-[0.22em] text-zinc-500">
                Roomify AI
              </div>

              <div className="space-y-4">
                <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl lg:text-6xl">
                  Transform a room with a clear and elegant design proposal
                </h1>
                <p className="max-w-2xl text-base leading-8 text-zinc-600 sm:text-lg">
                  Upload a real photo of your space and get an interior design
                  proposal with a summary, color palette, and actionable
                  recommendations powered by AI.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 text-sm text-zinc-600">
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2">
                  Visual room analysis
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2">
                  Style-based recommendations
                </span>
                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-4 py-2">
                  Results in seconds
                </span>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <div className="rounded-3xl border border-zinc-200 bg-zinc-50 p-5">
                <p className="text-sm font-medium text-zinc-500">
                  Input
                </p>
                <h2 className="mt-2 text-xl font-semibold text-zinc-950">
                  Room photo
                </h2>
                <p className="mt-2 text-sm leading-7 text-zinc-600">
                  Use a real, well-lit image where most of the room is clearly
                  visible.
                </p>
              </div>

              <div className="rounded-3xl border border-zinc-200 bg-zinc-950 p-5 text-white">
                <p className="text-sm font-medium text-zinc-300">
                  Output
                </p>
                <h2 className="mt-2 text-xl font-semibold">
                  Design concept
                </h2>
                <p className="mt-2 text-sm leading-7 text-zinc-300">
                  Receive a redesign idea with a practical and coherent approach
                  based on the style you choose.
                </p>
              </div>
            </div>
          </div>
        </section>

        <ImageUploader />
      </div>
    </main>
  );
}