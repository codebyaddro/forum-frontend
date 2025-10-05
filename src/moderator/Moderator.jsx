import React, { useState, } from 'react';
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
} from 'react-icons/fi';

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

const mockStats = {
    totalUsers: 1247,
    activeToday: 89,
    reportsPending: 12,
    totalPosts: 4567,
    resolvedReports: 45,
    suspendedUsers: 8
};

const ModeratorDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [users, setUsers] = useState(mockUsers);
    const [reports, setReports] = useState(mockReports);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUsers, setSelectedUsers] = useState([]);
    const [sidebarOpen, setSidebarOpen] = useState(true);

    const filteredUsers = users.filter(user =>
        user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const filteredReports = reports.filter(report =>
        report.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
        report.reporter.toLowerCase().includes(searchTerm.toLowerCase())
    );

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

    const toggleUserSelection = (userId) => {
        setSelectedUsers(prev =>
        prev.includes(userId)
            ? prev.filter(id => id !== userId)
            : [...prev, userId]
        );
    };

    const bulkAction = (action) => {
        setUsers(users.map(user =>
        selectedUsers.includes(user.id) ? { ...user, status: action } : user
        ));
        setSelectedUsers([]);
    };

    const StatCard = ({ title, value, icon: Icon, color }) => (
        <motion.div
        whileHover={{ scale: 1.02 }}
        className={`bg-white rounded-lg p-6 shadow-md border-l-4 ${color}`}
        >
        <div className="flex items-center justify-between">
            <div>
            <p className="text-sm font-medium text-gray-600">{title}</p>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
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
            <TabButton tab="users" icon={FiUsers} label="User Management" />
            <TabButton tab="reports" icon={FiFlag} label="Content Reports" />
            <TabButton tab="posts" icon={FiMessageSquare} label="Post Management" />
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
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <StatCard
                        title="Total Users"
                        value={mockStats.totalUsers}
                        icon={FiUsers}
                        color="border-l-blue-500"
                        />
                        <StatCard
                        title="Active Today"
                        value={mockStats.activeToday}
                        icon={FiUsers}
                        color="border-l-green-500"
                        />
                        <StatCard
                        title="Pending Reports"
                        value={mockStats.reportsPending}
                        icon={FiFlag}
                        color="border-l-red-500"
                        />
                        <StatCard
                        title="Total Posts"
                        value={mockStats.totalPosts}
                        icon={FiMessageSquare}
                        color="border-l-purple-500"
                        />
                        <StatCard
                        title="Resolved Reports"
                        value={mockStats.resolvedReports}
                        icon={FiCheck}
                        color="border-l-green-500"
                        />
                        <StatCard
                        title="Suspended Users"
                        value={mockStats.suspendedUsers}
                        icon={FiAlertTriangle}
                        color="border-l-yellow-500"
                        />
                    </div>

                    {/* Recent Activity */}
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
                                onClick={() => bulkAction('active')}
                                className="px-3 py-1 bg-green-500 text-white rounded text-sm hover:bg-green-600"
                            >
                                Activate
                            </button>
                            <button
                                onClick={() => bulkAction('suspended')}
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
                                    >
                                    <FiCheck className="w-4 h-4" />
                                    </button>
                                    <button
                                    onClick={() => handleUserAction(user.id, 'suspended')}
                                    className="text-red-600 hover:text-red-900"
                                    >
                                    <FiX className="w-4 h-4" />
                                    </button>
                                    <button className="text-blue-600 hover:text-blue-900">
                                    <FiEye className="w-4 h-4" />
                                    </button>
                                    <button className="text-gray-600 hover:text-gray-900">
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
                                    >
                                    <FiCheck className="w-4 h-4" />
                                    </button>
                                    <button
                                    onClick={() => handleReportAction(report.id, 'pending')}
                                    className="text-yellow-600 hover:text-yellow-900"
                                    >
                                    <FiFlag className="w-4 h-4" />
                                    </button>
                                    <button className="text-blue-600 hover:text-blue-900">
                                    <FiEye className="w-4 h-4" />
                                    </button>
                                    <button className="text-red-600 hover:text-red-900">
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

                {activeTab === 'posts' && (
                    <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-4">Post Management</h3>
                    <p className="text-gray-600">Post management features coming soon...</p>
                    </div>
                )}

                {activeTab === 'settings' && (
                    <div className="bg-white rounded-lg shadow-md p-6">
                    <h3 className="text-lg font-semibold mb-4">Moderator Settings</h3>
                    <p className="text-gray-600">Settings configuration coming soon...</p>
                    </div>
                )}
                </motion.div>
            </AnimatePresence>
            </main>
        </div>
    </div>
    );
};

export default ModeratorDashboard;