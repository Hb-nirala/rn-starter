import {
  collection,
  getDocs,
  DocumentData,
  QueryDocumentSnapshot,
  addDoc,
  updateDoc,
  doc,
  deleteDoc,
  writeBatch,
} from 'firebase/firestore';
import { db } from '../config/Firebase';

export interface Product {
  id: string;
  [key: string]: any;
}

export async function getProducts(): Promise<Product[]> {
  try {
    const productsCollection = collection(db, 'products');
    const snapshot = await getDocs(productsCollection);

    if (snapshot.empty) {
      console.log('No products found');
      return [];
    }

    const products: Product[] = [];
    snapshot.forEach((doc: QueryDocumentSnapshot<DocumentData>) => {
      products.push({
        id: doc.id,
        ...doc.data(),
      });
    });

    return products;
  } catch (error) {
    console.error('Error fetching products:', error);
    throw error;
  }
}

export async function addProduct(product: Product) {
  try {
    const productsCollection = collection(db, 'products');
    const docRef = await addDoc(productsCollection, product);
    return docRef.id;
  } catch (error) {
    console.error('Error adding product:', error);
    throw error;
  }
}

export async function updateProduct(id: string, data: Partial<Product>) {
  try {
    const productRef = doc(db, 'products', id);
    await updateDoc(productRef, data);
    return true;
  } catch (error) {
    console.error('Error updating product:', error);
    throw error;
  }
}

export async function deleteProduct(id: string) {
  try {
    const productRef = doc(db, 'products', id);
    await deleteDoc(productRef);
    return true;
  } catch (error) {
    console.error('Error deleting product:', error);
    throw error;
  }
}

export async function addAllProducts(productsArray: any[]) {
  if (productsArray.length === 0) {
    console.log('No products to add');
    return;
  }
  try {
    const batch = writeBatch(db);
    const productsRef = collection(db, 'products');

    productsArray.forEach(item => {
      const newDocRef = doc(productsRef); // auto ID
      batch.set(newDocRef, item);
    });

    await batch.commit();
    console.log('All products added successfully!');
  } catch (error) {
    console.error('Error adding products batch:', error);
    throw error;
  }
}
