import { storage } from "@/utils/firebase-config";
import { getDownloadURL, ref, uploadBytes } from "firebase/storage";
import { v4 } from "uuid";

class FirebaseService {
  async uploadFiles(file: File) {
    let downloadUrl: string | null = null;
    try {
      const storageRef = ref(storage, `uploads/${file.name}`);
      const fileSnapshot = await uploadBytes(storageRef, file);
      downloadUrl = await getDownloadURL(fileSnapshot.ref);
    } catch (error) {
      console.log(error);
    } finally {
      return downloadUrl;
    }
  }
}

export default new FirebaseService() as FirebaseService;
