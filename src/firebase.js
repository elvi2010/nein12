import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAiDZLLiYwAhkCdBhChFGyIqAvCDExqntg",
  authDomain: "gamemarket-d732b.firebaseapp.com",
  projectId: "gamemarket-d732b",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);