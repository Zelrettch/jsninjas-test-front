import { uploadHeroImage } from "../api/backend";
import toast from "react-hot-toast";
export async function uploadImages(id, images) {
  const uploadPromises = images.map(async (image) => {
    try {
      await uploadHeroImage(id, image.file);
    } catch (error) {
      toast.error(`Failed to upload image: ${image.file.name}`);
    }
  });
  await Promise.all(uploadPromises);
}
