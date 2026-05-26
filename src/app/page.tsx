const VENTURE_NAME = process.env.VENTURE_NAME ?? "Venture Template";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">
          Hello from {VENTURE_NAME}
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          LVSR D3 Venture Studio
        </p>
      </div>
    </main>
  );
}
