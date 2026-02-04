export default function LogsPage() {
  const logs = [
    {
      username: "User 3",
      email: "user3@example.com",
      oldCode: "TPE4",
      newCode: "TPE1",
      date: new Date(2026, 0, 5, 14, 30),
    },
    {
      username: "User 2",
      email: "user2@example.com",
      oldCode: "TPE2",
      newCode: "TPE4",
      date: new Date(2026, 0, 5, 12, 15),
    },
    {
      username: "User 1",
      email: "user1@example.com",
      oldCode: "TPE1",
      newCode: "TPE2",
      date: new Date(2026, 0, 5, 10, 45),
    },
  ];

  return (
    <>
      {/* DESKTOP VIEW */}
      <div className="hidden lg:block h-full bg-zinc-900">
        <div className="fixed bottom-0 left-0 w-full h-[85vh] lg:h-[80vh] flex flex-col px-16 py-8 gap-8 bg-white rounded-t-4xl">
          <h2 className="text-2xl font-bold text-center">Historique des modifications d'association</h2>
          <table className="min-w-full rounded-xl overflow-hidden">
            <thead>
              <tr>
                <th className="py-2 px-4 text-left bg-[#DBAE06] border-b border-zinc-900">Utilisateur</th>
                <th className="py-2 px-4 text-left bg-[#DBAE06] border-b border-zinc-900">Ancien code</th>
                <th className="py-2 px-4 text-left bg-[#DBAE06] border-b border-zinc-900">Nouvel code</th>
                <th className="py-2 px-4 text-left bg-[#DBAE06] border-b border-zinc-900">Date de modification</th>
              </tr>
            </thead>
            {/* ⚠️ Don't forget to replace the values of the table with dynamic data */}
            <tbody>
              {logs.map(({ username, email, oldCode, newCode, date }) => (
                <tr key={crypto.randomUUID()}>
                  <td className="py-2 px-4 bg-zinc-50 border-t border-zinc-300">
                    <div>{username}</div>
                    <div className="text-sm text-gray-500">{email}</div>
                  </td>
                  <td className="py-2 px-4 bg-zinc-50 border-t border-zinc-300">{oldCode}</td>
                  <td className="py-2 px-4 bg-zinc-50 border-t border-zinc-300">{newCode}</td>
                  <td className="py-2 px-4 bg-zinc-50 border-t border-zinc-300">{date.toLocaleString("fr-FR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* TERMINAL VIEW */}
      <div className="lg:hidden h-full bg-zinc-900">
        <div className="fixed bottom-0 left-0 w-full h-[85vh] flex flex-col p-16 gap-8 bg-white rounded-t-4xl">
          <h2 className="text-3xl font-bold text-center">Historique des modifications d'association</h2>
          <table className="min-w-full rounded-xl overflow-hidden">
            <thead>
              <tr>
                <th className="p-4 text-left text-xl bg-[#DBAE06] border-b border-zinc-900">Utilisateur</th>
                <th className="p-4 text-left text-xl bg-[#DBAE06] border-b border-zinc-900">Ancien code</th>
                <th className="p-4 text-left text-xl bg-[#DBAE06] border-b border-zinc-900">Nouvel code</th>
                <th className="p-4 text-left text-xl bg-[#DBAE06] border-b border-zinc-900">Date de modification</th>
              </tr>
            </thead>
            <tbody>
              {logs.map(({ username, email, oldCode, newCode, date }) => (
                <tr key={crypto.randomUUID()}>
                  <td className="p-4 text-xl bg-zinc-50 border-t border-zinc-300">
                    <div>{username}</div>
                    <div className="text-gray-500">{email}</div>
                  </td>
                  <td className="p-4 text-xl bg-zinc-50 border-t border-zinc-300">{oldCode}</td>
                  <td className="p-4 text-xl bg-zinc-50 border-t border-zinc-300">{newCode}</td>
                  <td className="p-4 text-xl bg-zinc-50 border-t border-zinc-300">{date.toLocaleString("fr-FR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
