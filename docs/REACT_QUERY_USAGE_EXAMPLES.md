# React Query Usage Examples

## ReactTab Component với React Query

### 🎯 Vấn đề ban đầu
Component `ReactTab` trước đây sử dụng dữ liệu tĩnh từ `sampleData`:
```typescript
// Trước đây - sử dụng dữ liệu tĩnh
sections={reactData} // Dữ liệu từ sampleData
```

### ✅ Giải pháp với React Query

#### 1. **Hook tùy chỉnh cho Reacts**
```typescript
// hooks/useReactQuery.ts
export function useReacts(params?: { 
  username?: string; 
  employeeName?: string; 
  userTypeId?: number 
}) {
  return useApiQuery(
    ['reacts', JSON.stringify(params)],
    () => getReacts({ params }),
    {
      enabled: !!params?.username || !!params?.employeeName,
    }
  );
}
```

#### 2. **Sử dụng trong Component**
```typescript
// components/users/components/ReactTab.tsx
export const ReactTab = (props: {type: string, item: any}) => {
  const [selectedUser, setSelectedUser] = useState<string>('');
  const [selectedEmployee, setSelectedEmployee] = useState<string>('');
  const { type, item } = props;

  // Sử dụng React Query để fetch data
  const { data: reactsData, isLoading, error, refetch } = useApiQuery(
    ['reacts', type, item?.UserName, selectedUser, selectedEmployee],
    () => getReacts({ 
      params: {
        username: type === 'staff' ? selectedUser : item?.UserName,
        employeeName: type === 'staff' ? item?.UserName : selectedEmployee,
        userTypeId: type === 'staff' ? 1 : 2
      }
    }),
    {
      enabled: !!item?.UserName,
      staleTime: 1000 * 60 * 2, // 2 phút
    }
  );

  const reacts = (reactsData as any)?.Data || [];
```

#### 3. **Xử lý Loading States**
```typescript
{isLoading && (
  <Box className="p-4 items-center">
    <Text>Đang tải dữ liệu...</Text>
  </Box>
)}
```

#### 4. **Xử lý Error States**
```typescript
{error && (
  <Box className="p-4 items-center">
    <Text className="text-red-500">Lỗi tải dữ liệu: {error.message}</Text>
    <TouchableOpacity onPress={() => refetch()} className="mt-2">
      <Text className="text-primary-0 underline">Thử lại</Text>
    </TouchableOpacity>
  </Box>
)}
```

#### 5. **Empty State**
```typescript
{!isLoading && !error && reacts.length === 0 && (
  <Box className="p-4 items-center">
    <Text className="text-gray-500">Không có dữ liệu tác động</Text>
  </Box>
)}
```

### 🚀 Lợi ích của việc sử dụng React Query

#### 1. **Automatic Caching**
- Dữ liệu được cache tự động
- Không cần fetch lại khi user quay lại tab
- Share data giữa các components

#### 2. **Background Updates**
- Data tự động refresh khi cần
- UI luôn hiển thị data mới nhất

#### 3. **Loading & Error States**
- Xử lý loading state tự động
- Error handling built-in
- Retry functionality

#### 4. **Query Key Management**
```typescript
// Query key phụ thuộc vào params
['reacts', type, item?.UserName, selectedUser, selectedEmployee]
```

#### 5. **Conditional Fetching**
```typescript
{
  enabled: !!item?.UserName, // Chỉ fetch khi có username
  staleTime: 1000 * 60 * 2,  // Data fresh trong 2 phút
}
```

### 🔄 Cách hoạt động

1. **Initial Load**: Component mount → React Query fetch data
2. **Filter Change**: User thay đổi filter → Query key thay đổi → Fetch data mới
3. **Background Refresh**: Data tự động refresh khi stale
4. **Error Recovery**: User có thể retry khi có lỗi

### 📊 Performance Benefits

- **Reduced API Calls**: Cache data, không fetch lại không cần thiết
- **Better UX**: Loading states, error handling
- **Automatic Sync**: Data luôn đồng bộ
- **Memory Efficient**: Cache management tự động

### 🎯 Best Practices Applied

1. **Query Key Strategy**: Sử dụng params trong query key
2. **Conditional Fetching**: Chỉ fetch khi có đủ điều kiện
3. **Stale Time**: Set thời gian data fresh
4. **Error Handling**: User-friendly error messages
5. **Loading States**: Clear loading indicators

### 🔧 Tùy chỉnh thêm

#### Thêm Refresh Control
```typescript
const { data, isLoading, error, refetch } = useApiQuery(
  ['reacts', params],
  () => getReacts({ params }),
  {
    enabled: !!item?.UserName,
    staleTime: 1000 * 60 * 2,
    refetchOnWindowFocus: false, // Không refetch khi focus
    refetchOnReconnect: true,    // Refetch khi reconnect
  }
);
```

#### Optimistic Updates
```typescript
const updateReact = useApiMutation(
  async (reactData) => updateReactAPI(reactData),
  {
    onSuccess: () => {
      // Invalidate và refetch reacts
      invalidateQueries(['reacts']);
    },
  }
);
```

React Query đã biến component này từ static data thành dynamic, responsive và user-friendly! 🎉

