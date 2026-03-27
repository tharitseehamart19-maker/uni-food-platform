'use client'
import { useState, useEffect } from 'react'

interface Shop {
  id: number;
  name: string;
  qrImage: string;
  ownerPassword: string;
  orders: number;
}

export default function ShopPage() {
  const [shops, setShops] = useState<Shop[]>([])
  const [currentShop, setCurrentShop] = useState<Shop | null>(null)
  const [isRegistering, setIsRegistering] = useState(false)
  
  const [shopName, setShopName] = useState('')
  const [password, setPassword] = useState('')
  const [qrBase64, setQrBase64] = useState<string>('')

  useEffect(() => {
    const saved = localStorage.getItem('uni_shops')
    if (saved) setShops(JSON.parse(saved))
  }, [])

  // ฟังก์ชันอัปโหลดรูปภาพและแปลงเป็นข้อความ (Base64) เพื่อเก็บในระบบ
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onloadend = () => setQrBase64(reader.result as string)
      reader.readAsDataURL(file)
    }
  }

  const register = () => {
    if (!shopName || !password || !qrBase64) return alert('กรุณากรอกข้อมูลและอัพรูป QR')
    const newShop = { id: Date.now(), name: shopName, qrImage: qrBase64, ownerPassword: password, orders: 0 }
    const updated = [...shops, newShop]
    setShops(updated)
    localStorage.setItem('uni_shops', JSON.stringify(updated))
    alert('สร้างร้านสำเร็จ! เข้าระบบได้เลย')
    setIsRegistering(false)
  }

  const login = () => {
    const shop = shops.find(s => s.name === shopName && s.ownerPassword === password)
    if (shop) setCurrentShop(shop)
    else alert('ชื่อร้านหรือรหัสผิด')
  }

  if (!currentShop) {
    return (
      <main className="min-h-screen bg-orange-50 flex items-center justify-center p-6 text-black">
        <div className="bg-white rounded-3xl p-8 w-full max-w-sm shadow-xl">
          <h1 className="text-2xl font-bold text-center mb-6 text-orange-600">{isRegistering ? 'สร้างร้านใหม่' : 'เข้าจัดการร้าน'}</h1>
          <input type="text" placeholder="ชื่อร้านค้า" value={shopName} onChange={e => setShopName(e.target.value)} className="w-full border rounded-2xl p-4 mb-4" />
          <input type="password" placeholder="รหัสผ่าน" value={password} onChange={e => setPassword(e.target.value)} className="w-full border rounded-2xl p-4 mb-4" />
          
          {isRegistering && (
            <div className="mb-6">
              <label className="block text-xs font-bold text-gray-400 mb-2 uppercase">เลือกรูป QR พร้อมเพย์ของร้าน</label>
              <input type="file" accept="image/*" onChange={handleFileChange} className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-orange-50 file:text-orange-700 hover:file:bg-orange-100" />
              {qrBase64 && <img src={qrBase64} className="mt-4 w-32 h-32 mx-auto rounded-xl border-2 border-dashed border-orange-200 object-cover" />}
            </div>
          )}

          <button onClick={isRegistering ? register : login} className="w-full bg-orange-500 text-white rounded-2xl py-4 font-bold mb-4">{isRegistering ? 'ยืนยันสร้างร้าน' : 'เข้าระบบ'}</button>
          <button onClick={() => setIsRegistering(!isRegistering)} className="w-full text-orange-400 text-xs font-bold uppercase tracking-widest">{isRegistering ? 'กลับไปหน้าล็อกอิน' : 'ยังไม่มีร้าน? สมัครที่นี่'}</button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-50 p-6 text-black">
      <div className="bg-white p-8 rounded-[40px] shadow-sm mb-6 border-b-4 border-orange-500">
        <p className="text-gray-400 text-xs font-bold uppercase mb-1">ยินดีต้อนรับ</p>
        <h1 className="text-3xl font-black text-slate-800">{currentShop.name}</h1>
        <div className="mt-6 grid grid-cols-2 gap-4">
          <div className="bg-orange-50 p-4 rounded-2xl">
            <p className="text-[10px] text-orange-400 font-bold uppercase">ออเดอร์วันนี้</p>
            <p className="text-2xl font-bold text-orange-600">{currentShop.orders}</p>
          </div>
          <div className="bg-slate-50 p-4 rounded-2xl">
            <p className="text-[10px] text-slate-400 font-bold uppercase">ค่าคอมมิชชั่นที่ค้าง</p>
            <p className="text-2xl font-bold text-slate-800">฿{currentShop.orders * 1}</p>
          </div>
        </div>
      </div>
      <div className="text-center bg-white p-6 rounded-3xl shadow-sm">
        <p className="text-gray-400 text-sm mb-3">รูป QR ของคุณที่ลูกค้าจะสแกนจ่าย</p>
        <img src={currentShop.qrImage} className="w-48 h-48 mx-auto rounded-2xl border object-cover" />
      </div>
      <button onClick={() => setCurrentShop(null)} className="w-full mt-8 text-gray-300 text-sm underline font-bold">ออกจากระบบ</button>
    </main>
  )
}