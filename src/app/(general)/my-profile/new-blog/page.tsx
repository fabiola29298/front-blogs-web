import { AuthGuard } from "@/src/components/auth/auth-guard";

export default function NewBlogPage() {
  return (
    <AuthGuard requireAuth={true}>
      <div className="min-h-screen" style={{ backgroundColor: "#1A1330" }}>
        NewBlogPage
        {/* TODO: Form para crear nuevo blog */}
      </div>
    </AuthGuard>
  );
}
