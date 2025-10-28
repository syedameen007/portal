// import { useContext, useEffect, useState } from 'react'
// import { assets } from '../assets/assets'
// import { AppContext } from '../context/AppContext'
// import axios from 'axios'
// import { toast } from 'react-toastify'
// import Loading from '../components/Loading'

// const ViewApplications = () => {

//   const { backendUrl, companyToken } = useContext(AppContext)

//   const [applicants, setApplicants] = useState(false)

//   // Function to fetch company Job Applications data 
//   const fetchCompanyJobApplications = async () => {

//     try {

//       const { data } = await axios.get(backendUrl + '/api/company/applicants',
//         { headers: { token: companyToken } }
//       )

//       if (data.success) {
//         setApplicants(data.applications.reverse())
//       } else {
//         toast.error(data.message)
//       }

//     } catch (error) {
//       toast.error(error.message)
//     }

//   }

//   // Function to Update Job Applications Status 
//   const changeJobApplicationStatus = async (id, status) => {
//     try {

//       const { data } = await axios.post(backendUrl + '/api/company/change-status',
//         { id, status },
//         { headers: { token: companyToken } }
//       )

//       if (data.success) {
//         fetchCompanyJobApplications()
//       } else {
//         toast.error(data.message)
//       }

//     } catch (error) {
//       toast.error(error.message)
//     }
//   }

//   useEffect(() => {
//     if (companyToken) {
//       fetchCompanyJobApplications()
//     }
//   }, [companyToken])

//   return applicants ? applicants.length === 0 ? (
//     <div className='flex items-center justify-center h-[70vh]'>
//       <p className='text-xl sm:text-2xl'>No Applications Available</p>
//     </div>
//   ) : (
//     <div className='container mx-auto p-4'>
//       <div>
//         <table className='w-full max-w-4xl bg-white border border-gray-200 max-sm:text-sm'>
//           <thead>
//             <tr className='border-b'>
//               <th className='py-2 px-4 text-left'>#</th>
//               <th className='py-2 px-4 text-left'>User name</th>
//               <th className='py-2 px-4 text-left max-sm:hidden'>Job Title</th>
//               <th className='py-2 px-4 text-left max-sm:hidden'>Location</th>
//               <th className='py-2 px-4 text-left'>Resume</th>
//               <th className='py-2 px-4 text-left'>Action</th>
//             </tr>
//           </thead>
//           <tbody>
//             {applicants.filter(item => item.jobId && item.userId).map((applicant, index) => (
//               <tr key={index} className='text-gray-700'>
//                 <td className='py-2 px-4 border-b text-center'>{index + 1}</td>
//                 <td className='py-2 px-4 border-b text-center flex items-center'>
//                   <img className='w-10 h-10 rounded-full mr-3 max-sm:hidden' src={applicant.userId.image} alt="" />
//                   <span>{applicant.userId.name}</span>
//                 </td>
//                 <td className='py-2 px-4 border-b max-sm:hidden'>{applicant.jobId.title}</td>
//                 <td className='py-2 px-4 border-b max-sm:hidden'>{applicant.jobId.location}</td>
//                 <td className='py-2 px-4 border-b'>
//                   <a href={applicant.userId.resume} target='_blank'
//                     className='bg-blue-50 text-blue-400 px-3 py-1 rounded inline-flex gap-2 items-center'
//                   >
//                     Resume <img src={assets.resume_download_icon} alt="" />
//                   </a>
//                 </td>
//                 <td className='py-2 px-4 border-b relative'>
//                   {applicant.status === "Pending"
//                     ? <div className='relative inline-block text-left group'>
//                       <button className='text-gray-500 action-button'>...</button>
//                       <div className='z-10 hidden absolute right-0 md:left-0 top-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow group-hover:block'>
//                         <button onClick={() => changeJobApplicationStatus(applicant._id, 'Accepted')} className='block w-full text-left px-4 py-2 text-blue-500 hover:bg-gray-100'>Accept</button>
//                         <button onClick={() => changeJobApplicationStatus(applicant._id, 'Rejected')} className='block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100'>Reject</button>
//                       </div>
//                     </div>
//                     : <div>{applicant.status}</div>
//                   }

//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//     </div>
//   ) : <Loading />
// }

// export default ViewApplications
import { useContext, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { assets } from '../assets/assets'
import { AppContext } from '../context/AppContext'
import axios from 'axios'
import { toast } from 'react-toastify'
import Loading from '../components/Loading'

const ViewApplications = () => {
  const { backendUrl, companyToken } = useContext(AppContext)
  const [applicants, setApplicants] = useState(false)
  const navigate = useNavigate()

  // ✅ Fetch all applicants for the company
  const fetchCompanyJobApplications = async () => {
    try {
      const { data } = await axios.get(`${backendUrl}/api/company/applicants`, {
        headers: { token: companyToken }
      })
      if (data.success) {
        setApplicants(data.applications.reverse())
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // ✅ Update job application status (Accept / Reject)
  const changeJobApplicationStatus = async (id, status) => {
    try {
      const { data } = await axios.post(
        `${backendUrl}/api/company/change-status`,
        { id, status },
        { headers: { token: companyToken } }
      )
      if (data.success) {
        fetchCompanyJobApplications()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  // ✅ Schedule an interview (backend generates meetingId)
  const handleScheduleInterview = async (applicationId) => {
    if (!companyToken) {
      toast.error('Authentication error. Please log in again.')
      return
    }

    try {
      const response = await axios.post(
        `${backendUrl}/api/jobs/applications/${applicationId}/schedule`,
        {},
        { headers: { Authorization: `Bearer ${companyToken}` } }
      )

      const { meetingId } = response.data
      toast.success(`Interview scheduled! Room ID: ${meetingId}`)

      // Update local list immediately
      setApplicants((prev) =>
        prev.map((app) =>
          app._id === applicationId ? { ...app, meetingId } : app
        )
      )

      // Auto-navigate to the meeting
      navigate(`/interview/${meetingId}`)
    } catch (error) {
      console.error('Failed to schedule interview:', error)
      toast.error('Failed to schedule interview. Please try again.')
    }
  }

  useEffect(() => {
    if (companyToken) {
      fetchCompanyJobApplications()
    }
  }, [companyToken])

  // ✅ Render logic
  return applicants ? (
    applicants.length === 0 ? (
      <div className='flex items-center justify-center h-[70vh]'>
        <p className='text-xl sm:text-2xl'>No Applications Available</p>
      </div>
    ) : (
      <div className='container mx-auto p-4'>
        <div>
          <table className='w-full max-w-4xl bg-white border border-gray-200 max-sm:text-sm'>
            <thead>
              <tr className='border-b'>
                <th className='py-2 px-4 text-left'>#</th>
                <th className='py-2 px-4 text-left'>User name</th>
                <th className='py-2 px-4 text-left max-sm:hidden'>Job Title</th>
                <th className='py-2 px-4 text-left max-sm:hidden'>Location</th>
                <th className='py-2 px-4 text-left'>Resume</th>
                <th className='py-2 px-4 text-left'>Action</th>
                <th className='py-2 px-4 text-left'>Interview</th>
              </tr>
            </thead>
            <tbody>
              {applicants
                .filter((item) => item.jobId && item.userId)
                .map((applicant, index) => (
                  <tr key={index} className='text-gray-700'>
                    <td className='py-2 px-4 border-b text-center'>
                      {index + 1}
                    </td>
                    <td className='py-2 px-4 border-b text-center flex items-center'>
                      <img
                        className='w-10 h-10 rounded-full mr-3 max-sm:hidden'
                        src={applicant.userId.image}
                        alt=''
                      />
                      <span>{applicant.userId.name}</span>
                    </td>
                    <td className='py-2 px-4 border-b max-sm:hidden'>
                      {applicant.jobId.title}
                    </td>
                    <td className='py-2 px-4 border-b max-sm:hidden'>
                      {applicant.jobId.location}
                    </td>
                    <td className='py-2 px-4 border-b'>
                      <a
                        href={applicant.userId.resume}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='bg-blue-50 text-blue-400 px-3 py-1 rounded inline-flex gap-2 items-center'
                      >
                        Resume <img src={assets.resume_download_icon} alt='' />
                      </a>
                    </td>
                    <td className='py-2 px-4 border-b relative'>
                      {applicant.status === 'Pending' ? (
                        <div className='relative inline-block text-left group'>
                          <button className='text-gray-500 action-button'>
                            ...
                          </button>
                          <div className='z-10 hidden absolute right-0 md:left-0 top-0 mt-2 w-32 bg-white border border-gray-200 rounded shadow group-hover:block'>
                            <button
                              onClick={() =>
                                changeJobApplicationStatus(
                                  applicant._id,
                                  'Accepted'
                                )
                              }
                              className='block w-full text-left px-4 py-2 text-blue-500 hover:bg-gray-100'
                            >
                              Accept
                            </button>
                            <button
                              onClick={() =>
                                changeJobApplicationStatus(
                                  applicant._id,
                                  'Rejected'
                                )
                              }
                              className='block w-full text-left px-4 py-2 text-red-500 hover:bg-gray-100'
                            >
                              Reject
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div>{applicant.status}</div>
                      )}
                    </td>

                    {/* ✅ New Interview Section */}
                    <td className='py-2 px-4 border-b'>
                      {applicant.meetingId ? (
                        <Link
                          to={`/interview/${applicant.meetingId}`}
                          className='bg-green-500 text-white py-1 px-3 rounded hover:bg-green-600'
                        >
                          Join Interview
                        </Link>
                      ) : (
                        <button
                          onClick={() => handleScheduleInterview(applicant._id)}
                          className='bg-blue-500 text-white py-1 px-3 rounded hover:bg-blue-600'
                        >
                          Schedule Interview
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  ) : (
    <Loading />
  )
}

export default ViewApplications
