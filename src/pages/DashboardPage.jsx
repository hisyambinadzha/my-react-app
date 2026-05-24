import MainLayout from "../layouts/MainLayout";

export default function DashboardPage({ logout }) {
  return (
    <MainLayout logout={logout}>
      <h1>Dashboard</h1>
      <div className="card">
        Your analytics and data appear here.
      </div>
    </MainLayout>
  );
}