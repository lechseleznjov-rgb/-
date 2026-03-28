'use client';

import { FormEvent, useEffect, useMemo, useState } from 'react';
import {
  Building2,
  Eye,
  EyeOff,
  Factory,
  FileText,
  History,
  LayoutDashboard,
  ListTodo,
  MessageSquareText,
  Pencil,
  Plus,
  Search,
  Trash2,
  Users2,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { crmModuleOptions, crmPriorityOptions, crmSourceOptions, crmStageOptions, crmTaskStatusOptions } from '@/lib/crm-data';
import { boardOptions, cropOptions, regionOptions, statusOptions } from '@/lib/mock-data';
import { formatCurrency, formatDate, formatNumber } from '@/lib/utils';
import { useCrmStore, useOrderBookStore } from '@/stores';
import { CrmCompanyKind, CrmModule, CropType, ListingBoard, Order, OrderDraft, OrderStatus } from '@/types';
import {
  createCompanyDraft,
  createDealDraft,
  createPublicationDraft,
  createPublicationRelation,
  createTaskDraft,
  deriveSourceByBoard,
  deriveTypeByBoard,
  getPriorityTone,
  getRoleLabel,
  getStageTone,
  PublicationRelationDraft,
} from './manager.helpers';

const fieldClassName = 'field-control';
const textareaClassName = 'field-control min-h-[112px] py-3';

type Props = {
  onLogout: () => void;
};

type CommentComposer = {
  targetType: 'deal' | 'client' | 'partner' | 'publication';
  targetId: string;
  body: string;
};

function getModuleIcon(module: CrmModule) {
  if (module === 'dashboard') return <LayoutDashboard className="h-4 w-4" />;
  if (module === 'clients') return <Users2 className="h-4 w-4" />;
  if (module === 'partners') return <Factory className="h-4 w-4" />;
  if (module === 'tasks') return <ListTodo className="h-4 w-4" />;
  if (module === 'history') return <History className="h-4 w-4" />;
  return <FileText className="h-4 w-4" />;
}

function includesSearch(values: Array<string | undefined>, search: string) {
  const normalized = search.trim().toLowerCase();
  if (!normalized) return true;
  return values.some((value) => value?.toLowerCase().includes(normalized));
}

export function CrmWorkspace({ onLogout }: Props) {
  const orderbook = useOrderBookStore();
  const crm = useCrmStore();

  const currentUser = useMemo(
    () => crm.users.find((user) => user.id === crm.currentUserId) ?? crm.users[0],
    [crm.currentUserId, crm.users]
  );

  const permissions = {
    canEdit: currentUser?.role !== 'viewer',
    canPublish: currentUser?.role !== 'viewer',
    canAssign: currentUser?.role !== 'viewer',
    canManageRoles: currentUser?.role === 'admin',
  };

  const [activeCompanyKind, setActiveCompanyKind] = useState<CrmCompanyKind>('client');
  const [editingPublicationId, setEditingPublicationId] = useState<string | null>(null);
  const [editingCompanyId, setEditingCompanyId] = useState<string | null>(null);
  const [editingDealId, setEditingDealId] = useState<string | null>(null);
  const [editingTaskId, setEditingTaskId] = useState<string | null>(null);
  const [publicationDraft, setPublicationDraft] = useState<OrderDraft>(createPublicationDraft);
  const [publicationRelation, setPublicationRelation] = useState<PublicationRelationDraft>(createPublicationRelation);
  const [companyDraft, setCompanyDraft] = useState(() => createCompanyDraft(currentUser?.id ?? 'user-admin', currentUser?.region));
  const [dealDraft, setDealDraft] = useState(() => createDealDraft(currentUser?.id ?? 'user-admin', currentUser?.region));
  const [taskDraft, setTaskDraft] = useState(() => createTaskDraft(currentUser?.id ?? 'user-admin'));
  const [comment, setComment] = useState<CommentComposer>({ targetType: 'deal', targetId: '', body: '' });

  useEffect(() => {
    if (!currentUser) return;
    if (!editingCompanyId) setCompanyDraft((state) => ({ ...state, ownerId: currentUser.id }));
    if (!editingDealId) setDealDraft((state) => ({ ...state, ownerId: currentUser.id }));
    if (!editingTaskId) setTaskDraft((state) => ({ ...state, ownerId: currentUser.id }));
  }, [currentUser, editingCompanyId, editingDealId, editingTaskId]);

  const usersById = useMemo(() => Object.fromEntries(crm.users.map((user) => [user.id, user])), [crm.users]);
  const publicationLinksById = useMemo(
    () => Object.fromEntries(crm.publicationLinks.map((link) => [link.publicationId, link])),
    [crm.publicationLinks]
  );
  const allRegions = useMemo(() => {
    const values = new Set(regionOptions.map((item) => item.value));
    crm.clients.forEach((item) => values.add(item.region));
    crm.partners.forEach((item) => values.add(item.region));
    crm.deals.forEach((item) => values.add(item.region));
    orderbook.orders.forEach((item) => values.add(item.region));
    return Array.from(values).sort((a, b) => a.localeCompare(b, 'ru'));
  }, [crm.clients, crm.deals, crm.partners, orderbook.orders]);

  const filters = crm.filters;
  const filteredClients = crm.clients.filter((item) => {
    if (filters.ownerId !== 'all' && item.ownerId !== filters.ownerId) return false;
    if (filters.region !== 'all' && item.region !== filters.region) return false;
    if (filters.stage !== 'all' && item.status !== filters.stage) return false;
    return includesSearch([item.companyName, item.contactName, item.email, item.note, item.segment], filters.search);
  });
  const filteredPartners = crm.partners.filter((item) => {
    if (filters.ownerId !== 'all' && item.ownerId !== filters.ownerId) return false;
    if (filters.region !== 'all' && item.region !== filters.region) return false;
    if (filters.stage !== 'all' && item.status !== filters.stage) return false;
    return includesSearch([item.companyName, item.contactName, item.email, item.note, item.segment], filters.search);
  });
  const filteredDeals = crm.deals.filter((item) => {
    if (filters.ownerId !== 'all' && item.ownerId !== filters.ownerId) return false;
    if (filters.region !== 'all' && item.region !== filters.region) return false;
    if (filters.stage !== 'all' && item.stage !== filters.stage) return false;
    const company = item.clientId
      ? crm.clients.find((record) => record.id === item.clientId)?.companyName
      : crm.partners.find((record) => record.id === item.partnerId)?.companyName;
    return includesSearch([item.title, item.nextStep, company], filters.search);
  });
  const filteredTasks = crm.tasks.filter((item) => {
    if (filters.ownerId !== 'all' && item.ownerId !== filters.ownerId) return false;
    if (filters.stage !== 'all' && item.status !== filters.stage) return false;
    return includesSearch([item.title, item.description], filters.search);
  });
  const filteredOrders = [...orderbook.orders]
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime())
    .filter((item) => {
      const ownerId = publicationLinksById[item.id]?.ownerId ?? currentUser?.id ?? '';
      if (filters.ownerId !== 'all' && ownerId !== filters.ownerId) return false;
      if (filters.region !== 'all' && item.region !== filters.region) return false;
      return includesSearch([item.cropName, item.company, item.region, item.city, item.comments], filters.search);
    });

  const metrics = [
    { label: 'Клиенты', value: formatNumber(crm.clients.length), hint: `${filteredClients.length} по фильтру` },
    { label: 'Сделки', value: formatNumber(crm.deals.length), hint: `${crm.deals.filter((item) => item.stage !== 'won' && item.stage !== 'lost').length} активных` },
    { label: 'Задачи', value: formatNumber(crm.tasks.filter((item) => item.status !== 'done').length), hint: `${crm.tasks.filter((item) => item.status === 'done').length} выполнено` },
    { label: 'Публикации', value: formatNumber(orderbook.orders.filter((item) => item.published).length), hint: `${crm.publicationLinks.length} связаны с CRM` },
  ];

  const commentOptions = comment.targetType === 'client'
    ? filteredClients.map((item) => ({ value: item.id, label: item.companyName }))
    : comment.targetType === 'partner'
      ? filteredPartners.map((item) => ({ value: item.id, label: item.companyName }))
      : comment.targetType === 'publication'
        ? filteredOrders.map((item) => ({ value: item.id, label: item.cropName }))
        : filteredDeals.map((item) => ({ value: item.id, label: item.title }));

  useEffect(() => {
    if (!commentOptions.some((item) => item.value === comment.targetId)) {
      setComment((state) => ({ ...state, targetId: commentOptions[0]?.value ?? '' }));
    }
  }, [comment.targetId, commentOptions]);

  const resetPublication = () => {
    setEditingPublicationId(null);
    setPublicationDraft(createPublicationDraft());
    setPublicationRelation(createPublicationRelation());
  };
  const resetCompany = () => {
    setEditingCompanyId(null);
    setCompanyDraft(createCompanyDraft(currentUser?.id ?? 'user-admin', currentUser?.region));
  };
  const resetDeal = () => {
    setEditingDealId(null);
    setDealDraft(createDealDraft(currentUser?.id ?? 'user-admin', currentUser?.region));
  };
  const resetTask = () => {
    setEditingTaskId(null);
    setTaskDraft(createTaskDraft(currentUser?.id ?? 'user-admin'));
  };

  const handlePublicationChange = <K extends keyof OrderDraft>(key: K, value: OrderDraft[K]) => {
    setPublicationDraft((state) => {
      if (key === 'board') {
        const board = value as ListingBoard;
        return { ...state, board, type: deriveTypeByBoard(board), source: deriveSourceByBoard(board), company: board === ListingBoard.PARTNER_REQUESTS ? 'Партнер проекта' : 'AGRO VELES' };
      }
      return { ...state, [key]: value };
    });
  };

  const handlePublicationSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!permissions.canEdit || !currentUser) return;
    const normalized = { ...publicationDraft, type: deriveTypeByBoard(publicationDraft.board), source: deriveSourceByBoard(publicationDraft.board), paymentDays: publicationDraft.isAcceptance ? publicationDraft.paymentDays : 0 };
    const publicationId = editingPublicationId ? editingPublicationId : orderbook.createOrder(normalized);
    if (editingPublicationId) orderbook.updateOrder(editingPublicationId, normalized);
    if (publicationRelation.dealId || publicationRelation.clientId || publicationRelation.partnerId) {
      crm.linkPublication({ publicationId, dealId: publicationRelation.dealId || undefined, clientId: publicationRelation.clientId || undefined, partnerId: publicationRelation.partnerId || undefined, ownerId: currentUser.id });
    } else {
      crm.unlinkPublication(publicationId);
    }
    resetPublication();
  };

  const handleCompanySubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!permissions.canEdit) return;
    crm.upsertCompany(activeCompanyKind, companyDraft, editingCompanyId ?? undefined);
    resetCompany();
  };

  const handleDealSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!permissions.canEdit || !currentUser) return;
    const dealId = crm.upsertDeal({ ...dealDraft, clientId: dealDraft.clientId || undefined, partnerId: dealDraft.partnerId || undefined, publicationId: dealDraft.publicationId || undefined }, editingDealId ?? undefined);
    if (dealDraft.publicationId) crm.linkPublication({ publicationId: dealDraft.publicationId, dealId, clientId: dealDraft.clientId || undefined, partnerId: dealDraft.partnerId || undefined, ownerId: currentUser.id });
    resetDeal();
  };

  const handleTaskSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!permissions.canEdit) return;
    crm.upsertTask(taskDraft, editingTaskId ?? undefined);
    resetTask();
  };

  const handleCommentSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!permissions.canEdit || !currentUser || !comment.targetId || !comment.body.trim()) return;
    crm.addComment({ targetType: comment.targetType, targetId: comment.targetId, authorId: currentUser.id, body: comment.body.trim() });
    setComment((state) => ({ ...state, body: '' }));
  };

  const openPublication = (order: Order) => {
    const relation = publicationLinksById[order.id];
    const { id, createdAt, updatedAt, ...draft } = order;
    void createdAt;
    void updatedAt;
    setEditingPublicationId(id);
    setPublicationDraft(draft);
    setPublicationRelation({ dealId: relation?.dealId ?? '', clientId: relation?.clientId ?? '', partnerId: relation?.partnerId ?? '' });
    crm.setActiveModule('publications');
  };
  const activeRecords = crm.activeModule === 'partners' ? filteredPartners : filteredClients;

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:justify-between">
        <div className="max-w-4xl">
          <p className="eyebrow">CRM module</p>
          <h1 className="section-title mt-2 text-3xl md:text-4xl">
            Кабинет менеджера AGRO VELES: CRM, публикации и контроль воронки
          </h1>
          <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base">
            Кабинет объединяет клиентов, партнеров, сделки, статусы, задачи, комментарии и публикации в стакане в одном рабочем модуле.
          </p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select value={currentUser?.id ?? ''} onChange={(event) => crm.setCurrentUser(event.target.value)} className={fieldClassName}>
            {crm.users.map((user) => (
              <option key={user.id} value={user.id}>
                {user.name} · {getRoleLabel(user.role)}
              </option>
            ))}
          </select>
          <Button variant="outline" onClick={onLogout} className="h-12 rounded-full px-5 text-sm font-semibold">
            Выйти
          </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => (
          <Card key={metric.label} className="panel p-5">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">{metric.label}</p>
            <p className="mt-4 font-display text-3xl font-bold text-foreground">{metric.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{metric.hint}</p>
          </Card>
        ))}
      </div>

      <Card className="panel panel-premium p-5">
        <div className="grid gap-3 xl:grid-cols-[minmax(0,1.5fr)_repeat(3,minmax(0,1fr))]">
          <label className="space-y-2">
            <span className="text-sm font-medium text-ink-soft">Поиск по CRM</span>
            <div className="relative">
              <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-muted" />
              <input value={filters.search} onChange={(event) => crm.setFilters({ search: event.target.value })} className="field-control pl-11" placeholder="Клиент, сделка, публикация, комментарий" />
            </div>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-ink-soft">Ответственный</span>
            <select value={filters.ownerId} onChange={(event) => crm.setFilters({ ownerId: event.target.value })} className={fieldClassName}>
              <option value="all">Все менеджеры</option>
              {crm.users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-ink-soft">Статус</span>
            <select value={filters.stage} onChange={(event) => crm.setFilters({ stage: event.target.value })} className={fieldClassName}>
              <option value="all">Все статусы</option>
              {crmStageOptions.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
              {crmTaskStatusOptions.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}
            </select>
          </label>
          <label className="space-y-2">
            <span className="text-sm font-medium text-ink-soft">Регион</span>
            <select value={filters.region} onChange={(event) => crm.setFilters({ region: event.target.value })} className={fieldClassName}>
              <option value="all">Все регионы</option>
              {allRegions.map((region) => <option key={region} value={region}>{region}</option>)}
            </select>
          </label>
        </div>
        <div className="mt-4 flex flex-wrap justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <span className={`chip-soft ${getStageTone(currentUser?.role === 'admin' ? 'won' : currentUser?.role === 'viewer' ? 'waiting' : 'qualified')}`}>{getRoleLabel(currentUser?.role ?? 'manager')}</span>
            <span className="chip-soft">{currentUser?.region}</span>
            <span className="chip-soft">{permissions.canPublish ? 'Публикация разрешена' : 'Режим просмотра'}</span>
          </div>
          <Button variant="outline" onClick={crm.clearFilters} className="h-11 rounded-full px-4 text-sm font-semibold">Сбросить фильтры</Button>
        </div>
      </Card>

      <Card className="panel-soft p-5">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Простой сценарий работы</p>
            <h2 className="mt-2 text-2xl font-semibold text-foreground">Контрагент → Сделка → Задача → Публикация</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
              Кабинет упрощен под менеджеров 30–50+: сначала заводим клиента или партнера, потом переводим его в сделку,
              ставим ближайшее действие и только после этого публикуем позицию в стакан.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button type="button" variant="outline" onClick={() => crm.setActiveModule('clients')} className="h-10 rounded-full px-4 text-sm font-semibold">
              1. Клиент
            </Button>
            <Button type="button" variant="outline" onClick={() => crm.setActiveModule('deals')} className="h-10 rounded-full px-4 text-sm font-semibold">
              2. Сделка
            </Button>
            <Button type="button" variant="outline" onClick={() => crm.setActiveModule('tasks')} className="h-10 rounded-full px-4 text-sm font-semibold">
              3. Задача
            </Button>
            <Button type="button" variant="outline" onClick={() => crm.setActiveModule('publications')} className="h-10 rounded-full px-4 text-sm font-semibold">
              4. Публикация
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid gap-6 xl:grid-cols-[260px_minmax(0,1fr)] 2xl:grid-cols-[260px_minmax(0,1fr)_320px]">
        <Card className="panel p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Модули</p>
              <h2 className="mt-2 text-2xl font-semibold text-foreground">CRM-рабочее место</h2>
            </div>
          </div>
          <div className="mt-5 grid gap-2 sm:grid-cols-2 xl:grid-cols-1">
            {crmModuleOptions.map((module) => {
              const active = crm.activeModule === module.value;
              const count = module.value === 'clients' ? filteredClients.length : module.value === 'partners' ? filteredPartners.length : module.value === 'deals' ? filteredDeals.length : module.value === 'publications' ? filteredOrders.length : module.value === 'tasks' ? filteredTasks.length : crm.activities.length;
              return (
                <button key={module.value} type="button" onClick={() => crm.setActiveModule(module.value)} className={`rounded-[1.35rem] border px-4 py-4 text-left transition ${active ? 'border-foreground bg-foreground text-ink-inverse shadow-panel' : 'border-line bg-surface-soft text-foreground hover:border-line-strong hover:bg-surface'}`}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex items-center gap-2 text-sm font-semibold">{getModuleIcon(module.value)}{module.label}</span>
                    <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${active ? 'bg-white/10 text-white' : 'bg-surface text-ink-muted'}`}>{count}</span>
                  </div>
                  <p className={`mt-2 text-sm leading-5 ${active ? 'text-white/76' : 'text-muted-foreground'}`}>{module.description}</p>
                </button>
              );
            })}
          </div>
          <div className="mt-5 rounded-[1.4rem] border border-line bg-surface-soft p-4 text-sm leading-6 text-muted-foreground">
            Слабое место старого кабинета было в том, что публикации жили отдельно от клиентов, задач и истории. Теперь кабинет собран как CRM-модуль со связью записи и стакана.
          </div>
        </Card>

        <div className="space-y-6">
          {crm.activeModule === 'dashboard' ? (
            <Card className="panel p-6">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Dashboard</p>
                  <h2 className="section-title mt-2">Сводка по воронке и публикациям</h2>
                </div>
                <span className="chip-soft">{crm.publicationLinks.length} связок CRM ↔ стакан</span>
              </div>
              <div className="mt-6 grid gap-4 xl:grid-cols-2">
                <div className="rounded-[1.6rem] border border-line bg-surface-soft p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Этапы сделок</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    {crmStageOptions.map((stage) => <div key={stage.value} className="rounded-[1.2rem] border border-line bg-surface px-4 py-3"><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStageTone(stage.value)}`}>{stage.label}</span><p className="mt-3 text-3xl font-semibold text-foreground">{crm.deals.filter((item) => item.stage === stage.value).length}</p></div>)}
                  </div>
                </div>
                <div className="rounded-[1.6rem] border border-line bg-surface-soft p-5">
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Ближайшие задачи</p>
                  <div className="mt-4 space-y-3">
                    {filteredTasks.filter((item) => item.status !== 'done').slice(0, 4).map((task) => <div key={task.id} className="rounded-[1.2rem] border border-line bg-surface px-4 py-3"><div className="flex items-start justify-between gap-3"><div><p className="text-sm font-semibold text-foreground">{task.title}</p><p className="mt-1 text-sm text-muted-foreground">{usersById[task.ownerId]?.name}</p></div><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getPriorityTone(task.priority)}`}>{crmPriorityOptions.find((item) => item.value === task.priority)?.label}</span></div><p className="mt-2 text-sm text-ink-soft">Срок: {formatDate(task.dueDate)}</p></div>)}
                  </div>
                </div>
              </div>
            </Card>
          ) : null}

          {crm.activeModule === 'clients' || crm.activeModule === 'partners' ? (
            <>
              <Card className="panel p-6">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">{crm.activeModule === 'clients' ? 'Клиенты' : 'Партнеры'}</p>
                    <h2 className="section-title mt-2">{editingCompanyId ? 'Редактирование карточки' : 'Новая карточка CRM'}</h2>
                  </div>
                  <div className="flex gap-2">
                    <Button type="button" variant={activeCompanyKind === 'client' ? 'secondary' : 'outline'} onClick={() => { setActiveCompanyKind('client'); crm.setActiveModule('clients'); resetCompany(); }} className="h-10 rounded-full px-4 text-sm font-semibold"><Building2 className="mr-2 h-4 w-4" />Клиент</Button>
                    <Button type="button" variant={activeCompanyKind === 'partner' ? 'secondary' : 'outline'} onClick={() => { setActiveCompanyKind('partner'); crm.setActiveModule('partners'); resetCompany(); }} className="h-10 rounded-full px-4 text-sm font-semibold"><Factory className="mr-2 h-4 w-4" />Партнер</Button>
                  </div>
                </div>
                <form onSubmit={handleCompanySubmit} className="mt-6 grid gap-4 xl:grid-cols-2">
                  <input value={companyDraft.companyName} onChange={(event) => setCompanyDraft((state) => ({ ...state, companyName: event.target.value }))} className={fieldClassName} placeholder="Компания" disabled={!permissions.canEdit} />
                  <input value={companyDraft.contactName} onChange={(event) => setCompanyDraft((state) => ({ ...state, contactName: event.target.value }))} className={fieldClassName} placeholder="Контактное лицо" disabled={!permissions.canEdit} />
                  <input value={companyDraft.phone} onChange={(event) => setCompanyDraft((state) => ({ ...state, phone: event.target.value }))} className={fieldClassName} placeholder="Телефон" disabled={!permissions.canEdit} />
                  <select value={companyDraft.region} onChange={(event) => setCompanyDraft((state) => ({ ...state, region: event.target.value }))} className={fieldClassName} disabled={!permissions.canEdit}>{allRegions.map((region) => <option key={region} value={region}>{region}</option>)}</select>
                  <select value={companyDraft.status} onChange={(event) => setCompanyDraft((state) => ({ ...state, status: event.target.value as typeof companyDraft.status }))} className={fieldClassName} disabled={!permissions.canEdit}>{crmStageOptions.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select>
                  <details className="xl:col-span-2 rounded-[1.25rem] border border-line bg-surface-soft p-4">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                      Дополнительные поля контрагента
                    </summary>
                    <div className="mt-4 grid gap-4 xl:grid-cols-2">
                      <input value={companyDraft.email} onChange={(event) => setCompanyDraft((state) => ({ ...state, email: event.target.value }))} className={fieldClassName} placeholder="Email" disabled={!permissions.canEdit} />
                      <input value={companyDraft.segment} onChange={(event) => setCompanyDraft((state) => ({ ...state, segment: event.target.value }))} className={fieldClassName} placeholder="Сегмент" disabled={!permissions.canEdit} />
                      <select value={companyDraft.source} onChange={(event) => setCompanyDraft((state) => ({ ...state, source: event.target.value as typeof companyDraft.source }))} className={fieldClassName} disabled={!permissions.canEdit}>{crmSourceOptions.map((source) => <option key={source.value} value={source.value}>{source.label}</option>)}</select>
                      <textarea value={companyDraft.note} onChange={(event) => setCompanyDraft((state) => ({ ...state, note: event.target.value }))} className={textareaClassName} placeholder="Комментарий менеджера" disabled={!permissions.canEdit} />
                    </div>
                  </details>
                  <div className="xl:col-span-2 flex justify-end gap-3"><Button type="button" variant="outline" onClick={resetCompany} className="h-11 rounded-full px-4 text-sm font-semibold">Сбросить</Button><Button disabled={!permissions.canEdit} className="h-11 rounded-full px-5 text-sm font-semibold"><Plus className="mr-2 h-4 w-4" />Сохранить</Button></div>
                </form>
              </Card>
              <Card className="panel p-6">
                <div className="flex items-center justify-between gap-3"><h2 className="section-title">{crm.activeModule === 'clients' ? 'Клиентская база' : 'Партнерская сеть'}</h2><span className="chip-soft">{activeRecords.length} записей</span></div>
                <div className="mt-6 space-y-3">{activeRecords.map((record) => <div key={record.id} className="rounded-[1.45rem] border border-line bg-surface-soft p-4"><div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between"><div><div className="flex flex-wrap gap-2"><p className="text-sm font-semibold text-foreground">{record.companyName}</p><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStageTone(record.status)}`}>{crmStageOptions.find((item) => item.value === record.status)?.label}</span></div><p className="mt-1 text-sm text-muted-foreground">{record.contactName} · {record.phone} · {record.email}</p><p className="mt-2 text-sm text-ink-soft">{record.note}</p></div><div className="flex flex-wrap gap-2"><span className="chip-soft">{record.region}</span><span className="chip-soft">{usersById[record.ownerId]?.name}</span></div></div><div className="mt-4 flex justify-end"><Button type="button" variant="outline" onClick={() => { setActiveCompanyKind(record.kind); setEditingCompanyId(record.id); setCompanyDraft({ companyName: record.companyName, contactName: record.contactName, phone: record.phone, email: record.email, region: record.region, segment: record.segment, status: record.status, ownerId: record.ownerId, source: record.source, note: record.note, lastContactAt: record.lastContactAt }); }} className="h-10 rounded-full px-4 text-sm font-semibold"><Pencil className="mr-2 h-4 w-4" />Редактировать</Button></div></div>)}</div>
              </Card>
            </>
          ) : null}
          {crm.activeModule === 'deals' ? (
            <>
              <Card className="panel p-6">
                <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Сделки</p><h2 className="section-title mt-2">{editingDealId ? 'Редактирование сделки' : 'Новая сделка'}</h2></div><Button type="button" variant="outline" onClick={resetDeal} className="h-11 rounded-full px-4 text-sm font-semibold">Сбросить</Button></div>
                <form onSubmit={handleDealSubmit} className="mt-6 grid gap-4 xl:grid-cols-2">
                  <input value={dealDraft.title} onChange={(event) => setDealDraft((state) => ({ ...state, title: event.target.value }))} className={fieldClassName} placeholder="Название сделки" disabled={!permissions.canEdit} />
                  <select value={dealDraft.stage} onChange={(event) => setDealDraft((state) => ({ ...state, stage: event.target.value as typeof dealDraft.stage }))} className={fieldClassName} disabled={!permissions.canEdit}>{crmStageOptions.map((stage) => <option key={stage.value} value={stage.value}>{stage.label}</option>)}</select>
                  <select value={dealDraft.clientId} onChange={(event) => setDealDraft((state) => ({ ...state, clientId: event.target.value, partnerId: event.target.value ? '' : state.partnerId }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Клиент не выбран</option>{crm.clients.map((client) => <option key={client.id} value={client.id}>{client.companyName}</option>)}</select>
                  <select value={dealDraft.partnerId} onChange={(event) => setDealDraft((state) => ({ ...state, partnerId: event.target.value, clientId: event.target.value ? '' : state.clientId }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Партнер не выбран</option>{crm.partners.map((partner) => <option key={partner.id} value={partner.id}>{partner.companyName}</option>)}</select>
                  <input type="number" value={dealDraft.volume} onChange={(event) => setDealDraft((state) => ({ ...state, volume: Number(event.target.value) }))} className={fieldClassName} placeholder="Объем, т" disabled={!permissions.canEdit} />
                  <input type="number" value={dealDraft.price} onChange={(event) => setDealDraft((state) => ({ ...state, price: Number(event.target.value) }))} className={fieldClassName} placeholder="Цена, ₽/т" disabled={!permissions.canEdit} />
                  <textarea value={dealDraft.nextStep} onChange={(event) => setDealDraft((state) => ({ ...state, nextStep: event.target.value }))} className={`${textareaClassName} xl:col-span-2`} placeholder="Следующее действие" disabled={!permissions.canEdit} />
                  <details className="xl:col-span-2 rounded-[1.25rem] border border-line bg-surface-soft p-4">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                      Дополнительные параметры сделки
                    </summary>
                    <div className="mt-4 grid gap-4 xl:grid-cols-2">
                      <select value={dealDraft.crop} onChange={(event) => setDealDraft((state) => ({ ...state, crop: event.target.value as CropType }))} className={fieldClassName} disabled={!permissions.canEdit}>{cropOptions.map((crop) => <option key={crop.value} value={crop.value}>{crop.label}</option>)}</select>
                      <select value={dealDraft.board} onChange={(event) => setDealDraft((state) => ({ ...state, board: event.target.value as ListingBoard }))} className={fieldClassName} disabled={!permissions.canEdit}>{boardOptions.map((board) => <option key={board.value} value={board.value}>{board.label}</option>)}</select>
                      <input type="number" value={dealDraft.probability} onChange={(event) => setDealDraft((state) => ({ ...state, probability: Number(event.target.value) }))} className={fieldClassName} placeholder="Вероятность, %" disabled={!permissions.canEdit} />
                      <select value={dealDraft.publicationId} onChange={(event) => setDealDraft((state) => ({ ...state, publicationId: event.target.value }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Публикация не выбрана</option>{filteredOrders.map((order) => <option key={order.id} value={order.id}>{order.cropName}</option>)}</select>
                    </div>
                  </details>
                  <div className="xl:col-span-2 flex justify-end"><Button disabled={!permissions.canEdit} className="h-11 rounded-full px-5 text-sm font-semibold"><Plus className="mr-2 h-4 w-4" />Сохранить сделку</Button></div>
                </form>
              </Card>
              <Card className="panel p-6"><div className="flex items-center justify-between gap-3"><h2 className="section-title">Воронка сделок</h2><span className="chip-soft">{filteredDeals.length} сделок</span></div><div className="mt-6 grid gap-4 xl:grid-cols-2">{filteredDeals.map((deal) => <div key={deal.id} className="rounded-[1.45rem] border border-line bg-surface-soft p-4"><div className="flex flex-wrap items-center gap-2"><p className="text-sm font-semibold text-foreground">{deal.title}</p><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStageTone(deal.stage)}`}>{crmStageOptions.find((item) => item.value === deal.stage)?.label}</span></div><p className="mt-2 text-sm text-muted-foreground">{deal.clientId ? crm.clients.find((item) => item.id === deal.clientId)?.companyName : crm.partners.find((item) => item.id === deal.partnerId)?.companyName} · {usersById[deal.ownerId]?.name}</p><div className="mt-3 flex flex-wrap gap-2"><span className="chip-soft">{formatCurrency(deal.value)}</span><span className="chip-soft">{deal.probability}% вероятность</span><span className="chip-soft">{formatNumber(deal.volume)} т</span></div><p className="mt-3 text-sm text-ink-soft">{deal.nextStep}</p><div className="mt-4 flex justify-end"><Button type="button" variant="outline" onClick={() => { setEditingDealId(deal.id); setDealDraft({ title: deal.title, clientId: deal.clientId ?? '', partnerId: deal.partnerId ?? '', ownerId: deal.ownerId, stage: deal.stage, crop: deal.crop, board: deal.board, region: deal.region, volume: deal.volume, price: deal.price, probability: deal.probability, nextStep: deal.nextStep, publicationId: deal.publicationId ?? '' }); }} className="h-10 rounded-full px-4 text-sm font-semibold"><Pencil className="mr-2 h-4 w-4" />Редактировать</Button></div></div>)}</div></Card>
            </>
          ) : null}
          {crm.activeModule === 'publications' ? (
            <>
              <Card className="panel p-6">
                <div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Публикации</p><h2 className="section-title mt-2">{editingPublicationId ? 'Редактирование публикации' : 'Новая публикация в стакан'}</h2></div><Button type="button" variant="outline" onClick={resetPublication} className="h-11 rounded-full px-4 text-sm font-semibold">Сбросить</Button></div>
                <form onSubmit={handlePublicationSubmit} className="mt-6 grid gap-4 xl:grid-cols-2">
                  <select value={publicationDraft.board} onChange={(event) => handlePublicationChange('board', event.target.value as ListingBoard)} className={fieldClassName} disabled={!permissions.canEdit}>{boardOptions.map((board) => <option key={board.value} value={board.value}>{board.label}</option>)}</select>
                  <input value={publicationDraft.cropName} onChange={(event) => handlePublicationChange('cropName', event.target.value)} className={fieldClassName} placeholder="Название карточки" disabled={!permissions.canEdit} />
                  <input type="number" value={publicationDraft.volume} onChange={(event) => handlePublicationChange('volume', Number(event.target.value))} className={fieldClassName} placeholder="Объем, т" disabled={!permissions.canEdit} />
                  <input type="number" value={publicationDraft.price} onChange={(event) => handlePublicationChange('price', Number(event.target.value))} className={fieldClassName} placeholder="Цена, ₽/т" disabled={!permissions.canEdit} />
                  <select value={publicationDraft.region} onChange={(event) => handlePublicationChange('region', event.target.value)} className={fieldClassName} disabled={!permissions.canEdit}>{allRegions.map((region) => <option key={region} value={region}>{region}</option>)}</select>
                  <input value={publicationDraft.paymentTerms} onChange={(event) => handlePublicationChange('paymentTerms', event.target.value)} className={fieldClassName} placeholder="Условия оплаты" disabled={!permissions.canEdit} />
                  <label className="flex items-center gap-3 rounded-[1.25rem] border border-line bg-surface-soft px-4 py-3 text-sm text-foreground">
                    <input type="checkbox" checked={publicationDraft.isAcceptance} onChange={(event) => handlePublicationChange('isAcceptance', event.target.checked)} className="h-4 w-4 rounded border-input" disabled={!permissions.canEdit} />
                    <span>Позиция связана с приемкой</span>
                  </label>
                  <input type="number" value={publicationDraft.paymentDays} onChange={(event) => handlePublicationChange('paymentDays', Number(event.target.value))} className={fieldClassName} placeholder="Постоплата, дней" disabled={!permissions.canEdit || !publicationDraft.isAcceptance} />
                  <label className="flex items-center gap-3 rounded-[1.25rem] border border-line bg-surface-soft px-4 py-3 text-sm text-foreground">
                    <input type="checkbox" checked={publicationDraft.published} onChange={(event) => handlePublicationChange('published', event.target.checked)} className="h-4 w-4 rounded border-input" disabled={!permissions.canPublish} />
                    <span>Публиковать сразу</span>
                  </label>
                  <details className="xl:col-span-2 rounded-[1.25rem] border border-line bg-surface-soft p-4">
                    <summary className="cursor-pointer list-none text-sm font-semibold text-foreground">
                      Связь с CRM и дополнительные поля публикации
                    </summary>
                    <div className="mt-4 grid gap-4 xl:grid-cols-2">
                      <select value={publicationDraft.status} onChange={(event) => handlePublicationChange('status', event.target.value as OrderStatus)} className={fieldClassName} disabled={!permissions.canEdit}>{statusOptions.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select>
                      <select value={publicationDraft.crop} onChange={(event) => handlePublicationChange('crop', event.target.value as CropType)} className={fieldClassName} disabled={!permissions.canEdit}>{cropOptions.map((crop) => <option key={crop.value} value={crop.value}>{crop.label}</option>)}</select>
                      <select value={publicationRelation.dealId} onChange={(event) => setPublicationRelation((state) => ({ ...state, dealId: event.target.value }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Сделка не выбрана</option>{crm.deals.map((deal) => <option key={deal.id} value={deal.id}>{deal.title}</option>)}</select>
                      <select value={publicationRelation.clientId} onChange={(event) => setPublicationRelation((state) => ({ ...state, clientId: event.target.value, partnerId: event.target.value ? '' : state.partnerId }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Клиент не выбран</option>{crm.clients.map((client) => <option key={client.id} value={client.id}>{client.companyName}</option>)}</select>
                      <select value={publicationRelation.partnerId} onChange={(event) => setPublicationRelation((state) => ({ ...state, partnerId: event.target.value, clientId: event.target.value ? '' : state.clientId }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Партнер не выбран</option>{crm.partners.map((partner) => <option key={partner.id} value={partner.id}>{partner.companyName}</option>)}</select>
                      <textarea value={publicationDraft.comments} onChange={(event) => handlePublicationChange('comments', event.target.value)} className={textareaClassName} placeholder="Комментарий для карточки" disabled={!permissions.canEdit} />
                    </div>
                  </details>
                  <div className="xl:col-span-2 flex justify-end"><Button disabled={!permissions.canEdit} className="h-11 rounded-full px-5 text-sm font-semibold"><Plus className="mr-2 h-4 w-4" />Сохранить публикацию</Button></div>
                </form>
              </Card>
              <Card className="panel p-6"><div className="flex items-center justify-between gap-3"><h2 className="section-title">Лента публикаций</h2><span className="chip-soft">{filteredOrders.length} записей</span></div><div className="mt-6 space-y-3">{filteredOrders.map((order) => <div key={order.id} className="rounded-[1.45rem] border border-line bg-surface-soft p-4"><div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between"><div><div className="flex flex-wrap gap-2"><p className="text-sm font-semibold text-foreground">{order.cropName}</p><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${order.published ? 'border-emerald/20 bg-emerald-soft text-olive-strong' : 'border-line bg-surface text-ink-soft'}`}>{order.published ? 'Опубликовано' : 'Черновик'}</span></div><p className="mt-1 text-sm text-muted-foreground">{formatCurrency(order.price)} · {formatNumber(order.volume)} т · {order.region}</p></div><div className="flex flex-wrap gap-2"><Button type="button" variant="outline" onClick={() => openPublication(order)} className="h-10 rounded-full px-4 text-sm font-semibold"><Pencil className="mr-2 h-4 w-4" />Редактировать</Button><Button type="button" variant="outline" onClick={() => { if (!permissions.canPublish) return; orderbook.togglePublished(order.id); }} className="h-10 rounded-full px-4 text-sm font-semibold">{order.published ? <EyeOff className="mr-2 h-4 w-4" /> : <Eye className="mr-2 h-4 w-4" />}{order.published ? 'Снять' : 'Опубликовать'}</Button><Button type="button" variant="outline" onClick={() => { if (!permissions.canEdit) return; crm.unlinkPublication(order.id); orderbook.deleteOrder(order.id); }} className="h-10 rounded-full px-4 text-sm font-semibold text-destructive hover:text-destructive"><Trash2 className="mr-2 h-4 w-4" />Удалить</Button></div></div></div>)}</div></Card>
            </>
          ) : null}
          {crm.activeModule === 'tasks' ? (
            <>
              <Card className="panel p-6"><div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Задачи</p><h2 className="section-title mt-2">{editingTaskId ? 'Редактирование задачи' : 'Новая задача'}</h2></div><Button type="button" variant="outline" onClick={resetTask} className="h-11 rounded-full px-4 text-sm font-semibold">Сбросить</Button></div><form onSubmit={handleTaskSubmit} className="mt-6 grid gap-4 xl:grid-cols-2"><input value={taskDraft.title} onChange={(event) => setTaskDraft((state) => ({ ...state, title: event.target.value }))} className={fieldClassName} placeholder="Название задачи" disabled={!permissions.canEdit} /><select value={taskDraft.ownerId} onChange={(event) => setTaskDraft((state) => ({ ...state, ownerId: event.target.value }))} className={fieldClassName} disabled={!permissions.canAssign}>{crm.users.map((user) => <option key={user.id} value={user.id}>{user.name}</option>)}</select><select value={taskDraft.relatedType} onChange={(event) => setTaskDraft((state) => ({ ...state, relatedType: event.target.value as typeof taskDraft.relatedType, relatedId: '' }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="deal">Сделка</option><option value="client">Клиент</option><option value="partner">Партнер</option><option value="publication">Публикация</option></select><select value={taskDraft.relatedId} onChange={(event) => setTaskDraft((state) => ({ ...state, relatedId: event.target.value }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Связь не выбрана</option>{(taskDraft.relatedType === 'client' ? crm.clients.map((item) => ({ value: item.id, label: item.companyName })) : taskDraft.relatedType === 'partner' ? crm.partners.map((item) => ({ value: item.id, label: item.companyName })) : taskDraft.relatedType === 'publication' ? filteredOrders.map((item) => ({ value: item.id, label: item.cropName })) : crm.deals.map((item) => ({ value: item.id, label: item.title }))).map((item) => <option key={item.value} value={item.value}>{item.label}</option>)}</select><input type="date" value={taskDraft.dueDate} onChange={(event) => setTaskDraft((state) => ({ ...state, dueDate: event.target.value }))} className={fieldClassName} disabled={!permissions.canEdit} /><details className="xl:col-span-2 rounded-[1.25rem] border border-line bg-surface-soft p-4"><summary className="cursor-pointer list-none text-sm font-semibold text-foreground">Дополнительные параметры задачи</summary><div className="mt-4 grid gap-4 xl:grid-cols-2"><select value={taskDraft.status} onChange={(event) => setTaskDraft((state) => ({ ...state, status: event.target.value as typeof taskDraft.status }))} className={fieldClassName} disabled={!permissions.canEdit}>{crmTaskStatusOptions.map((status) => <option key={status.value} value={status.value}>{status.label}</option>)}</select><select value={taskDraft.priority} onChange={(event) => setTaskDraft((state) => ({ ...state, priority: event.target.value as typeof taskDraft.priority }))} className={fieldClassName} disabled={!permissions.canEdit}>{crmPriorityOptions.map((priority) => <option key={priority.value} value={priority.value}>{priority.label}</option>)}</select><textarea value={taskDraft.description} onChange={(event) => setTaskDraft((state) => ({ ...state, description: event.target.value }))} className={`${textareaClassName} xl:col-span-2`} placeholder="Описание задачи" disabled={!permissions.canEdit} /></div></details><div className="xl:col-span-2 flex justify-end"><Button disabled={!permissions.canEdit} className="h-11 rounded-full px-5 text-sm font-semibold"><Plus className="mr-2 h-4 w-4" />Сохранить задачу</Button></div></form></Card>
              <Card className="panel p-6"><div className="flex items-center justify-between gap-3"><h2 className="section-title">Список задач</h2><span className="chip-soft">{filteredTasks.length} задач</span></div><div className="mt-6 space-y-3">{filteredTasks.map((task) => <div key={task.id} className="rounded-[1.45rem] border border-line bg-surface-soft p-4"><div className="flex flex-col gap-3 xl:flex-row xl:items-start xl:justify-between"><div><div className="flex flex-wrap gap-2"><p className="text-sm font-semibold text-foreground">{task.title}</p><span className={`rounded-full border px-3 py-1 text-xs font-semibold ${getStageTone(task.status)}`}>{crmTaskStatusOptions.find((item) => item.value === task.status)?.label}</span></div><p className="mt-1 text-sm text-muted-foreground">{task.description}</p></div><div className="flex flex-wrap gap-2"><span className="chip-soft">{usersById[task.ownerId]?.name}</span><span className="chip-soft">{formatDate(task.dueDate)}</span></div></div><div className="mt-4 flex justify-end gap-2"><Button type="button" variant="outline" onClick={() => crm.setTaskStatus(task.id, task.status === 'done' ? 'todo' : 'done')} className="h-10 rounded-full px-4 text-sm font-semibold">{task.status === 'done' ? 'Вернуть' : 'Закрыть'}</Button><Button type="button" variant="outline" onClick={() => { setEditingTaskId(task.id); setTaskDraft({ title: task.title, description: task.description, status: task.status, priority: task.priority, ownerId: task.ownerId, dueDate: task.dueDate, relatedType: task.relatedType, relatedId: task.relatedId }); }} className="h-10 rounded-full px-4 text-sm font-semibold"><Pencil className="mr-2 h-4 w-4" />Редактировать</Button></div></div>)}</div></Card>
            </>
          ) : null}
          {crm.activeModule === 'history' ? (
            <Card className="panel p-6"><div className="flex items-center justify-between gap-3"><div><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">История</p><h2 className="section-title mt-2">Комментарии и действия</h2></div><span className="chip-soft">{crm.activities.length} событий</span></div><div className="mt-6 grid gap-4 xl:grid-cols-2"><div className="rounded-[1.6rem] border border-line bg-surface-soft p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Комментарии</p><div className="mt-4 space-y-3">{[...crm.comments].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8).map((item) => <div key={item.id} className="rounded-[1.2rem] border border-line bg-surface px-4 py-3"><p className="text-sm font-semibold text-foreground">{usersById[item.authorId]?.name}</p><p className="mt-2 text-sm leading-6 text-ink-soft">{item.body}</p><p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">{formatDate(item.createdAt)}</p></div>)}</div></div><div className="rounded-[1.6rem] border border-line bg-surface-soft p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Журнал действий</p><div className="mt-4 space-y-3">{[...crm.activities].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 8).map((item) => <div key={item.id} className="rounded-[1.2rem] border border-line bg-surface px-4 py-3"><p className="text-sm font-semibold text-foreground">{item.description}</p><p className="mt-2 text-sm text-muted-foreground">{usersById[item.actorId]?.name}</p><p className="mt-2 text-xs font-medium uppercase tracking-[0.18em] text-ink-muted">{formatDate(item.createdAt)}</p></div>)}</div></div></div></Card>
          ) : null}
        </div>

        <div className="space-y-6">
          <Card className="panel p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Комментарий</p><h2 className="mt-2 text-2xl font-semibold text-foreground">Быстрый комментарий по записи</h2><form onSubmit={handleCommentSubmit} className="mt-5 space-y-4"><select value={comment.targetType} onChange={(event) => setComment({ targetType: event.target.value as CommentComposer['targetType'], targetId: '', body: comment.body })} className={fieldClassName} disabled={!permissions.canEdit}><option value="deal">Сделка</option><option value="client">Клиент</option><option value="partner">Партнер</option><option value="publication">Публикация</option></select><select value={comment.targetId} onChange={(event) => setComment((state) => ({ ...state, targetId: event.target.value }))} className={fieldClassName} disabled={!permissions.canEdit}><option value="">Выберите запись</option>{commentOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select><textarea value={comment.body} onChange={(event) => setComment((state) => ({ ...state, body: event.target.value }))} className={textareaClassName} placeholder="Комментарий менеджера" disabled={!permissions.canEdit} /><Button disabled={!permissions.canEdit} className="h-11 w-full rounded-full text-sm font-semibold"><MessageSquareText className="mr-2 h-4 w-4" />Добавить комментарий</Button></form></Card>
          <Card className="panel p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Команда и права</p><div className="mt-5 space-y-3">{crm.users.map((user) => <div key={user.id} className={`rounded-[1.3rem] border px-4 py-3 ${user.id === currentUser?.id ? 'border-foreground bg-foreground text-ink-inverse' : 'border-line bg-surface-soft'}`}><div className="flex items-start justify-between gap-3"><div><p className={`text-sm font-semibold ${user.id === currentUser?.id ? 'text-white' : 'text-foreground'}`}>{user.name}</p><p className={`mt-1 text-sm ${user.id === currentUser?.id ? 'text-white/72' : 'text-muted-foreground'}`}>{user.focus}</p></div><span className={`rounded-full px-3 py-1 text-xs font-semibold ${user.id === currentUser?.id ? 'bg-white/10 text-white' : 'bg-surface text-ink-soft'}`}>{getRoleLabel(user.role)}</span></div><p className={`mt-3 text-xs uppercase tracking-[0.18em] ${user.id === currentUser?.id ? 'text-white/55' : 'text-ink-muted'}`}>{user.region}</p></div>)}</div></Card>
          <Card className="panel p-5"><p className="text-sm font-semibold uppercase tracking-[0.18em] text-ink-muted">Что уже есть</p><div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground"><p>Dashboard, клиенты, партнеры, сделки, публикации, задачи и история действий.</p><p>Поиск, фильтры, статусы, роли и права, а также связь CRM-записи с публикацией в стакане.</p><p>Единая B2B-стилистика без перегруза, с крупными зонами клика и более чистой иерархией.</p></div></Card>
        </div>
      </div>
    </div>
  );
}
