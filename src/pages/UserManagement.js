import React, { useState, useEffect } from 'react';
import { UsersAPI } from '../services/users';
import Alert from '../components/Alert';
import UserForm from '../components/UserForm';
import UserCard from '../components/UserCard';
import UserModal from '../components/UserModal';

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [viewingUser, setViewingUser] = useState(null);

  // Fetch all users on component mount
  useEffect(() => {
    fetchAllUsers();
  }, []);

  // Clear messages after 3 seconds
  useEffect(() => {
    if (error || success) {
      const timer = setTimeout(() => {
        setError('');
        setSuccess('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [error, success]);

  // Fetch all users
  const fetchAllUsers = async () => {
    try {
      setLoading(true);
      const response = await UsersAPI.getAll();
      setUsers(response.data || []);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  // Create or Update user
  const handleSubmit = async (formData) => {
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (editingUser) {
        await UsersAPI.update({ ...formData, id: editingUser._id });
        setSuccess('User updated successfully!');
      } else {
        await UsersAPI.create(formData);
        setSuccess('User created successfully!');
      }
      
      resetForm();
      fetchAllUsers();
    } catch (err) {
      setError(err.error || err.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  // View user by ID
  const handleViewUser = async (userId) => {
    try {
      setLoading(true);
      const response = await UsersAPI.getById(userId);
      setViewingUser(response.data);
      setError('');
    } catch (err) {
      setError(err.message || 'Failed to fetch user details');
    } finally {
      setLoading(false);
    }
  };

  // Edit user
  const handleEditUser = (user) => {
    setEditingUser(user);
    setShowForm(true);
    setViewingUser(null);
  };

  // Delete user
  const handleDeleteUser = async (userId) => {
    // if (!window.confirm('Are you sure you want to delete this user?')) {
    //   return;
    // }

    try {
      setLoading(true);
      await UsersAPI.delete(userId);
      setSuccess('User deleted successfully!');
      fetchAllUsers();
      if (viewingUser && viewingUser._id === userId) {
        setViewingUser(null);
      }
    } catch (err) {
      setError(err.message || 'Failed to delete user');
    } finally {
      setLoading(false);
    }
  };

  // Reset form
  const resetForm = () => {
    setEditingUser(null);
    setShowForm(false);
  };

  // Toggle form visibility
  const toggleForm = () => {
    setShowForm((prev) => {
      if (prev) {
        // If closing form, reset editing user
        setEditingUser(null);
      }
      return !prev;
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h1 className="text-4xl font-bold text-indigo-600 mb-2">
            User Management System
          </h1>
          <p className="text-gray-600">MERN Stack CRUD Application</p>
        </div>

        {/* Alert Messages */}
        <Alert type="error" message={error} />
        <Alert type="success" message={success} />

        {/* Action Buttons */}
        <div className="mb-6 flex gap-4">
          <button
            onClick={toggleForm}
            className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg shadow-md transition duration-200 font-semibold"
          >
            {showForm ? 'Cancel' : '+ Add New User'}
          </button>
          
          <button
            onClick={fetchAllUsers}
            disabled={loading}
            className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg shadow-md transition duration-200 font-semibold disabled:opacity-50"
          >
            {loading ? 'Refreshing...' : '🔄 Refresh'}
          </button>
        </div>

        {/* Form Section */}
        {showForm && (
          <div className="mb-6">
            <UserForm
              onSubmit={handleSubmit}
              editingUser={editingUser}
              onCancel={resetForm}
              loading={loading}
            />
          </div>
        )}

        {/* Users List */}
        <div>
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                All Users ({users.length})
              </h2>

              {loading && !users.length ? (
                <div className="text-center py-8">
                  <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
                  <p className="mt-4 text-gray-600">Loading users...</p>
                </div>
              ) : users.length === 0 ? (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-xl">No users found</p>
                  <p className="mt-2">Click "Add New User" to create one</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                  {users.map((user) => (
                    <UserCard
                      key={user._id}
                      user={user}
                      onView={handleViewUser}
                      onEdit={handleEditUser}
                      onDelete={handleDeleteUser}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* View User Modal */}
        <UserModal
          user={viewingUser}
          onClose={() => setViewingUser(null)}
          onEdit={handleEditUser}
        />
      </div>
    // </div>
  );
};

export default UserManagement;


































// import React, { useState, useEffect } from 'react';
// import { UsersAPI } from '../services/users';
// import Alert from '../components/Alert';
// import UserForm from '../components/UserForm';
// import UserCard from '../components/UserCard';
// import UserModal from '../components/UserModal';



// const UserManagement = () => {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [success, setSuccess] = useState('');
//   const [showForm, setShowForm] = useState(false);
//   console.log('showForm:', showForm); // Add this line
//   const [editingUser, setEditingUser] = useState(null);
//   const [viewingUser, setViewingUser] = useState(null);

//   // Fetch all users on component mount
//   useEffect(() => {
//     fetchAllUsers();
//   }, []);

//   // Clear messages after 3 seconds
//   useEffect(() => {
//     if (error || success) {
//       const timer = setTimeout(() => {
//         setError('');
//         setSuccess('');
//       }, 3000);
//       return () => clearTimeout(timer);
//     }
//   }, [error, success]);

//   // Fetch all users
//   const fetchAllUsers = async () => {
//     try {
//       setLoading(true);
//       const response = await UsersAPI.getAll();
//       setUsers(response.data || []);
//       setError('');
//     } catch (err) {
//       setError(err.message || 'Failed to fetch users');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Create or Update user
//   const handleSubmit = async (formData) => {
//     setLoading(true);
//     setError('');
//     setSuccess('');

//     try {
//       if (editingUser) {
//         await UsersAPI.update({ ...formData, id: editingUser._id });
//         setSuccess('User updated successfully!');
//       } else {
//         await UsersAPI.create(formData);
//         setSuccess('User created successfully!');
//       }
      
//       resetForm();
//       fetchAllUsers();
//     } catch (err) {
//       setError(err.error || err.message || 'Operation failed');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // View user by ID
//   const handleViewUser = async (userId) => {
//     try {
//       setLoading(true);
//       const response = await UsersAPI.getById(userId);
//       setViewingUser(response.data);
//       setError('');
//     } catch (err) {
//       setError(err.message || 'Failed to fetch user details');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Edit user
//   const handleEditUser = (user) => {
//     setEditingUser(user);
//     setShowForm(true);
//     setViewingUser(null);
//   };

//   // Delete user
//   const handleDeleteUser = async (userId) => {
//     if (!window.confirm('Are you sure you want to delete this user?')) {
//       return;
//     }

//     try {
//       setLoading(true);
//       await UsersAPI.delete(userId);
//       setSuccess('User deleted successfully!');
//       fetchAllUsers();
//       if (viewingUser && viewingUser._id === userId) {
//         setViewingUser(null);
//       }
//     } catch (err) {
//       setError(err.message || 'Failed to delete user');
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Reset form
//   const resetForm = () => {
//     setEditingUser(null);
//     setShowForm(false);
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//       <div className="container mx-auto px-4 py-8">
//         {/* Header */}
//         <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
//           <h1 className="text-4xl font-bold text-indigo-600 mb-2">
//             User Management System
//           </h1>
//           <p className="text-gray-600">MERN Stack CRUD Application</p>
//         </div>

//         {/* Alert Messages */}
//         <Alert type="error" message={error} />
//         <Alert type="success" message={success} />

//         {/* Action Buttons */}
//         <div className="mb-6 flex gap-4">
//           <button
//             onClick={() => {
//               setShowForm(!showForm);
//               if (!showForm) resetForm();
//             }}
//             className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-lg shadow-md transition duration-200 font-semibold"
//           >
//             {showForm ? 'Cancel' : '+ Add New User'}
//           </button>
          
//           <button
//             onClick={fetchAllUsers}
//             disabled={loading}
//             className="bg-gray-600 hover:bg-gray-700 text-white px-6 py-3 rounded-lg shadow-md transition duration-200 font-semibold disabled:opacity-50"
//           >
//             {loading ? 'Refreshing...' : '🔄 Refresh'}
//           </button>
//         </div>

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
//           {/* Form Section */}
//           {showForm && (
//             <div className="lg:col-span-1">
//               <UserForm
//                 onSubmit={handleSubmit}
//                 editingUser={editingUser}
//                 onCancel={resetForm}
//                 loading={loading}
//               />
//             </div>
//           )}

//           {/* Users List */}
//           <div className={showForm ? 'lg:col-span-2' : 'lg:col-span-3'}>
//             <div className="bg-white rounded-lg shadow-lg p-6">
//               <h2 className="text-2xl font-bold text-gray-800 mb-4">
//                 All Users ({users.length})
//               </h2>

//               {loading && !users.length ? (
//                 <div className="text-center py-8">
//                   <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
//                   <p className="mt-4 text-gray-600">Loading users...</p>
//                 </div>
//               ) : users.length === 0 ? (
//                 <div className="text-center py-8 text-gray-500">
//                   <p className="text-xl">No users found</p>
//                   <p className="mt-2">Click "Add New User" to create one</p>
//                 </div>
//               ) : (
//                 <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
//                   {users.map((user) => (
//                     <UserCard
//                       key={user._id}
//                       user={user}
//                       onView={handleViewUser}
//                       onEdit={handleEditUser}
//                       onDelete={handleDeleteUser}
//                     />
//                   ))}
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* View User Modal */}
//         <UserModal
//           user={viewingUser}
//           onClose={() => setViewingUser(null)}
//           onEdit={handleEditUser}
//         />
//       </div>
//     </div>
//   );
// };

// export default UserManagement;