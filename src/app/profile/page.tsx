import { auth } from "@/services/auth";

export default async function ProfilePage() {
  const session = await auth();

  if (!session) return <p>Please login</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Profile</h1>
      <p>Name: {session.user?.name}</p>
      <p>Email: {session.user?.email}</p>
    </div>
  );
}
