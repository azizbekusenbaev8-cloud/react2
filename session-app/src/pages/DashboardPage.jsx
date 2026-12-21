import useAuthStore from '../store/authStore';

export default function DashboardPage() {
  const { user, logout } = useAuthStore();

  return (
    <div>
      <h2>Добро пожаловать, {user?.email}</h2>
      <button onClick={logout}>Выйти</button>
    </div>
  );
}