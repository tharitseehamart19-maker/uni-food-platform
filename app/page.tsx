'use client'
import { useState, useEffect } from 'react'

interface Shop { id: number; name: string; qrImage: string; orders: number; }

export default function Home() {
  const [shops, setShops] = useState<Shop[]>([])
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null)
  const [confirmed, setConfirmed] = useState(false)

  useEffect(() => {
    const saved = localStorage.getItem('uni_shops')
    if (saved) setShops(JSON.parse(saved))
  }, [])

  // ฟังก์ชันยืนยันการสั่งซื้อ (ยอดจะเพิ่มที่นี่)
  const confirmOrder = (shop: Shop) => {
    const updatedShops = shops.map(s => {
      if (s.id === shop.id) return { ...s, orders: (s.orders || 0) + 1 }
      return s
    })
    setShops(updatedShops)
    localStorage.setItem('uni_shops', JSON.stringify(updatedShops))
    setSelectedShop(shop)
    setConfirmed(true)
  }

  if (confirmed && selectedShop) {
    return (
      <main className="min-h-screen bg-orange-50 flex items-center justify-center p-6 text-black text-center">
        <div className="bg-white p-8 rounded-[40px] shadow-2xl max-w-sm w-full border-t-8 border-green-500">
          <div className="text-6xl mb-4">💰</div>
          <h2 className="text-2xl font-black text-slate-800 mb-2">สแกนจ่ายเงินได้เลย</h2>
          <p className="text-orange-500 font-bold mb-6 italic">ร้าน: {selectedShop.name}</p>
          {/* แสดงรูปภาพ QR จริงที่แม่ค้าอัพโหลด */}
          <div className="p-2 bg-slate-100 rounded-3xl inline-block mb-6">
            <img src={selectedShop.qrImage} className="rounded-2xl shadow-sm w-full max-w-[240px] aspect-square object-cover" />
          </div>
          <p className="text-[10px] text-gray-400 mb-6 uppercase tracking-widest leading-relaxed">กรุณาตรวจสอบชื่อร้านก่อนโอนเงิน<br/>ขอบคุณที่ใช้บริการ "ลาดกระบังชุมพรกินอะไรดี"</p>
          <button onClick={() => { setConfirmed(false); setSelectedShop(null); }} className="w-full bg-slate-800 text-white py-5 rounded-3xl font-black text-lg">สั่งร้านอื่นต่อ →</button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-orange-50 p-6 text-black">
      <header className="text-center mb-10">
        <h1 className="text-3xl font-black text-orange-600 mb-2">ลาดกระบังชุมพรกินอะไรดี</h1>
        <p className="text-sm text-orange-300 font-bold uppercase tracking-tighter">รวมร้านเด็ดรอบรั้วมหาวิทยาลัย</p>
      </header>
      
      <div className="space-y-4 max-w-md mx-auto">
        <p className="text-center text-gray-400 font-bold text-xs uppercase tracking-widest mb-6">เลือกร้านค้าเพื่อสั่งอาหาร</p>
        {shops.map(shop => (
          <button key={shop.id} onClick={() => confirmOrder(shop)} className="w-full bg-white p-6 rounded-[32px] shadow-sm flex justify-between items-center active:scale-95 transition-all border-2 border-transparent hover:border-orange-500 group">
            <span className="text-lg font-black text-slate-700 group-hover:text-orange-500 transition-colors">{shop.name}</span>
            <div className="bg-orange-50 text-orange-500 px-4 py-2 rounded-full font-bold text-xs">สั่งเลย →</div>
          </button>
        ))}
        {shops.length === 0 && (
          <div className="text-center py-20 bg-white/50 rounded-[40px] border-2 border-dashed border-orange-200">
            <p className="text-orange-300 font-bold">ยังไม่มีร้านค้าเปิดให้บริการ</p>
          </div>
        )}
      </div>
    </main>
  )
}