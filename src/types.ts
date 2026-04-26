export interface Student {
  id: string;
  name: string;
  studentCode: string;
  major: string;
  gradeLevel: string;
  gpax: number;
  status: string;
  email: string;
  phone: string;
  avatarUrl: string;
}

export interface SubjectScore {
  id: string;
  name: string;
  code: string;
  grade: string | 'รอดำเนินการ';
  เก็บ: number;
  กลางภาค: number;
  ปลายภาค: number | null;
  รวม: number;
  passed: boolean;
  colorClass: string;
  icon: string;
}

export interface Announcement {
  id: string;
  type: 'midterm' | 'pending' | 'extra' | 'activity' | 'info';
  title: string;
  content: string;
  timestamp: string;
  category: string;
  attachment?: string;
  timeRange?: string;
  location?: string;
  bannerUrl?: string;
  fee?: string;
  avatars?: string[];
}
