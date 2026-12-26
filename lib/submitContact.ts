import { addDoc, collection, Timestamp } from "firebase/firestore";
import { db } from "./firebase";

type Contact = {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
};

export function submitContact(contact: Contact) {
  return addDoc(collection(db, "contact-form"), {
    ...contact,
    createdAt: Timestamp.now(),
  });
}
