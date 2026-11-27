import { FunctionComponent, SVGProps } from "react"

export type Link = {
  text: string
  url: string
}

export type Role = {
  company: string
  link: string
  logo: FunctionComponent<SVGProps<SVGSVGElement>> | string
  name: string
  previousRoles?: string[]
  dates: string
  description: string[] // one entry per paragraph, plain text
  skills: string[]
  projects?: Link[]
}

export type Metric = {
  value: string
  label: string
}

export type Project = {
  link?: string
  name: string
  dates: string
  images: string[]
  description: string[] // one entry per paragraph, plain text
  skills: string[]
  metrics?: Metric[]
}
