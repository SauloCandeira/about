export interface ExperienceItem { role: string; company: string; period: string; bullets: string[] }
export interface ProjectItem { name: string; tag: string; desc: string; stack: string[] }
export interface SkillGroup { name: string; items: string[] }
export interface EducationItem { course: string; school: string; period?: string; status?: string }
export interface EducationGroup { name: string; items: EducationItem[] }
export interface RoleItem { name: string; summary: string; bullets: string[]; stack: string[] }
export interface AcademicItem { type: string; meta: string; title: string; desc: string; pdf?: string; button?: string; keywords?: string[] }
