import { PersonaProvider } from "@/components/PersonaProvider";
import { PersonaModal } from "@/components/PersonaModal";
import { Nav } from "@/components/Nav";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <PersonaProvider>
      <div className="min-h-full bg-paper">
        <Nav />
        <PersonaModal />
        <main>{children}</main>
      </div>
    </PersonaProvider>
  );
}
