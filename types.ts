
export type Department = string;

export interface Job {
  id: string;
  title: string;
  department: Department;
  team: string;
  location: string;
  type: string;
  url?: string;
}

export interface Benefit {
  id: string;
  title: string;
  highlight: string;
  description: string;
  iconName: string;
}
