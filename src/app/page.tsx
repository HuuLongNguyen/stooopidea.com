// Server Component — prevents static pre-rendering so the Supabase client
// is only instantiated at runtime (when env vars are available).
export const dynamic = "force-dynamic";

import Dashboard from "@/components/Dashboard";

export default function Page() {
  return <Dashboard />;
}
