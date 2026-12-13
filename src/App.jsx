import AppLayout from "@/layouts/AppLayout.jsx";
import { AppProviders } from "@/store/AppProviders.jsx";

export default function App() {
  return (
    <AppProviders>
      <AppLayout />
    </AppProviders>
  );
}
