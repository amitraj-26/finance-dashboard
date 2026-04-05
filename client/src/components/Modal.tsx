export default function Modal({ children, onClose }: any) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">
      <div className="bg-white p-6 rounded-xl w-96 shadow-xl">
        <button onClick={onClose} className="float-right mb-2">❌</button>
        {children}
      </div>
    </div>
  );
}