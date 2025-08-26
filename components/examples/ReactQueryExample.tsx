import React from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useUsers, useUserDetail, useCreateUser } from '@/hooks/useReactQuery';
import { useApiQuery, useApiMutation, useInvalidateQueries } from '@/lib/react-query';
import { Box, Button, ButtonText, VStack, HStack, Text as UIText } from '@/components/ui';
import { useQueryClient } from '@tanstack/react-query';

// Example 1: Using pre-built hooks
export function UserListExample() {
  const { data: users, isLoading, error, refetch } = useUsers();

  if (isLoading) {
    return (
      <Box className="p-4">
        <UIText>Loading users...</UIText>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="p-4">
        <UIText className="text-red-500">Error loading users: {error.message}</UIText>
        <Button onPress={() => refetch()} className="mt-2">
          <ButtonText>Retry</ButtonText>
        </Button>
      </Box>
    );
  }

  return (
    <Box className="p-4">
      <UIText className="text-lg font-bold mb-4">Users ({users?.length || 0})</UIText>
      <ScrollView>
        {users?.map((user: any) => (
          <Box key={user.id} className="p-3 bg-gray-100 rounded mb-2">
            <UIText className="font-medium">{user.name}</UIText>
            <UIText className="text-gray-600">{user.email}</UIText>
          </Box>
        ))}
      </ScrollView>
      <Button onPress={() => refetch()} className="mt-4">
        <ButtonText>Refresh</ButtonText>
      </Button>
    </Box>
  );
}

// Example 2: Using custom query with parameters
export function UserDetailExample({ username }: { username: string }) {
  const { data: user, isLoading, error } = useUserDetail(username);

  if (isLoading) {
    return (
      <Box className="p-4">
        <UIText>Loading user details...</UIText>
      </Box>
    );
  }

  if (error) {
    return (
      <Box className="p-4">
        <UIText className="text-red-500">Error: {error.message}</UIText>
      </Box>
    );
  }

  return (
    <Box className="p-4">
      <UIText className="text-lg font-bold mb-2">User Details</UIText>
      <VStack className="gap-2">
        <HStack>
          <UIText className="font-medium">Name:</UIText>
          <UIText>{user?.name}</UIText>
        </HStack>
        <HStack>
          <UIText className="font-medium">Email:</UIText>
          <UIText>{user?.email}</UIText>
        </HStack>
        <HStack>
          <UIText className="font-medium">Status:</UIText>
          <UIText>{user?.status}</UIText>
        </HStack>
      </VStack>
    </Box>
  );
}

// Example 3: Using mutations
export function CreateUserExample() {
  const { invalidateQueries } = useInvalidateQueries();
  const createUser = useCreateUser();

  const handleCreateUser = () => {
    const newUser = {
      name: 'John Doe',
      email: 'john@example.com',
      status: 'active',
    };

    createUser.mutate(newUser, {
      onSuccess: (data) => {
        console.log('User created:', data);
        // The mutation will automatically invalidate the users query
      },
      onError: (error) => {
        console.error('Failed to create user:', error);
      },
    });
  };

  return (
    <Box className="p-4">
      <UIText className="text-lg font-bold mb-4">Create User</UIText>
      <Button 
        onPress={handleCreateUser} 
        disabled={createUser.isPending}
        className="mb-4"
      >
        <ButtonText>
          {createUser.isPending ? 'Creating...' : 'Create User'}
        </ButtonText>
      </Button>
      
      {createUser.isSuccess && (
        <Box className="p-3 bg-green-100 rounded">
          <UIText className="text-green-800">User created successfully!</UIText>
        </Box>
      )}
      
      {createUser.isError && (
        <Box className="p-3 bg-red-100 rounded">
          <UIText className="text-red-800">
            Error: {createUser.error?.message}
          </UIText>
        </Box>
      )}
    </Box>
  );
}

// Example 4: Manual query with custom options
export function CustomQueryExample() {
  const { data, isLoading, error } = useApiQuery(
    ['customData'],
    async () => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { message: 'Custom data loaded!' };
    },
    {
      staleTime: 1000 * 60 * 10, // 10 minutes
      refetchOnWindowFocus: false,
    }
  );

  return (
    <Box className="p-4">
      <UIText className="text-lg font-bold mb-4">Custom Query</UIText>
      {isLoading && <UIText>Loading custom data...</UIText>}
      {error && <UIText className="text-red-500">Error: {error.message}</UIText>}
      {data && <UIText>{data.message}</UIText>}
    </Box>
  );
}

// Example 5: Optimistic updates
export function OptimisticUpdateExample({ user }: { user: any }) {
  const queryClient = useQueryClient();
  const { invalidateQueries } = useInvalidateQueries();

  const updateUser = useApiMutation(
    async (userData: any) => {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      return { ...user, ...userData };
    },
    {
      onMutate: async (newUserData) => {
        // Cancel outgoing refetches
        await queryClient.cancelQueries({ queryKey: ['userDetail', user.id] });
        
        // Snapshot previous value
        const previousUser = queryClient.getQueryData(['userDetail', user.id]);
        
        // Optimistically update
        queryClient.setQueryData(['userDetail', user.id], { ...user, ...newUserData });
        
        return { previousUser };
      },
      onError: (err, newUserData, context) => {
        // Rollback on error
        queryClient.setQueryData(['userDetail', user.id], context?.previousUser);
      },
      onSettled: () => {
        // Always refetch after error or success
        invalidateQueries(['userDetail', user.id]);
      },
    }
  );

  const handleUpdate = () => {
    updateUser.mutate({ name: 'Updated Name' });
  };

  return (
    <Box className="p-4">
      <UIText className="text-lg font-bold mb-4">Optimistic Update</UIText>
      <Button 
        onPress={handleUpdate} 
        disabled={updateUser.isPending}
        className="mb-4"
      >
        <ButtonText>
          {updateUser.isPending ? 'Updating...' : 'Update User Name'}
        </ButtonText>
      </Button>
      
      <UIText>Current user: {user?.name}</UIText>
    </Box>
  );
}

// Main example component that combines all examples
export default function ReactQueryExample() {
  return (
    <ScrollView className="flex-1 bg-white">
      <Box className="p-4">
        <UIText className="text-2xl font-bold mb-6">React Query Examples</UIText>
        
        <VStack className="gap-6">
          <UserListExample />
          <UserDetailExample username="example-user" />
          <CreateUserExample />
          <CustomQueryExample />
          <OptimisticUpdateExample user={{ id: '1', name: 'John Doe' }} />
        </VStack>
      </Box>
    </ScrollView>
  );
}

