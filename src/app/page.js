import Image from 'next/image';

export default function Home() {
  const services = [
    'Makalah',
    'Skripsi', 
    'Sistem Informasi',
    'UI/UX',
    'PPT',
    'Website',
    'Tugas Umum',
    'Desain Grafis',
    'Data Science (python)'
  ];


  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-black text-white px-6 py-3">
        <div className="max-w-6xl mx-auto">
          <div className="text-sm">
            By Adliferd
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="bg-gray-100 rounded-2xl p-8 flex flex-col lg:flex-row items-center gap-8">
          <div className="flex-1">
            <h1 className="text-6xl font-black text-black mb-4 tracking-tight">
              MARILAH NUGAS
            </h1>
            <p className="text-lg text-gray-700">
              Pendamping belajar, penyelesai tugas.
            </p>
          </div>
          <div className="flex-1">
            <Image
              src="/images/Puzzle.png"
              alt="Puzzle illustration representing teamwork and solutions"
              width={400}
              height={300}
              className="w-full h-auto object-contain"
            />
          </div>
        </div>
      </section>

      {/* Description */}
      <section className="max-w-6xl mx-auto px-6 py-8 text-center">
        <p className="text-gray-600 max-w-4xl mx-auto">
          Adlifer adalah platform yang hadir untuk membantu menyelesaikan berbagai tugas dengan cepat dan tepat. 
          Mulai dari tugas kuliah, proyek, hingga laporan, semua bisa dikerjakan bersama tim profesional kami.
        </p>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Bebas Plagiasi</h3>
            <p className="text-sm text-gray-600">
              Marilah nugas mengerjakan karya bersifat asli atau original, anti plagiasi, dan berdasarkan kaidah penulisan ilmiah.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Tim Kami</h3>
            <p className="text-sm text-gray-600">
              Marilah nugas memiliki tim yang berkualitas dari lulusan universitas terbaik di Indonesia, jadi jangan takut untuk mempercayakan tugasmu kepada kami.
            </p>
          </div>
          <div className="bg-white p-6 rounded-xl border border-gray-200 text-center">
            <h3 className="text-lg font-bold text-gray-900 mb-3">Privasi & Keamanan</h3>
            <p className="text-sm text-gray-600">
              Marilah nugas telah berkomitmen untuk selalu menjaga privasi pelanggan dengan jelas dan tegas.
            </p>
          </div>
        </div>
      </section>

      {/* Daftar Tugas Button */}
      <section className="max-w-6xl mx-auto px-6 text-center mb-8">
        <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
          Daftar Tugas
        </button>
      </section>

      {/* Services Grid */}
      <section className="max-w-6xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-200 rounded-xl p-6 flex items-center justify-between hover:bg-black hover:text-white transition-all duration-300 cursor-pointer"
            >
              <h3 className="text-lg font-medium text-gray-900 group-hover:text-white transition-colors duration-300">{service}</h3>
              <div className="flex items-center space-x-3">
                {/* Detail button - hanya muncul saat hover */}
                <button className="opacity-0 group-hover:opacity-100 bg-white text-black px-3 py-1 rounded-full text-sm font-medium transition-all duration-300 transform translate-x-2 group-hover:translate-x-0">
                  Detail
                </button>
                {/* Arrow icon */}
                <div className="w-6 h-6 bg-black group-hover:bg-white rounded-full flex items-center justify-center transition-colors duration-300">
                  <svg className="w-3 h-3 text-white group-hover:text-black transition-colors duration-300" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Cara Order Section */}
      <section className="mt-16">
        <div className="bg-cyan-300 px-6 py-3">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-xl font-bold text-black">Cara Order :</h2>
          </div>
        </div>
        <div className="bg-black text-white px-6 py-12">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">1</div>
                  <div>
                    <h3 className="font-bold mb-1">Klik tombol whatsapp</h3>
                    <p className="text-sm text-gray-300">Setelah klik link akan di arahkan ke situs whatsapp kami</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">2</div>
                  <div>
                    <h3 className="font-bold mb-1">Beritahukan Mengapa Detail Tugas</h3>
                    <p className="text-sm text-gray-300">Beritahu penjelasan, siapa Dan Dan email tugas kamu</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">3</div>
                  <div>
                    <h3 className="font-bold mb-1">Lakukan Pembayaran</h3>
                    <p className="text-sm text-gray-300">Pembayaran bisa melalui transfer bank & e-wallet</p>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">4</div>
                  <div>
                    <h3 className="font-bold mb-1">Menunggu Hasil Tugas</h3>
                    <p className="text-sm text-gray-300">Tim kami akan mengirimkan hasil tugas yang di setoran dan setelah menyelesaikannya</p>
                  </div>
                </div>
                <div className="flex items-start space-x-4">
                  <div className="w-8 h-8 bg-white text-black rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0">5</div>
                  <div>
                    <h3 className="font-bold mb-1">Tugas Telah Selesai</h3>
                    <p className="text-sm text-gray-300">Tim kami akan mengirimkan hasil tugas yang telah selesai</p>
                  </div>
                </div>
                <div className="mt-8">
                  <button className="w-full bg-green-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-green-700 transition-colors">
                    Hubungi Sekarang
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white py-8">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              <div className="text-2xl font-black">
                AdLiFER
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
