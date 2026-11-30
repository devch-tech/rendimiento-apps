// npm install @tanstack/react-query
import { QueryClient, QueryClientProvider, useQuery } from "@tanstack/react-query";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,          // durante 1 min el dato se considera "fresco": no se vuelve a pedir
      refetchOnWindowFocus: false, // opcional: no repetir al volver a la pestaña
    },
  },
});

// Un solo hook para el dato → misma "queryKey" = misma petición compartida
function useUsuarioActual() {
  return useQuery({
    queryKey: ["me"],
    queryFn: ({ signal }) => fetch("/api/me", { signal }).then((r) => r.json()),
  });
}

function Header()  { const { data } = useUsuarioActual(); return <span>Hola, {data?.name}</span>; }
function Sidebar() { const { data } = useUsuarioActual(); return <img src={data?.avatar} alt="" />; }
function Perfil()  { const { data, isLoading } = useUsuarioActual(); return isLoading ? "…" : data.email; }

// Los 3 componentes usan /api/me → en Network verás UNA sola petición
export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Header />
      <Sidebar />
      <Perfil />
    </QueryClientProvider>
  );
}
