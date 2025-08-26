import { useApiQuery, useApiMutation, useInvalidateQueries } from '@/lib/react-query';
import { getUserDetail, getUsers } from '@/api/main/user';
import { getProfile } from '@/api/main/profile';
import { getBuildingSelections } from '@/api/main/building';
import { getRooms } from '@/api/main/room';
import { getJobs } from '@/api/main/job';
import { getKPIs } from '@/api/main/kpi';
import { getReminders } from '@/api/main/reminder';
import { getGroups } from '@/api/main/group';
import { getReacts } from '@/api/main/react';

// User related queries
export function useUsers() {
  return useApiQuery(['users'], () => getUsers({}));
}

export function useUserDetail(username: string) {
  return useApiQuery<any>(
    ['userDetail', username],
    () => getUserDetail(username),
    {
      enabled: !!username,
    }
  );
}

// Building related queries
export function useBuildings() {
  return useApiQuery(['buildings'], () => getBuildingSelections({ params: { Keyword: '' } }));
}

// Job related queries
export function useJobs() {
  return useApiQuery(['jobs'], () => getJobs({}));
}

// KPI related queries
export function useKpis() {
  return useApiQuery(['kpis'], () => getKPIs({}));
}

// Reminder related queries
export function useReminders() {
  return useApiQuery(['reminders'], () => getReminders({}));
}

// Group related queries
export function useGroups() {
  return useApiQuery(['groups'], () => getGroups({}));
}

// React related queries
export function useReacts(params?: { username?: string; employeeName?: string; userTypeId?: number }) {
  return useApiQuery(
    ['reacts', JSON.stringify(params)],
    () => getReacts({ params }),
    {
      enabled: !!params?.username || !!params?.employeeName,
    }
  );
}

