import {Inngest} from "inngest";
import { connectDB } from "./db.js";
import User from "../models/user.model.js";
import { sync } from "framer-motion";
import { del } from "framer-motion/client";

export const inngest = new Inngest({
   id:"Codifyy-prep"
});
const syncUser=inngest.createFunction(
    {id:"Sync User "},
    {event:"clerk/user.created"},
    async({event})=>{
        await connectDB();
        const {id,email_addresses,first_name,last_name,image_url}=event.data
        const newUser={
            clerkId:id,
            email:email_addresses[0]?.email_address,
            name:`${first_name || ""} ${last_name || ""}`,
            profileImage:image_url
        }
        await User.create(newUser);
});

const deleteUserFromDB=inngest.createFunction(
    { id: "delete-user-from-db" },
  { event: "clerk/user.deleted" },
  async ({ event }) => {
    await connectDB();

    const { id } = event.data;
    await User.deleteOne({ clerkId: id });

  }
);
export const functions=[syncUser,deleteUserFromDB];

