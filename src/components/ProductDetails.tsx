import { Form, useNavigate, type ActionFunctionArgs, redirect, useFetcher } from 'react-router-dom'
import type { Product } from "../types"
import { formatCurrency } from "../utils"
import { deleteProduct } from '../services/ProductService'

type ProductDetailsProps = {
    product: Product
}


export async function action({params} : ActionFunctionArgs) {
    if(params.id !== undefined) {
        await deleteProduct(+params.id)
        return redirect('/')
    }

}

export default function ProductDetails({product} : ProductDetailsProps) {
  
    const fetcher = useFetcher()
    const navigate = useNavigate()
    const isAvailable = product.availability
  
    return (
      <>
        <tr className="block md:hidden mb-3">
          <td className="block p-0">
            <div className="bg-white border border-gray-200 rounded-xl p-4">
              <div className="flex justify-between items-start mb-3">
                <span className="text-base font-medium text-gray-800">{product.name}</span>
                <span className="text-lg font-semibold text-gray-900">{formatCurrency(product.price)}</span>
              </div>
              <div className="flex justify-between items-center mb-4">
                <span className="text-sm text-gray-500">Disponibilidad</span>
                <fetcher.Form method="POST">
                  <button
                    type="submit"
                    name="id"
                    value={product.id}
                    className={`${isAvailable ? 'text-black border-black-100' : 'text-red-600 border-red-600'} rounded-lg p-2 text-xs uppercase font-bold w-full border hover:cursor-pointer`}
                  >
                    {isAvailable ? 'Disponible' : 'No disponible'}
                  </button>
                </fetcher.Form>
              </div>
              <div className="flex gap-2 pt-3 border-t border-gray-100">
                <button
                  onClick={() => navigate(`/productos/${product.id}/editar`)}
                  className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg py-2 uppercase font-bold text-xs"
                >
                  Editar
                </button>
                <Form
                  className="flex-1"
                  method="POST"
                  action={`productos/${product.id}/eliminar`}
                  onSubmit={(e) => { if (!confirm('¿Eliminar?')) e.preventDefault() }}
                >
                  <input
                    type="submit"
                    value="Eliminar"
                    className="bg-red-600 hover:bg-red-500 text-white rounded-lg w-full py-2 uppercase font-bold text-xs text-center cursor-pointer"
                  />
                </Form>
              </div>
            </div>
          </td>
        </tr>

        <tr className="hidden md:table-row border-b">
          <td className="p-3 text-lg text-gray-800">{product.name}</td>
          <td className="p-3 text-lg text-gray-800">{formatCurrency(product.price)}</td>
          <td className="p-3 text-lg text-gray-800">
            <fetcher.Form method="POST">
              <button
                type="submit"
                name="id"
                value={product.id}
                className={`${isAvailable ? 'text-black border-black-100' : 'text-red-600 border-red-600'} rounded-lg p-2 text-xs uppercase font-bold w-full border hover:cursor-pointer`}
              >
                {isAvailable ? 'Disponible' : 'No disponible'}
              </button>
            </fetcher.Form>
          </td>
          <td className="p-3 text-lg text-gray-800">
            <div className="flex gap-2 items-center">
              <button
                onClick={() => navigate(`/productos/${product.id}/editar`)}
                className="bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg w-full p-2 uppercase font-bold text-xs"
              >
                Editar
              </button>
              <Form
                className="w-full"
                method="POST"
                action={`productos/${product.id}/eliminar`}
                onSubmit={(e) => { if (!confirm('¿Eliminar?')) e.preventDefault() }}
              >
                <input
                  type="submit"
                  value="Eliminar"
                  className="bg-red-600 hover:bg-red-500 text-white rounded-lg w-full p-2 uppercase font-bold text-xs text-center cursor-pointer"
                />
              </Form>
            </div>
          </td>
        </tr>
  </>

  )
}
