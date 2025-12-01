export default function ProductRow({ product, onEdit, onDelete }) {
  return (
    <tr className="border-t">
      <td className="p-2">{product.name}</td>
      <td className="p-2">{product.stock}</td>
      <td className="p-2">{product.minStock ?? '-'}</td>
      <td className="p-2">
        <div className="flex gap-2">
          <button onClick={onEdit} className="px-2 py-1 text-sm rounded hover:bg-gray-100">Editar</button>
          <button onClick={onDelete} className="px-2 py-1 text-sm rounded text-red-600 hover:bg-red-50">Eliminar</button>
        </div>
      </td>
    </tr>
  );
}
