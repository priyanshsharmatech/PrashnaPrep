import axios from "axios";
import { BASE_URL, API_PATHS } from "../utils/apiPaths";

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const res = await axios.post(
    BASE_URL + API_PATHS.IMAGE.UPLOAD_IMAGE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return res.data; // Should return { imageUrl: "uploaded/path.jpg" }
};
