import React from "react";
import { Stack } from "expo-router";
import { headerOptions } from "../../_layout";

export const unstable_settings = {
  initialRouteName: "building-list",
};

export default function BuildingLayout() {
  return (
    <Stack>
      <Stack.Screen
        name="reminder-list"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách nhắc lịch',
        }}
      />
      <Stack.Screen
        name="staff-list"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách nhân viên',
        }}
      />
      <Stack.Screen
        name="opportunity-list"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách cơ hội',
        }}
      />
      <Stack.Screen
        name="revenue-list"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách tiền thu',
        }}
      />
      <Stack.Screen
        name="import-user"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách người dùng từ Phongtot.com',
        }}
      />
      <Stack.Screen
        name="group-list"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách nhóm',
        }}
      />
      <Stack.Screen
        name="kpi-list"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách chỉ tiêu (KPIs)',
        }}
      />
      <Stack.Screen
        name="building-list"
        options={{
          ...headerOptions,
          headerTitle: 'Danh sách toà nhà',
        }}
      />
      <Stack.Screen
        name="building-map"
        options={{
          ...headerOptions,
          headerTitle: 'Sơ đồ toà nhà',
        }}
      />
      <Stack.Screen
        name="report"
        options={{
          ...headerOptions,
          headerTitle: 'Báo cáo',
        }}
      />
    </Stack>
  );
}
