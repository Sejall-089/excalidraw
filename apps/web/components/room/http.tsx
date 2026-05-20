import axios from "axios";
import { BACKEND_URL } from "../../config";

export async function getExistingData(roomId: number) {
  const response = await axios.get(`${BACKEND_URL}/get-chats/${roomId}`);
  const data = response.data.chats;

  const shapes = data.map((element: { message: string }) => {
    return JSON.parse(element.message);
  });

  return shapes;
}
