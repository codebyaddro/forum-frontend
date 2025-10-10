import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiUsers, 
  FiFlag, 
  FiMessageSquare, 
  FiSettings, 
  FiAlertTriangle, 
  FiCheck, 
  FiX, 
  FiSearch,
  FiFilter,
  FiEye,
  FiTrash2,
  FiEdit,
  FiBarChart2,
  FiBook,
  FiPlus,
  FiCalendar,
  FiUser,
  FiTag,
  FiMessageCircle,
} from 'react-icons/fi';

import ChatInterface from '../Pages/ChatInterface';
import CreatePost from '../Pages/AskQuestion';

// Mock data
const mockUsers = [
  { id: 1, name: 'John Doe', email: 'john@student.edu', role: 'student', status: 'active', joinDate: '2024-01-15', postCount: 23 },
  { id: 2, name: 'Jane Smith', email: 'jane@teacher.edu', role: 'teacher', status: 'active', joinDate: '2024-01-10', postCount: 45 },
  { id: 3, name: 'Bob Wilson', email: 'bob@student.edu', role: 'student', status: 'suspended', joinDate: '2024-01-20', postCount: 5 },
  { id: 4, name: 'Alice Brown', email: 'alice@teacher.edu', role: 'teacher', status: 'active', joinDate: '2024-01-05', postCount: 67 },
];

const mockReports = [
  { id: 1, type: 'Inappropriate Content', postId: 101, reporter: 'user123', reportedUser: 'user456', status: 'pending', timestamp: '2024-01-25 14:30' },
  { id: 2, type: 'Spam', postId: 102, reporter: 'user789', reportedUser: 'user456', status: 'resolved', timestamp: '2024-01-25 12:15' },
  { id: 3, type: 'Harassment', postId: 103, reporter: 'user321', reportedUser: 'user654', status: 'pending', timestamp: '2024-01-25 10:45' },
];

const mockPosts = [
  { id: 1, title: 'Help with Calculus Homework', author: 'John Doe', content: 'I need help with this calculus problem...', category: 'Mathematics', status: 'published', comments: 12, likes: 8, timestamp: '2024-01-25 14:30', reports: 0 },
  { id: 2, title: 'Physics Lab Report Discussion', author: 'Jane Smith', content: 'Let\'s discuss the recent lab experiment...', category: 'Physics', status: 'published', comments: 25, likes: 15, timestamp: '2024-01-25 12:15', reports: 2 },
  { id: 3, title: '[SPAM] Buy Cheap Textbooks', author: 'Spammer123', content: 'Get cheap textbooks here...', category: 'General', status: 'hidden', comments: 0, likes: 0, timestamp: '2024-01-25 10:45', reports: 5 },
  { id: 4, title: 'Literature Analysis Help', author: 'Alice Brown', content: 'I\'m analyzing Shakespeare and need some insights...', category: 'Literature', status: 'published', comments: 8, likes: 12, timestamp: '2024-01-25 09:20', reports: 1 },
];

const mockBooks = [
  { id: 1, title: 'Introduction to Algorithms', author: 'Thomas H. Cormen', isbn: '978-0262033848', category: 'Computer Science', status: 'available', addedDate: '2024-01-20', coverUrl: '' },
  { id: 2, title: 'Calculus: Early Transcendentals', author: 'James Stewart', isbn: '978-1285741550', category: 'Mathematics', status: 'available', addedDate: '2024-01-18', coverUrl: '' },
  { id: 3, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', isbn: '978-0743273565', category: 'Literature', status: 'borrowed', addedDate: '2024-01-15', coverUrl: '' },
];

const mockStats = {
  totalUsers: 1247,
  activeToday: 89,
  reportsPending: 12,
  totalPosts: 4567,
  resolvedReports: 45,
  suspendedUsers: 8,
  totalBooks: 156,
  publishedPosts: 4234
};

const ModeratorDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [users, setUsers] = useState(mockUsers);
  const [reports, setReports] = useState(mockReports);
  const [posts, setPosts] = useState(mockPosts);
  const [books, setBooks] = useState(mockBooks);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedUsers, setSelectedUsers] = useState([]);
  const [selectedPosts, setSelectedPosts] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Add Book Modal State
  const [showAddBookModal, setShowAddBookModal] = useState(false);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    category: '',
    description: '',
    coverUrl: ''
  });

  // Filter data based on search term
  const filteredUsers = users.filter(user =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredReports = reports.filter(report =>
    report.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.reporter.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Handler functions
  const handleUserAction = (userId, action) => {
    setUsers(users.map(user =>
      user.id === userId ? { ...user, status: action } : user
    ));
  };

  const handleReportAction = (reportId, action) => {
    setReports(reports.map(report =>
      report.id === reportId ? { ...report, status: action } : report
    ));
  };

  const handlePostAction = (postId, action) => {
    setPosts(posts.map(post =>
      post.id === postId ? { ...post, status: action } : post
    ));
  };

  const handleBookAction = (bookId, action) => {
    setBooks(books.map(book =>
      book.id === bookId ? { ...book, status: action } : book
    ));
  };

  const toggleUserSelection = (userId) => {
    setSelectedUsers(prev =>
      prev.includes(userId)
        ? prev.filter(id => id !== userId)
        : [...prev, userId]
    );
  };

  const togglePostSelection = (postId) => {
    setSelectedPosts(prev =>
      prev.includes(postId)
        ? prev.filter(id => id !== postId)
        : [...prev, postId]
    );
  };

  const bulkUserAction = (action) => {
    setUsers(users.map(user =>
      selectedUsers.includes(user.id) ? { ...user, status: action } : user
    ));
    setSelectedUsers([]);
  };

  const bulkPostAction = (action) => {
    setPosts(posts.map(post =>
      selectedPosts.includes(post.id) ? { ...post, status: action } : post
    ));
    setSelectedPosts([]);
  };

  const handleAddBook = (e) => {
    e.preventDefault();
    const newBookWithId = {
      ...newBook,
      id: books.length + 1,
      status: 'available',
      addedDate: new Date().toISOString().split('T')[0]
    };
    setBooks([...books, newBookWithId]);
    setShowAddBookModal(false);
    setNewBook({
      title: '',
      author: '',
      isbn: '',
      category: '',
      description: '',
      coverUrl: ''
    });
  };

  const StatCard = ({ title, value, icon: Icon, color, change }) => (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className={`bg-white rounded-lg p-6 shadow-md border-l-4 ${color} relative`}
    >
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {change && (
            <p className={`text-xs ${change > 0 ? 'text-green-600' : 'text-red-600'}`}>
              {change > 0 ? '+' : ''}{change} from last week
            </p>
          )}
        </div>
        <Icon className="w-8 h-8 text-gray-400" />
      </div>
    </motion.div>
  );

  const TabButton = ({ tab, icon: Icon, label }) => (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => setActiveTab(tab)}
      className={`flex items-center space-x-3 w-full p-4 rounded-lg transition-colors ${
        activeTab === tab
          ? 'bg-blue-100 text-blue-700'
          : 'text-gray-600 hover:bg-gray-100'
      }`}
    >
      <Icon className="w-5 h-5" />
      <span className="font-medium">{label}</span>
    </motion.button>
  );

  const AddBookModal = () => (
    <AnimatePresence>
      {showAddBookModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="bg-white rounded-lg p-6 w-full max-w-md"
          >
            <h3 className="text-lg font-semibold mb-4">Add New Book</h3>
            <form onSubmit={handleAddBook} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Book Title *
                </label>
                <input
                  type="text"
                  required
                  value={newBook.title}
                  onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter book title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Author *
                </label>
                <input
                  type="text"
                  required
                  value={newBook.author}
                  onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter author name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  ISBN
                </label>
                <input
                  type="text"
                  value={newBook.isbn}
                  onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter ISBN number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category *
                </label>
                <select
                  required
                  value={newBook.category}
                  onChange={(e) => setNewBook({...newBook, category: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">Select Category</option>
                  <option value="Mathematics">Mathematics</option>
                  <option value="Science">Science</option>
                  <option value="Literature">Literature</option>
                  <option value="Computer Science">Computer Science</option>
                  <option value="History">History</option>
                  <option value="Arts">Arts</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  value={newBook.description}
                  onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                  rows="3"
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter book description"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Cover Image URL
                </label>
                <input
                  type="url"
                  value={newBook.coverUrl}
                  onChange={(e) => setNewBook({...newBook, coverUrl: e.target.value})}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="https://example.com/cover.jpg"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddBookModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-gray-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Book
                </button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: sidebarOpen ? 0 : -300 }}
        className="fixed md:relative bg-white shadow-lg z-10 h-full w-64"
      >
        <div className="px-6 py-[13px] border-b border-r">
          <h1 className="text-xl font-bold text-gray-800">Forum Moderator</h1>
          <p className="text-sm text-gray-600">Dashboard</p>
        </div>
        
        <nav className="p-4 space-y-2">
          <TabButton tab="overview" icon={FiBarChart2} label="Overview" />
          <TabButton tab="chat" icon={FiMessageCircle} label="Live Chat" />
          <TabButton tab="users" icon={FiUsers} label="User Management" />
          <TabButton tab="createPost" icon={FiPlus} label="Create Post" />
          <TabButton tab="posts" icon={FiMessageSquare} label="Post Management" />
          <TabButton tab="reports" icon={FiFlag} label="Content Reports" />
          <TabButton tab="books" icon={FiBook} label="Book Management" />
          <TabButton tab="settings" icon={FiSettings} label="Settings" />
        </nav>
      </motion.div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="bg-white shadow-sm z-10">
          <div className="flex items-center justify-between p-4">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 rounded-lg hover:bg-gray-100 md:hidden"
              >
                <FiBarChart2 className="w-5 h-5" />
              </button>
              <h2 className="text-lg font-semibold text-gray-800 capitalize">
                {activeTab.replace('-', ' ')}
              </h2>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="relative">
                <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-auto p-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
            >
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <StatCard
                      title="Total Users"
                      value={mockStats.totalUsers}
                      icon={FiUsers}
                      color="border-l-blue-500"
                      change={23}
                    />
                    <StatCard
                      title="Active Today"
                      value={mockStats.activeToday}
                      icon={FiUsers}
                      color="border-l-green-500"
                      change={5}
                    />
                    <StatCard
                      title="Pending Reports"
                      value={mockStats.reportsPending}
                      icon={FiFlag}
                      color="border-l-red-500"
                      change={-2}
                    />
                    <StatCard
                      title="Published Posts"
                      value={mockStats.publishedPosts}
                      icon={FiMessageSquare}
                      color="border-l-purple-500"
                      change={45}
                    />
                    <StatCard
                      title="Total Books"
                      value={mockStats.totalBooks}
                      icon={FiBook}
                      color="border-l-indigo-500"
                      change={12}
                    />
                    <StatCard
                      title="Resolved Reports"
                      value={mockStats.resolvedReports}
                      icon={FiCheck}
                      color="border-l-green-500"
                      change={8}
                    />
                    <StatCard
                      title="Suspended Users"
                      value={mockStats.suspendedUsers}
                      icon={FiAlertTriangle}
                      color="border-l-yellow-500"
                      change={1}
                    />
                  </div>

                  {/* Recent Activity */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h3 className="text-lg font-semibold mb-4">Recent Reports</h3>
                      <div className="space-y-3">
                        {reports.slice(0, 5).map((report) => (
                          <motion.div
                            key={report.id}
                            whileHover={{ backgroundColor: '#f9fafb' }}
                            className="flex items-center justify-between p-3 border rounded-lg"
                          >
                            <div>
                              <p className="font-medium">{report.type}</p>
                              <p className="text-sm text-gray-600">
                                Reported by {report.reporter} • {report.timestamp}
                              </p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              report.status === 'pending' 
                                ? 'bg-yellow-100 text-yellow-800'
                                : 'bg-green-100 text-green-800'
                            }`}>
                              {report.status}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-md p-6">
                      <h3 className="text-lg font-semibold mb-4">Recent Posts</h3>
                      <div className="space-y-3">
                        {posts.slice(0, 5).map((post) => (
                          <motion.div
                            key={post.id}
                            whileHover={{ backgroundColor: '#f9fafb' }}
                            className="flex items-center justify-between p-3 border rounded-lg"
                          >
                            <div className="flex-1">
                              <p className="font-medium truncate">{post.title}</p>
                              <p className="text-sm text-gray-600">
                                By {post.author} • {post.timestamp}
                              </p>
                            </div>
                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              post.status === 'published' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-red-100 text-red-800'
                            }`}>
                              {post.status}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'chat' && (
                  <div className="h-full flex flex-col">
                    <div className="flex-1 bg-white rounded-lg shadow-md overflow-hidden">
                        <ChatInterface />
                    </div>
                  </div>
              )}

              {activeTab === 'users' && (
                <div className="space-y-6">
                  {/* Bulk Actions */}
                  {selectedUsers.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-blue-800">
                          {selectedUsers.length} user(s) selected
                        </span>
                        <div className="space-x-2">
                          <button
                            onClick={() => bulkUserAction('active')}
                            className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                          >
                            Activate
                          </button>
                          <button
                            onClick={() => bulkUserAction('suspended')}
                            className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                          >
                            Suspend
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Users Table */}
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            <input
                              type="checkbox"
                              className="rounded"
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedUsers(users.map(u => u.id));
                                } else {
                                  setSelectedUsers([]);
                                }
                              }}
                            />
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            User
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Role
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Posts
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredUsers.map((user) => (
                          <motion.tr
                            key={user.id}
                            whileHover={{ backgroundColor: '#f9fafb' }}
                          >
                            <td className="px-6 py-4">
                              <input
                                type="checkbox"
                                checked={selectedUsers.includes(user.id)}
                                onChange={() => toggleUserSelection(user.id)}
                                className="rounded"
                              />
                            </td>
                            <td className="px-6 py-4">
                              <div>
                                <p className="font-medium text-gray-900">{user.name}</p>
                                <p className="text-sm text-gray-600">{user.email}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.role === 'teacher' 
                                  ? 'bg-purple-100 text-purple-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {user.role}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                user.status === 'active' 
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }`}>
                                {user.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {user.postCount}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleUserAction(user.id, 'active')}
                                  className="text-green-600 hover:text-green-900"
                                  title="Activate User"
                                >
                                  <FiCheck className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleUserAction(user.id, 'suspended')}
                                  className="text-red-600 hover:text-red-900"
                                  title="Suspend User"
                                >
                                  <FiX className="w-4 h-4" />
                                </button>
                                <button className="text-blue-600 hover:text-blue-900" title="View Profile">
                                  <FiEye className="w-4 h-4" />
                                </button>
                                <button className="text-gray-600 hover:text-gray-900" title="Edit User">
                                  <FiEdit className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'createPost' && (
                  <div className="h-full flex flex-col">
                    <div className="flex-1 bg-white rounded-lg shadow-md overflow-hidden">
                        <CreatePost />
                    </div>
                  </div>
              )}

              {activeTab === 'posts' && (
                <div className="space-y-6">
                  {/* Bulk Actions */}
                  {selectedPosts.length > 0 && (
                    <motion.div
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-blue-50 border border-blue-200 rounded-lg p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-blue-800">
                          {selectedPosts.length} post(s) selected
                        </span>
                        <div className="space-x-2">
                          <button
                            onClick={() => bulkPostAction('published')}
                            className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                          >
                            Publish
                          </button>
                          <button
                            onClick={() => bulkPostAction('hidden')}
                            className="px-3 py-1 bg-red-500 text-white rounded text-sm hover:bg-red-600"
                          >
                            Hide
                          </button>
                          <button
                            onClick={() => bulkPostAction('archived')}
                            className="px-3 py-1 bg-gray-500 text-white rounded text-sm hover:bg-gray-600"
                          >
                            Archive
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* Posts Table */}
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            <input
                              type="checkbox"
                              className="rounded"
                              onChange={(e) => {
                                if (e.target.checked) {
                                  setSelectedPosts(posts.map(p => p.id));
                                } else {
                                  setSelectedPosts([]);
                                }
                              }}
                            />
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Post
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Author
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Category
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Engagement
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredPosts.map((post) => (
                          <motion.tr
                            key={post.id}
                            whileHover={{ backgroundColor: '#f9fafb' }}
                          >
                            <td className="px-6 py-4">
                              <input
                                type="checkbox"
                                checked={selectedPosts.includes(post.id)}
                                onChange={() => togglePostSelection(post.id)}
                                className="rounded"
                              />
                            </td>
                            <td className="px-6 py-4">
                              <div>
                                <p className="font-medium text-gray-900">{post.title}</p>
                                <p className="text-sm text-gray-600 line-clamp-2">{post.content}</p>
                                <p className="text-xs text-gray-500 mt-1">{post.timestamp}</p>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {post.author}
                            </td>
                            <td className="px-6 py-4">
                              <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                {post.category}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                post.status === 'published' 
                                  ? 'bg-green-100 text-green-800'
                                  : post.status === 'hidden'
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-gray-100 text-gray-800'
                              }`}>
                                {post.status}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center space-x-4 text-sm text-gray-600">
                                <span>💬 {post.comments}</span>
                                <span>👍 {post.likes}</span>
                                {post.reports > 0 && (
                                  <span className="text-red-600">⚠️ {post.reports}</span>
                                )}
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handlePostAction(post.id, 'published')}
                                  className="text-green-600 hover:text-green-900"
                                  title="Publish Post"
                                >
                                  <FiCheck className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handlePostAction(post.id, 'hidden')}
                                  className="text-red-600 hover:text-red-900"
                                  title="Hide Post"
                                >
                                  <FiX className="w-4 h-4" />
                                </button>
                                <button className="text-blue-600 hover:text-blue-900" title="View Post">
                                  <FiEye className="w-4 h-4" />
                                </button>
                                <button className="text-gray-600 hover:text-gray-900" title="Edit Post">
                                  <FiEdit className="w-4 h-4" />
                                </button>
                                <button className="text-red-600 hover:text-red-900" title="Delete Post">
                                  <FiTrash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'reports' && (
                <div className="space-y-6">
                  {/* Reports List */}
                  <div className="bg-white rounded-lg shadow-md overflow-hidden">
                    <table className="w-full">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Type
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Reporter
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Reported User
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Status
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Timestamp
                          </th>
                          <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                            Actions
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        {filteredReports.map((report) => (
                          <motion.tr
                            key={report.id}
                            whileHover={{ backgroundColor: '#f9fafb' }}
                          >
                            <td className="px-6 py-4">
                              <div className="flex items-center">
                                <FiAlertTriangle className="w-4 h-4 text-red-500 mr-2" />
                                <span className="font-medium">{report.type}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {report.reporter}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {report.reportedUser}
                            </td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                report.status === 'pending' 
                                  ? 'bg-yellow-100 text-yellow-800'
                                  : 'bg-green-100 text-green-800'
                              }`}>
                                {report.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-500">
                              {report.timestamp}
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex space-x-2">
                                <button
                                  onClick={() => handleReportAction(report.id, 'resolved')}
                                  className="text-green-600 hover:text-green-900"
                                  title="Mark as Resolved"
                                >
                                  <FiCheck className="w-4 h-4" />
                                </button>
                                <button
                                  onClick={() => handleReportAction(report.id, 'pending')}
                                  className="text-yellow-600 hover:text-yellow-900"
                                  title="Reopen Report"
                                >
                                  <FiFlag className="w-4 h-4" />
                                </button>
                                <button className="text-blue-600 hover:text-blue-900" title="View Details">
                                  <FiEye className="w-4 h-4" />
                                </button>
                                <button className="text-red-600 hover:text-red-900" title="Delete Report">
                                  <FiTrash2 className="w-4 h-4" />
                                </button>
                              </div>
                            </td>
                          </motion.tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {activeTab === 'books' && (
                <div className="space-y-6">
                  {/* Add Book Button */}
                  <div className="flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Book Management</h3>
                    <motion.button
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setShowAddBookModal(true)}
                      className="flex items-center space-x-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
                    >
                      <FiPlus className="w-4 h-4" />
                      <span>Add New Book</span>
                    </motion.button>
                  </div>

                  {/* Books Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredBooks.map((book) => (
                      <motion.div
                        key={book.id}
                        whileHover={{ scale: 1.02 }}
                        className="bg-white rounded-lg shadow-md overflow-hidden border"
                      >
                        <div className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <h4 className="text-lg font-semibold text-gray-900 line-clamp-2">
                                {book.title}
                              </h4>
                              <p className="text-sm text-gray-600 mt-1">by {book.author}</p>
                            </div>
                            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                              book.status === 'available' 
                                ? 'bg-green-100 text-green-800'
                                : 'bg-yellow-100 text-yellow-800'
                            }`}>
                              {book.status}
                            </span>
                          </div>
                          
                          <div className="space-y-2 text-sm text-gray-600">
                            <div className="flex items-center">
                              <FiTag className="w-4 h-4 mr-2" />
                              <span>{book.category}</span>
                            </div>
                            {book.isbn && (
                              <div className="flex items-center">
                                <FiBook className="w-4 h-4 mr-2" />
                                <span>ISBN: {book.isbn}</span>
                              </div>
                            )}
                            <div className="flex items-center">
                              <FiCalendar className="w-4 h-4 mr-2" />
                              <span>Added: {book.addedDate}</span>
                            </div>
                          </div>

                          <div className="flex justify-between items-center mt-4 pt-4 border-t">
                            <div className="flex space-x-2">
                              <button
                                onClick={() => handleBookAction(book.id, 'available')}
                                className="text-green-600 hover:text-green-900 p-1"
                                title="Mark as Available"
                              >
                                <FiCheck className="w-4 h-4" />
                              </button>
                              <button
                                onClick={() => handleBookAction(book.id, 'borrowed')}
                                className="text-yellow-600 hover:text-yellow-900 p-1"
                                title="Mark as Borrowed"
                              >
                                <FiBook className="w-4 h-4" />
                              </button>
                              <button className="text-blue-600 hover:text-blue-900 p-1" title="View Details">
                                <FiEye className="w-4 h-4" />
                              </button>
                            </div>
                            <button className="text-red-600 hover:text-red-900 p-1" title="Delete Book">
                              <FiTrash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {filteredBooks.length === 0 && (
                    <div className="text-center py-12">
                      <FiBook className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                      <p className="text-gray-500 text-lg">No books found</p>
                      <p className="text-gray-400">Add your first book to get started</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'settings' && (
                <div className="bg-white rounded-lg shadow-md p-6">
                  <h3 className="text-lg font-semibold mb-4">Moderator Settings</h3>
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Notification Preferences</h4>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                          <span className="ml-2 text-gray-700">Email notifications for new reports</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300" defaultChecked />
                          <span className="ml-2 text-gray-700">Push notifications for urgent issues</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <span className="ml-2 text-gray-700">Weekly moderation summary</span>
                        </label>
                      </div>
                    </div>
                    
                    <div>
                      <h4 className="font-medium text-gray-900 mb-3">Automated Actions</h4>
                      <div className="space-y-2">
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <span className="ml-2 text-gray-700">Auto-hide posts with 3+ reports</span>
                        </label>
                        <label className="flex items-center">
                          <input type="checkbox" className="rounded border-gray-300" />
                          <span className="ml-2 text-gray-700">Auto-suspend users with 5+ violations</span>
                        </label>
                      </div>
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
                      <button className="px-4 py-2 text-gray-600 hover:text-gray-800 border border-gray-300 rounded-lg">
                        Reset to Defaults
                      </button>
                      <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                        Save Settings
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Add Book Modal */}
      <AddBookModal />
      
    </div>
  );
};

export default ModeratorDashboard;