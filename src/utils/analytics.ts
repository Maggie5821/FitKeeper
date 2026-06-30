export type AnalyticsEvent =
  | 'profile_created'
  | 'weight_record_created'
  | 'meal_entry_created'
  | 'community_post_created';

export type AnalyticsPayload = Record<string, string | number | boolean | undefined>;

export const trackEvent = (event: AnalyticsEvent, payload: AnalyticsPayload = {}): void => {
  if (import.meta.env.DEV) {
    console.info('[analytics]', event, payload);
  }
};
