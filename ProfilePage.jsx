import { useState, useEffect, useRef } from 'react'
import { User, Mail, Save, ArrowLeft, Edit2, Camera, Upload, Trash2, Eye, X } from 'lucide-react'
import { useAuthStore } from '../utils/store'
import { useNavigate } from 'react-router-dom'
import api from '../utils/api'

export default function ProfilePage() {
  const navigate = useNavigate()
  const { user, setUser } = useAuthStore()
  const fileInputRef = useRef(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    avatar: ''
  })

  const [isEditingName, setIsEditingName] = useState(false)
  const [showAvatarMenu, setShowAvatarMenu] = useState(false)
  const [showViewModal, setShowViewModal] = useState(false)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        avatar: user.avatar || ''
      })
    }
  }, [user])

  const handleSave = async (updatedData = {}) => {
    setIsSaving(true)
    setMessage({ type: '', text: '' })

    // Merge current form data with any specific updates (like avatar removal)
    const finalData = { ...formData, ...updatedData }

    try {
      const response = await api.put('/auth/profile', {
        name: finalData.name,
        avatar: finalData.avatar
      })

      setUser(response.data.user)
      setMessage({ type: 'success', text: 'Profile updated successfully!' })
      setIsEditingName(false)

      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    } catch (error) {
      console.error('Failed to update profile:', error)
      setMessage({ type: 'error', text: 'Failed to update profile. Please try again.' })
    } finally {
      setIsSaving(false)
    }
  }

  const handleFileChange = (e) => {
    const file = e.target.files[0]
    if (file) {
      // In a real app, you'd upload this to Firebase Storage. 
      const reader = new FileReader()
      reader.onloadend = () => {
        const newAvatar = reader.result
        setFormData(prev => ({ ...prev, avatar: newAvatar }))
        handleSave({ avatar: newAvatar })
      }
      reader.readAsDataURL(file)
    }
    setShowAvatarMenu(false)
  }

  const handleRemovePhoto = () => {
    setFormData(prev => ({ ...prev, avatar: '' }))
    handleSave({ avatar: '' })
    setShowAvatarMenu(false)
  }

  const getInitial = () => {
    if (formData.name) return formData.name.charAt(0).toUpperCase()
    if (formData.email) return formData.email.charAt(0).toUpperCase()
    return 'U'
  }

  return (
    <div className="min-h-screen bg-dark flex flex-col items-center justify-center p-6 relative">
      <div className="w-full max-w-xl relative z-10">
        {/* Back Button */}
        <button
          onClick={() => navigate('/dashboard')}
          className="mb-8 flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          <span>Back to Dashboard</span>
        </button>

        <div className="bg-dark-secondary rounded-3xl border border-primary-500/20 p-10 shadow-2xl relative overflow-hidden">
          {/* Background Highlight */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary-500 to-accent-500" />

          <div className="space-y-10">
            {/* Avatar Section */}
            <div className="flex flex-col items-center">
              <div className="relative group">
                <div
                  className="w-32 h-32 rounded-full border-4 border-primary-500/30 flex items-center justify-center overflow-hidden bg-dark-tertiary relative transition-transform duration-300 group-hover:scale-105"
                  onClick={() => formData.avatar && setShowViewModal(true)}
                >
                  {formData.avatar ? (
                    <img src={formData.avatar} alt="Avatar" className="w-full h-full object-cover cursor-pointer" />
                  ) : (
                    <span className="text-5xl font-black text-white">{getInitial()}</span>
                  )}
                </div>

                {/* Edit Button under Avatar */}
                <button
                  type="button"
                  onClick={() => setShowAvatarMenu(!showAvatarMenu)}
                  className="mt-4 text-primary-400 font-bold hover:text-primary-300 transition-colors flex items-center gap-1 text-sm uppercase tracking-wider bg-primary-500/10 px-4 py-1.5 rounded-full border border-primary-500/20"
                >
                  <Edit2 className="w-3.5 h-3.5" />
                  Edit
                </button>

                {/* Avatar Menu Overlay */}
                {showAvatarMenu && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setShowAvatarMenu(false)} />
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-48 bg-dark-tertiary border border-primary-500/30 rounded-2xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in duration-200">
                      <div className="p-2 space-y-1">
                        <button onClick={() => { setShowViewModal(true); setShowAvatarMenu(false); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-left transition-colors">
                          <Eye className="w-4 h-4 text-blue-400" />
                          <span className="text-sm font-medium">View Photo</span>
                        </button>
                        <button onClick={() => { alert('Camera access not supported in this environment'); setShowAvatarMenu(false); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-left transition-colors">
                          <Camera className="w-4 h-4 text-green-400" />
                          <span className="text-sm font-medium">Take Photo</span>
                        </button>
                        <button onClick={() => { fileInputRef.current.click(); }} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-white/5 rounded-xl text-left transition-colors">
                          <Upload className="w-4 h-4 text-purple-400" />
                          <span className="text-sm font-medium">Upload Photo</span>
                        </button>
                        <button onClick={handleRemovePhoto} className="w-full flex items-center gap-3 px-4 py-3 hover:bg-red-500/10 rounded-xl text-left transition-colors text-red-400">
                          <Trash2 className="w-4 h-4" />
                          <span className="text-sm font-medium">Remove</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileChange}
                className="hidden"
                accept="image/*"
              />
            </div>

            {/* Personal Information */}
            <div className="space-y-6">
              <h3 className="text-lg font-bold text-gray-300 border-b border-white/5 pb-2">Personal Information</h3>

              {/* Email (Automatic/Non-editable) */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Email Address</label>
                <div className="flex items-center gap-4 bg-dark-tertiary/50 border border-white/5 rounded-2xl px-6 py-4">
                  <Mail className="w-5 h-5 text-gray-600" />
                  <span className="text-gray-400 font-medium">{formData.email}</span>
                </div>
              </div>

              {/* Display Name with Inline Edit */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-gray-500 uppercase tracking-widest ml-1">Display Name</label>
                <div className="flex items-center justify-between gap-4 bg-dark-tertiary border border-primary-500/10 rounded-2xl px-6 py-4 transition-all focus-within:border-primary-500/40">
                  <div className="flex items-center gap-4 flex-1">
                    <User className="w-5 h-5 text-primary-400" />
                    {isEditingName ? (
                      <input
                        autoFocus
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        onBlur={() => !isSaving && handleSave()}
                        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                        className="bg-transparent text-white focus:outline-none w-full font-bold"
                      />
                    ) : (
                      <span className="text-white font-bold text-lg">{formData.name}</span>
                    )}
                  </div>
                  {!isEditingName && (
                    <button
                      onClick={() => setIsEditingName(true)}
                      className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-500 hover:text-primary-400"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Status Message */}
            {message.text && (
              <div className={`text-center py-3 px-4 rounded-xl text-sm font-bold animate-pulse ${message.type === 'success' ? 'bg-green-500/10 text-green-400 border border-green-500/20' : 'bg-red-500/10 text-red-400 border border-red-500/20'
                }`}>
                {message.text}
              </div>
            )}

            {/* Context Helper */}
            <p className="text-center text-gray-500 text-xs mt-4">
              Your changes are saved automatically.
            </p>
          </div>
        </div>
      </div>

      {/* View Photo Modal */}
      {showViewModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-black/90 backdrop-blur-sm animate-in fade-in duration-300">
          <button
            onClick={() => setShowViewModal(false)}
            className="absolute top-6 right-6 p-4 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
          >
            <X className="w-8 h-8 text-white" />
          </button>
          <div className="max-w-3xl w-full aspect-square rounded-3xl overflow-hidden border-4 border-white/10 shadow-2xl animate-in zoom-in duration-300">
            <img src={formData.avatar} alt="Full view" className="w-full h-full object-cover" />
          </div>
        </div>
      )}
    </div>
  )
}
