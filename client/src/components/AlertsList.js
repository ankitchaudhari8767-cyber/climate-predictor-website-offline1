// export default function AlertsList({ alerts }) {
//   return (
//     <div className="bg-white p-4 rounded shadow">
//       <h2 className="text-xl font-semibold mb-2">⚠️ Real-time Alerts</h2>
//       <ul>
//         {alerts.map((a, i) => (
//           <li key={i} className="p-2 border-b">{a.message}</li>
//         ))}
//       </ul>
//     </div>
//   );
// }
export default function AlertsList({ alerts }) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">
      <h2 className="text-2xl font-semibold mb-4">⚠️ Real-time Alerts</h2>
      <ul className="space-y-2">
        {alerts.map((a, i) => (
          <li
            key={i}
            className="p-3 rounded-lg bg-yellow-50 border-l-4 border-yellow-500 shadow-sm"
          >
            {a.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
