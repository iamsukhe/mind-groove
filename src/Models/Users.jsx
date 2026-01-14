import {
  doc,
  setDoc,
  updateDoc,
  getDoc,
  collection,
  getDocs,
} from "firebase/firestore";
import { db } from "../firebase";

export default class User {
  constructor(
    userId,
    name,
    ageGroup,
    coins = 0,
    emotion,
    emotionDate,
    purchaseItems = null,
    routine,
    selectedAvatar,
    avatarCustomization
  ) {
    this.userId = userId;
    this.name = name;
    this.ageGroup = ageGroup;
    this.coins = coins;
    this.emotion = emotion;
    this.emotionDate = emotionDate;
    this.purchaseItems = purchaseItems || {
      room1: true,
      room2: false,
      sam: true,
      tony: false,
      luna: false,
      pet1: false,
      pet2: false,
      car: false,
    };
    this.routine = routine || null;
    this.selectedAvatar = selectedAvatar || "sam";
    this.avatarCustomization = avatarCustomization || {
      sam: {
        hairColor: null,
        shirtColor: null,
        pantsColor: null,
      },
      tony: {
        hatColor: null,
      },
      lily: {
        hatColor: null,
      },
    };
  }

  // Create or overwrite user
  async create() {
    try {
      const userRef = doc(db, "users", this.userId);
      await setDoc(userRef, {
        userId: this.userId,
        name: this.name,
        ageGroup: this.ageGroup,
        coins: this.coins,
        emotion: this.emotion,
        emotionDate: this.emotionDate,
        purchaseItems: this.purchaseItems,
      });
    } catch (error) {
      console.error("❌ Error creating user:", error);
    }
  }

  // Update specific fields (e.g., coins, name, or purchaseItems.room2)
  async update(fields) {
    try {
      const userRef = doc(db, "users", this.userId);
      await updateDoc(userRef, fields);
    } catch (error) {
      console.error("❌ Error updating user:", error);
    }
  }

  // Fetch a single user by ID
  static async fetch(userId) {
    try {
      const userRef = doc(db, "users", userId);
      const userDoc = await getDoc(userRef);
      if (userDoc.exists()) {
        return userDoc.data();
      } else {
        console.warn("⚠️ No such user");
        return null;
      }
    } catch (error) {
      console.error("❌ Error fetching user:", error);
    }
  }

  // Fetch all users
  static async fetchAll() {
    try {
      const usersCol = collection(db, "users");
      const snapshot = await getDocs(usersCol);
      return snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
    } catch (error) {
      console.error("❌ Error fetching all users:", error);
      return [];
    }
  }
}
