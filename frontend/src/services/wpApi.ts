import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { env } from '@/lib/env';
import type { PostDetail, PostsListResponse, ProjectDetail, ProjectsListResponse, ServiceDetail, ServiceSummary } from '@/types/content';
import type { ContactFormPayload, FormSubmissionResponse, NewsletterPayload } from '@/types/forms';
import type { GlobalSettings, PageResponse } from '@/types/wordpress';

const baseUrl = env.hasWpBackend ? `${env.wpApiUrl}/wp-json/yugtechs/v1` : '/api/wp-unavailable';

export const wpApi = createApi({
  reducerPath: 'wpApi',
  baseQuery: fetchBaseQuery({
    baseUrl,
    prepareHeaders: (headers) => {
      headers.set('Accept', 'application/json');
      return headers;
    },
  }),
  tagTypes: ['Globals', 'Page', 'Services', 'Projects', 'Posts'],
  endpoints: (builder) => ({
    getGlobals: builder.query<GlobalSettings, void>({
      query: () => '/globals',
      providesTags: ['Globals'],
    }),
    getPage: builder.query<PageResponse, string>({
      query: (slug) => `/page/${encodeURIComponent(slug)}`,
      providesTags: (_result, _err, slug) => [{ type: 'Page', id: slug }],
    }),
    getServices: builder.query<{ items: ServiceSummary[] }, void>({
      query: () => '/services',
      providesTags: ['Services'],
    }),
    getServiceBySlug: builder.query<ServiceDetail, string>({
      query: (slug) => `/services/${encodeURIComponent(slug)}`,
      providesTags: (_result, _err, slug) => [{ type: 'Services', id: slug }],
    }),
    getProjects: builder.query<
      ProjectsListResponse,
      { category?: string; technology?: string; search?: string; page?: number; per_page?: number }
    >({
      query: (params) => ({
        url: '/projects',
        params,
      }),
      providesTags: ['Projects'],
    }),
    getProjectBySlug: builder.query<ProjectDetail, string>({
      query: (slug) => `/projects/${encodeURIComponent(slug)}`,
      providesTags: (_result, _err, slug) => [{ type: 'Projects', id: slug }],
    }),
    getPosts: builder.query<
      PostsListResponse,
      { category?: string; search?: string; featured?: boolean; page?: number; per_page?: number }
    >({
      query: (params) => ({
        url: '/posts',
        params,
      }),
      providesTags: ['Posts'],
    }),
    getPostBySlug: builder.query<PostDetail, string>({
      query: (slug) => `/posts/${encodeURIComponent(slug)}`,
      providesTags: (_result, _err, slug) => [{ type: 'Posts', id: slug }],
    }),
    submitContact: builder.mutation<FormSubmissionResponse, ContactFormPayload>({
      query: (body) => ({
        url: '/contact',
        method: 'POST',
        body,
      }),
    }),
    submitNewsletter: builder.mutation<FormSubmissionResponse, NewsletterPayload>({
      query: (body) => ({
        url: '/newsletter',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const {
  useGetGlobalsQuery,
  useGetPageQuery,
  useGetServicesQuery,
  useGetServiceBySlugQuery,
  useGetProjectsQuery,
  useGetProjectBySlugQuery,
  useGetPostsQuery,
  useGetPostBySlugQuery,
  useSubmitContactMutation,
  useSubmitNewsletterMutation,
} = wpApi;
