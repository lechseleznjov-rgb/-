import { CropType, ListingBoard } from './enums';

export type CrmRole = 'admin' | 'manager' | 'viewer';

export type CrmModule =
  | 'dashboard'
  | 'clients'
  | 'partners'
  | 'deals'
  | 'publications'
  | 'tasks'
  | 'history';

export type CrmCompanyKind = 'client' | 'partner';

export type CrmStage =
  | 'new'
  | 'qualified'
  | 'negotiation'
  | 'offer-sent'
  | 'waiting'
  | 'won'
  | 'lost';

export type CrmTaskStatus = 'todo' | 'in-progress' | 'done';

export type CrmPriority = 'high' | 'medium' | 'low';

export type CrmSource = 'inbound' | 'partner-network' | 'manager' | 'referral';

export type CrmRelationType = 'client' | 'partner' | 'deal' | 'publication' | 'task';

export interface CrmUser {
  id: string;
  name: string;
  email: string;
  role: CrmRole;
  region: string;
  focus: string;
}

export interface CrmCompanyRecord {
  id: string;
  kind: CrmCompanyKind;
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  region: string;
  segment: string;
  status: CrmStage;
  ownerId: string;
  source: CrmSource;
  note: string;
  lastContactAt: string;
  linkedDealIds: string[];
  linkedPublicationIds: string[];
  createdAt: string;
  updatedAt: string;
}

export interface CrmDeal {
  id: string;
  title: string;
  clientId?: string;
  partnerId?: string;
  ownerId: string;
  stage: CrmStage;
  crop: CropType;
  board: ListingBoard;
  region: string;
  volume: number;
  price: number;
  value: number;
  probability: number;
  nextStep: string;
  publicationId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CrmTask {
  id: string;
  title: string;
  description: string;
  status: CrmTaskStatus;
  priority: CrmPriority;
  ownerId: string;
  dueDate: string;
  relatedType: CrmRelationType;
  relatedId: string;
  createdAt: string;
  updatedAt: string;
}

export interface CrmComment {
  id: string;
  targetType: CrmRelationType;
  targetId: string;
  authorId: string;
  body: string;
  createdAt: string;
}

export interface CrmActivity {
  id: string;
  actorId: string;
  action: string;
  description: string;
  targetType: CrmRelationType;
  targetId: string;
  createdAt: string;
}

export interface CrmPublicationLink {
  publicationId: string;
  dealId?: string;
  clientId?: string;
  partnerId?: string;
  ownerId: string;
}

export interface CrmFilters {
  search: string;
  ownerId: string;
  stage: string;
  region: string;
}

export interface CrmCompanyDraft {
  companyName: string;
  contactName: string;
  phone: string;
  email: string;
  region: string;
  segment: string;
  status: CrmStage;
  ownerId: string;
  source: CrmSource;
  note: string;
  lastContactAt: string;
}

export interface CrmDealDraft {
  title: string;
  clientId?: string;
  partnerId?: string;
  ownerId: string;
  stage: CrmStage;
  crop: CropType;
  board: ListingBoard;
  region: string;
  volume: number;
  price: number;
  probability: number;
  nextStep: string;
  publicationId?: string;
}

export interface CrmTaskDraft {
  title: string;
  description: string;
  status: CrmTaskStatus;
  priority: CrmPriority;
  ownerId: string;
  dueDate: string;
  relatedType: CrmRelationType;
  relatedId: string;
}

export interface CrmCommentDraft {
  targetType: CrmRelationType;
  targetId: string;
  authorId: string;
  body: string;
}
