import mongoose, { Schema, Document, Model, Types } from "mongoose";

/* ----------------------- Types ----------------------- */

export type SkillLevel = "beginner" | "intermediate" | "advanced" | "expert";
export type LanguageLevel = "basic" | "intermediate" | "fluent" | "native";

/* --------------------- Interfaces --------------------- */

export interface ISkill {
  name: string;
  level: SkillLevel;
}

export interface IExperience {
  title?: string;
  company?: string;
  location?: string;
  startDate?: Date;
  endDate?: Date;
  description?: string;
  achievements?: string[];
}

export interface IEducation {
  school?: string;
  degree?: string;
  fieldOfStudy?: string;
  startYear?: number;
  endYear?: number;
  grade?: string;
}

export interface IProject {
  name?: string;
  description?: string;
  technologies?: string[];
  projectUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface ICertification {
  name?: string;
  issuer?: string;
  issueDate?: Date;
  credentialUrl?: string;
}

export interface ILanguage {
  name: string;
  proficiency: LanguageLevel;
}

export interface ISocialLinks {
  linkedin?: string;
  github?: string;
  personalWebsite?: string;
  twitter?: string;
  behance?: string;
}

export interface IResume extends Document {
  userId: Types.ObjectId;
  summary?: string;
  skills: ISkill[];
  experience: IExperience[];
  education: IEducation[];
  projects: IProject[];
  certifications: ICertification[];
  languages: ILanguage[];
  socialLinks?: ISocialLinks;
  totalPoints: number;
  completedRoadmaps: Types.ObjectId[];
  lastUpdated: Date;
  createdAt: Date;
  updatedAt: Date;
}

/* ----------------------- Schema ----------------------- */

const resumeSchema: Schema<IResume> = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    summary: { type: String, trim: true },

    skills: [
      {
        name: { type: String, trim: true },
        level: {
          type: String,
          enum: ["beginner", "intermediate", "advanced", "expert"],
          default: "beginner",
        },
      },
    ],

    experience: [
      {
        title: { type: String, trim: true },
        company: { type: String, trim: true },
        location: { type: String, trim: true },
        startDate: { type: Date },
        endDate: { type: Date },
        description: { type: String, trim: true },
        achievements: [{ type: String }],
      },
    ],

    education: [
      {
        school: { type: String, trim: true },
        degree: { type: String, trim: true },
        fieldOfStudy: { type: String, trim: true },
        startYear: { type: Number },
        endYear: { type: Number },
        grade: { type: String, trim: true },
      },
    ],

    projects: [
      {
        name: { type: String, trim: true },
        description: { type: String, trim: true },
        technologies: [{ type: String }],
        projectUrl: { type: String },
        githubUrl: { type: String },
        featured: { type: Boolean, default: false },
      },
    ],

    certifications: [
      {
        name: { type: String, trim: true },
        issuer: { type: String, trim: true },
        issueDate: { type: Date },
        credentialUrl: { type: String },
      },
    ],

    languages: [
      {
        name: { type: String, trim: true },
        proficiency: {
          type: String,
          enum: ["basic", "intermediate", "fluent", "native"],
          default: "basic",
        },
      },
    ],

    socialLinks: {
      linkedin: { type: String },
      github: { type: String },
      personalWebsite: { type: String },
      twitter: { type: String },
      behance: { type: String },
    },

    totalPoints: { type: Number, default: 0 },

    completedRoadmaps: [
      { type: Schema.Types.ObjectId, ref: "Roadmap" },
    ],

    lastUpdated: { type: Date, default: Date.now },
  },
  {
    timestamps: true,
  }
);

/* -------------------- Model Export -------------------- */

const Resume: Model<IResume> = mongoose.model<IResume>("Resume", resumeSchema);
export default Resume;
