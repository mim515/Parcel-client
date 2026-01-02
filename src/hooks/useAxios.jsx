import axios from "axios"
import {backend_url} from "../Constants.js"

const axiosInstance = axios.create({
  baseURL: `${backend_url}`
})

export default function useAxios() {
  return axiosInstance;
}
