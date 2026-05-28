export default function Notification({ message, type = "success", onClose }) {
  if (!message) return null;

  const bgColor =
    type === "success"
      ? "bg-green-500"
      : type === "error"
      ? "bg-red-500"
      : "bg-gray-500";

  return (
    <div
      className={`fixed top-4 right-4 px-4 py-2 rounded text-white ${bgColor} shadow-lg`}
    >
      <span>{message}</span>
      <button
        onClick={onClose}
        className="ml-2 font-bold"
      >
        ×
      </button>
    </div>
  );
}