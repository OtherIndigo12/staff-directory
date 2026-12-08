import UserList from "@/components/UserList";

export default function Home() {
  return (
    <main>
      <h1 className="text-center mt-15 mb-15 font-bold text-3xl text-yellow-300">Staff Directory</h1>
      <UserList />
    </main>
  );
}
