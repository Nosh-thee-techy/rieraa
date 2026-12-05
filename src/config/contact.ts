/**
 * Contact details for the owner of the suite.
 *
 * This is the single place the site reads them from. The footer on every
 * page and the "Get in touch" band on the hub both render `contactLinks`.
 */

export const contact = {
  name: "Blessings Wanjiku",
  email: "blessingswanjiku15@gmail.com",
  /** E.164, used for the `tel:` link. */
  phone: "+254702339421",
  /** The same number, spaced for reading. */
  phoneDisplay: "+254 702 339 421",
  linkedin: "linkedin.com/in/mswanjiku",
  github: "github.com/Nosh-thee-techy",
} as const;

export type ContactChannel = "email" | "phone" | "linkedin" | "github";

export type ContactLink = {
  channel: ContactChannel;
  /** Short name of the channel, shown above the value. */
  label: string;
  /** What the visitor reads. */
  value: string;
  href: string;
  /** True for links that leave the site and open in a new tab. */
  external: boolean;
};

export const contactLinks: ContactLink[] = [
  {
    channel: "email",
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
    external: false,
  },
  {
    channel: "phone",
    label: "Phone",
    value: contact.phoneDisplay,
    href: `tel:${contact.phone}`,
    external: false,
  },
  {
    channel: "linkedin",
    label: "LinkedIn",
    value: contact.linkedin,
    href: `https://${contact.linkedin}`,
    external: true,
  },
  {
    channel: "github",
    label: "GitHub",
    value: contact.github,
    href: `https://${contact.github}`,
    external: true,
  },
];
