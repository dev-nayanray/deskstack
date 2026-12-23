// One place for the site's settings. Change these before going live.
export const SITE = {
  // Site name.
  name: 'DeskStack',
  tagline: 'Honest gear guides for developers who work from home',
  // Site address. Live on Cloudflare's free workers.dev address for now.
  // When deskstackhq.com is bought and added in Cloudflare, change this line to
  // 'https://deskstackhq.com'. A SITE_URL build variable in Cloudflare overrides it.
  url: (process.env.SITE_URL || 'https://deskstack.nayan-ray.workers.dev').replace(/\/+$/, ''),
  author: {
    name: 'Nayan Ray',
    role: 'WordPress developer',
    // Put your own photo at public/images/author.jpg
    photo: '/images/author.jpg',
  },
  // Contact address on the About, Disclosure and Privacy pages. Set up Cloudflare Email Routing so it reaches your inbox.
  contactEmail: 'hello@deskstackhq.com',
};

export const AMAZON = {
  // Your Amazon Associates tracking tag, e.g. "yourtag-20".
  // Leave as is until Amazon gives you one: links still work, they just don't earn.
  tag: 'YOURTAG-20',
  // Store used for links. Amazon US first; OneLink in Associates Central
  // can redirect UK, Canada and EU visitors to their own store.
  domain: 'www.amazon.com',
  // Amazon's required wording. Keep it exactly like this.
  disclosure: 'As an Amazon Associate I earn from qualifying purchases.',
};
