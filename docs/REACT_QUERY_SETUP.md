# React Query Setup Guide

This project is now configured to use **@tanstack/react-query** for efficient data fetching, caching, and state management.

## 🚀 Features

- **Automatic Caching**: Data is cached and shared across components
- **Background Updates**: Data stays fresh with automatic refetching
- **Optimistic Updates**: UI updates immediately while mutations happen in background
- **Error Handling**: Built-in error handling and retry logic
- **Loading States**: Easy access to loading states for better UX
- **Query Invalidation**: Automatic cache invalidation when data changes

## 📁 Project Structure

```
lib/react-query/
├── Provider.tsx     # React Query provider configuration
├── hooks.ts         # Custom hooks and utilities
└── index.ts         # Exports

hooks/
└── useReactQuery.ts # Domain-specific query hooks
```

## 🔧 Configuration

The React Query client is configured with the following defaults:

- **Stale Time**: 5 minutes (data considered fresh)
- **Cache Time**: 10 minutes (how long unused data stays in memory)
- **Retry Logic**: 3 retries for server errors, no retries for 4xx errors
- **Refetch**: Disabled on window focus, enabled on reconnect

## 📖 Usage Examples

### Basic Query Hook

```typescript
import { useApiQuery } from '@/lib/react-query';

function UserList() {
  const { data: users, isLoading, error } = useApiQuery(
    ['users'],
    () => fetchUsers()
  );

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;

  return <UserList users={users} />;
}
```

### Using Pre-built Hooks

```typescript
import { useUsers, useUserDetail } from '@/hooks/useReactQuery';

function UserList() {
  const { data: users, isLoading } = useUsers();
  
  return <UserList users={users} loading={isLoading} />;
}

function UserProfile({ username }: { username: string }) {
  const { data: user, isLoading } = useUserDetail(username);
  
  return <UserProfile user={user} loading={isLoading} />;
}
```

### Mutations

```typescript
import { useApiMutation, useInvalidateQueries } from '@/lib/react-query';

function CreateUserForm() {
  const { invalidateQueries } = useInvalidateQueries();
  
  const createUser = useApiMutation(
    async (userData) => {
      const response = await fetch('/api/users', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      return response.json();
    },
    {
      onSuccess: () => {
        // Invalidate and refetch users list
        invalidateQueries(['users']);
      },
    }
  );

  const handleSubmit = (userData) => {
    createUser.mutate(userData);
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* form fields */}
      <button disabled={createUser.isPending}>
        {createUser.isPending ? 'Creating...' : 'Create User'}
      </button>
    </form>
  );
}
```

### Optimistic Updates

```typescript
import { useApiMutation, useQueryClient } from '@/lib/react-query';

function UpdateUserForm({ user }) {
  const queryClient = useQueryClient();
  
  const updateUser = useApiMutation(
    async (userData) => {
      const response = await fetch(`/api/users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(userData),
      });
      return response.json();
    },
    {
      onMutate: async (newUserData) => {
        // Cancel outgoing refetches
        await queryClient.cancelQueries({ queryKey: ['userDetail', user.id] });
        
        // Snapshot previous value
        const previousUser = queryClient.getQueryData(['userDetail', user.id]);
        
        // Optimistically update
        queryClient.setQueryData(['userDetail', user.id], newUserData);
        
        return { previousUser };
      },
      onError: (err, newUserData, context) => {
        // Rollback on error
        queryClient.setQueryData(['userDetail', user.id], context?.previousUser);
      },
      onSettled: () => {
        // Always refetch after error or success
        queryClient.invalidateQueries({ queryKey: ['userDetail', user.id] });
      },
    }
  );

  return (
    <form onSubmit={(data) => updateUser.mutate(data)}>
      {/* form fields */}
    </form>
  );
}
```

## 🎯 Best Practices

### 1. Query Keys
Use consistent, hierarchical query keys:

```typescript
// Good
['users']
['userDetail', userId]
['userPosts', userId]
['userPosts', userId, { page: 1, limit: 10 }]

// Avoid
['getUsers']
['user', 'detail', userId]
```

### 2. Error Handling
Always handle loading and error states:

```typescript
function MyComponent() {
  const { data, isLoading, error } = useMyQuery();

  if (isLoading) return <LoadingSpinner />;
  if (error) return <ErrorMessage error={error} />;
  if (!data) return <EmptyState />;

  return <DataDisplay data={data} />;
}
```

### 3. Mutations
Use mutations for data modifications and invalidate related queries:

```typescript
const mutation = useApiMutation(
  async (data) => updateData(data),
  {
    onSuccess: () => {
      // Invalidate related queries
      invalidateQueries(['relatedData']);
    },
  }
);
```

### 4. Prefetching
Prefetch data for better UX:

```typescript
import { usePrefetchQuery } from '@/lib/react-query';

function UserList() {
  const { prefetchQuery } = usePrefetchQuery();
  
  const handleUserHover = (userId) => {
    prefetchQuery(['userDetail', userId], () => getUserDetail(userId));
  };

  return (
    <div onMouseEnter={() => handleUserHover(user.id)}>
      {user.name}
    </div>
  );
}
```

## 🔍 Debugging

### React Query Devtools (Web Only)
For web development, you can enable React Query Devtools by uncommenting the devtools import in `lib/react-query/Provider.tsx`.

### Console Logging
Add logging to your queries for debugging:

```typescript
const { data } = useApiQuery(
  ['users'],
  getUsers,
  {
    onSuccess: (data) => console.log('Users loaded:', data),
    onError: (error) => console.error('Failed to load users:', error),
  }
);
```

## 📚 Additional Resources

- [React Query Documentation](https://tanstack.com/query/latest)
- [React Query Examples](https://tanstack.com/query/latest/docs/react/examples/react-basic)
- [Query Key Factory](https://tanstack.com/query/latest/docs/react/guides/query-keys#query-key-factories)

## 🚨 Migration Notes

If you're migrating from other state management solutions:

1. Replace `useState` + `useEffect` patterns with `useApiQuery`
2. Replace manual API calls with mutations
3. Use `invalidateQueries` instead of manual cache updates
4. Leverage React Query's built-in loading and error states

