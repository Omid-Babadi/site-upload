export default function NotAuthorized() {
  return (
    <div className="p-10 text-center">
      <h1 className="text-3xl font-bold text-red-500">Access Denied</h1>
      <p className="mt-2">You do not have permission to view this page.</p>
    </div>
  );
}
