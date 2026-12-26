import { useEffect, useState } from 'react';
import { Download } from 'lucide-react';

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: string }>;
};

// Botão discreto de instalar: aparece só quando o navegador oferece
// (Android/PC). No iPhone, a instalação é pelo menu Compartilhar do Safari.
export function InstallApp() {
  const [promptEvent, setPromptEvent] = useState<BeforeInstallPromptEvent | null>(null);
  useEffect(() => {
    const handler = (e: Event) => { e.preventDefault(); setPromptEvent(e as BeforeInstallPromptEvent); };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);
  if (!promptEvent) return null;
  return (
    <button type="button" className="install-app"
      onClick={async () => { await promptEvent.prompt(); setPromptEvent(null); }}>
      <Download size={15} /> Instalar o catálogo
    </button>
  );
}
