import axios from "axios";
import { z } from "zod";

const EmailSchema = z
  .string()
  .email({ message: "Please enter a valid email address" });

type SubscribeRequestBody = {
  email: string;
  coordinates?: {
    latitude: number;
    longitude: number;
  };
};

type MailchimpErrorResponse = {
  title?: string;
  detail?: string;
  errors?: Array<{
    field?: string;
    message?: string;
  }>;
};

type NominatimResponse = {
  address?: {
    city?: string;
    town?: string;
    village?: string;
    state?: string;
    country?: string;
    postcode?: string;
    country_code?: string;
  };
  display_name?: string;
};

type BigDataCloudResponse = {
  city?: string;
  countryName?: string;
  principalSubdivision?: string;
  postcode?: string;
};

type LocationData = {
  city: string;
  country: string;
  state?: string;
  zip?: string;
};

async function getZipFromNominatim(
  latitude: number,
  longitude: number
): Promise<string | null> {
  try {
    const response = await axios.get<NominatimResponse>(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
      {
        timeout: 3000,
        headers: {
          "User-Agent": "SurgePay-Landing-Page/1.0",
        },
      }
    );
    const address = response.data.address;
    if (address?.postcode) {
      return address.postcode;
    }
    return null;
  } catch {
    return null;
  }
}

async function getLocationFromBigDataCloud(
  latitude: number,
  longitude: number
): Promise<LocationData | null> {
  try {
    const response = await axios.get<BigDataCloudResponse>(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
      { timeout: 3000 }
    );
    if (response.data.city && response.data.countryName) {
      return {
        city: response.data.city,
        country: response.data.countryName,
        state: response.data.principalSubdivision || undefined,
        zip: response.data.postcode || undefined,
      };
    }
    return null;
  } catch {
    return null;
  }
}

async function getLocationFromCoordinates(
  latitude: number,
  longitude: number
): Promise<LocationData | null> {
  const [bigDataCloudResult, zipFromNominatim] = await Promise.all([
    getLocationFromBigDataCloud(latitude, longitude),
    getZipFromNominatim(latitude, longitude),
  ]);
  if (bigDataCloudResult) {
    return {
      ...bigDataCloudResult,
      zip: zipFromNominatim || bigDataCloudResult.zip || undefined,
    };
  }
  return null;
}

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

  let locationData: LocationData | null = null;

  if (body.coordinates) {
    locationData = await getLocationFromCoordinates(
      body.coordinates.latitude,
      body.coordinates.longitude
    );
  }

  const url = `https://${API_SERVER}.api.mailchimp.com/3.0/lists/${AUDIENCE_ID}/members`;

  const data: {
    email_address: string;
    status: string;
    merge_fields?: {
      ADDRESS?: {
        addr1: string;
        city: string;
        state: string;
        zip: string;
        country: string;
      };
    };
  } = {
    email_address: emailValidation.data,
    status: "subscribed",
  };

  if (locationData) {
    data.merge_fields = {
      ADDRESS: {
        addr1: "Not Provided",
        city: locationData.city || "",
        state: locationData.state || "",
        zip: locationData.zip || "00000000",
        country: locationData.country || "",
      },
    };
  }

  const options = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `api_key ${API_KEY}`,
    },
  };

  try {
    const response = await axios.post(url, data, options);
    if (response.status === 200 || response.status === 201) {
      console.log(
        "Mailchimp response merge_fields:",
        response.data.merge_fields
      );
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
      const statusCode = error.response?.status;
      console.error(
        `Status: ${statusCode}`,
        errorResponse?.title,
        errorResponse?.detail,
        errorResponse?.errors
      );

      if (statusCode === 400) {
        if (errorResponse?.title === "Member Exists") {
          return Response.json(
            {
              error: "Uh oh, it looks like this email's already subscribed🧐",
            },
            { status: 400 }
          );
        }
        if (errorResponse?.errors && errorResponse.errors.length > 0) {
          const mergeFieldError = errorResponse.errors.find((err) =>
            err.field?.includes("merge_fields")
          );
          if (mergeFieldError) {
            console.error(
              "Merge field error:",
              mergeFieldError.field,
              mergeFieldError.message
            );
          }
        }
        if (errorResponse?.detail) {
          return Response.json(
            {
              error: errorResponse.detail,
            },
            { status: 400 }
          );
        }
        if (errorResponse?.title) {
          return Response.json(
            {
              error: errorResponse.title,
            },
            { status: 400 }
          );
        }
        return Response.json(
          {
            error: "Invalid email address. Please enter a valid email.",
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
