/* eslint-disable prettier/prettier */
import { useEffect, useState } from 'react';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import * as XLSX from 'xlsx';
import { saveAs } from 'file-saver';
import toast from 'react-hot-toast';

const Books = () => {
    const baseUrl = import.meta.env.VITE_BASE_URL;
    const [books, setBooks] = useState([]);
    const [categories, setCategories] = useState([]);
    const [subCategories, setSubCategories] = useState([]);
    const [filteredBooks, setFilteredBooks] = useState([]);
    
    // Filter states
    const [filterCategory, setFilterCategory] = useState('');
    const [filterSubCategory, setFilterSubCategory] = useState('');
    const [filterName, setFilterName] = useState('');
    const [filterStatus, setFilterStatus] = useState('');
    
    // Pagination states
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // Form state
    const [formData, setFormData] = useState({
        name: '',
        category_id: '',
        sub_category_id: '',
        description: '',
        price: '',
        status: 'active',
        book_file: null,
        cover_image: null,
    });

    // Fetch data from server
    const fetchBooks = () => {
        fetch(`${baseUrl}/books`)
            .then((res) => res.json())
            .then((data) => {
                setBooks(data);
                setFilteredBooks(data);
                toast.success('Books loaded successfully');
            })
            .catch((error) => {
                toast.error('Error loading books');
                console.error('Error fetching books:', error);
            });
    };

    const fetchCategories = () => {
        fetch(`${baseUrl}/category`)
            .then((res) => res.json())
            .then((data) => {
                setCategories(data);
            })
            .catch((error) => {
                toast.error('Error loading categories');
                console.error('Error fetching categories:', error);
            });
    };

    const fetchSubCategories = () => {
        fetch(`${baseUrl}/sub-categories`)
            .then((res) => res.json())
            .then((data) => {
                setSubCategories(data);
            })
            .catch((error) => {
                toast.error('Error loading sub-categories');
                console.error('Error fetching sub-categories:', error);
            });
    };

    // Fetch data on component mount
    useEffect(() => {
        fetchBooks();
        fetchCategories();
        fetchSubCategories();
    }, []);

    // Apply filters whenever filter states change
    useEffect(() => {
        applyFilters();
    }, [filterCategory, filterSubCategory, filterName, filterStatus, books]);

    // Handle form input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    // Handle file input change
    const handleFileChange = (e) => {
        const { name, files } = e.target;
        if (files && files[0]) {
            setFormData(prev => ({ ...prev, [name]: files[0] }));
        }
    };

    // Handle form submit
    const handleSubmit = (e) => {
        e.preventDefault();

        if (!formData.name || !formData.category_id || !formData.price) {
            toast.error('Please fill in all required fields.');
            return;
        }

        const submitData = new FormData();
        submitData.append('name', formData.name);
        submitData.append('category_id', formData.category_id);
        submitData.append('sub_category_id', formData.sub_category_id);
        submitData.append('description', formData.description);
        submitData.append('price', formData.price);
        submitData.append('status', formData.status);
        if (formData.book_file) {
            submitData.append('book_file', formData.book_file);
        }
        if (formData.cover_image) {
            submitData.append('cover_image', formData.cover_image);
        }

        fetch(`${baseUrl}/books`, {
            method: 'POST',
            body: submitData,
        })
            .then((res) => res.json())
            .then((data) => {
                toast.success('Book added successfully');
                fetchBooks();
                // Clear form
                setFormData({
                    name: '',
                    category_id: '',
                    sub_category_id: '',
                    description: '',
                    price: '',
                    status: 'active',
                    book_file: null,
                    cover_image: null,
                });
            })
            .catch((error) => {
                toast.error('Error adding book');
                console.error('Error adding book:', error);
            });
    };

    // Handle status update
    const handleStatusUpdate = (bookId, newStatus) => {
        fetch(`${baseUrl}/books/${bookId}/status`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ status: newStatus }),
        })
            .then((res) => res.json())
            .then(() => {
                toast.success('Book status updated successfully');
                fetchBooks();
            })
            .catch((error) => {
                toast.error('Error updating book status');
                console.error('Error updating book status:', error);
            });
    };

    // Handle delete
    const handleDelete = (bookId) => {
        if (confirm('Are you sure you want to delete this book?')) {
            fetch(`${baseUrl}/books/${bookId}`, {
                method: 'DELETE',
            })
                .then((res) => res.json())
                .then(() => {
                    toast.success('Book deleted successfully');
                    fetchBooks();
                })
                .catch((error) => {
                    toast.error('Error deleting book');
                    console.error('Error deleting book:', error);
                });
        }
    };

    // Apply filters
    const applyFilters = () => {
        let filtered = books;

        if (filterCategory) {
            filtered = filtered.filter(book => 
                book.category_id?.toString() === filterCategory
            );
        }

        if (filterSubCategory) {
            filtered = filtered.filter(book => 
                book.sub_category_id?.toString() === filterSubCategory
            );
        }

        if (filterName) {
            filtered = filtered.filter(book => 
                book.name?.toLowerCase().includes(filterName.toLowerCase())
            );
        }

        if (filterStatus) {
            filtered = filtered.filter(book => book.status === filterStatus);
        }

        setFilteredBooks(filtered);
        setCurrentPage(1); // Reset to first page when filters change
    };

    // Reset all filters
    const resetFilters = () => {
        setFilterCategory('');
        setFilterSubCategory('');
        setFilterName('');
        setFilterStatus('');
        setFilteredBooks(books);
        setCurrentPage(1);
    };

    // Pagination calculations
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentBooks = filteredBooks.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredBooks.length / itemsPerPage);

    // Change page
    const paginate = (pageNumber) => setCurrentPage(pageNumber);

    // Go to previous page
    const goToPreviousPage = () => {
        if (currentPage > 1) {
            setCurrentPage(currentPage - 1);
        }
    };

    // Go to next page
    const goToNextPage = () => {
        if (currentPage < totalPages) {
            setCurrentPage(currentPage + 1);
        }
    };

    // Export to PDF
    const exportPDF = () => {
        const doc = new jsPDF();
        doc.text('Books Management Report', 14, 10);
        autoTable(doc, {
            startY: 20,
            head: [['#', 'Book Name', 'Category', 'Subcategory', 'Price', 'Status']],
            body: filteredBooks.map((book, index) => [
                index + 1,
                book.name,
                book.category?.name || '-',
                book.sub_category?.name || '-',
                `$${book.price}`,
                book.status
            ])
        });
        doc.save('books-report.pdf');
    };

    // Export to Excel
    const exportExcel = () => {
        const worksheet = XLSX.utils.json_to_sheet(filteredBooks.map(book => ({
            'Book Name': book.name,
            Category: book.category?.name || '-',
            Subcategory: book.sub_category?.name || '-',
            Price: `$${book.price}`,
            Status: book.status,
            Description: book.description
        })));
        const workbook = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(workbook, worksheet, 'Books');
        const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
        const data = new Blob([excelBuffer], { type: 'application/octet-stream' });
        saveAs(data, 'books-report.xlsx');
    };

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-6">
                    <h1 className="text-3xl font-bold text-gray-900">Books Management</h1>
                    <p className="text-gray-600 mt-2">Manage your book collection efficiently</p>
                </div>

                {/* Book Form */}
                <form onSubmit={handleSubmit} className="bg-white shadow-sm border border-[#e6ebf1] rounded p-6 md:p-10 mb-6" noValidate>
                    <header className="mb-6">
                        <h5 className="text-xl font-semibold">Add New Book</h5>
                        <p className="text-gray-500 mt-1">Please fill in the details below. All fields marked with * are required.</p>
                        <br />
                        <hr />
                    </header>

                    <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Book Name */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Book Name *</label>
                            <input
                                required
                                type="text"
                                name="name"
                                placeholder="Enter book name"
                                value={formData.name}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                            />
                        </div>

                        {/* Price */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Price *</label>
                            <input
                                required
                                type="number"
                                name="price"
                                placeholder="0.00"
                                value={formData.price}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                            />
                        </div>

                        {/* Category */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Category *</label>
                            <select
                                name="category_id"
                                value={formData.category_id}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                            >
                                <option value="">Select a category</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Subcategory */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Subcategory</label>
                            <select
                                name="sub_category_id"
                                value={formData.sub_category_id}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                            >
                                <option value="">Select a subcategory</option>
                                {subCategories.map((subCategory) => (
                                    <option key={subCategory.id} value={subCategory.id}>
                                        {subCategory.name}
                                    </option>
                                ))}
                            </select>
                        </div>

                        {/* Book File */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Book File (PDF/EPUB)</label>
                            <input
                                type="file"
                                name="book_file"
                                onChange={handleFileChange}
                                accept=".pdf,.epub"
                                className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                            />
                        </div>

                        {/* Cover Image */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Cover Image</label>
                            <input
                                type="file"
                                name="cover_image"
                                onChange={handleFileChange}
                                accept="image/*"
                                className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                            />
                        </div>

                        {/* Status */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Status</label>
                            <select
                                name="status"
                                value={formData.status}
                                onChange={handleChange}
                                className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                            >
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="pending">Pending</option>
                            </select>
                        </div>
                    </section>

                    {/* Description */}
                    <div className="mt-6">
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter book description"
                            rows={4}
                            className="mt-1 block w-full rounded-lg border-gray-200 shadow-sm focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500 p-3"
                        />
                    </div>

                    <footer className="mt-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <p className="text-sm text-gray-500">By submitting, you confirm the information provided is correct.</p>
                        <div className="flex gap-3">
                            <button
                                type="reset"
                                className="cursor-pointer px-4 py-2 rounded-lg border border-gray-300 bg-white hover:bg-gray-50"
                                onClick={() => setFormData({
                                    name: '',
                                    category_id: '',
                                    sub_category_id: '',
                                    description: '',
                                    price: '',
                                    status: 'active',
                                    book_file: null,
                                    cover_image: null,
                                })}
                            >
                                Reset
                            </button>
                            <button type="submit" className="cursor-pointer px-5 py-2 rounded-lg bg-indigo-600 text-white font-medium shadow hover:bg-indigo-700">
                                Add Book
                            </button>
                        </div>
                    </footer>
                </form>

                {/* Books Table */}
                <div className="bg-white shadow-sm border border-[#e6ebf1] rounded-lg p-6">
                    <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4">
                        <h5 className="text-lg font-semibold">Books Management</h5>
                        
                        {/* Filters */}
                        <div className="flex flex-col sm:flex-row gap-3">
                            <input
                                type="text"
                                placeholder="Filter by name..."
                                value={filterName}
                                onChange={(e) => setFilterName(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500"
                            />
                            <select
                                value={filterCategory}
                                onChange={(e) => setFilterCategory(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500"
                            >
                                <option value="">All Categories</option>
                                {categories.map((category) => (
                                    <option key={category.id} value={category.id}>
                                        {category.name}
                                    </option>
                                ))}
                            </select>
                            <select
                                value={filterStatus}
                                onChange={(e) => setFilterStatus(e.target.value)}
                                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-400 focus:border-indigo-500"
                            >
                                <option value="">All Status</option>
                                <option value="active">Active</option>
                                <option value="inactive">Inactive</option>
                                <option value="pending">Pending</option>
                            </select>
                            <button
                                onClick={resetFilters}
                                className="px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600"
                            >
                                Reset
                            </button>
                        </div>

                        {/* Export Buttons */}
                        <div className="flex gap-3">
                            <button onClick={exportPDF} className="px-4 py-2 rounded-lg bg-red-600 text-white font-medium shadow hover:bg-red-700">
                                Export PDF
                            </button>
                            <button onClick={exportExcel} className="px-4 py-2 rounded-lg bg-green-600 text-white font-medium shadow hover:bg-green-700">
                                Export Excel
                            </button>
                        </div>
                    </div>

                    {/* Items per page selector */}
                    <div className="flex justify-between items-center mb-4">
                        <div className="flex items-center gap-2">
                            <span className="text-sm text-gray-600">Show:</span>
                            <select
                                value={itemsPerPage}
                                onChange={(e) => {
                                    setItemsPerPage(Number(e.target.value));
                                    setCurrentPage(1);
                                }}
                                className="px-2 py-1 border border-gray-300 rounded text-sm"
                            >
                                <option value="5">5</option>
                                <option value="10">10</option>
                                <option value="20">20</option>
                                <option value="50">50</option>
                            </select>
                            <span className="text-sm text-gray-600">entries</span>
                        </div>
                        <div className="text-sm text-gray-600">
                            Showing {indexOfFirstItem + 1} to {Math.min(indexOfLastItem, filteredBooks.length)} of {filteredBooks.length} entries
                        </div>
                    </div>

                    {/* Table */}
                    <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">#</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Book Name</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Category</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Subcategory</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Price</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Status</th>
                                    <th className="px-6 py-3 text-left text-sm font-medium text-gray-700">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-200">
                                {currentBooks.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-4 text-center text-sm text-gray-500">
                                            No books found.
                                        </td>
                                    </tr>
                                ) : (
                                    currentBooks.map((book, index) => (
                                        <tr key={book.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm text-gray-600">{indexOfFirstItem + index + 1}</td>
                                            <td className="px-6 py-4 text-sm text-gray-800">{book.name}</td>
                                            <td className="px-6 py-4 text-sm text-gray-800">{book.category?.name || '-'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-800">{book.sub_category?.name || '-'}</td>
                                            <td className="px-6 py-4 text-sm text-gray-800">${book.price}</td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className={`px-2 py-1 rounded-full text-xs ${
                                                    book.status === 'active' ? 'bg-green-100 text-green-800' :
                                                    book.status === 'inactive' ? 'bg-red-100 text-red-800' :
                                                    'bg-yellow-100 text-yellow-800'
                                                }`}>
                                                    {book.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm space-x-2">
                                                <select
                                                    value={book.status}
                                                    onChange={(e) => handleStatusUpdate(book.id, e.target.value)}
                                                    className="text-xs border border-gray-300 rounded px-2 py-1 focus:ring-1 focus:ring-indigo-400"
                                                >
                                                    <option value="active">Active</option>
                                                    <option value="inactive">Inactive</option>
                                                    <option value="pending">Pending</option>
                                                </select>
                                                <button
                                                    onClick={() => handleDelete(book.id)}
                                                    className="text-xs bg-red-600 text-white px-2 py-1 rounded hover:bg-red-700"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex justify-between items-center mt-6">
                            <button
                                onClick={goToPreviousPage}
                                disabled={currentPage === 1}
                                className={`px-4 py-2 rounded-lg border ${
                                    currentPage === 1 
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed' 
                                    : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
                                }`}
                            >
                                Previous
                            </button>
                            
                            <div className="flex gap-1">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map((number) => (
                                    <button
                                        key={number}
                                        onClick={() => paginate(number)}
                                        className={`px-3 py-1 rounded ${
                                            currentPage === number
                                                ? 'bg-indigo-600 text-white'
                                                : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                                        }`}
                                    >
                                        {number}
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={goToNextPage}
                                disabled={currentPage === totalPages}
                                className={`px-4 py-2 rounded-lg border ${
                                    currentPage === totalPages
                                    ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    : 'bg-white text-gray-700 hover:bg-gray-50 border-gray-300'
                                }`}
                            >
                                Next
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Books;