
import './App.css'
import Login from './pages/Login.jsx'
import { createBrowserRouter } from 'react-router-dom'
import MainLayout from './Layout/MAinLayout'
import HeroSection from './pages/student/HeroSection'
import { RouterProvider } from 'react-router'
import Course from './pages/student/Course'
import MyLearning from './pages/student/MyLearning'
import Profile from './pages/student/Profile'
import Sidebar from './pages/admin/Sidebar'
import Dashboard from './pages/admin/Dashboard'
import CoursesTable from './pages/admin/course/coursesTable'
import CreateCourse from './pages/admin/course/createCourse'
import EditCourse from './pages/admin/course/EditCourse'
import Lecture from './pages/admin/lecture/Lecture'
import EditLecture from './pages/admin/lecture/EditLecture'
import CourseDetail from './pages/student/CourseDetail'

function App() {
  const appRouter = createBrowserRouter([
    {
      path: "/",
      element: <MainLayout />,
      children: [
        {
          path: "/",
          element: (
            <>
              <HeroSection />
              <Course />
            </>
          ),
        },
        {
          path: "/login",
          element: (
            <>
              <Login />
            </>
          ),
        },
        {
          path: "/course-detail/:courseId",
          element: (
            <>
              <CourseDetail />
            </>
          ),
        },
        {
          path: "/my-learning",
          element: (
            <>
              <MyLearning />
            </>
          ),
        },
        {
          path: "/profile",
          element: (
            <>
              <Profile />
            </>
          ),
        },
      ],
    },
    {
      path: "/admin",
      element: <Sidebar />,
      children: [
        {
          path: "dashboard",
          element: <Dashboard />,
        },
        {
          path: "courses",
          element: <CoursesTable />,
        },
        {
          path: "courses/create-course",
          element: <CreateCourse />,
        },
        {
          path: "courses/:courseId",
          element: <EditCourse />,
        },
        {
          path: "courses/:courseId/lecture",
          element: <Lecture />,
        },
        {
          path: "courses/:courseId/lecture/:lectureId",
          element: <EditLecture />,
        },
      ],
    },
  ]);

  return (
    <>
      <main>
        <RouterProvider router={appRouter}> </RouterProvider>
      </main>
      
    </>
  )
}

export default App
