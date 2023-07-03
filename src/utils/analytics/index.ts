import posthog from "posthog-js";

export const captureEvent = (
  event: string,
  properties?: Record<string, any>
) => {
  posthog.init("phc_M96yAZX1r0sOaSLH1P3k19LYRuLC2cDjbyk6vx80Hhu", {
    api_host: "https://app.posthog.com",
  });

  posthog.capture(event, properties);
};
