import React from 'react';
import { Calendar, Clock, Truck, User, FileText } from 'lucide-react';

const FormRental = ({ onBack }) => {
    return (
        <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                {/* Header Form */}
                <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-blue-900">Form Rental Mobil</h3>
                        <p className="text-sm text-gray-500">Isi detail penyewaan kendaraan Anda</p>
                    </div>
                    <button 
                        onClick={onBack} 
                        className="text-sm font-semibold text-blue-500 hover:text-blue-700 hover:bg-blue-50 px-4 py-2 rounded-lg transition"
                    >
                        Ubah Layanan
                    </button>
                </div>
                
                <form className="space-y-5">
                    {/* Pilih Armada */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Pilih Armada</label>
                        <div className="relative">
                            <Truck className="absolute left-3 top-3 text-gray-400" size={20} />
                            <select className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-gray-50 transition">
                                <option value="">Pilih jenis mobil...</option>
                                <option value="avanza">Avanza / Xenia</option>
                                <option value="innova">Innova Reborn</option>
                                <option value="hiace">Toyota Hiace</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {/* Tanggal Mulai */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Tanggal Mulai Sewa</label>
                            <div className="relative">
                                <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input type="date" className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>

                        {/* Durasi Sewa */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Durasi Sewa (Hari)</label>
                            <div className="relative">
                                <Clock className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input type="number" placeholder="Contoh: 2" className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none" />
                            </div>
                        </div>
                    </div>

                    {/* Opsi Supir */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Layanan Supir</label>
                        <div className="relative">
                            <User className="absolute left-3 top-3 text-gray-400" size={20} />
                            <select className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                                <option value="with_driver">Dengan Supir (+Rp 150.000)</option>
                                <option value="lepas_kunci">Lepas Kunci (Tanpa Supir)</option>
                            </select>
                        </div>
                    </div>

                    {/* Catatan */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Catatan Tambahan</label>
                        <div className="relative">
                            <FileText className="absolute left-3 top-3 text-gray-400" size={20} />
                            <textarea 
                                rows="3" 
                                placeholder="Contoh: Jemput di lobby hotel..." 
                                className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
                            ></textarea>
                        </div>
                    </div>

                    {/* Tombol Submit */}
                    <div className="pt-6">
                        <button type="button" className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-700 shadow-lg hover:shadow-blue-200 transition transform hover:-translate-y-1">
                            Lanjut Pembayaran
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormRental;