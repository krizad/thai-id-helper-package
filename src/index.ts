import { DISTRICT_DATA } from './districts';

// ─── Branded Types ───────────────────────────────────────────────────────────

export type ThaiID = string & { readonly __brand: unique symbol };

// ─── Error Class ─────────────────────────────────────────────────────────────

export class ThaiIDError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ThaiIDError';
  }
}

// ─── Reference Maps (Official DOPA / Civil Registration Codes) ───────────────

const PERSON_TYPE_MAP: Record<string, { th: string; en: string }> = {
  '0': {
    th: 'บุคคลที่ไม่มีสถานะทางทะเบียน (หรืออยู่ระหว่างการสำรวจ/พิสูจน์สิทธิ์)',
    en: 'Person without civil registration status (pending verification)',
  },
  '1': {
    th: 'คนที่เกิดและมีสัญชาติเป็นคนไทย และแจ้งเกิดภายในกำหนดเวลา',
    en: 'Thai citizen born in Thailand and registered within 15 days',
  },
  '2': {
    th: 'คนที่เกิดและมีสัญชาติไทย แต่แจ้งเกิดเกินกำหนดเวลาที่กำหนด',
    en: 'Thai citizen born in Thailand with late birth registration',
  },
  '3': {
    th: 'คนไทยและคนต่างด้าวที่มีใบสำคัญประจำตัวคนต่างด้าว และมีชื่อในทะเบียนบ้านสมัยเริ่มแรก',
    en: 'Thai citizen or registered alien listed in the initial house registration',
  },
  '4': {
    th: 'คนไทยและคนต่างด้าวที่มีใบสำคัญต่างด้าว แต่แจ้งย้ายเข้าโดยยังไม่มีเลขประจำตัวประชาชนตั้งแต่เริ่มแรก',
    en: 'Thai citizen or registered alien who moved in before initial ID assignment',
  },
  '5': {
    th: 'คนไทยที่ได้รับอนุมัติให้เพิ่มชื่อเข้าไปในทะเบียนบ้านจากการตกสำรวจ หรือเป็นกรณีที่มี 2 สัญชาติ',
    en: 'Thai citizen added late from missed census or dual nationality',
  },
  '6': {
    th: 'คนที่ไม่ได้เข้าเมืองมาตามกฎหมาย หรือคนที่เข้าเมืองมาตามกฎหมายก็จริงแต่ยังไม่ได้สัญชาติไทยหรืออยู่ในลักษณะชั่วคราว',
    en: 'Temporary resident or foreign national without Thai citizenship',
  },
  '7': {
    th: 'บุตรของบุคคลประเภทที่ 6 ที่เกิดในประเทศไทย',
    en: 'Child of a Type 6 person born in Thailand',
  },
  '8': {
    th: 'คนต่างด้าวที่อาศัยอยู่ในประเทศไทยอย่างถูกต้องตามกฎหมาย คนที่ได้รับใบสำคัญประจำตัวคนต่างด้าวหรือได้รับการแปลงสัญชาติเป็นสัญชาติไทยแล้ว',
    en: 'Legal permanent resident alien or naturalized Thai citizen',
  },
};

const REGION_MAP: Record<string, { th: string; en: string }> = {
  '1': { th: 'กรุงเทพมหานคร ปริมณฑล และภาคกลางตอนบน', en: 'Bangkok, Metropolitan & Upper Central' },
  '2': { th: 'ภาคตะวันออก', en: 'Eastern Region' },
  '3': { th: 'ภาคตะวันออกเฉียงเหนือตอนล่าง', en: 'Lower Northeastern Region' },
  '4': { th: 'ภาคตะวันออกเฉียงเหนือตอนบน', en: 'Upper Northeastern Region' },
  '5': { th: 'ภาคเหนือตอนบน', en: 'Upper Northern Region' },
  '6': { th: 'ภาคเหนือตอนล่าง', en: 'Lower Northern Region' },
  '7': { th: 'ภาคตะวันตก', en: 'Western Region' },
  '8': { th: 'ภาคใต้ตอนบน', en: 'Upper Southern Region' },
  '9': { th: 'ภาคใต้ตอนล่าง', en: 'Lower Southern Region' },
};

const PROVINCE_MAP: Record<string, string> = {
  '10': 'กรุงเทพมหานคร',
  '11': 'สมุทรปราการ',
  '12': 'นนทบุรี',
  '13': 'ปทุมธานี',
  '14': 'พระนครศรีอยุธยา',
  '15': 'อ่างทอง',
  '16': 'ลพบุรี',
  '17': 'สิงห์บุรี',
  '18': 'ชัยนาท',
  '19': 'สระบุรี',
  '20': 'ชลบุรี',
  '21': 'ระยอง',
  '22': 'จันทบุรี',
  '23': 'ตราด',
  '24': 'ฉะเชิงเทรา',
  '25': 'ปราจีนบุรี',
  '26': 'นครนายก',
  '27': 'สระแก้ว',
  '30': 'นครราชสีมา',
  '31': 'บุรีรัมย์',
  '32': 'สุรินทร์',
  '33': 'ศรีสะเกษ',
  '34': 'อุบลราชธานี',
  '35': 'ยโสธร',
  '36': 'ชัยภูมิ',
  '37': 'อำนาจเจริญ',
  '38': 'บึงกาฬ',
  '39': 'หนองบัวลำภู',
  '40': 'ขอนแก่น',
  '41': 'อุดรธานี',
  '42': 'เลย',
  '43': 'หนองคาย',
  '44': 'มหาสารคาม',
  '45': 'ร้อยเอ็ด',
  '46': 'กาฬสินธุ์',
  '47': 'สกลนคร',
  '48': 'นครพนม',
  '49': 'มุกดาหาร',
  '50': 'เชียงใหม่',
  '51': 'ลำพูน',
  '52': 'ลำปาง',
  '53': 'อุตรดิตถ์',
  '54': 'แพร่',
  '55': 'น่าน',
  '56': 'พะเยา',
  '57': 'เชียงราย',
  '58': 'แม่ฮ่องสอน',
  '60': 'นครสวรรค์',
  '61': 'อุทัยธานี',
  '62': 'กำแพงเพชร',
  '63': 'ตาก',
  '64': 'สุโขทัย',
  '65': 'พิษณุโลก',
  '66': 'พิจิตร',
  '67': 'เพชรบูรณ์',
  '70': 'ราชบุรี',
  '71': 'กาญจนบุรี',
  '72': 'สุพรรณบุรี',
  '73': 'นครปฐม',
  '74': 'สมุทรสาคร',
  '75': 'สมุทรสงคราม',
  '76': 'เพชรบุรี',
  '77': 'ประจวบคีรีขันธ์',
  '80': 'นครศรีธรรมราช',
  '81': 'กระบี่',
  '82': 'พังงา',
  '83': 'ภูเก็ต',
  '84': 'สุราษฎร์ธานี',
  '85': 'ระนอง',
  '86': 'ชุมพร',
  '90': 'สงขลา',
  '91': 'สตูล',
  '92': 'ตรัง',
  '93': 'พัทลุง',
  '94': 'ปัตตานี',
  '95': 'ยะลา',
  '96': 'นราธิวาส',
};

const PROVINCE_MAP_EN: Record<string, string> = {
  '10': 'Bangkok',
  '11': 'Samut Prakan',
  '12': 'Nonthaburi',
  '13': 'Pathum Thani',
  '14': 'Phra Nakhon Si Ayutthaya',
  '15': 'Ang Thong',
  '16': 'Lopburi',
  '17': 'Sing Buri',
  '18': 'Chai Nat',
  '19': 'Saraburi',
  '20': 'Chon Buri',
  '21': 'Rayong',
  '22': 'Chanthaburi',
  '23': 'Trat',
  '24': 'Chachoengsao',
  '25': 'Prachin Buri',
  '26': 'Nakhon Nayok',
  '27': 'Sa Kaeo',
  '30': 'Nakhon Ratchasima',
  '31': 'Buri Ram',
  '32': 'Surin',
  '33': 'Si Sa Ket',
  '34': 'Ubon Ratchathani',
  '35': 'Yasothon',
  '36': 'Chaiyaphum',
  '37': 'Amnat Charoen',
  '38': 'Bueng Kan',
  '39': 'Nong Bua Lam Phu',
  '40': 'Khon Kaen',
  '41': 'Udon Thani',
  '42': 'Loei',
  '43': 'Nong Khai',
  '44': 'Maha Sarakham',
  '45': 'Roi Et',
  '46': 'Kalasin',
  '47': 'Sakon Nakhon',
  '48': 'Nakhon Phanom',
  '49': 'Mukdahan',
  '50': 'Chiang Mai',
  '51': 'Lamphun',
  '52': 'Lampang',
  '53': 'Uttaradit',
  '54': 'Phrae',
  '55': 'Nan',
  '56': 'Phayao',
  '57': 'Chiang Rai',
  '58': 'Mae Hong Son',
  '60': 'Nakhon Sawan',
  '61': 'Uthai Thani',
  '62': 'Kamphaeng Phet',
  '63': 'Tak',
  '64': 'Sukhothai',
  '65': 'Phitsanulok',
  '66': 'Phichit',
  '67': 'Phetchabun',
  '70': 'Ratchaburi',
  '71': 'Kanchanaburi',
  '72': 'Suphan Buri',
  '73': 'Nakhon Pathom',
  '74': 'Samut Sakhon',
  '75': 'Samut Songkhram',
  '76': 'Phetchaburi',
  '77': 'Prachuap Khiri Khan',
  '80': 'Nakhon Si Thammarat',
  '81': 'Krabi',
  '82': 'Phangnga',
  '83': 'Phuket',
  '84': 'Surat Thani',
  '85': 'Ranong',
  '86': 'Chumphon',
  '90': 'Songkhla',
  '91': 'Satun',
  '92': 'Trang',
  '93': 'Phatthalung',
  '94': 'Pattani',
  '95': 'Yala',
  '96': 'Narathiwat',
};

const DISTRICT_MAP = new Map<string, readonly [th: string, en: string]>(
  DISTRICT_DATA.map(([code, th, en]) => [code, [th, en]]),
);

// ─── Internal Helpers ─────────────────────────────────────────────────────────

function cleanID(id: string): string {
  return id.replace(/[-\s]/g, '');
}

const THAI_ID_REGEX = /^\d{13}$/;
const THAI_ID_FORMATTED_REGEX = /^\d{1}-\d{4}-\d{5}-\d{2}-\d{1}$/;
const LASER_ID_REGEX = /^[A-Z]{2}\d{10}$/;

function computeCheckDigit(first12Digits: string): number {
  let sum = 0;
  for (let i = 0; i < 12; i++) {
    sum += parseInt(first12Digits.charAt(i), 10) * (13 - i);
  }
  return (11 - (sum % 11)) % 10;
}

// ─── Interfaces ───────────────────────────────────────────────────────────────

export type RegistrationOfficeType = 'district' | 'municipality' | 'unknown';

export interface ThaiIDInfo {
  isValid: boolean;
  personTypeCode: string;
  personType: string;
  personTypeEn: string;
  regionCode: string;
  regionName: string;
  regionNameEn: string;
  provinceCode: string;
  provinceName: string;
  provinceNameEn: string;
  districtCode: string;
  registrationOfficeCode: string;
  districtName: string;
  districtNameEn: string;
  officeType: RegistrationOfficeType;
  birthCertificateBookNo: string;
  sequenceNo: string;
  checkDigit: string;
  expectedCheckDigit: string;
}

export interface ThaiIDSegment {
  position: string;
  value: string;
  label: string;
  meaning: string;
  decoded: string;
}

// ─── 1. Validate ─────────────────────────────────────────────────────────────

/**
 * ตรวจสอบความถูกต้องของเลขบัตรประชาชน (สูตรคณิตศาสตร์หลักที่ 13)
 * @param id - เลขบัตรประชาชน 13 หลัก สามารถมีขีด (-) คั่นหรือไม่มีก็ได้
 * @returns `true` ถ้าเลขบัตรถูกต้องตามสูตรคณิตศาสตร์, `false` ถ้าไม่ถูกต้อง
 */
export function validateThaiID(id: string): boolean {
  const cleaned = cleanID(id);
  if (!THAI_ID_REGEX.test(cleaned)) return false;
  return computeCheckDigit(cleaned) === parseInt(cleaned.charAt(12), 10);
}

// ─── 2. Format ───────────────────────────────────────────────────────────────

/**
 * จัด Format เลขบัตรประชาชนให้สวยงาม (ใส่ขีด)
 * ตัวอย่าง: 1100100123456 -> 1-1001-00123-45-6
 * @param id - เลขบัตรประชาชน 13 หลัก สามารถมีขีด (-) คั่นหรือไม่มีก็ได้
 * @returns เลขบัตรประชาชนที่จัด Format แล้ว หรือคืนค่าเดิมถ้าความยาวไม่ใช่ 13 หลัก
 */
export function formatThaiID(id: string): string {
  const cleaned = cleanID(id);
  if (!THAI_ID_REGEX.test(cleaned)) return id;
  return `${cleaned.charAt(0)}-${cleaned.substring(1, 5)}-${cleaned.substring(5, 10)}-${cleaned.substring(10, 12)}-${cleaned.charAt(12)}`;
}

// ─── 3. Unformat ─────────────────────────────────────────────────────────────

/**
 * ลบขีดและช่องว่างออกจากเลขบัตรประชาชน คืนค่าเป็นตัวเลข 13 หลักเท่านั้น
 * ตัวอย่าง: 1-1001-00123-45-6 -> 1100100123456
 * @param id - เลขบัตรประชาชนที่อาจมีขีด (-) คั่น
 * @returns เลขบัตรประชาชน 13 หลักที่ไม่มีขีดคั่น
 */
export function unformatThaiID(id: string): string {
  return cleanID(id);
}

// ─── 4. Is Formatted ─────────────────────────────────────────────────────────

/**
 * ตรวจสอบว่าเลขบัตรประชาชนอยู่ในรูปแบบที่มีขีดคั่นแล้วหรือไม่ (X-XXXX-XXXXX-XX-X)
 * @param id - เลขบัตรประชาชนที่ต้องการตรวจสอบ
 * @returns `true` ถ้าอยู่ในรูปแบบที่มีขีดคั่น, `false` ถ้าไม่ใช่
 */
export function isFormattedThaiID(id: string): boolean {
  return THAI_ID_FORMATTED_REGEX.test(id);
}

// ─── 5. Mask ──────────────────────────────────────────────────────────────────

/**
 * เซ็นเซอร์เลขบัตรประชาชนเพื่อความปลอดภัยตามกฎหมาย PDPA (Privacy Masking)
 * ตัวอย่าง: 1-1001-XXXXX-XX-6
 * @param id - เลขบัตรประชาชน 13 หลัก สามารถมีขีด (-) คั่นหรือไม่มีก็ได้
 * @returns เลขบัตรประชาชนที่ถูกเซ็นเซอร์แล้ว หรือคืนค่าเดิมถ้าไม่สามารถ Format ได้
 */
export function maskThaiID(id: string): string {
  const cleaned = cleanID(id);
  if (!THAI_ID_REGEX.test(cleaned)) return id;
  const formatted = formatThaiID(cleaned);
  return `${formatted.substring(0, 7)}XXXXX-XX${formatted.substring(15)}`;
}

// ─── 6. Generate Mock ────────────────────────────────────────────────────────

/**
 * สุ่มเลขบัตรประชาชนที่ถูกต้องตามหลักคณิตศาสตร์ โดยใช้รหัสจังหวัดและอำเภอ/เขตจริงจากกรมการปกครอง
 * @param firstDigit - ตัวเลขหลักแรก (1-8) กำหนดประเภทบุคคล ถ้าไม่ระบุจะสุ่มให้
 * @returns เลขบัตรประชาชน 13 หลักที่ถูกต้องตามสูตรคณิตศาสตร์
 * @throws {ThaiIDError} ถ้า firstDigit ไม่อยู่ในช่วง 1-8
 */
export function generateMockThaiID(firstDigit?: number): string {
  const start = firstDigit ?? Math.floor(Math.random() * 8) + 1;
  if (!Number.isInteger(start) || start < 1 || start > 8) {
    throw new ThaiIDError('firstDigit must be an integer between 1 and 8');
  }

  const [officeCode] = DISTRICT_DATA[Math.floor(Math.random() * DISTRICT_DATA.length)];
  let first12 = `${start}${officeCode}`;

  for (let i = 5; i < 12; i++) {
    first12 += Math.floor(Math.random() * 10);
  }

  return `${first12}${computeCheckDigit(first12)}`;
}

// ─── 7. Parse (strict with branded return) ───────────────────────────────────

/**
 * ตรวจสอบและแปลงเลขบัตรประชาชนให้เป็น ThaiID type ที่รับประกันความถูกต้อง
 * @param id - เลขบัตรประชาชน 13 หลัก สามารถมีขีด (-) คั่นหรือไม่มีก็ได้
 * @returns ThaiID branded type ถ้าเลขถูกต้อง
 * @throws {ThaiIDError} ถ้าเลขบัตรประชาชนไม่ถูกต้อง
 */
export function parseThaiID(id: string): ThaiID {
  const cleaned = cleanID(id);
  if (!validateThaiID(cleaned)) {
    throw new ThaiIDError(`Invalid Thai National ID: "${id}"`);
  }
  return cleaned as ThaiID;
}

// ─── 8. Extract Info ──────────────────────────────────────────────────────────

/**
 * แกะข้อมูลเชิงลึกจากเลขบัตรประชาชน 13 หลัก (Information Extractor)
 * ครอบคลุมประเภทบุคคล, ภาค, จังหวัด (77 จังหวัด TH/EN), อำเภอ/เขต (927 แห่ง TH/EN), ประเภทสำนักทะเบียน และหลักตรวจสอบที่คาดหวัง
 * @param id - เลขบัตรประชาชน 13 หลัก สามารถมีขีด (-) คั่นหรือไม่มีก็ได้
 * @returns ออบเจกต์ `ThaiIDInfo`
 */
export function extractThaiIDInfo(id: string): ThaiIDInfo {
  const cleaned = cleanID(id);

  if (cleaned.length !== 13) {
    return {
      isValid: false,
      personTypeCode: '',
      personType: 'Unknown',
      personTypeEn: 'Unknown',
      regionCode: '',
      regionName: '',
      regionNameEn: '',
      provinceCode: '',
      provinceName: '',
      provinceNameEn: '',
      districtCode: '',
      registrationOfficeCode: '',
      districtName: '',
      districtNameEn: '',
      officeType: 'unknown',
      birthCertificateBookNo: '',
      sequenceNo: '',
      checkDigit: '',
      expectedCheckDigit: '',
    };
  }

  const isNumeric = THAI_ID_REGEX.test(cleaned);
  const firstDigit = cleaned.charAt(0);
  const personEntry = PERSON_TYPE_MAP[firstDigit];
  const personType = personEntry?.th ?? 'บุคคลประเภทอื่นๆ';
  const personTypeEn = personEntry?.en ?? 'Other person category';

  const regionCode = cleaned.charAt(1);
  const regionEntry = REGION_MAP[regionCode];
  const regionName = regionEntry?.th ?? '';
  const regionNameEn = regionEntry?.en ?? '';

  const provinceCode = cleaned.substring(1, 3);
  const provinceName = PROVINCE_MAP[provinceCode] ?? '';
  const provinceNameEn = PROVINCE_MAP_EN[provinceCode] ?? '';

  const districtCode = cleaned.substring(3, 5);
  const registrationOfficeCode = cleaned.substring(1, 5);
  const districtEntry = DISTRICT_MAP.get(registrationOfficeCode);
  const districtName = districtEntry?.[0] ?? '';
  const districtNameEn = districtEntry?.[1] ?? '';

  const distNum = Number(districtCode);
  const officeType: RegistrationOfficeType = districtEntry
    ? 'district'
    : provinceName && Number.isInteger(distNum) && distNum >= 51 && distNum <= 99
      ? 'municipality'
      : 'unknown';

  const birthCertificateBookNo = cleaned.substring(5, 10);
  const sequenceNo = cleaned.substring(10, 12);
  const checkDigit = cleaned.charAt(12);
  const expectedCheckDigit = isNumeric ? String(computeCheckDigit(cleaned)) : '';
  const isValid = isNumeric && expectedCheckDigit === checkDigit;

  return {
    isValid,
    personTypeCode: firstDigit,
    personType,
    personTypeEn,
    regionCode,
    regionName,
    regionNameEn,
    provinceCode,
    provinceName,
    provinceNameEn,
    districtCode,
    registrationOfficeCode,
    districtName,
    districtNameEn,
    officeType,
    birthCertificateBookNo,
    sequenceNo,
    checkDigit,
    expectedCheckDigit,
  };
}

// ─── 9. Reference Lookups ────────────────────────────────────────────────────

/**
 * ค้นหาชื่อจังหวัดจากรหัสจังหวัด (หลักที่ 2-3 ของเลขบัตรประชาชน)
 * @param provinceCode - รหัสจังหวัด 2 หลัก (เช่น "10" = กรุงเทพมหานคร / "Bangkok")
 * @param lang - ภาษาที่ต้องการคืนค่า: `'th'` (ค่าเริ่มต้น) หรือ `'en'`
 */
export function getProvinceName(provinceCode: string, lang: 'th' | 'en' = 'th'): string {
  return lang === 'en' ? (PROVINCE_MAP_EN[provinceCode] ?? '') : (PROVINCE_MAP[provinceCode] ?? '');
}

/**
 * ค้นหาชื่ออำเภอ/เขตจากรหัสสำนักทะเบียน 4 หลัก (หลักที่ 2-5 ของเลขบัตรประชาชน)
 * @param officeCode - รหัส 4 หลักตามกรมการปกครอง (เช่น "1001" = พระนคร, "5001" = เมืองเชียงใหม่)
 * @param lang - ภาษาที่ต้องการคืนค่า: `'th'` (ค่าเริ่มต้น) หรือ `'en'`
 */
export function getDistrictName(officeCode: string, lang: 'th' | 'en' = 'th'): string {
  const entry = DISTRICT_MAP.get(officeCode.trim());
  if (!entry) return '';
  return lang === 'en' ? entry[1] : entry[0];
}

/**
 * ค้นหาชื่อภาค/เขตการปกครองจากเลขหลักที่ 2 ของเลขบัตรประชาชน (1-9)
 * @param regionCode - รหัสภาค 1 หลัก ("1"-"9")
 * @param lang - ภาษาที่ต้องการคืนค่า: `'th'` (ค่าเริ่มต้น) หรือ `'en'`
 */
export function getRegionName(regionCode: string, lang: 'th' | 'en' = 'th'): string {
  const entry = REGION_MAP[regionCode.trim()];
  if (!entry) return '';
  return lang === 'en' ? entry.en : entry.th;
}

/**
 * ค้นหาคำอธิบายประเภทบุคคลจากเลขหลักที่ 1 ของเลขบัตรประชาชน (0-8)
 * @param digit - รหัสประเภทบุคคล 1 หลัก ("0"-"8")
 * @param lang - ภาษาที่ต้องการคืนค่า: `'th'` (ค่าเริ่มต้น) หรือ `'en'`
 */
export function getPersonTypeDescription(digit: string, lang: 'th' | 'en' = 'th'): string {
  const entry = PERSON_TYPE_MAP[digit.trim()];
  if (!entry) return '';
  return lang === 'en' ? entry.en : entry.th;
}

// ─── 10. Explain All Positions ───────────────────────────────────────────────

/**
 * อธิบายความหมายของเลขบัตรประชาชนทีละตำแหน่งครบทั้ง 6 ส่วน (หลัก 1, 2-3, 4-5, 6-10, 11-12, 13)
 * พร้อมค่าจริงที่ถอดรหัสได้สำหรับเลขบัตรนั้นๆ
 * @param id - เลขบัตรประชาชน 13 หลัก (มีขีดหรือช่องว่างหรือไม่ก็ได้)
 * @param lang - ภาษาคำอธิบาย: `'th'` (ค่าเริ่มต้น) หรือ `'en'`
 * @returns อาร์เรย์ของ `ThaiIDSegment` 6 ส่วน หรือ `[]` ถ้ารูปแบบไม่ใช่ตัวเลข 13 หลัก
 */
export function explainThaiID(id: string, lang: 'th' | 'en' = 'th'): ThaiIDSegment[] {
  const cleaned = cleanID(id);
  if (!THAI_ID_REGEX.test(cleaned)) return [];

  const info = extractThaiIDInfo(cleaned);
  const isEn = lang === 'en';

  const provinceDecoded = info.provinceName
    ? isEn
      ? `${info.provinceNameEn} (${info.regionNameEn})`
      : `${info.provinceName} (${info.regionName})`
    : isEn
      ? 'Unknown province code'
      : 'ไม่พบรหัสจังหวัดในระบบกรมการปกครอง';

  const districtDecoded =
    info.officeType === 'district'
      ? isEn
        ? `${info.districtNameEn} District Office (${info.registrationOfficeCode})`
        : `${info.provinceCode === '10' ? 'เขต' : 'อำเภอ'}${info.districtName} (รหัสสำนักทะเบียน ${info.registrationOfficeCode})`
      : info.officeType === 'municipality'
        ? isEn
          ? `Municipal registration office (${info.registrationOfficeCode}, codes 51–99)`
          : `สำนักทะเบียนเทศบาล (รหัส ${info.registrationOfficeCode}, ช่วง 51–99 นับย้อนจาก 99)`
        : isEn
          ? `Unknown registration office code (${info.registrationOfficeCode})`
          : `ไม่พบรหัสอำเภอ/สำนักทะเบียน (${info.registrationOfficeCode})`;

  const checkDecoded = info.isValid
    ? isEn
      ? `Valid (matches Modulus 11 check digit ${info.expectedCheckDigit})`
      : `ถูกต้อง (ตรงกับหลักตรวจสอบที่คำนวณได้คือ ${info.expectedCheckDigit})`
    : isEn
      ? `Invalid (expected ${info.expectedCheckDigit}, got ${info.checkDigit})`
      : `ไม่ถูกต้อง (หลักที่คำนวณได้ควรเป็น ${info.expectedCheckDigit} แต่ได้รับ ${info.checkDigit})`;

  return [
    {
      position: '1',
      value: info.personTypeCode,
      label: isEn ? 'Person Type' : 'ประเภทบุคคล',
      meaning: isEn
        ? 'Identifies the citizen/registration category assigned when the ID was issued (0–8).'
        : 'ระบุประเภทของบุคคลและลักษณะการแจ้งเกิดหรือการมีชื่อในทะเบียนบ้าน (0–8)',
      decoded: isEn ? info.personTypeEn : info.personType,
    },
    {
      position: '2-3',
      value: info.provinceCode,
      label: isEn ? 'Region & Province' : 'ภาคและจังหวัดที่แจ้งเกิด',
      meaning: isEn
        ? 'Digit 2 represents the administrative region (1–9); digits 2–3 together identify the DOPA province code.'
        : 'หลักที่ 2 ระบุเขตการปกครอง/ภาค (1–9) และหลักที่ 2–3 รวมกันคือรหัสจังหวัดตามกรมการปกครอง',
      decoded: provinceDecoded,
    },
    {
      position: '4-5',
      value: info.districtCode,
      label: isEn ? 'District / Registration Office' : 'อำเภอ / เขต / สำนักทะเบียน',
      meaning: isEn
        ? 'Identifies the district office (01 upward) or municipal registration office (counting down from 99) within the province.'
        : 'ระบุอำเภอหรือเขตในจังหวัดนั้น (เริ่มจาก 01 ไล่ขึ้น) ส่วนเขตเทศบาลจะนับย้อนจาก 99 ลงมา',
      decoded: districtDecoded,
    },
    {
      position: '6-10',
      value: info.birthCertificateBookNo,
      label: isEn ? 'Group / Birth Certificate Book No.' : 'กลุ่มบุคคล / เลขที่เล่มสูติบัตร',
      meaning: isEn
        ? 'Identifies the registration group or the birth certificate book number assigned by the registrar.'
        : 'ระบุกลุ่มของบุคคลแต่ละประเภท หรือเลขประจำตัวในเล่มที่ของสูติบัตร/ใบแจ้งเกิดตามทะเบียนบ้าน',
      decoded: isEn ? `Book / Group No. ${info.birthCertificateBookNo}` : `เล่มที่ / กลุ่ม ${info.birthCertificateBookNo}`,
    },
    {
      position: '11-12',
      value: info.sequenceNo,
      label: isEn ? 'Sequence Number' : 'ลำดับที่ในกลุ่ม',
      meaning: isEn
        ? 'Indicates the individual sequence number within the book or registration group (00–99).'
        : 'ระบุลำดับที่ของบุคคลภายในเล่มสูติบัตรหรือกลุ่มบุคคลนั้น (00–99)',
      decoded: isEn ? `Sequence #${info.sequenceNo}` : `ลำดับที่ ${info.sequenceNo}`,
    },
    {
      position: '13',
      value: info.checkDigit,
      label: isEn ? 'Check Digit (Modulus 11)' : 'หลักตรวจสอบความถูกต้อง (Modulus 11)',
      meaning: isEn
        ? 'Calculated mathematically from digits 1–12 using Modulus 11 weights (13 down to 2) to detect typos.'
        : 'คำนวณทางคณิตศาสตร์จากหลักที่ 1–12 ด้วยสูตร Modulus 11 (น้ำหนัก 13 ถึง 2) เพื่อตรวจจับการกรอกผิด',
      decoded: checkDecoded,
    },
  ];
}

// ─── 11. Laser ID (เลขหลังบัตรประชาชน) ──────────────────────────────────────

/**
 * ลบขีดและช่องว่างออกจากเลขหลังบัตรประชาชน (Laser ID) และแปลงเป็นตัวพิมพ์ใหญ่
 * ตัวอย่าง: "me0-1234567-89" -> "ME0123456789"
 * @param laserId - เลขหลังบัตรประชาชนที่อาจมีขีดหรือช่องว่าง
 * @returns เลขหลังบัตร 12 ตัวอักษร (ตัวพิมพ์ใหญ่ ไม่มีขีด)
 */
export function unformatLaserID(laserId: string): string {
  return laserId.replace(/[-\s]/g, '').toUpperCase();
}

/**
 * ตรวจสอบรูปแบบเลขหลังบัตรประชาชน (Laser ID: XX0-XXXXXXX-XX)
 * ต้องขึ้นต้นด้วยตัวอักษรภาษาอังกฤษ A-Z 2 ตัว ตามด้วยตัวเลข 10 หลัก
 * @param laserId - เลขหลังบัตรประชาชน (มีขีด/ช่องว่างหรือไม่มีก็ได้ รองรับตัวพิมพ์เล็ก)
 * @returns `true` ถ้ารูปแบบถูกต้อง, `false` ถ้าไม่ถูกต้อง
 */
export function validateLaserID(laserId: string): boolean {
  return LASER_ID_REGEX.test(unformatLaserID(laserId));
}

/**
 * จัดรูปแบบเลขหลังบัตรประชาชน (Laser ID) เป็นมาตรฐาน XX0-XXXXXXX-XX (ตัวพิมพ์ใหญ่)
 * ตัวอย่าง: "me0123456789" -> "ME0-1234567-89"
 * @param laserId - เลขหลังบัตรประชาชน 12 ตัวอักษร
 * @returns เลขหลังบัตรที่จัดรูปแบบแล้ว หรือคืนค่าเดิมถ้ารูปแบบไม่ถูกต้อง
 */
export function formatLaserID(laserId: string): string {
  const cleaned = unformatLaserID(laserId);
  if (!LASER_ID_REGEX.test(cleaned)) return laserId;
  return `${cleaned.slice(0, 3)}-${cleaned.slice(3, 10)}-${cleaned.slice(10, 12)}`;
}
