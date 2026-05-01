import './style.css'

const curriculumData = [
  {
    title: "Python Asoslari",
    description: "O'zgaruvchilar, ma'lumot turlari va sikllar",
    lessons: 24,
    hours: 12,
    details: [
      "Python muhitini sozlash va birinchi dastur",
      "O'zgaruvchilar va ma'lumot turlari (Numbers, Strings)",
      "Shart operatorlari (if, elif, else)",
      "Sikllar (for, while) va ularni boshqarish"
    ]
  },
  {
    title: "Ma'lumotlar Tuzilmasi",
    description: "List, Tuple, Set, Dictionary va Algoritmlar",
    lessons: 18,
    hours: 8,
    details: [
      "Ro'yxatlar (List) bilan ishlash",
      "Kortejlar (Tuple) va To'plamlar (Set)",
      "Lug'atlar (Dictionary) va ularning metodlari",
      "Asosiy qidiruv va saralash algoritmlari"
    ]
  },
  {
    title: "OOP & Modular Programlash",
    description: "Klasslar, obyektlar va arxitektura",
    lessons: 32,
    hours: 16,
    details: [
      "Klasslar va merosxo'rlik (Inheritance)",
      "Polimorfizm va Inkapsulyatsiya",
      "Dunder metodlar va operatorlarni qayta yuklash",
      "Real loyiha: Mini-CRM tizimi yaratish"
    ]
  },
  {
    title: "Fayllar va Xatoliklar bilan ishlash",
    description: "Fayl tizimi, JSON, CSV va Exception Handling",
    lessons: 14,
    hours: 6,
    details: [
      "Fayllarni o'qish va yozish (txt, csv)",
      "JSON ma'lumotlar formati bilan ishlash",
      "Xatoliklarni ushlash (try, except, finally)",
      "Custom xatoliklar yaratish"
    ]
  },
  {
    title: "Ma'lumotlar Bazasi Asoslari",
    description: "SQL, SQLite va PostgreSQL",
    lessons: 20,
    hours: 10,
    details: [
      "Relatsion ma'lumotlar bazasi tushunchasi",
      "SQL so'rovlari: SELECT, INSERT, UPDATE, DELETE",
      "JOIN va munosabatlar (One-to-Many, Many-to-Many)",
      "Python va PostgreSQL integratsiyasi (psycopg2)"
    ]
  },
  {
    title: "Backend Web Dasturlash (Django/FastAPI)",
    description: "Zamonaviy web arxitektura va API yaratish",
    lessons: 40,
    hours: 20,
    details: [
      "Web freymvorklar nima va nima uchun kerak?",
      "RESTful API arxitekturasi va marshrutlash (Routing)",
      "Autentifikatsiya va avtorizatsiya (JWT)",
      "Yakuniy loyiha: E-commerce platformasi API'sini yozish"
    ]
  }
];

let openIndex = 0; // Default open item

function renderCurriculum() {
  const container = document.getElementById('curriculum-container');
  if (!container) return;

  container.innerHTML = ''; // Clear previous hardcoded content

  const renderItem = (item, index) => {
    const isOpen = openIndex === index;
    
    // Formatting the number
    const num = (index + 1).toString().padStart(2, '0');
    
    const card = document.createElement('div');
    card.className = `glass-card rounded-2xl overflow-hidden group transition-all duration-300 ${isOpen ? 'border-primary/30' : ''}`;
    
    // Details list HTML
    const detailsHtml = item.details.map(detail => `
      <div class="flex items-center gap-3 text-on-surface-variant">
        <span class="material-symbols-outlined text-primary text-sm">check_circle</span>
        <span>${detail}</span>
      </div>
    `).join('');

    card.innerHTML = `
      <button class="w-full p-4 sm:p-6 flex justify-between items-center text-left transition-colors ${isOpen ? 'bg-primary/5' : 'hover:bg-white/5'}">
        <div class="flex items-center gap-4 sm:gap-6">
          <span class="text-3xl sm:text-4xl font-bold transition-colors ${isOpen ? 'text-primary' : 'text-primary/30'}">${num}</span>
          <div>
            <h3 class="font-headline-md text-base sm:text-lg text-white">${item.title}</h3>
            <p class="text-xs sm:text-sm text-slate-400 mt-1 sm:mt-0">${item.description}</p>
          </div>
        </div>
        <div class="flex items-center gap-2 sm:gap-4 ml-2">
          <div class="text-right hidden sm:block">
            <div class="text-xs text-slate-500 uppercase">${item.lessons} Dars</div>
            <div class="text-xs font-bold text-white">${item.hours} soat</div>
          </div>
          <span class="material-symbols-outlined text-primary transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}">expand_more</span>
        </div>
      </button>
      <div class="overflow-hidden transition-all duration-500 ease-in-out ${isOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}">
        <div class="p-8 bg-surface-container-lowest border-t border-white/5 space-y-4">
          ${detailsHtml}
        </div>
      </div>
    `;

    // Add click event
    const button = card.querySelector('button');
    button.addEventListener('click', () => {
      openIndex = openIndex === index ? -1 : index;
      renderCurriculum(); // Re-render
    });

    container.appendChild(card);
  };

  curriculumData.forEach(renderItem);
}

document.addEventListener('DOMContentLoaded', () => {
  renderCurriculum();
});
