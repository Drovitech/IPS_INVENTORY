import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import api from '../../api/apiClient';

export default function ProductForm({ defaultValues = null, onSaved }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: { name: '', stock: 0, minStock: 0, expiry: '' }
  });

  useEffect(() => {
    if (defaultValues) reset(defaultValues);
    else reset({ name: '', stock: 0, minStock: 0, expiry: '' });
  }, [defaultValues, reset]);

  const onSubmit = async (data) => {
    if (defaultValues && defaultValues.id) {
      await api.put(`/products/${defaultValues.id}`, data);
    } else {
      await api.post('/products', data);
    }
    if (onSaved) onSaved();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-3 w-96">
      <h3 className="font-semibold">{defaultValues ? 'Editar producto' : 'Nuevo producto'}</h3>
      <input {...register('name')} placeholder="Nombre" className="w-full p-2 border rounded" />
      <input type="number" {...register('stock')} placeholder="Stock" className="w-full p-2 border rounded" />
      <input type="number" {...register('minStock')} placeholder="Stock mínimo" className="w-full p-2 border rounded" />
      <input type="date" {...register('expiry')} className="w-full p-2 border rounded" />
      <div className="flex justify-end gap-2">
        <button type="button" onClick={() => onSaved && onSaved()} className="px-3 py-2 rounded border">Cancelar</button>
        <button type="submit" className="px-3 py-2 rounded bg-primary text-white">Guardar</button>
      </div>
    </form>
  );
}
