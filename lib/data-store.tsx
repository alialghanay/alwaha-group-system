'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import type { User, RoleDefinition, Event, Category, Item, RentalRequest, StocktakingSession, ActivityLog, ReturnRecord } from './types';
import * as mock from './mock-data';

interface DataStoreContextValue {
  users: User[];
  roles: RoleDefinition[];
  events: Event[];
  categories: Category[];
  items: Item[];
  requests: RentalRequest[];
  stocktaking: StocktakingSession[];
  logs: ActivityLog[];
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (id: string, data: Partial<User>) => void;
  addEvent: (event: Omit<Event, 'id'>) => void;
  updateEvent: (id: string, data: Partial<Event>) => void;
  addRequest: (request: Omit<RentalRequest, 'id' | 'createdAt'>) => void;
  updateRequest: (id: string, data: Partial<RentalRequest>) => void;
  processReturn: (requestId: string, record: ReturnRecord) => void;
  addStocktaking: (session: Omit<StocktakingSession, 'id'>) => void;
  approveStocktaking: (id: string) => void;
  addLog: (log: Omit<ActivityLog, 'id' | 'createdAt'>) => void;
}

const DataStoreContext = createContext<DataStoreContextValue | undefined>(undefined);

export function DataStoreProvider({ children }: { children: React.ReactNode }) {
  const [users, setUsers] = useState<User[]>(mock.mockUsers);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [roles, setRoles] = useState<RoleDefinition[]>(mock.mockRoles);
  const [events, setEvents] = useState<Event[]>(mock.mockEvents);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  const [categories, setCategories] = useState<Category[]>(mock.mockCategories);
  const [items, setItems] = useState<Item[]>(mock.mockItems);
  const [requests, setRequests] = useState<RentalRequest[]>(mock.mockRequests);
  const [stocktaking, setStocktaking] = useState<StocktakingSession[]>(mock.mockStocktaking);
  const [logs, setLogs] = useState<ActivityLog[]>(mock.mockLogs);

  const addUser = useCallback((user: Omit<User, 'id'>) => {
    setUsers((prev) => [...prev, { ...user, id: `u${prev.length + 1}` }]);
  }, []);

  const updateUser = useCallback((id: string, data: Partial<User>) => {
    setUsers((prev) => prev.map((u) => (u.id === id ? { ...u, ...data } : u)));
  }, []);

  const addEvent = useCallback((event: Omit<Event, 'id'>) => {
    setEvents((prev) => [...prev, { ...event, id: `e${prev.length + 1}` }]);
  }, []);

  const updateEvent = useCallback((id: string, data: Partial<Event>) => {
    setEvents((prev) => prev.map((e) => (e.id === id ? { ...e, ...data } : e)));
  }, []);

  const addRequest = useCallback((request: Omit<RentalRequest, 'id' | 'createdAt'>) => {
    setRequests((prev) => [...prev, { ...request, id: `r${prev.length + 1}`, createdAt: new Date().toISOString() }]);
    setItems((prev) =>
      prev.map((item) => {
        const borrowed = request.items.find((i: { itemId: string; quantity: number }) => i.itemId === item.id)?.quantity ?? 0;
        return { ...item, availableQuantity: Math.max(0, item.availableQuantity - borrowed) };
      })
    );
  }, []);

  const updateRequest = useCallback((id: string, data: Partial<RentalRequest>) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, ...data } : r)));
  }, []);

  const processReturn = useCallback((requestId: string, record: ReturnRecord) => {
    setRequests((prev) => prev.map((r) => (r.id === requestId ? { ...r, status: 'returned' } : r)));
    setItems((prev) =>
      prev.map((item) => {
        const returned = record.returnedItems.find((i: { itemId: string; quantity: number }) => i.itemId === item.id)?.quantity ?? 0;
        const lost = record.lostItems.find((i: { itemId: string; quantity: number }) => i.itemId === item.id)?.quantity ?? 0;
        const damagedTotal =
          record.damagedItems.find(
            (i: { itemId: string; quantity: number; damageType: 'total' | 'partial' }) => i.itemId === item.id && i.damageType === 'total'
          )?.quantity ?? 0;
        return {
          ...item,
          availableQuantity: Math.max(0, item.availableQuantity + returned),
          totalQuantity: Math.max(0, item.totalQuantity - lost - damagedTotal),
        };
      })
    );
  }, []);

  const addStocktaking = useCallback((session: Omit<StocktakingSession, 'id'>) => {
    setStocktaking((prev) => [...prev, { ...session, id: `s${prev.length + 1}` }]);
  }, []);

  const approveStocktaking = useCallback((id: string) => {
    setStocktaking((prev) => prev.map((s) => (s.id === id ? { ...s, approved: true } : s)));
  }, []);

  const addLog = useCallback((log: Omit<ActivityLog, 'id' | 'createdAt'>) => {
    setLogs((prev) => [...prev, { ...log, id: `l${prev.length + 1}`, createdAt: new Date().toISOString() }]);
  }, []);

  return (
    <DataStoreContext.Provider
      value={{
        users, roles, events, categories, items, requests, stocktaking, logs,
        addUser, updateUser, addEvent, updateEvent, addRequest, updateRequest,
        processReturn, addStocktaking, approveStocktaking, addLog,
      }}
    >
      {children}
    </DataStoreContext.Provider>
  );
}

export function useDataStore() {
  const ctx = useContext(DataStoreContext);
  if (!ctx) throw new Error('useDataStore must be used within DataStoreProvider');
  return ctx;
}
