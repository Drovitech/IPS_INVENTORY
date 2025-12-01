import { createContext, useContext, useReducer } from 'react';
import api from '../../api/apiClient';

const InventoryState = createContext();
const InventoryDispatch = createContext();

const initialState = { products: [], loading: false };

function reducer(state, action) {
  switch (action.type) {
    case 'SET_PRODUCTS':
      return { ...state, products: action.payload };
    case 'SET_LOADING':
      return { ...state, loading: action.payload };
    default:
      return state;
  }
}

export function InventoryProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // helper to fetch products
  const loadProducts = async () => {
    dispatch({ type: 'SET_LOADING', payload: true });
    try {
      const res = await api.get('/products');
      dispatch({ type: 'SET_PRODUCTS', payload: res.data || [] });
    } catch (e) {
      console.error(e);
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false });
    }
  };

  return (
    <InventoryState.Provider value={state}>
      <InventoryDispatch.Provider value={{ dispatch, loadProducts }}>
        {children}
      </InventoryDispatch.Provider>
    </InventoryState.Provider>
  );
}

export const useInventoryState = () => useContext(InventoryState);
export const useInventoryActions = () => useContext(InventoryDispatch);
