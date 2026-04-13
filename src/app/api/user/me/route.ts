import { auth } from "@/auth";
import myCache from "@/lib/cache";
import connectDB from "@/lib/db";
import userModel, { IUser } from "@/models/user.models";

export const GET = async () => {
  try {
    const session = await auth();
    console.log(session)
    console.log("chala chala")
    const userId = session?.user?.id?.toString();
    console.log(userId);

    if (!userId) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    let user: IUser | null | undefined = myCache.get(userId as string);

    if (!user) {
      await connectDB();

      user = await userModel
        .findOne({ _id: userId })
        .select("-password");

      if (!user) {
        return Response.json(
          { error: "User not found" },
          { status: 400 }
        );
      }

      myCache.set(userId as string, user, 60);
    }

    return Response.json({ user }, { status: 200 });

  } catch (error) {
    console.log("ERROR:", error);
    return Response.json(
      { error: "Internal server error in getUserDetail" },
      { status: 500 }
    );
  }
};