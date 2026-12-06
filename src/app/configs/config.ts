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

export type qualification = {
  degree: string,
  starts: string,
  ends: string,
  university: string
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
        "Docker",
      ],
      description: "description",
      activities: [
        "New Features Implemented",
        "Bug fixes"
      ]
    },
    {
      title: "Software Engineer",
      company: "MIT - Management Intelligenter Technologien GmbH",
      starts: "October 2025",
      ends: "January 2026",
      technologies: [
        "Java",
        "Spring Boot",
        "Angular",
        "Maven",
        "DevOps",
        "Docker",
      ],
      description: "description",
      activities: [
        "New Features Implemented",
        "Bug fixes"
      ]
    },
    {
      title: "Research Activities Supporter",
      company: "FH Aachen University of Applied Sciences",
      starts: "April 2023",
      ends: "July 2023",
      technologies: [
        "Python",
        "Latex",
        "R Language",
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
    platform: "Email",
    link: "mailto:mohamed.hafidi.mh@gmail.com",
    icon: "bi bi-envelope",
    info: "mohamed.hafidi.mh@gmail.com"
  },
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

export const qualifications: qualification[] = [
  {
    degree: "Information Systems. M.Sc",
    starts: "March 2025",
    ends: "February 2027",
    university: "FH Aachen University of Applied Sciences"
  },
  {
    degree: "Computer Science. M.Sc",
    starts: "March 2024",
    ends: "February 2025",
    university: "RWTH Aachen"
  },
  {
  degree: "Applied Mathematics and Computer Science. B.Sc",
  starts: "March 2022",
  ends: "February 2024",
  university: "FH Aachen University of Applied Sciences"
  },
  {
    degree: "Applied Mathematics and Computer Science. B.Sc",
    starts: "September 2019",
    ends: "February 2022",
    university: "Moulay Ismail University"
  }
]
