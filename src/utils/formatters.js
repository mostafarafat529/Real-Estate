export const IMAGES = {
  villaPool: '/src/assets/images/hero_villa_pool_1797207187580.jpg',
  compoundAerial: '/src/assets/images/hero_compound_aerial_1797207187922.jpg',
  northCoast: '/src/assets/images/hero_north_coast_resort_1797207187833.jpg',
  interiorLiving: '/src/assets/images/luxury_interior_living_1797207188567.jpg',
  townhouseExterior: '/src/assets/images/modern_townhouse_exterior_1797207188631.jpg',
  courtyardVilla: '/src/assets/images/architectural_courtyard_villa_1797207188939.jpg',
};

export function formatPriceEGP(price, lang = 'ar', purpose = 'sale') {
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(price);
  if (lang === 'ar') {
    const base = `${formatted} ج.م`;
    return purpose === 'rent' ? `${base} / شهرياً` : base;
  }
  const base = `EGP ${formatted}`;
  return purpose === 'rent' ? `${base} / mo` : base;
}

export function formatArea(area, lang = 'ar') {
  const formatted = new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(area);
  return lang === 'ar' ? `${formatted} م²` : `${formatted} sqm`;
}

export function formatNumber(num, lang = 'ar') {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(num);
}

export function getWhatsAppUrl(phone, message) {
  const cleaned = phone.replace(/[^\d]/g, '');
  return `https://wa.me/${cleaned}?text=${encodeURIComponent(message)}`;
}
