export const site = {
  name: "Timber to Timeless",
  tagline: "Custom carpentry, made to fit",
  description:
    "Finish carpentry and custom built-ins in Central Virginia — measured on-site, built to fit your home.",
  domain: "timbertotimeless.com",
  phone: "(434) 987-0291",
  phoneHref: "tel:+14349870291",
  email: "will@timbertotimeless.com",
  emailHref: "mailto:will@timbertotimeless.com",
  quoteEmail: "will@timbertotimeless.com",
  hours: "Monday – Friday, 8:00am – 5:00pm. Closed Saturday and Sunday.",
  hoursShort: "Mon–Fri, 8am–5pm",
  closed: "Closed Saturday and Sunday",
  serviceArea: "Central Virginia",
} as const;

export const navLinks = [
  { href: "#services", label: "Services" },
  { href: "#process", label: "Process" },
  { href: "#about", label: "About" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
] as const;

// Display quotes omit general-repair / “any job” lines only.
// Words and order are unchanged. Full originals stay on `original`.
export const testimonials = [
  {
    name: "Tracy H.",
    quote:
      "He did an excellent job. He’s a hard worker efficient and very detailed in his work. He’s a very kind and honest man, pricing is fair and reasonable. Excellent carpenter!!",
    original:
      "I contacted Will for some flooring installation of plank, removing carpet and installing vinyl planking. He did an excellent job. He’s a hard worker efficient and very detailed in his work. I highly recommend him for any job. He skilled in many areas of household upgrades repairs. He’s a very kind and honest man, pricing is fair and reasonable. Excellent carpenter!!",
  },
  {
    name: "Ingrid B.",
    quote:
      "Will was the best and I'm super picky. Will's expertise far exceeded my expectations. His ability to listen carefully to what we needed, and his attention to detail along with fine workmanship make him my go-to for complicated projects.",
    original:
      "Will was the best and I'm super picky. Will's expertise far exceeded my expectations. His ability to listen carefully to what we needed, and his attention to detail along with fine workmanship make him my go-to for complicated and every day projects.",
  },
  {
    name: "Sarah B.",
    quote:
      "He offered to come see the job the very same day I reached out to him and I had his completed quote the very next day, which was such a pleasant surprise after trying to hire several businesses or individuals to do various jobs, only to have them come out to bid jobs, then take a month or more to get the quote to me IF they even got it to me at all. He communicated well, promptly showed up when he said he would be there, quietly and professionally did the work he was there to do, and cleaned up any and all messes created by the job. I was so happy with his work, I’ve actually hired him to refinish our staircase. If you are looking for someone who is professional, prompt, and does the job right, Will is your guy.",
    original:
      "I hired Will to do some drywall repairs in our medical office. He offered to come see the job the very same day I reached out to him and I had his completed quote the very next day, which was such a pleasant surprise after trying to hire several businesses or individuals to do various jobs, only to have them come out to bid jobs, then take a month or more to get the quote to me IF they even got it to me at all. He communicated well, promptly showed up when he said he would be there, quietly and professionally did the work he was there to do, and cleaned up any and all messes created by the job. The drywall repairs looked great! I was so happy with his work, I’ve actually hired him to refinish our staircase. If you are looking for someone who is professional, prompt, and does the job right, Will is your guy.",
  },
] as const;

export const services = [
  {
    title: "Finish Carpentry",
    body: "Hardware, cabinetry details, and the small, precise finish work that pulls a room together.",
  },
  {
    title: "Custom Built-Ins",
    body: "Shelving, cabinetry, and storage designed to fit the walls exactly.",
  },
] as const;

export const processSteps = [
  {
    num: "01",
    title: "Walkthrough & Estimate",
    body: "We walk the space together, talk through what you want, and put together a clear, honest estimate — no surprises later.",
  },
  {
    num: "02",
    title: "Build & Craft",
    body: "Every measurement is taken on-site and every cut made to fit. You’ll always know what stage the project is at.",
  },
  {
    num: "03",
    title: "Final Walkthrough",
    body: "We go through the finished work together and make sure every detail is right before we call the job done.",
  },
] as const;

export const aboutPoints = [
  "Custom-fit work, measured on-site for your space — not pre-built and squeezed in.",
  "Clear estimates before work begins, and clear communication while it’s underway.",
  "Finish carpentry and built-ins that look like they were always part of the house.",
] as const;

export const projectTypes = [
  "Finish Carpentry",
  "Custom Built-Ins",
  "Something else",
] as const;
