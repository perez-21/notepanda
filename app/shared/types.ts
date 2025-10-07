export interface Topic {
  id: string,
  title: string,
  description: string,
  category: "Science" | "Literature",
  status: "Published" | "Archived",
  visibility: "Public" | "Private",
  saves: number,
  joins: number,
  modules: string[],
  moderators: string[],
  owner: string,
}

export interface Module {
  id: string,
  title: string, 
  description: string,
  saves: number,
  status: "Published" | "Archived",
  notes: string[],
  contributors: string[]

}

export interface Note {
  id: string,
  title: string,
  author: string,
  body: string,
  status: "Published" | "Draft" | "Archived",
  saves: number,
  contributors: string[],
  comments: string[],
}

export interface Comment {
  id: string,
  note: string,
  author: string,
  body: string,
  likes: number,
}

export interface User {
  id: string,
  name: string,
  email: string,
  contributions: number,
  topics: string[],
  notes: string[],
  savedTopics: string[],
  savedModules: string[],
  savedNotes: string[]
}


