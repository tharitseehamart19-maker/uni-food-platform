'use client'
import { useState } from 'react'

// 1. เพิ่ม Interface เพื่อให้ TypeScript เข้าใจโครงสร้างข้อมูล
interface Shop {
  id: number;
  name: string;
  active: boolean;
  orders?: number;
}

interface Menu {
  id: number;
  shopId: number;
  name: string;
  price: number;
}

export default function Home() {
  // 2. ระบุ Type ให้กับ State เป็น <Shop[]> และ <Menu[]>
  const [shops, setShops] = useState<Shop[]>([
    { id: 1, name: 'ร้านข้าวแม่สมศรี', active: true },
    { id: 2, name: 'ร้านก๋วยเตี๋ยวเรือ', active: true },
    { id: 3, name: 'ร้านชานมไข่มุก', active: false },
    { id: 4, name: 'ร้านขนมหวาน', active: true },
  ])

  const [menus, setMenus] = useState<Menu[]>([
    { id: 101, shopId: 1, name: 'ข้าวกะเพรา', price: 50 },
    { id: 102, shopId: 1, name: 'ข้าวผัดหมู', price: 45 },
    { id: 201, shopId: 2, name: 'ก๋วยเตี๋ยวเรือหมู', price: 40 },
  ])

  // 3. ระบุว่า selectedShop สามารถเป็น Shop หรือ null ได้
  const [selectedShop, setSelectedShop] = useState<Shop | null>(null)

  // 4. แก้ไขจุดบรรทัดที่ 39: ใช้ Optional Chaining และเช็กค่า null
  const shopMenus = selectedShop 
    ? menus.filter((m) => m.shopId === selectedShop.id) 
    : []

  // 5. แก้ไขจุดบรรทัดที่ 42: หาข้อมูลร้านที่เลือก
  const selectedShopData = selectedShop 
    ? shops.find((s) => s.id === selectedShop.id) 
    : null

  return (
    <main className="min-h-screen bg-gray-50 p-6 text-black">
      <h1 className="text-3xl font-bold mb-2 text-orange-600">Uni Food Platform</h1>
      <p className="text-gray-500 mb-8">ลาดกระบังชุมพรกินอะไรดี</p>

      {/* รายการร้านค้า */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {shops.map(shop => (
          <div 
            key={shop.id}
            onClick={() => setSelectedShop(shop)}
            className={`p-5 rounded-2xl cursor-pointer border-2 transition-all ${
              selectedShop?.id === shop.id ? 'border-orange-500 bg-orange-50' : 'border-white bg-white shadow-sm'
            }`}
          >
            <p className="font-bold text-lg">{shop.name}</p>
            <p className={`text-sm ${shop.active ? 'text-green-500' : 'text-red-400'}`}>
              {shop.active ? '● เปิดอยู่' : '● ปิดชั่วคราว'}
            </p>
          </div>
        ))}
      </div>

      {/* แสดงเมนูเมื่อเลือกร้าน */}
      {selectedShop && (
        <div className="mt-10 bg-white p-6 rounded-3xl shadow-xl border border-gray-100">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">🍴 เมนูของ {selectedShop.name}</h2>
            <button 
              onClick={() => setSelectedShop(null)}
              className="text-gray-400 hover:text-black"
            >
              ปิด
            </button>
          </div>
          
          <div className="space-y-4">
            {shopMenus.length > 0 ? (
              shopMenus.map(menu => (
                <div key={menu.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-xl">
                  <span className="font-medium">{menu.name}</span>
                  <span className="text-orange-600 font-bold">฿{menu.price}</span>
                </div>
              ))
            ) : (
              <p className="text-gray-400 text-center py-4">ยังไม่มีข้อมูลเมนูสำหรับร้านนี้</p>
            )}
          </div>

          <button
            onClick={() => setSelectedShop(null)}
            className="mt-8 w-full py-4 bg-gray-900 text-white rounded-2xl font-bold hover:bg-gray-800 transition-colors"
          >
            ย้อนกลับ
          </button>
        </div>
      )}
    </main>
  )
}