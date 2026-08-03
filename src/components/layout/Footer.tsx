export function Footer() {
  const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER;

  return (
    <footer className="border-t border-muted/20">
      <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-8 text-sm text-secondary">
        <p className="font-heading text-lg text-text">JD Perfumería</p>
        <p>Decants originales. Consultas y pedidos por WhatsApp.</p>
        {whatsappNumber && (
          <a
            href={`https://wa.me/${whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-fit text-primary hover:underline"
          >
            Escribinos por WhatsApp
          </a>
        )}
        <p className="mt-4 text-xs text-muted">
          © {new Date().getFullYear()} JD Perfumería. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
