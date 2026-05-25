import { db } from "./firebase";
import { collection, addDoc } from "firebase/firestore";

interface User {
  email: string;
  phoneNumber: string;
  password: string;
}

export const saveUserDetails = async (user: User) => {
  try {
    await addDoc(collection(db, "users"), {
      email: user.email,
      phoneNumber: user.phoneNumber,
      password: user.password,
      createdAt: new Date(),
    });
  } catch (error) {
    console.error("Error saving data:", error);
  }
};
