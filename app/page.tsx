'use client'
import { useState } from 'react'

// 1. กำหนด Interfaces สำหรับโครงสร้างข้อมูล
interface Category {
  id: number;
  name: string;
}

interface Shop {
  id: number;
  name: string;
  category: number;
  open: boolean;
}

interface Menu {
  id: number;
  shopId: number;
  name: string;
  price: number;
  options: string[];
}

const categories: Category[] = [
  { id: 1, name: '🍚 ข้าว' },
  { id: 2, name: '🍜 ก๋วยเตี๋ยว' },
  { id: 3, name: '🧋 เครื่องดื่ม' },
  { id: 4, name: '🍮 ของหวาน' },
]

const shops: Shop[] = [
  { id: 1, name: 'ร้านข้าวแม่สมศรี', category: 1, open: true },
  { id: 2, name: 'ร้านก๋วยเตี๋ยวเรือ', category: 2, open: true },
  { id: 3, name: 'ร้านชานมไข่มุก', category: 3, open: false },
  { id: 4, name: 'ร้านขนมหวาน', category: 4, open: true },
]

const menus: Menu[] = [
  { id: 1, shopId: 1, name: 'ข้าวหมูแดง', price: 50, options: ['ไข่ดาว', 'ไข่พะโล้'] },
  { id: 2, shopId: 1, name: 'ข้าวหมูกรอบ', price: 50, options: ['ไข่ดาว'] },
  { id: 3, shopId: 2, name: 'ก๋วยเตี๋ยวน้ำ', price: 50, options: ['เส้นใหญ่', 'เส้นเล็ก', 'วุ้นเส้น'] },
  { id: 4, shopId: 3, name: 'ชานมไข่มุก', price: 55, options: ['หวานน้อย', 'หวานปกติ', 'หวานมาก'] },
  { id: 5, shopId: 4, name: 'วาฟเฟิล', price: 40, options: ['ช็อคโกแลต', 'สตรอเบอร์รี่'] },
]

export default function Home() {
  // 2. ระบุ Types ให้กับ States
  const [selectedCategory, setSelectedCategory] = useState<number | null>(null)
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null)
  const [selectedMenu, setSelectedMenu] = useState<Menu | null>(null)
  const [selectedOptions, setSelectedOptions] = useState<string[]>([])
  const [confirmed, setConfirmed] = useState<boolean>(false)
  const [orderCount, setOrderCount] = useState<number>(0)

  const filteredShops = selectedCategory
    ? shops.filter(s => s.category === selectedCategory)
    : []

  // แก้ไขจุด Error บรรทัดที่ 39: ใช้ Optional Chaining (?.)
  const shopMenus = selectedShop
    ? menus.filter(m => m.shopId === selectedShop.id)
    : []

  // แก้ไขจุด Error บรรทัดที่ 42: ตรวจสอบค่าก่อน find
  const selectedShopData = selectedShop 
    ? shops.find(s => s.id === selectedShop.id) 
    : undefined

  function confirmOrder() {
    setOrderCount(prev => prev + 1)
    setConfirmed(true)
  }

  function reset() {
    setSelectedCategory(null)
    setSelectedShop(null)
    setSelectedMenu(null)
    setSelectedOptions([])
    setConfirmed(false)
  }

  if (confirmed && selectedMenu) {
    return (
      <main className="min-h-screen bg-orange-50 flex flex-col items-center justify-center p-6 text-black">
        <div className="bg-white rounded-2xl shadow p-8 text-center max-w-sm w-full">
          <div className="text-5xl mb-4">✅</div>
          <h2 className="text-2xl font-bold text-orange-500 mb-2">สั่งแล้วครับ!</h2>
          <p className="text-gray-500 mb-4">กรุณาสแกน QR จ่ายเงินที่ร้าน</p>
          <div className="bg-orange-100 rounded-xl p-4 mb-4">
            <p className="font-bold">{selectedMenu.name}</p>
            {selectedOptions.length > 0 && (
              <p className="text-sm text-gray-500">+ {selectedOptions.join(', ')}</p>
            )}
            <p className="text-orange-500 font-bold mt-1">฿{selectedMenu.price}</p>
          </div>
          <img
            src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=PromptPayQRHere"
            alt="QR Code"
            className="mx-auto mb-4 rounded-xl"
          />
          <button
            onClick={reset}
            className="w-full bg-orange-500 text-white rounded-xl py-3 font-bold hover:bg-orange-600 transition-colors"
          >
            สั่งอีกครั้ง
          </button>
        </div>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-orange-50 p-6 text-black">
      <h1 className="text-2xl font-bold text-orange-500 text-center mb-6">
        ลาดกระบังชุมพรกินอะไรดี
      </h1>

      {/* เลือกหมวดหมู่ */}
      {!selectedShop && (
        <>
          <p className="text-gray-500 text-center mb-4 text-sm">เลือกหมวดหมู่</p>
          <div className="grid grid-cols-2 gap-4 max-w-sm mx-auto">
            {categories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-2xl p-6 text-lg font-bold shadow transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-orange-500 text-white'
                    : 'bg-white text-gray-700 hover:bg-orange-100'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </>
      )}

      {/* เลือกร้าน */}
      {selectedCategory && !selectedShop && (
        <div className="mt-6 max-w-sm mx-auto">
          <p className="text-gray-500 mb-3 text-sm">เลือกร้าน</p>
          {filteredShops.map(shop => (
            <button
              key={shop.id}
              onClick={() => shop.open && setSelectedShop(shop)}
              className={`w-full rounded-2xl p-4 mb-3 text-left shadow transition-all ${
                shop.open ? 'bg-white hover:border-orange-300 border-2 border-transparent' : 'bg-gray-100 opacity-50 cursor-not-allowed'
              }`}
            >
              <span className="font-bold">{shop.name}</span>
              <span className={`ml-2 text-sm ${shop.open ? 'text-green-500' : 'text-red-400'}`}>
                {shop.open ? '● เปิด' : '● ปิด'}
              </span>
            </button>
          ))}
          <button onClick={() => setSelectedCategory(null)} className="text-orange-400 mt-2 font-medium">
            ← กลับ
          </button>
        </div>
      )}

      {/* เลือกเมนู */}
      {selectedShop && !selectedMenu && (
        <div className="mt-6 max-w-sm mx-auto">
          <p className="font-bold text-lg mb-3">{selectedShop.name}</p>
          {shopMenus.map(menu => (
            <button
              key={menu.id}
              onClick={() => setSelectedMenu(menu)}
              className="w-full bg-white rounded-2xl p-4 mb-3 text-left shadow hover:border-orange-300 border-2 border-transparent transition-all"
            >
              <span className="font-bold">{menu.name}</span>
              <span className="float-right text-orange-500 font-bold">฿{menu.price}</span>
            </button>
          ))}
          <button onClick={() => setSelectedShop(null)} className="text-orange-400 mt-2 font-medium">
            ← กลับ
          </button>
        </div>
      )}

      {/* เลือก options */}
      {selectedMenu && !confirmed && (
        <div className="mt-6 max-w-sm mx-auto">
          <div className="bg-white rounded-2xl p-6 shadow">
            <h2 className="font-bold text-xl mb-1">{selectedMenu.name}</h2>
            <p className="text-orange-500 font-bold mb-4">฿{selectedMenu.price}</p>
            <p className="text-gray-500 mb-3 text-sm">ตัวเลือกเพิ่มเติม</p>
            <div className="flex flex-wrap">
              {selectedMenu.options.map(opt => (
                <button
                  key={opt}
                  onClick={() =>
                    setSelectedOptions(prev =>
                      prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt]
                    )
                  }
                  className={`mr-2 mb-2 px-4 py-2 rounded-full border transition-all ${
                    selectedOptions.includes(opt)
                      ? 'bg-orange-500 text-white border-orange-500'
                      : 'bg-white text-gray-600 border-gray-300 hover:border-orange-500'
                  }`}
                >
                  {opt}
                </button>
              ))}
            </div>
            <button
              onClick={confirmOrder}
              className="w-full bg-orange-500 text-white rounded-xl py-4 font-bold mt-6 shadow-lg shadow-orange-200 hover:bg-orange-600 transition-colors"
            >
              ยืนยันการสั่ง
            </button>
            <button onClick={() => setSelectedMenu(null)} className="text-orange-400 mt-4 block text-center w-full font-medium">
              ← กลับไปเลือกเมนูอื่น
            </button>
          </div>
        </div>
      )}
    </main>
  )
}