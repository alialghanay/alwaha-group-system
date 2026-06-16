import type { User, RoleDefinition, Event, Category, Item, RentalRequest, StocktakingSession, ActivityLog } from './types';

export const mockUsers: User[] = [
  { id: 'u1', name: 'المسؤول', email: 'admin@alwaha.ly', role: 'admin', active: true },
  { id: 'u2', name: 'سارة الديكور', email: 'sara@alwaha.ly', role: 'decorator', active: true },
  { id: 'u3', name: 'خالد المخزن', email: 'khaled@alwaha.ly', role: 'storekeeper', active: true },
];

export const mockRoles: RoleDefinition[] = [
  { id: 'admin', name: 'مسؤول', permissions: ['*'] },
  { id: 'decorator', name: 'مهندس ديكور', permissions: ['events.read.assigned', 'requests.create', 'requests.read.own'] },
  { id: 'storekeeper', name: 'أمين مخزن', permissions: ['inventory.*', 'requests.process', 'returns.*', 'stocktaking.*', 'reports.*'] },
];

export const mockEvents: Event[] = [
  { id: 'e1', name: 'حفل زفاف العلي', date: '2026-07-10', location: 'طرابلس - قاعة الأنوار', client: 'عائلة العلي', decoratorId: 'u2', archived: false },
  { id: 'e2', name: 'مؤتمر الأعمال', date: '2026-07-15', location: 'بنغازي - مركز المعارض', client: 'شركة النور', decoratorId: 'u2', archived: false },
];

export const mockCategories: Category[] = [
  { id: 'c1', name: 'أثاث' },
  { id: 'c2', name: 'إضاءة' },
  { id: 'c3', name: 'خلفيات' },
  { id: 'c4', name: 'سجاد' },
];

export const mockItems: Item[] = [
  { id: 'i1', name: 'كرسي ذهبي', code: 'CHR-001', categoryId: 'c1', totalQuantity: 120, availableQuantity: 80 },
  { id: 'i2', name: 'طاولة مستديرة', code: 'TBL-002', categoryId: 'c1', totalQuantity: 40, availableQuantity: 25 },
  { id: 'i3', name: 'إضاءة سبوت', code: 'LGT-003', categoryId: 'c2', totalQuantity: 60, availableQuantity: 45 },
  { id: 'i4', name: 'خلفية ورد بيضاء', code: 'BCK-004', categoryId: 'c3', totalQuantity: 10, availableQuantity: 7 },
  { id: 'i5', name: 'سجاد أحمر', code: 'CRP-005', categoryId: 'c4', totalQuantity: 30, availableQuantity: 20 },
];

export const mockRequests: RentalRequest[] = [
  { id: 'r1', eventId: 'e1', decoratorId: 'u2', status: 'pending', items: [{ itemId: 'i1', quantity: 20 }, { itemId: 'i3', quantity: 10 }], createdAt: '2026-06-10T10:00:00Z' },
];

export const mockStocktaking: StocktakingSession[] = [
  { id: 's1', name: 'جرد نصف العام', date: '2026-06-01', lines: [{ itemId: 'i1', bookQuantity: 120, actualQuantity: 118 }], approved: false },
];

export const mockLogs: ActivityLog[] = [
  { id: 'l1', userId: 'u1', action: 'إنشاء حدث', target: 'e1', createdAt: '2026-06-09T09:00:00Z' },
];
