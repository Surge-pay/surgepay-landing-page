import { GoogleAnalytics } from "@next/third-parties/google";

type GoogleAnalyticsProps = {
  gaId: string;
};

export function Analytics({ gaId }: GoogleAnalyticsProps) {
  if (!gaId) return null;

  return <GoogleAnalytics gaId={gaId} />;
}
