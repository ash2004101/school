# Data Models & Schemas
*Live tracking of database schemas, JSON payloads, and core Typescript Interfaces.*

## Core Types (`src/types.ts`)
```typescript
export type AppTab = 'home' | 'about' | 'facilities' | 'gallery' | 'contact' | 'admissions';

export interface Achievement {
  id: string;
  name: string;
  role: string;
  college: string;
  image: string;
  badge: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'events' | 'sports' | 'campus';
  description: string;
  image: string;
  date: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  type: string;
  message: string;
  timestamp: string;
  status: 'Received' | 'Answered';
  reply?: string;
}

export interface AdmissionApplication {
  id: string;
  studentName: string;
  parentName: string;
  email: string;
  phone: string;
  grade: string;
  academicYear: string;
  message?: string;
  timestamp: string;
  status: 'Pending' | 'Reviewing' | 'Accepted' | 'Requires Documents';
}

export interface Facility {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  details: string[];
}
```
