import "./globals.css";

export const metadata = {
  title: "Agendamentos de Serviços",
  description: "Sistema simples de agendamento de serviços",
};

export default function RootLayout({ children }) {
  return (
    <html lang="pt-BR">
      <body>{children}</body>
    </html>
  );
}
