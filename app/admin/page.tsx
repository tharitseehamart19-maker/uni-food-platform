'use client'
import { useState, useEffect } from 'react'

interface Shop {
  id: number;
  name: string;
  qrImage: string;
  orders: number;
}

export default function AdminPage() {
  const [shops, setShops] = useState<Shop[]>([])
  const [loggedIn, setLoggedIn] = useState(false)
  const [password, setPassword] = useState('')

  useEffect(() => {
    const savedShops = localStorage.getItem('uni_shops')
    if (savedShops) setShops(JSON.parse(savedShops))
  }, [])

  // คำนวณยอดรวมทั้งหมด
  const totalOrdersToday = shops.reduce((sum, shop) => sum + (shop.orders || 0), 0)
  const totalCommission = totalOrdersToday * 1 // ออเดอร์ละ 1 บาท

  if (!loggedIn) {
    return (
      <main className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-black">
        <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-2xl">
          <h1 className="text-2xl font-bold text-center mb-6">🔐 Admin Dashboard</h1>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded-2xl p-4 mb-4" placeholder="รหัสผ่านแอดมิน" />
          <button onClick={() => password === 'admin1234' ? setLoggedIn(true) : alert('รหัสผิด')} className="w-full bg-orange-500 text-white rounded-2xl py-4 font-bold shadow-lg shadow-orange-200">เข้าสู่ระบบ</button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-50 p-6 text-black">
      <h1 className="text-2xl font-bold mb-6">📊 สรุปยอดขายวันนี้</h1>
      
      {/* การ์ดสรุปยอดสำหรับแอดมิน */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-orange-500">
          <p className="text-gray-400 text-sm font-bold uppercase">ออเดอร์รวมทั้งหมด</p>
          <p className="text-4xl font-black text-slate-800">{totalOrdersToday} <span className="text-lg font-normal">ออเดอร์</span></p>
        </div>
        <div className="bg-white p-6 rounded-3xl shadow-sm border-l-8 border-green-500">
          <p className="text-gray-400 text-sm font-bold uppercase">ค่าคอมมิชชั่นรวม (1฿/ออเดอร์)</p>
          <p className="text-4xl font-black text-green-600">฿{totalCommission.toLocaleString()}</p>
        </div>
      </div>

      <h2 className="font-bold mb-4 text-gray-500 uppercase text-xs tracking-widest">รายชื่อร้านค้าที่ลงทะเบียน ({shops.length})</h2>
      <div className="bg-white rounded-3xl shadow-sm overflow-hidden">
        <div className="divide-y">
          {shops.map(shop => (
            <div key={shop.id} className="p-5 flex items-center justify-between hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-4">
                <img src={shop.qrImage} className="w-12 h-12 rounded-xl object-cover border" />
                <div>
                  <p className="font-bold text-slate-800">{shop.name}</p>
                  <p className="text-xs text-gray-400 font-medium">ยอดส่วนตัว: {shop.orders} ออเดอร์</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-green-600">฿{shop.orders * 1}</p>
                <p className="text-[10px] text-gray-300 uppercase">Commission</p>
              </div>
            </div>
          ))}
          {shops.length === 0 && <p className="p-10 text-center text-gray-400">ยังไม่มีร้านค้าในระบบ</p>}
        </div>
      </div>
    </main>
  )
}