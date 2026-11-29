export type experience = {
  title: string,
  company: string,
  starts: string,
  ends: string,
  description: string,
  technologies: string[],
  activities: string[],
}

export type contact = {
  platform: string,
  link: string,
  icon: string,
  info: string
}

export const experiences:experience[] =
  [
    {
      title: "Software Engineer",
      company: "Adesso Insurance Solutions GmbH",
      starts: "May 2023",
      ends: "Actual",
      technologies: [
        "Java",
        "Jakarta EE",
        "Maven",
        "Maven",
        "Docker",
      ],
      description: "description",
      activities: [
        "New Features Implemented",
        "Bug fixes"
      ]
    }
  ]

export const contacts: contact[] = [
  {
    platform: "LinkedIn",
    link: "https://www.linkedin.com/in/mohamedhafidimh/",
    icon: "bi bi-linkedin",
    info: "Mohamed Hafidi"
  },
  {
    platform: "Github",
    link: "https://github.com/mohamedhafidi33",
    icon: "bi bi-github",
    info: "mohamedhafidimh"
  }
]
