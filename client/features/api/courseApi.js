import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

const COURSE_API = "http://localhost:8080/api/course/";

export const courseApi = createApi({
  reducerPath: "courseApi",
  tagTypes: ["Refetch_Creator_Course", "Refetch_Lecture"],
  baseQuery: fetchBaseQuery({
    baseUrl: COURSE_API,
    credentials: "include",
  }),
  endpoints: (builder) => ({
    createCourse: builder.mutation({
      query: ({ courseTitle, category }) => ({
        url: "create",
        method: "POST",
        body: { courseTitle, category },
      }),
      invalidatesTags: ["Refetch_Creator_Course"],
    }),
    getCourse: builder.query({
      query: () => ({
        url: "get",
        method: "GET",
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),
    editCourse: builder.mutation({
      query: ({ formData, courseId }) => ({
        url: `${courseId}`,
        method: "PUT",
        body: formData,
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),
    getCourseById: builder.query({
      query: (courseId) => ({
        url: `${courseId}`,
        method: "GET",
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),
    publishCourse: builder.mutation({
      query: ({ courseId, publishStatus }) => ({
        url: `${courseId}?publish=${publishStatus}`, // ✅ notice publishStatus
        method: "PATCH",
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),
    getPublishCourse: builder.query({
      query: () => ({
        url: "publish-course",
        method: "GET",
      }),
      providesTags: ["Refetch_Creator_Course"],
    }),

    removeLecture: builder.mutation({
      getLecture: builder.query({
        query: (courseId) => ({
          url: `lecture/${courseId}`,
          method: "GET",
        }),
        providesTags: ["Refetch_Creator_Course"],
      }),
      editLecture: builder.mutation({
        query: ({
          courseId,
          lectureId,
          lectureTitle,
          videoInfo,
          isPreviewFree,
        }) => ({
          url: `lecture/${courseId}/${lectureId}`,
          method: "PUT",
          body: { lectureTitle, videoInfo, isPreviewFree },
        }),
        invalidatesTags: ["Refetch_Creator_Course"],
      }),

      removeLecture: builder.mutation({
        query: ({ courseId, lectureId }) => ({
          url: `lecture/${courseId}/${lectureId}`,
          method: "DELETE",
        }),
        invalidatesTags: ["Refetch_Creator_Course"],
      }),
    }),
  }),
});

export const {
  useCreateCourseMutation,
  useGetCourseQuery,
  useEditCourseMutation,
  useGetCourseByIdQuery,
  usePublishCourseMutation,
  useGetPublishCourseQuery,
  useCreateLectureMutation,
  useGetLectureQuery,
  useEditLectureMutation,
  useRemoveLectureMutation
} = courseApi;
