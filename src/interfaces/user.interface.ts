export interface IUser {
  id: string
  name: string
  email: string
  avatar?: string
  bio?: string
  fields: string[]
  rank: number
  badges: string[]
  debatesWon: number
  reputation: number
}
