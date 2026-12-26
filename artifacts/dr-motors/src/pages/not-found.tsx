import { Link } from 'wouter';
import { AlertCircle, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <main id="conteudo" className="flex w-full items-center justify-center px-4 py-24">
      <div className="w-full max-w-md text-center">
        <AlertCircle className="mx-auto mb-4 h-10 w-10 text-red-600" aria-hidden="true" />
        <h1 className="text-2xl font-bold">Página não encontrada</h1>
        <p className="mt-3 text-sm text-neutral-600">
          Esse endereço não existe ou o modelo saiu do catálogo.
        </p>
        <Link href="/#catalogo"
          className="mt-6 inline-flex min-h-11 items-center gap-2 bg-neutral-900 px-5 text-sm font-bold text-white no-underline">
          <ArrowLeft size={16} aria-hidden="true" /> Ver o catálogo de modelos
        </Link>
      </div>
    </main>
  );
}
