interface Announcement {
  /** Change this for each new announcement, so past visitors see it too. */
  id: string;
  text: string;
  /** Extra sentence, left out on phones to keep the banner to one line. */
  detail?: string;
  link: { href: string; label: string };
  /** The banner stops showing at this time. */
  endsAt: string;
}

/** The banner above the nav. Set to null for no banner. */
export const announcement: Announcement | null = {
  id: "wrapped-2026",
  text: "My 2026 Wrapped is here.",
  detail: "The whole year in 60 seconds.",
  link: { href: "/wrapped", label: "Watch the video" },
  endsAt: "2027-01-15T00:00:00-05:00",
};
