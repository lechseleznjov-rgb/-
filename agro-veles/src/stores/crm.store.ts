'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import {
  crmActivities,
  crmClients,
  crmComments,
  crmDeals,
  crmPartners,
  crmPublicationLinks,
  crmTasks,
  crmUsers,
} from '@/lib/crm-data';
import {
  CrmActivity,
  CrmCommentDraft,
  CrmComment,
  CrmCompanyDraft,
  CrmCompanyKind,
  CrmCompanyRecord,
  CrmDeal,
  CrmDealDraft,
  CrmFilters,
  CrmModule,
  CrmPublicationLink,
  CrmTask,
  CrmTaskDraft,
  CrmTaskStatus,
  CrmUser,
} from '@/types/crm.types';

interface CrmStore {
  users: CrmUser[];
  currentUserId: string;
  activeModule: CrmModule;
  filters: CrmFilters;
  clients: CrmCompanyRecord[];
  partners: CrmCompanyRecord[];
  deals: CrmDeal[];
  tasks: CrmTask[];
  comments: CrmComment[];
  activities: CrmActivity[];
  publicationLinks: CrmPublicationLink[];
  setCurrentUser: (userId: string) => void;
  setActiveModule: (module: CrmModule) => void;
  setFilters: (filters: Partial<CrmFilters>) => void;
  clearFilters: () => void;
  upsertCompany: (kind: CrmCompanyKind, draft: CrmCompanyDraft, id?: string) => string;
  upsertDeal: (draft: CrmDealDraft, id?: string) => string;
  upsertTask: (draft: CrmTaskDraft, id?: string) => string;
  setTaskStatus: (taskId: string, status: CrmTaskStatus) => void;
  addComment: (draft: CrmCommentDraft) => string;
  logActivity: (activity: Omit<CrmActivity, 'id' | 'createdAt'>) => void;
  linkPublication: (link: CrmPublicationLink) => void;
  unlinkPublication: (publicationId: string) => void;
}

const emptyFilters: CrmFilters = {
  search: '',
  ownerId: 'all',
  stage: 'all',
  region: 'all',
};

function appendUnique(list: string[], value?: string): string[] {
  if (!value || list.includes(value)) {
    return list;
  }

  return [...list, value];
}

function removeValue(list: string[], value?: string): string[] {
  if (!value) {
    return list;
  }

  return list.filter((item) => item !== value);
}

function updateCompanyCollections(
  records: CrmCompanyRecord[],
  companyId: string | undefined,
  updates: Partial<Pick<CrmCompanyRecord, 'linkedDealIds' | 'linkedPublicationIds'>>
): CrmCompanyRecord[] {
  if (!companyId) {
    return records;
  }

  return records.map((record) =>
    record.id === companyId
      ? {
          ...record,
          ...updates,
          updatedAt: new Date().toISOString(),
        }
      : record
  );
}

function createActivity(
  state: Pick<CrmStore, 'activities'>,
  activity: Omit<CrmActivity, 'id' | 'createdAt'>
): CrmActivity[] {
  return [
    {
      ...activity,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    },
    ...state.activities,
  ];
}

export const useCrmStore = create<CrmStore>()(
  persist(
    (set, get) => ({
      users: crmUsers,
      currentUserId: crmUsers[0]?.id ?? '',
      activeModule: 'dashboard',
      filters: emptyFilters,
      clients: crmClients,
      partners: crmPartners,
      deals: crmDeals,
      tasks: crmTasks,
      comments: crmComments,
      activities: crmActivities,
      publicationLinks: crmPublicationLinks,

      setCurrentUser: (currentUserId) => set({ currentUserId }),

      setActiveModule: (activeModule) => set({ activeModule }),

      setFilters: (filters) =>
        set((state) => ({
          filters: {
            ...state.filters,
            ...filters,
          },
        })),

      clearFilters: () =>
        set({
          filters: emptyFilters,
        }),

      upsertCompany: (kind, draft, id) => {
        const timestamp = new Date().toISOString();
        const collectionKey = kind === 'client' ? 'clients' : 'partners';
        const nextId = id ?? crypto.randomUUID();

        set((state) => {
          const records = state[collectionKey];
          const existing = records.find((record) => record.id === nextId);
          const nextRecord: CrmCompanyRecord = existing
            ? {
                ...existing,
                ...draft,
                updatedAt: timestamp,
              }
            : {
                id: nextId,
                kind,
                ...draft,
                linkedDealIds: [],
                linkedPublicationIds: [],
                createdAt: timestamp,
                updatedAt: timestamp,
              };

          return {
            [collectionKey]: existing
              ? records.map((record) => (record.id === nextId ? nextRecord : record))
              : [nextRecord, ...records],
            activities: createActivity(state, {
              actorId: draft.ownerId,
              action: existing ? 'company-updated' : 'company-created',
              description:
                kind === 'client'
                  ? existing
                    ? 'Карточка клиента обновлена.'
                    : 'Добавлен новый клиент в CRM.'
                  : existing
                    ? 'Карточка партнера обновлена.'
                    : 'Добавлен новый партнер в CRM.',
              targetType: kind,
              targetId: nextId,
            }),
          };
        });

        return nextId;
      },

      upsertDeal: (draft, id) => {
        const timestamp = new Date().toISOString();
        const nextId = id ?? crypto.randomUUID();

        set((state) => {
          const existing = state.deals.find((deal) => deal.id === nextId);
          const previousClientId = existing?.clientId;
          const previousPartnerId = existing?.partnerId;
          const nextDeal: CrmDeal = existing
            ? {
                ...existing,
                ...draft,
                value: draft.price * draft.volume,
                updatedAt: timestamp,
              }
            : {
                id: nextId,
                ...draft,
                value: draft.price * draft.volume,
                createdAt: timestamp,
                updatedAt: timestamp,
              };

          let clients = state.clients;
          let partners = state.partners;

          if (previousClientId && previousClientId !== draft.clientId) {
            const previousClient = state.clients.find((record) => record.id === previousClientId);
            clients = updateCompanyCollections(clients, previousClientId, {
              linkedDealIds: removeValue(previousClient?.linkedDealIds ?? [], nextId),
            });
          }

          if (draft.clientId) {
            const currentClient =
              clients.find((record) => record.id === draft.clientId) ??
              state.clients.find((record) => record.id === draft.clientId);
            clients = updateCompanyCollections(clients, draft.clientId, {
              linkedDealIds: appendUnique(currentClient?.linkedDealIds ?? [], nextId),
            });
          }

          if (previousPartnerId && previousPartnerId !== draft.partnerId) {
            const previousPartner = state.partners.find((record) => record.id === previousPartnerId);
            partners = updateCompanyCollections(partners, previousPartnerId, {
              linkedDealIds: removeValue(previousPartner?.linkedDealIds ?? [], nextId),
            });
          }

          if (draft.partnerId) {
            const currentPartner =
              partners.find((record) => record.id === draft.partnerId) ??
              state.partners.find((record) => record.id === draft.partnerId);
            partners = updateCompanyCollections(partners, draft.partnerId, {
              linkedDealIds: appendUnique(currentPartner?.linkedDealIds ?? [], nextId),
            });
          }

          return {
            clients,
            partners,
            deals: existing
              ? state.deals.map((deal) => (deal.id === nextId ? nextDeal : deal))
              : [nextDeal, ...state.deals],
            activities: createActivity(state, {
              actorId: draft.ownerId,
              action: existing ? 'deal-updated' : 'deal-created',
              description: existing ? 'Сделка обновлена менеджером.' : 'Создана новая сделка.',
              targetType: 'deal',
              targetId: nextId,
            }),
          };
        });

        return nextId;
      },

      upsertTask: (draft, id) => {
        const timestamp = new Date().toISOString();
        const nextId = id ?? crypto.randomUUID();

        set((state) => {
          const existing = state.tasks.find((task) => task.id === nextId);
          const nextTask: CrmTask = existing
            ? {
                ...existing,
                ...draft,
                updatedAt: timestamp,
              }
            : {
                id: nextId,
                ...draft,
                createdAt: timestamp,
                updatedAt: timestamp,
              };

          return {
            tasks: existing
              ? state.tasks.map((task) => (task.id === nextId ? nextTask : task))
              : [nextTask, ...state.tasks],
            activities: createActivity(state, {
              actorId: draft.ownerId,
              action: existing ? 'task-updated' : 'task-created',
              description: existing ? 'Задача обновлена.' : 'Создана новая задача.',
              targetType: 'task',
              targetId: nextId,
            }),
          };
        });

        return nextId;
      },

      setTaskStatus: (taskId, status) =>
        set((state) => {
          const task = state.tasks.find((item) => item.id === taskId);

          if (!task) {
            return state;
          }

          return {
            tasks: state.tasks.map((item) =>
              item.id === taskId
                ? {
                    ...item,
                    status,
                    updatedAt: new Date().toISOString(),
                  }
                : item
            ),
            activities: createActivity(state, {
              actorId: task.ownerId,
              action: 'task-status',
              description:
                status === 'done'
                  ? 'Задача отмечена выполненной.'
                  : status === 'in-progress'
                    ? 'Задача переведена в работу.'
                    : 'Задача возвращена в список к выполнению.',
              targetType: 'task',
              targetId: taskId,
            }),
          };
        }),

      addComment: (draft) => {
        const nextComment: CrmComment = {
          ...draft,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          comments: [nextComment, ...state.comments],
          activities: createActivity(state, {
            actorId: draft.authorId,
            action: 'comment-added',
            description: 'Добавлен новый комментарий по записи.',
            targetType: draft.targetType,
            targetId: draft.targetId,
          }),
        }));

        return nextComment.id;
      },

      logActivity: (activity) =>
        set((state) => ({
          activities: createActivity(state, activity),
        })),

      linkPublication: (link) =>
        set((state) => {
          const previousLink = state.publicationLinks.find((item) => item.publicationId === link.publicationId);
          const nextLink = previousLink ? { ...previousLink, ...link } : link;

          let clients = state.clients;
          let partners = state.partners;
          let deals = state.deals;

          if (previousLink?.clientId && previousLink.clientId !== link.clientId) {
            const previousClient = state.clients.find((record) => record.id === previousLink.clientId);
            clients = updateCompanyCollections(clients, previousLink.clientId, {
              linkedPublicationIds: removeValue(previousClient?.linkedPublicationIds ?? [], link.publicationId),
            });
          }

          if (previousLink?.partnerId && previousLink.partnerId !== link.partnerId) {
            const previousPartner = state.partners.find((record) => record.id === previousLink.partnerId);
            partners = updateCompanyCollections(partners, previousLink.partnerId, {
              linkedPublicationIds: removeValue(previousPartner?.linkedPublicationIds ?? [], link.publicationId),
            });
          }

          if (link.clientId) {
            const client =
              clients.find((record) => record.id === link.clientId) ??
              state.clients.find((record) => record.id === link.clientId);
            clients = updateCompanyCollections(clients, link.clientId, {
              linkedPublicationIds: appendUnique(client?.linkedPublicationIds ?? [], link.publicationId),
            });
          }

          if (link.partnerId) {
            const partner =
              partners.find((record) => record.id === link.partnerId) ??
              state.partners.find((record) => record.id === link.partnerId);
            partners = updateCompanyCollections(partners, link.partnerId, {
              linkedPublicationIds: appendUnique(partner?.linkedPublicationIds ?? [], link.publicationId),
            });
          }

          if (previousLink?.dealId && previousLink.dealId !== link.dealId) {
            deals = deals.map((deal) =>
              deal.id === previousLink.dealId
                ? {
                    ...deal,
                    publicationId: undefined,
                    updatedAt: new Date().toISOString(),
                  }
                : deal
            );
          }

          if (link.dealId) {
            deals = deals.map((deal) =>
              deal.id === link.dealId
                ? {
                    ...deal,
                    publicationId: link.publicationId,
                    updatedAt: new Date().toISOString(),
                  }
                : deal
            );
          }

          return {
            clients,
            partners,
            deals,
            publicationLinks: previousLink
              ? state.publicationLinks.map((item) =>
                  item.publicationId === link.publicationId ? nextLink : item
                )
              : [nextLink, ...state.publicationLinks],
            activities: createActivity(state, {
              actorId: link.ownerId,
              action: 'publication-linked',
              description: 'CRM-запись связана с публикацией в стакане.',
              targetType: 'publication',
              targetId: link.publicationId,
            }),
          };
        }),

      unlinkPublication: (publicationId) =>
        set((state) => {
          const link = state.publicationLinks.find((item) => item.publicationId === publicationId);

          if (!link) {
            return state;
          }

          const client = state.clients.find((record) => record.id === link.clientId);
          const partner = state.partners.find((record) => record.id === link.partnerId);

          return {
            clients: updateCompanyCollections(state.clients, link.clientId, {
              linkedPublicationIds: removeValue(client?.linkedPublicationIds ?? [], publicationId),
            }),
            partners: updateCompanyCollections(state.partners, link.partnerId, {
              linkedPublicationIds: removeValue(partner?.linkedPublicationIds ?? [], publicationId),
            }),
            deals: state.deals.map((deal) =>
              deal.publicationId === publicationId
                ? {
                    ...deal,
                    publicationId: undefined,
                    updatedAt: new Date().toISOString(),
                  }
                : deal
            ),
            publicationLinks: state.publicationLinks.filter((item) => item.publicationId !== publicationId),
            activities: createActivity(state, {
              actorId: link.ownerId,
              action: 'publication-unlinked',
              description: 'Связь CRM-записи с публикацией удалена.',
              targetType: 'publication',
              targetId: publicationId,
            }),
          };
        }),
    }),
    {
      name: 'agroveles-crm',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        currentUserId: state.currentUserId,
        activeModule: state.activeModule,
        filters: state.filters,
        clients: state.clients,
        partners: state.partners,
        deals: state.deals,
        tasks: state.tasks,
        comments: state.comments,
        activities: state.activities,
        publicationLinks: state.publicationLinks,
      }),
    }
  )
);
