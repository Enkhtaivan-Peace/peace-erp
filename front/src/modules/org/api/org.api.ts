import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import {
  OrgNode,
  OrgTreeNode,
  CreateOrgDto,
  UpdateOrgDto,
  MoveOrgNodeDto,
} from '@erp/contracts';

export const orgApi = createApi({
  reducerPath: 'orgApi',

  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
  }),

  tagTypes: ['Org'],

  endpoints: (builder) => ({
    // TREE
    getTree: builder.query<OrgTreeNode[], void>({
      query: () => '/org-units/tree',
      providesTags: ['Org'],
    }),

    // LIST
    getAll: builder.query<OrgNode[], void>({
      query: () => '/org-units',
      providesTags: ['Org'],
    }),

    // CREATE
    create: builder.mutation<OrgNode, CreateOrgDto>({
      query: (body) => ({
        url: '/org-units',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Org'],
    }),

    // UPDATE
    update: builder.mutation<OrgNode, { id: string; body: UpdateOrgDto }>({
      query: ({ id, body }) => ({
        url: `/org-units/${id}`,
        method: 'PATCH',
        body,
      }),
      invalidatesTags: ['Org'],
    }),

    // MOVE NODE (TREE OPERATION)
    move: builder.mutation<OrgNode, MoveOrgNodeDto>({
      query: (body) => ({
        url: `/org-units/move`,
        method: 'POST',
        body,
      }),
      invalidatesTags: ['Org'],
    }),

    // DELETE
    remove: builder.mutation<void, string>({
      query: (id) => ({
        url: `/org-units/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Org'],
    }),
  }),
});

export const {
  useGetTreeQuery,
  useGetAllQuery,
  useCreateMutation,
  useUpdateMutation,
  useRemoveMutation,
} = orgApi;
