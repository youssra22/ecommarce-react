const styles = {
  error: "bg-red-50 text-red-700",
  success: "bg-primary-50 text-primary-700",
};

export default function Alert({ type = "error", children }) {
  return (
    <p
      role={type === "error" ? "alert" : "status"}
      className={`rounded-xl px-4 py-3 text-sm ${styles[type]}`}
    >
      {children}
    </p>
  );
}
