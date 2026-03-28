import {
  CropType,
  CrmCompanyDraft,
  CrmDealDraft,
  CrmPriority,
  CrmTaskDraft,
  ListingBoard,
  ListingSource,
  OrderDraft,
  OrderStatus,
  OrderType,
} from '@/types';

export type PublicationRelationDraft = {
  dealId: string;
  clientId: string;
  partnerId: string;
};

export function createPublicationDraft(): OrderDraft {
  return {
    board: ListingBoard.COMPANY_OFFERS,
    source: ListingSource.COMPANY,
    type: OrderType.OFFER,
    status: OrderStatus.ACTIVE,
    published: true,
    crop: CropType.WHEAT,
    cropName: 'Пшеница 3 класса',
    quality: 'ГОСТ / протеин 12.5%',
    volume: 500,
    price: 16000,
    priceWithVAT: true,
    region: 'Краснодарский край',
    city: 'Краснодар',
    basis: 'FCA',
    deliveryWindow: 'Апрель 2026',
    paymentTerms: 'Постоплата 7 дней',
    logistics: 'Самовывоз или доставка по согласованию',
    author: 'Менеджер AGRO VELES',
    company: 'AGRO VELES',
    priority: 'medium',
    isAcceptance: false,
    paymentDays: 0,
    comments: '',
  };
}

export function createPublicationRelation(): PublicationRelationDraft {
  return {
    dealId: '',
    clientId: '',
    partnerId: '',
  };
}

export function createCompanyDraft(ownerId: string, region = 'Краснодарский край'): CrmCompanyDraft {
  return {
    companyName: '',
    contactName: '',
    phone: '',
    email: '',
    region,
    segment: '',
    status: 'new',
    ownerId,
    source: 'manager',
    note: '',
    lastContactAt: new Date().toISOString(),
  };
}

export function createDealDraft(ownerId: string, region = 'Краснодарский край'): CrmDealDraft {
  return {
    title: '',
    clientId: '',
    partnerId: '',
    ownerId,
    stage: 'new',
    crop: CropType.WHEAT,
    board: ListingBoard.COMPANY_OFFERS,
    region,
    volume: 500,
    price: 16000,
    probability: 50,
    nextStep: '',
    publicationId: '',
  };
}

export function createTaskDraft(ownerId: string): CrmTaskDraft {
  return {
    title: '',
    description: '',
    status: 'todo',
    priority: 'medium',
    ownerId,
    dueDate: new Date().toISOString().slice(0, 10),
    relatedType: 'deal',
    relatedId: '',
  };
}

export function deriveTypeByBoard(board: ListingBoard): OrderType {
  return board === ListingBoard.COMPANY_OFFERS ? OrderType.OFFER : OrderType.REQUEST;
}

export function deriveSourceByBoard(board: ListingBoard): ListingSource {
  return board === ListingBoard.PARTNER_REQUESTS ? ListingSource.PARTNER : ListingSource.COMPANY;
}

export function getRoleLabel(role: 'admin' | 'manager' | 'viewer'): string {
  if (role === 'admin') return 'Администратор';
  if (role === 'viewer') return 'Наблюдатель';
  return 'Менеджер';
}

export function getStageTone(stage: string): string {
  if (stage === 'won') return 'border-emerald/20 bg-emerald-soft text-olive-strong';
  if (stage === 'lost') return 'border-destructive/15 bg-[rgba(181,83,67,0.10)] text-destructive';
  if (stage === 'negotiation' || stage === 'offer-sent') {
    return 'border-gold/30 bg-gold-soft text-[var(--gold-strong)]';
  }
  if (stage === 'waiting' || stage === 'todo') return 'border-line bg-surface-soft text-ink-soft';
  if (stage === 'in-progress') return 'border-gold/30 bg-gold-soft text-[var(--gold-strong)]';
  return 'border-olive/20 bg-olive-soft text-olive-strong';
}

export function getPriorityTone(priority: CrmPriority | string): string {
  if (priority === 'high') return 'border-destructive/20 bg-[rgba(181,83,67,0.08)] text-destructive';
  if (priority === 'low') return 'border-line bg-surface-soft text-ink-soft';
  return 'border-gold/30 bg-gold-soft text-[var(--gold-strong)]';
}
