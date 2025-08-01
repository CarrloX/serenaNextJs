import { CreditosLink } from "@/components/ui/creditos-link";

function CreditosRedirectButton() {
  return <CreditosLink />;
}

export function Footer() {
  const currentYear = new Date().getFullYear();
  return (
    <footer className="bg-card border-t">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center text-muted-foreground text-sm">
        <p>
          &copy; {currentYear} Serena. Todos los derechos reservados. |
          <CreditosRedirectButton />
        </p>
        <p className="mt-1">Hecho con cuidado para tu belleza natural.</p>
      </div>
    </footer>
  );
}
