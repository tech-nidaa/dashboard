import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Users, Search } from 'lucide-react'
import api from '../utils/api'
import { generateRoomId } from '../utils/helpers'

export default function DashboardPage() {
  const navigate = useNavigate()
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [showJoinForm, setShowJoinForm] = useState(false)
  const [roomName, setRoomName] = useState('')
  const [roomIdToJoin, setRoomIdToJoin] = useState('')
  const [isPrivate, setIsPrivate] = useState(false)

  const handleCreateRoom = async (e) => {
    e.preventDefault()
    try {
      const roomData = {
        name: roomName,
        roomId: generateRoomId(),
        isPrivate,
        videoUrl: '',
      }
      await api.post('/rooms', roomData)
      navigate(`/room/${roomData.roomId}`)
    } catch (error) {
      console.error('Failed to create room:', error)
    }
  }

  const handleJoinRoom = (e) => {
    e.preventDefault()
    if (roomIdToJoin.trim()) {
      navigate(`/room/${roomIdToJoin.trim()}`)
    }
  }

  return (
    <div id="dashboard" className="min-h-screen bg-dark flex flex-col items-center justify-center px-6 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-[800px] h-[800px] bg-primary-500 opacity-5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative z-10 text-center max-w-4xl w-full">
        <h1 className="text-5xl md:text-7xl font-black mb-8 tracking-tighter leading-none text-white whitespace-nowrap">
          Watch Together in Sync
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium leading-relaxed">
          Stream anything. Chat freely. Vibe together.
        </p>

        {!showCreateForm && !showJoinForm ? (
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button
              id="create-room-btn"
              onClick={() => setShowCreateForm(true)}
              className="px-10 py-4 bg-[#6366f1] hover:bg-[#5850ec] text-white rounded-xl font-bold text-lg transition-all shadow-[0_10px_30px_-10px_rgba(99,102,241,0.5)]"
            >
              Create Room
            </button>

            <button
              id="join-room-btn"
              onClick={() => setShowJoinForm(true)}
              className="px-10 py-4 bg-dark-secondary/80 border border-white/5 hover:border-white/20 text-white rounded-xl font-bold text-lg transition-all"
            >
              Join Room
            </button>
          </div>
        ) : (
          <div className="w-full max-w-md mx-auto glass-effect p-8 rounded-3xl border border-primary-500/20 shadow-2xl transition-all duration-300">
            {showCreateForm ? (
              <form onSubmit={handleCreateRoom} className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Create New Room</h2>
                <div>
                  <input
                    autoFocus
                    type="text"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    className="w-full px-6 py-4 bg-dark-tertiary rounded-xl border border-primary-500/20 focus:outline-none focus:border-primary-500 transition-colors text-lg"
                    placeholder="Enter room name..."
                    required
                  />
                </div>
                <div className="flex items-center gap-3 px-2">
                  <input
                    type="checkbox"
                    id="isPrivate"
                    checked={isPrivate}
                    onChange={(e) => setIsPrivate(e.target.checked)}
                    className="w-5 h-5 rounded-md accent-primary-500"
                  />
                  <label htmlFor="isPrivate" className="text-gray-300 font-medium cursor-pointer">Private Room</label>
                </div>
                <div className="flex gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowCreateForm(false)}
                    className="flex-1 py-4 bg-dark-tertiary rounded-xl font-bold hover:bg-dark-secondary transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] py-4 gradient-primary rounded-xl font-bold hover:shadow-lg transition-all"
                  >
                    Start Party
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleJoinRoom} className="space-y-6">
                <h2 className="text-2xl font-bold mb-6">Join a Room</h2>
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                  <input
                    autoFocus
                    type="text"
                    value={roomIdToJoin}
                    onChange={(e) => setRoomIdToJoin(e.target.value)}
                    className="w-full pl-12 pr-6 py-4 bg-dark-tertiary rounded-xl border border-primary-500/20 focus:outline-none focus:border-primary-500 transition-colors text-lg"
                    placeholder="Enter Room ID..."
                    required
                  />
                </div>
                <div className="flex gap-4 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowJoinForm(false)}
                    className="flex-1 py-4 bg-dark-tertiary rounded-xl font-bold hover:bg-dark-secondary transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-[2] py-4 gradient-primary rounded-xl font-bold hover:shadow-lg transition-all"
                  >
                    Join Now
                  </button>
                </div>
              </form>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
