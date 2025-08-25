"use client";

import axios from "axios";
import { baseUrl } from "../config";

// doesn't need token:
export const Users = {
  usersList: async () => await axios.get(`${baseUrl}/users`),
};
