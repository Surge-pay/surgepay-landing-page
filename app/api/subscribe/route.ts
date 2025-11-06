import axios, { AxiosError } from "axios";
import { z } from "zod";

const EmailSchema = z
  .string()
  .email({ message: "Please enter a valid email address" });

type SubscribeRequestBody = {
  email: string;
};

type SubscribeResponse = {
  message?: string;
  error?: string;
};

type MailchimpErrorResponse = {
  title?: string;
  detail?: string;
};

export async function POST(req: Request): Promise<Response> {
  const body = (await req.json()) as SubscribeRequestBody;
  const emailValidation = EmailSchema.safeParse(body.email);

  if (!emailValidation.success) {
    return Response.json(
      { error: "Please enter a valid email address" },
      { status: 400 }
    );
  }

  const API_KEY = process.env.MAILCHIMP_API_KEY;
  const API_SERVER = process.env.MAILCHIMP_API_SERVER;
  const AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;

  if (!API_KEY || !API_SERVER || !AUDIENCE_ID) {
    return Response.json(
      {
        error: "Server configuration error. Please contact support.",
      },
      { status: 500 }
    );
  }

  const url = `https://${API_SERVER}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`;

  const data = {
    email_address: emailValidation.data,
    status: "subscribed",
  };

  const options = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `api_key ${API_KEY}`,
    },
  };

  try {
    const response = await axios.post(url, data, options);
    if (response.status === 200 || response.status === 201) {
      return Response.json(
        { message: "Awesome! You have successfully subscribed!" },
        { status: 201 }
      );
    }
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const errorResponse = error.response?.data as
        | MailchimpErrorResponse
        | undefined;
      console.error(
        `${error.response?.status}`,
        errorResponse?.title,
        errorResponse?.detail
      );

      if (errorResponse?.title === "Member Exists") {
        return Response.json(
          {
            error: "Uh oh, it looks like this email's already subscribed🧐",
          },
          { status: 400 }
        );
      }
    }

    return Response.json(
      {
        error:
          "Oops! There was an error subscribing you to the newsletter. Please try again later.",
      },
      { status: 500 }
    );
  }

  return Response.json(
    {
      error: "An unexpected error occurred. Please try again later.",
    },
    { status: 500 }
  );
}
