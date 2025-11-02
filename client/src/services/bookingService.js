import { collection, addDoc, getDocs, query, where, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';

const BOOKINGS_COLLECTION = 'bookings';

export const createBooking = async (bookingData) => {
  try {
    const bookingWithTimestamp = {
      ...bookingData,
      createdAt: serverTimestamp(),
      status: 'confirmed', // or 'pending', 'cancelled'
    };
    
    const docRef = await addDoc(collection(db, BOOKINGS_COLLECTION), bookingWithTimestamp);
    return { id: docRef.id, ...bookingWithTimestamp };
  } catch (error) {
    console.error('Error creating booking:', error);
    throw error;
  }
};

export const getUserBookings = async (userId) => {
  try {
    const q = query(
      collection(db, BOOKINGS_COLLECTION),
      where('userId', '==', userId)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching user bookings:', error);
    throw error;
  }
};

export const getRestaurantBookings = async (restaurantId) => {
  try {
    const q = query(
      collection(db, BOOKINGS_COLLECTION),
      where('restaurantId', '==', restaurantId)
    );
    
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
  } catch (error) {
    console.error('Error fetching restaurant bookings:', error);
    throw error;
  }
};
