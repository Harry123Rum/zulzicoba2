import React from 'react';
import { Trash2, MapPin, Calendar, Camera, Layers } from 'lucide-react';

const FormSampah = ({ onBack }) => {
    return (
        <div className="w-full max-w-3xl mx-auto animate-fade-in-up">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
                <div className="flex justify-between items-center mb-8 border-b border-gray-100 pb-4">
                    <div>
                        <h3 className="text-2xl font-bold text-green-800">Form Angkut Sampah</h3>
                        <p className="text-sm text-gray-500">Jasa pembuangan puing & sampah proyek</p>
                    </div>
                    <button onClick={onBack} className="text-sm font-semibold text-green-600 hover:text-green-800 hover:bg-green-50 px-4 py-2 rounded-lg transition">
                        Ubah Layanan
                    </button>
                </div>
                
                <form className="space-y-5">
                    {/* Jenis Sampah & Volume */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Jenis Sampah</label>
                            <div className="relative">
                                <Trash2 className="absolute left-3 top-3 text-gray-400" size={20} />
                                <select className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none bg-white">
                                    <option>Puing Bangunan</option>
                                    <option>Sampah Rumah Tangga</option>
                                    <option>Limbah Kayu/Besi</option>
                                </select>
                            </div>
                        </div>
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-2">Perkiraan Volume (m³)</label>
                            <div className="relative">
                                <Layers className="absolute left-3 top-3 text-gray-400" size={20} />
                                <input type="text" placeholder="Contoh: 1 Pick up" className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                            </div>
                        </div>
                    </div>

                    {/* Foto Sampah (Penting untuk estimasi armada) */}
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Foto Tumpukan Sampah</label>
                        <div className="border-2 border-dashed border-green-200 rounded-xl p-6 text-center hover:bg-green-50 transition cursor-pointer group">
                            <Camera className="mx-auto text-green-400 group-hover:text-green-600 mb-2" size={32} />
                            <span className="text-sm text-gray-500">Upload foto agar kami bisa bawa truk yang sesuai</span>
                            <input type="file" className="hidden" />
                        </div>
                    </div>

                     {/* Lokasi & Tanggal */}
                     <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Lokasi Pengangkutan</label>
                        <div className="relative">
                            <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                            <input type="text" placeholder="Alamat lengkap lokasi sampah..." className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2">Rencana Tanggal Angkut</label>
                        <div className="relative">
                            <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
                            <input type="date" className="w-full pl-10 p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 outline-none" />
                        </div>
                    </div>

                    <div className="pt-6">
                        <button type="button" className="w-full bg-green-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 shadow-lg transition transform hover:-translate-y-1">
                            Lanjut Pembayaran
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default FormSampah;