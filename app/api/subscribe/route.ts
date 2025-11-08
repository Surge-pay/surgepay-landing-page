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

type IpApiResponse = {
  city?: string;
  regionName?: string;
  country?: string;
  zip?: string;
  status?: string;
  message?: string;
};

type IpApiCoResponse = {
  city?: string;
  region?: string;
  country_name?: string;
  postal?: string;
  error?: boolean;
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
    console.log("[getZipFromNominatim] Attempting to get zip from Nominatim:", {
      latitude,
      longitude,
    });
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
      console.log("[getZipFromNominatim] Success:", address.postcode);
      return address.postcode;
    }
    console.log("[getZipFromNominatim] No postcode found");
    return null;
  } catch (error) {
    console.error("[getZipFromNominatim] Error:", error);
    return null;
  }
}

async function getLocationFromBigDataCloud(
  latitude: number,
  longitude: number
): Promise<LocationData | null> {
  try {
    console.log("[getLocationFromBigDataCloud] Attempting to get location:", {
      latitude,
      longitude,
    });
    const response = await axios.get<BigDataCloudResponse>(
      `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=en`,
      { timeout: 3000 }
    );
    if (response.data.city && response.data.countryName) {
      const locationData = {
        city: response.data.city,
        country: response.data.countryName,
        state: response.data.principalSubdivision || undefined,
        zip: response.data.postcode || undefined,
      };
      console.log("[getLocationFromBigDataCloud] Success:", locationData);
      return locationData;
    }
    console.log("[getLocationFromBigDataCloud] Missing required fields");
    return null;
  } catch (error) {
    console.error("[getLocationFromBigDataCloud] Error:", error);
    return null;
  }
}

async function getLocationFromCoordinates(
  latitude: number,
  longitude: number
): Promise<LocationData | null> {
  console.log(
    "[getLocationFromCoordinates] Attempting to get location from coordinates:",
    { latitude, longitude }
  );
  const [bigDataCloudResult, zipFromNominatim] = await Promise.all([
    getLocationFromBigDataCloud(latitude, longitude),
    getZipFromNominatim(latitude, longitude),
  ]);
  if (bigDataCloudResult) {
    const result = {
      ...bigDataCloudResult,
      zip: zipFromNominatim || bigDataCloudResult.zip || undefined,
    };
    console.log("[getLocationFromCoordinates] Success:", result);
    return result;
  }
  console.log("[getLocationFromCoordinates] Failed to get location");
  return null;
}

function getClientIp(req: Request): string | null {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const ips = forwardedFor.split(",").map((ip) => ip.trim());
    const ip = ips[0] || null;
    if (ip && !isLocalhostIp(ip)) {
      console.log("[getClientIp] Found IP from x-forwarded-for:", ip);
      return ip;
    }
  }
  const realIp = req.headers.get("x-real-ip");
  if (realIp && !isLocalhostIp(realIp)) {
    console.log("[getClientIp] Found IP from x-real-ip:", realIp);
    return realIp;
  }
  const cfIp = req.headers.get("cf-connecting-ip");
  if (cfIp && !isLocalhostIp(cfIp)) {
    console.log("[getClientIp] Found IP from cf-connecting-ip:", cfIp);
    return cfIp;
  }
  console.log("[getClientIp] No valid IP found");
  return null;
}

function isLocalhostIp(ip: string): boolean {
  return (
    ip === "127.0.0.1" ||
    ip === "::1" ||
    ip === "localhost" ||
    ip.startsWith("127.") ||
    ip.startsWith("::ffff:127.")
  );
}

async function getLocationFromIp(ip: string): Promise<LocationData | null> {
  try {
    console.log("[getLocationFromIp] Attempting to get location from IP:", ip);
    try {
      const response = await axios.get<IpApiCoResponse>(
        `https://ipapi.co/${ip}/json/`,
        { timeout: 3000 }
      );
      console.log("[getLocationFromIp] ipapi.co response:", {
        error: response.data.error,
        city: response.data.city,
        country: response.data.country_name,
      });
      if (
        !response.data.error &&
        response.data.city &&
        response.data.country_name
      ) {
        const locationData = {
          city: response.data.city,
          country: response.data.country_name,
          state: response.data.region || undefined,
          zip: response.data.postal || undefined,
        };
        console.log("[getLocationFromIp] Success from ipapi.co:", locationData);
        return locationData;
      }
    } catch (error) {
      console.log(
        "[getLocationFromIp] ipapi.co failed, trying ip-api.com:",
        error
      );
    }
    const response = await axios.get<IpApiResponse>(
      `http://ip-api.com/json/${ip}?fields=status,message,city,regionName,country,zip`,
      { timeout: 3000 }
    );
    console.log("[getLocationFromIp] ip-api.com response:", {
      status: response.data.status,
      city: response.data.city,
      country: response.data.country,
    });
    if (
      response.data.status === "success" &&
      response.data.city &&
      response.data.country
    ) {
      const locationData = {
        city: response.data.city,
        country: response.data.country,
        state: response.data.regionName || undefined,
        zip: response.data.zip || undefined,
      };
      console.log("[getLocationFromIp] Success from ip-api.com:", locationData);
      return locationData;
    }
    console.log("[getLocationFromIp] Failed to get location from both APIs");
    return null;
  } catch (error) {
    console.error("[getLocationFromIp] Error:", error);
    return null;
  }
}

export async function POST(req: Request): Promise<Response> {
  console.log("[POST] Received subscription request");
  const body = (await req.json()) as SubscribeRequestBody;
  console.log("[POST] Request body:", {
    email: body.email,
    hasCoordinates: !!body.coordinates,
    coordinates: body.coordinates,
  });

  const emailValidation = EmailSchema.safeParse(body.email);
  if (!emailValidation.success) {
    console.log("[POST] Invalid email:", body.email, emailValidation.error);
    return Response.json(
      { error: "Please enter a valid email address" },
      { status: 400 }
    );
  }

  console.log("[POST] Email validated:", emailValidation.data);

  const API_KEY = process.env.MAILCHIMP_API_KEY;
  const API_SERVER = process.env.MAILCHIMP_API_SERVER;
  const AUDIENCE_ID = process.env.MAILCHIMP_AUDIENCE_ID;

  if (!API_KEY || !API_SERVER || !AUDIENCE_ID) {
    console.error("[POST] Missing Mailchimp configuration:", {
      hasApiKey: !!API_KEY,
      hasApiServer: !!API_SERVER,
      hasAudienceId: !!AUDIENCE_ID,
    });
    return Response.json(
      {
        error: "Server configuration error. Please contact support.",
      },
      { status: 500 }
    );
  }

  let locationData: LocationData | null = null;

  if (body.coordinates) {
    console.log(
      "[POST] Attempting to get location from coordinates:",
      body.coordinates
    );
    locationData = await getLocationFromCoordinates(
      body.coordinates.latitude,
      body.coordinates.longitude
    );
    if (locationData) {
      console.log("[POST] Location from coordinates:", locationData);
    } else {
      console.log("[POST] Failed to get location from coordinates");
    }
  }

  if (!locationData) {
    console.log("[POST] No location from coordinates, trying IP");
    const clientIp = getClientIp(req);
    if (clientIp) {
      locationData = await getLocationFromIp(clientIp);
      if (locationData) {
        console.log("[POST] Location from IP:", locationData);
      } else {
        console.log("[POST] Failed to get location from IP");
      }
    } else {
      console.log("[POST] No client IP available");
    }
  }

  if (!locationData) {
    console.log("[POST] No location data available");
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
    console.log("[POST] Adding location data to Mailchimp:", data.merge_fields);
  } else {
    console.log("[POST] No location data, sending without merge_fields");
  }

  const options = {
    headers: {
      "Content-Type": "application/json",
      Authorization: `api_key ${API_KEY}`,
    },
  };

  console.log("[POST] Sending to Mailchimp:", {
    url,
    email: data.email_address,
    hasLocation: !!locationData,
  });

  try {
    const response = await axios.post(url, data, options);
    console.log("[POST] Mailchimp response status:", response.status);
    if (response.status === 200 || response.status === 201) {
      console.log(
        "[POST] Mailchimp response merge_fields:",
        response.data.merge_fields
      );
      console.log("[POST] Successfully subscribed:", emailValidation.data);
      return Response.json(
        { message: "Awesome! You have successfully subscribed!" },
        { status: 201 }
      );
    }
    console.log(
      "[POST] Unexpected Mailchimp response status:",
      response.status
    );
  } catch (error) {
    console.error("[POST] Mailchimp error:", error);
    if (axios.isAxiosError(error)) {
      const errorResponse = error.response?.data as
        | MailchimpErrorResponse
        | undefined;
      const statusCode = error.response?.status;
      console.error("[POST] Mailchimp error response:", {
        status: statusCode,
        title: errorResponse?.title,
        detail: errorResponse?.detail,
        errors: errorResponse?.errors,
      });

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

    console.error("[POST] Unexpected error (non-Axios):", error);
    return Response.json(
      {
        error:
          "Oops! There was an error subscribing you to the newsletter. Please try again later.",
      },
      { status: 500 }
    );
  }

  console.error("[POST] Unexpected error - no response from Mailchimp");
  return Response.json(
    {
      error: "An unexpected error occurred. Please try again later.",
    },
    { status: 500 }
  );
}
