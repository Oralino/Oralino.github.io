// Site-wide copy. Mirrors brain/product/CONTENT.md → About; projects only, no personal details.

export const site = {
  name: 'Oralino',
  tagline:
    'Windows utilities, game tools, machine learning and web apps. Personal projects and university coursework, with the code on GitHub.',
  url: 'https://oralino.github.io',
  githubUrl: 'https://github.com/Oralino',
}

// McMaster course names for the codes used in projects.ts.
export const courseNames = {
  '4AI3': 'Artificial Intelligence',
  '4CC3': 'Concurrent Computing',
  '4DA3': 'Data Analytics',
  '4DM3': 'Data Mining',
  '4SA3': 'Software Architecture',
  '4WP3': 'Web Programming',
} as const

export type CourseCode = keyof typeof courseNames
