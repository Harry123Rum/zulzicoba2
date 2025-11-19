import React from 'react';
import { MapPin, Calendar, Package, Scale, Camera, Truck } from 'lucide-react';

const FormBarang = ({ onBack }) => {
    return (
        <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-blue-900">Form Angkut Barang</h3>
                        <p className="text-sm text-gray-500">Kirim barang dengan aman dan cepat</p>
                    </div>
                    <button onClick={onBack} className="text-sm font-semibold text-blue-500 hover:text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-lg transition">
                        Ubah Layanan
                    </button>
                </div>
                
                <form className="space-y-5">
                    {/* Baris 1: Nama & Berat */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Nama Barang</label>
                            <div className="relative">
                                <Package className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input type="text" placeholder="Contoh: Lemari Kayu" className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Estimasi Berat (Kg/Ton)</label>
                            <div className="relative">
                                <Scale className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input type="text" placeholder="Contoh: 50 kg" className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                    </div>

                    {/* Foto Barang */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Foto Barang</label>
                        <div className="border-2 border-dashed border-gray-300 rounded-xl p-6 text-center hover:bg-gray-50 transition cursor-pointer group">
                            <Camera className="mx-auto text-gray-400 group-hover:text-blue-500 mb-2" size={32} />
                            <span className="text-sm text-gray-500">Klik untuk upload foto barang</span>
                            <input type="file" className="hidden" />
                        </div>
                    </div>

                    {/* Lokasi */}
                    <div className="space-y-4 bg-blue-50 p-5 rounded-xl border border-blue-100">
                        <div>
                            <label className="block text-xs font-bold text-blue-800 uppercase mb-1">Lokasi Penjemputan</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 text-blue-500" size={20} />
                                <input type="text" placeholder="Alamat lengkap jemput..." className="w-full pl-10 p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-bold text-blue-800 uppercase mb-1">Lokasi Tujuan</label>
                            <div className="relative">
                                <MapPin className="absolute left-3 top-3 text-red-500" size={20} />
                                <input type="text" placeholder="Alamat lengkap tujuan..." className="w-full pl-10 p-3 border border-blue-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                    </div>

                    {/* Tanggal & Armada */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Tanggal Pengiriman</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input type="date" className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Pilih Jenis Truk</label>
                            <div className="relative">
                                <Truck className="absolute left-3 top-3 text-gray-400" size={20} />
                                <select className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                    <option>Pickup Bak</option>
                                    <option>Truk Engkel</option>
                                    <option>Truk CDD</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className="pt-6">
                        <button type="button" className="w-full bg-blue-800 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-900 shadow-lg transition transform hover:-translate-y-1">
                            Lanjut Pembayaran
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormBarang;