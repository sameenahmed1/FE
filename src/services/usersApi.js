import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const usersApi = createApi({
  reducerPath: 'usersApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3001/' }),
  tagTypes: ['Users'],
  endpoints: (builder) => ({
    getUsers: builder.query({
      query: (role) => `users?role=${role}`,
      providesTags: (result, error, arg) => [{ type: 'Users', role: arg }],
    }),
    addUser: builder.mutation({
      query: ({ name, role }) => ({
        url: 'users',
        method: 'POST',
        body: { id: Date.now(), name, role },
        headers: { 'Content-Type': 'application/json' },
      }),
      invalidatesTags: (result, error, arg) => [{ type: 'Users', role: arg.role }],
    }),
  }),
});

export const { useGetUsersQuery, useAddUserMutation } = usersApi;
