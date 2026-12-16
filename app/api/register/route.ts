import { registerSchema } from "@/lib/validations/auth";
import prisma from "@/lib/prisma";
import * as argon2 from "argon2";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const result = registerSchema.safeParse(body);

    if (!result.success) {
      return Response.json(
        {
          message: "Validation failed",
          errors: result.error.issues,
        },
        {
          status: 400,
        },
      );
    }

    const { name, email, password } = result.data;

    const existingUser = await prisma.user.findUnique({
      where: { email },
    });

    if (existingUser) {
      return Response.json(
        { message: "Email already exists" },
        { status: 409 },
      );
    }

    const passwordHash = await argon2.hash(password);
    const user = await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
    });

    return Response.json(
      {
        message: "User registered successfully",
        user,
      },
      {
        status: 201,
      },
    );
  } catch (error) {
    return Response.json(
      { message: "Unable to process request" },
      {
        status: 500,
      },
    );
  }
}
