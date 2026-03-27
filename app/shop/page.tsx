'use client'
import { useState } from 'react'

const initialMenus = [
  { id: 1, name: 'ข้าวหมูแดง', price: 50, options: ['ไข่ดาว', 'ไข่พะโล้'] },
  { id: 2, name: 'ข้าวหมูกรอบ', price: 50, options: ['ไข่ดาว'] },
]

const initialOrders = [
  { id: 1, menu: 'ข้าวหมูแดง', options: ['ไข่ดาว'], time: '10:30' },
  { id: 2, menu: 'ข้าวหมูกรอบ', options: [], time: '10:45' },
]

export default function ShopPage() {
  const [menus, setMenus] = useState(initialMenus)
  const [isOpen, setIsOpen] = useState(true)
  const [password, setPassword] = useState('')
  const [loggedIn, setLoggedIn] = useState(false)
  const [newMenu, setNewMenu] = useState({ name: '', price: '', options: '' })
  const [qrUrl, setQrUrl] = useState('PromptPayQRHere')
  const [orders] = useState(initialOrders)

  function login() {
    if (password === 'shop1234') {
      setLoggedIn(true)
    } else {
      alert('รหัสผ่านผิดครับ')
    }
  }

  function addMenu() {
    if (!newMenu.name || !newMenu.price) return
    setMenus(prev => [...prev, {
      id: Date.now(),
      name: newMenu.name,
      price: Number(newMenu.price),
      options: newMenu.options ? newMenu.options.split(',').map(o => o.trim()) : []
    }])
    setNewMenu({ name: '', price: '', options: '' })
  }

  function deleteMenu(id: number) {
    setMenus(prev => prev.filter(m => m.id !== id))
  }

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-orange-50 flex items-center justify-center p-6">
        <div className="bg-white rounded-2xl p-8 w-full max-w-sm shadow">
          <h1 className="text-2xl font-bold text-center mb-2">เข้าสู่ระบบร้านค้า</h1>
          <p className="text-center text-gray-400 mb-6">ลาดกระบังชุมพรกินอะไรดี</p>
          <input
            type="password"
            placeholder="รหัสผ่าน"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border rounded-xl p-3 mb-4"
          />
          <button
            onClick={login}
            className="w-full bg-orange-500 text-white rounded-xl py-3 font-bold"
          >
            เข้าสู่ระบบ
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-orange-50 p-6">
      <div className="max-w-lg mx-auto">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">ร้านของฉัน</h1>
            <p className="text-gray-400 text-sm">จัดการเมนูและออเดอร์</p>
          </div>
          <button
            onClick={() => setIsOpen(prev => !prev)}
            className={`px-4 py-2 rounded-full font-bold ${isOpen ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-400'}`}
          >
            {isOpen ? '● เปิดร้าน' : '● ปิดร้าน'}
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 shadow mb-6">
          <p className="font-bold mb-3">QR Code PromptPay ของร้าน</p>
          <img
            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${qrUrl}`}
            alt="QR"
            className="mb-3 rounded-xl"
          />
          <input
            type="text"
            placeholder="วาง PromptPay ของร้าน"
            value={qrUrl}
            onChange={e => setQrUrl(e.target.value)}
            className="w-full border rounded-xl p-3 text-sm"
          />
        </div>

        <div className="bg-white rounded-2xl p-5 shadow mb-6">
          <p className="font-bold mb-3">ออเดอร์วันนี้ ({orders.length})</p>
          {orders.map(order => (
            <div key={order.id} className="border-b last:border-0 py-3">
              <p className="font-bold">{order.menu}</p>
              {order.options.length > 0 && (
                <p className="text-sm text-gray-400">+ {order.options.join(', ')}</p>
              )}
              <p className="text-xs text-gray-300">{order.time}</p>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-5 shadow mb-6">
          <p className="font-bold mb-3">เพิ่มเมนู</p>
          <input
            type="text"
            placeholder="ชื่อเมนู"
            value={newMenu.name}
            onChange={e => setNewMenu(prev => ({ ...prev, name: e.target.value }))}
            className="w-full border rounded-xl p-3 mb-2"
          />
          <input
            type="number"
            placeholder="ราคา (บาท)"
            value={newMenu.price}
            onChange={e => setNewMenu(prev => ({ ...prev, price: e.target.value }))}
            className="w-full border rounded-xl p-3 mb-2"
          />
          <input
            type="text"
            placeholder="ตัวเลือก คั่นด้วย , เช่น ไข่ดาว, ไข่พะโล้"
            value={newMenu.options}
            onChange={e => setNewMenu(prev => ({ ...prev, options: e.target.value }))}
            className="w-full border rounded-xl p-3 mb-3"
          />
          <button
            onClick={addMenu}
            className="w-full bg-orange-500 text-white rounded-xl py-3 font-bold"
          >
            เพิ่มเมนู
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow overflow-hidden">
          <p className="font-bold p-5 border-b">เมนูทั้งหมด</p>
          {menus.map(menu => (
            <div key={menu.id} className="flex items-center p-4 border-b last:border-0">
              <div className="flex-1">
                <p className="font-bold">{menu.name}</p>
                <p className="text-sm text-orange-500">฿{menu.price}</p>
                {menu.options.length > 0 && (
                  <p className="text-xs text-gray-400">{menu.options.join(', ')}</p>
                )}
              </div>
              <button
                onClick={() => deleteMenu(menu.id)}
                className="text-red-400 text-sm px-3 py-1 rounded-full bg-red-50"
              >
                ลบ
              </button>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}