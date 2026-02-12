export const config = {
  myName: process.env.NEXT_PUBLIC_MY_NAME || "Romeo",
  gfName: process.env.NEXT_PUBLIC_GF_NAME || "Juliet",
  gfNickname: process.env.NEXT_PUBLIC_GF_NICKNAME || "My Love",
  loveScript:
    process.env.NEXT_PUBLIC_LOVE_SCRIPT ||
    "Every moment with you feels like a beautiful dream I never want to wake up from. You are my sunshine, my moonlight, and every star in between. Will you make this Valentine's Day the most special one yet?",
  meetingVenue:
    process.env.NEXT_PUBLIC_MEETING_VENUE ||
    "The Rooftop Garden, Downtown",
  meetingTime:
    process.env.NEXT_PUBLIC_MEETING_TIME || "7:00 PM",
} as const;

export type AppConfig = typeof config;
