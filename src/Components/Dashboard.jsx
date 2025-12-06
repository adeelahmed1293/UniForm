import React, { useState } from 'react';
import { Menu, X, Upload, Send, FileText, BookOpen, GraduationCap, Bell } from 'lucide-react';


// Homepage/Dashboard Component
const HomePage = () => {
  const [csvFile, setCsvFile] = useState(null);
  const [webhookUrl, setWebhookUrl] = useState('');
  const [formData, setFormData] = useState({
    semester: '',
    rollNumber: '',
    studentName: '',
    department: '',
    email: '',
    phone: ''
  });
  const [message, setMessage] = useState('');

  const handleFileChange = (e) => {
    setCsvFile(e.target.files[0]);
    setMessage('');
  };

  const handleWebhookSubmit = () => {
    if (!csvFile) {
      setMessage('Please upload a CSV file first');
      return;
    }
    if (!webhookUrl) {
      setMessage('Please enter a webhook URL');
      return;
    }
    setMessage('✓ CSV data sent successfully');
    console.log('Sending to webhook:', webhookUrl, csvFile);
  };

  const handleManualSubmit = () => {
    if (!formData.semester || !formData.rollNumber || !formData.studentName) {
      setMessage('Please fill all required fields');
      return;
    }
    setMessage('✓ Student form submitted');
    console.log('Manual form data:', formData);
    setFormData({
      semester: '',
      rollNumber: '',
      studentName: '',
      department: '',
      email: '',
      phone: ''
    });
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-600 mt-1">Manage student forms and records</p>
        </div>

        {message && (
          <div className="mb-6 px-4 py-3 bg-white border border-gray-200 rounded text-sm text-gray-700">
            {message}
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-6">
          {/* CSV Upload Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-5">
              <Upload className="h-5 w-5 text-gray-700" />
              <h2 className="text-lg font-semibold text-gray-900">Import from CSV</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload file
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded p-8 text-center hover:border-gray-400 transition">
                  <input
                    type="file"
                    accept=".csv"
                    onChange={handleFileChange}
                    className="hidden"
                    id="csv-upload"
                  />
                  <label htmlFor="csv-upload" className="cursor-pointer block">
                    <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <Upload className="h-5 w-5 text-gray-600" />
                    </div>
                    {csvFile ? (
                      <p className="text-sm text-gray-900 font-medium">{csvFile.name}</p>
                    ) : (
                      <>
                        <p className="text-sm text-gray-900 font-medium mb-1">Click to upload CSV</p>
                        <p className="text-xs text-gray-500">or drag and drop</p>
                      </>
                    )}
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Webhook URL
                </label>
                <input
                  type="url"
                  value={webhookUrl}
                  onChange={(e) => setWebhookUrl(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                  placeholder="https://api.example.com/webhook"
                />
              </div>

              <button
                onClick={handleWebhookSubmit}
                className="w-full py-2 bg-gray-900 text-white rounded text-sm font-medium hover:bg-gray-800 flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                Send to webhook
              </button>
            </div>
          </div>

          {/* Manual Entry Section */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <div className="flex items-center gap-2 mb-5">
              <FileText className="h-5 w-5 text-gray-700" />
              <h2 className="text-lg font-semibold text-gray-900">Add student manually</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Semester
                </label>
                <select
                  name="semester"
                  value={formData.semester}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                >
                  <option value="">Select semester</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={sem}>Semester {sem}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Roll number
                </label>
                <input
                  type="text"
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                  placeholder="e.g., 2024001"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Student name
                </label>
                <input
                  type="text"
                  name="studentName"
                  value={formData.studentName}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                  placeholder="Full name"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Department
                </label>
                <input
                  type="text"
                  name="department"
                  value={formData.department}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                  placeholder="e.g., Computer Science"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Email address
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                  placeholder="student@university.edu"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  Phone number
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-gray-400 focus:border-gray-400"
                  placeholder="+1 (555) 000-0000"
                />
              </div>

              <button
                onClick={handleManualSubmit}
                className="w-full py-2 bg-gray-900 text-white rounded text-sm font-medium hover:bg-gray-800 flex items-center justify-center gap-2"
              >
                <Send className="h-4 w-4" />
                Submit form
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};


export default HomePage;